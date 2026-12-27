import * as db from './db.js';
import { QUESTIONS, qById, SUBJECTS, FORMATS, SOURCES, SLOTS, CONTENT_VERSION, UNITS } from './content.js';
import { parseLegacy, looksLegacy, convertLegacy } from './logic/migrate.js';
import { nextCard, dueCards, stats, ymd } from './logic/srs.js';
import { diffChars, missingPhrases, cloze, checkNumber, findFlags, canSubmit, hasWork } from './logic/check.js';
import { KINDS, buildPrompt, checkReply } from './logic/consult.js';
import { exportAll, planMerge } from './logic/data.js';

const $ = s => document.querySelector(s);
const main = $('#main');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const S = { attempts: [], reviews: [], cards: [], consults: [], kv: {} };
const VERDICTS = [['ok', 'できた'], ['partial', '一部'], ['missing', '抜け'], ['wrong', '誤り'], ['hold', '保留']];
const VLABEL = { ...Object.fromEntries(VERDICTS), unchecked: '未確認' };
const VCLASS = { ok: 'good', partial: 'warn', missing: 'bad', wrong: 'bad', hold: '', unchecked: 'warn' };
let cur = null;          // 開いている答案 { q, a }
let saveTimer = null;
let filter = -1;

// ---------- 保存 ----------
function applyLocal(ops) {
  for (const o of ops) {
    if (o.store === 'kv') { S.kv[o.value.key] = o.value.value; continue; }
    const arr = S[o.store], i = arr.findIndex(r => r.id === o.value.id);
    if (i < 0) arr.push(o.value); else arr[i] = o.value;
  }
}
async function commit(ops) {
  try { await db.write(ops); applyLocal(ops); return true; }
  catch (e) { alert('保存できませんでした。答案を別の場所に控えてください。\n' + (e && e.message || e)); return false; }
}
const kvOp = (key, value) => ({ store: 'kv', value: { key, value } });
const newId = () => 'a-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
const stamp = a => a.updatedAt || a.importedAt || '';
const attemptsOf = qid => S.attempts.filter(a => a.qid === qid).sort((x, y) => (stamp(x) < stamp(y) ? -1 : 1));
const activeAttempt = qid => attemptsOf(qid).filter(a => a.status !== 'reviewed').pop();

function addElapsed() {
  if (!cur || cur.a.status !== 'draft' || !cur.tick) return;
  const now = Date.now();
  if (document.visibilityState === 'visible' || cur.wasVisible) cur.a.elapsedSec = (cur.a.elapsedSec || 0) + Math.round((now - cur.tick) / 1000);
  cur.tick = now; cur.wasVisible = document.visibilityState === 'visible';
}
function touch() {               // 入力のたびに呼ぶ。画面は描き直さない（日本語変換を壊さない）。
  cur.a.updatedAt = new Date().toISOString();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flush, 400);
  const el = $('#saved'); if (el) el.textContent = '保存中…';
}
async function flush() {
  clearTimeout(saveTimer); saveTimer = null;
  if (!cur || !cur.dirty) return;
  addElapsed();
  cur.dirty = false;
  const ok = await commit([{ store: 'attempts', value: cur.a }, kvOp('last', cur.a.qid)]);
  const el = $('#saved'); if (el) el.textContent = ok ? '保存しました' : '保存に失敗';
}
function changed() { cur.dirty = true; touch(); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); else if (cur) { cur.tick = Date.now(); cur.wasVisible = true; } });
addEventListener('pagehide', flush);

// ---------- 旧データの移行 ----------
async function importLegacy(raw, source) {
  const at = new Date().toISOString();
  const p = parseLegacy(raw);
  const quarantine = [...(S.kv.quarantine || [])];
  const addQ = item => { const key = JSON.stringify(item); if (!quarantine.some(x => JSON.stringify(x.item) === key)) quarantine.push({ item, at, source }); };
  if (!p.ok) {
    addQ({ raw: String(raw).slice(0, 200000), reason: p.error });
    await commit([kvOp('quarantine', quarantine)]);
    return { error: `${p.error}。元の内容は隔離して残しました。何も初期化していません。` };
  }
  if (!p.data) return { none: true };
  let conv;
  try { conv = convertLegacy(p.data, at); }
  catch (e) { return { error: `${e.message}。変換を全件取り消しました（元データはそのまま残っています）。` }; }
  const ops = []; let added = 0, skipped = 0;
  for (const a of conv.attempts) { if (S.attempts.some(x => x.id === a.id)) skipped++; else { ops.push({ store: 'attempts', value: a }); added++; } }
  for (const r of conv.reviews) if (!S.reviews.some(x => x.id === r.id)) ops.push({ store: 'reviews', value: r });
  for (const c of conv.cards) if (!S.cards.some(x => x.id === c.id)) ops.push({ store: 'cards', value: c });
  conv.quarantine.forEach(addQ);
  ops.push(kvOp('stars', [...new Set([...(S.kv.stars || []), ...conv.stars])]));
  if (!S.kv.last && conv.last) ops.push(kvOp('last', conv.last));
  ops.push(kvOp('quarantine', quarantine));
  ops.push(kvOp('legacyRaw', raw));       // 元データの写しを残す
  ops.push(kvOp('migration', { at, source, report: conv.report, added, skipped, quarantined: conv.quarantine.length }));
  if (!(await commit(ops))) return { error: '保存に失敗しました。何も取り込んでいません。' };
  return { added, skipped, report: conv.report, quarantined: conv.quarantine.length };
}

// ---------- 状態の読み取り ----------
function statusOf(q) {
  const list = attemptsOf(q.id);
  const act = list.filter(a => a.status !== 'reviewed').pop();
  const cards = S.cards.filter(c => c.qid === q.id);
  const today = ymd(new Date());
  return {
    draft: !!(act && act.status === 'draft' && hasWork(act)),
    submitted: !!(act && act.status === 'submitted'),
    done: list.some(a => a.status === 'reviewed'),
    ok: cards.filter(c => c.lastVerdict === 'ok' && !c.lastAssisted && c.successes > 0).length,
    total: q.criteria.length,
    due: cards.filter(c => c.state === 'active' && c.due && c.due <= today).length,
  };
}
function row(q) {
  const s = statusOf(q);
  const end = s.draft ? '途中' : s.submitted ? '自己確認が未了' : s.done ? `定着 ${s.ok}/${s.total}` : `${q.minutes}分`;
  return `<button class="row" data-act="open" data-q="${q.id}"><span><small>${esc(SUBJECTS[q.subject])}・${esc(FORMATS[q.format])}${q.review === 'unchecked' ? '　<span class="chip warn">出典未照合</span>' : ''}</small><b>${esc(q.title)}</b></span><span class="end">${s.due ? '<span class="chip bad">復習 ' + s.due + '</span><br>' : ''}${end}　›</span></button>`;
}
function pickForSlot(slot) {
  const today = ymd(new Date());
  const score = q => {
    const s = statusOf(q);
    if (S.cards.some(c => c.qid === q.id && c.state === 'active' && c.due && c.due <= today)) return 0;
    if (s.draft || s.submitted) return 1;
    if (!s.done) return 2;
    return 3;
  };
  return QUESTIONS.filter(q => slot.formats.includes(q.format)).map((q, i) => ({ q, k: score(q) * 1000 + i })).sort((a, b) => a.k - b.k).map(x => x.q);
}

// ---------- 画面 ----------
const NAV = [['home', 'ホーム'], ['list', '問題集'], ['review', '復習'], ['data', '記録']];
function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
async function render() {
  await flush();
  cur = null;
  const [, page = 'home', arg] = location.hash.split('/');
  $('#nav').innerHTML = NAV.map(([k, t]) => `<button class="${k === page ? 'on' : ''}" data-nav="${k}">${t}</button>`).join('');
  scrollTo(0, 0);
  document.body.classList.toggle('study', page === 'q' || page === 'a');   // 演習中は下部メニューを隠し、ボタンが隠れないようにする
  if (page === 'q' && qById(decodeURIComponent(arg || ''))) return study(qById(decodeURIComponent(arg)));
  if (page === 'a') { const a = S.attempts.find(x => x.id === decodeURIComponent(arg || '')); if (a && qById(a.qid)) return study(qById(a.qid), a); }
  if (page === 'list') return list();
  if (page === 'review') return review();
  if (page === 'data') return dataPage();
  home();
}
$('#nav').onclick = e => { const b = e.target.closest('[data-nav]'); if (b) go('#/' + b.dataset.nav); };
addEventListener('hashchange', render);

function home() {
  const firstOpen = UNITS.findIndex(u => QUESTIONS.some(q => q.unit === u && !statusOf(q).done));
  const openUnit = firstOpen < 0 ? 0 : firstOpen;
  const now = new Date();
  const st = stats(S.attempts, S.reviews, S.cards, QUESTIONS, now);
  const resume = S.attempts.filter(a => a.status !== 'reviewed' && hasWork(a) && qById(a.qid)).sort((x, y) => (stamp(x) < stamp(y) ? 1 : -1))[0];
  const lastExp = S.kv.lastExport;
  const stale = S.attempts.length && (!lastExp || (now - new Date(lastExp)) / 864e5 > 7);
  const m = S.kv.migration;
  main.innerHTML = `
  <div class="bar"><h1>今日の学習</h1><small>${now.toLocaleDateString('ja-JP', { month: 'long', day: 'numeric', weekday: 'short' })}</small></div>
  ${resume ? `<div class="hero"><div class="tag">前回の続き</div><h2>${esc(qById(resume.qid).title)}</h2><p>${esc(SUBJECTS[qById(resume.qid).subject])}・${resume.status === 'submitted' ? '提出済み。自己確認が残っています' : '書きかけの答案があります'}</p><button class="accent" data-act="open" data-q="${resume.qid}">続きを開く →</button></div>` : ''}
  ${st.due ? `<div class="card"><div class="bar"><b>今日の復習　${st.due} 観点</b><button class="primary" data-nav2="review">復習する →</button></div><small>前回できなかった観点、ヒントを見た観点、間隔が来た観点です。</small></div>` : ''}
  <div class="card"><b>空いている時間で選ぶ</b>
    <div class="slots">${SLOTS.map((s, i) => `<button data-act="slot" data-i="${i}">${s.label}<small>${s.desc}</small></button>`).join('')}</div></div>
  <div class="card"><b>直近7日</b>
    <div class="stats" style="margin-top:8px">
      <div><b>${st.unaided} / ${st.target}</b><small>資料なしで再現できた観点 / 確認した観点</small></div>
      <div><b>${st.inTime}</b><small>目安時間内に提出した答案</small></div>
      <div><b>${st.open}</b><small>未解消の抜け・誤り</small></div>
      <div><b>${st.hold}</b><small>確認待ち（判定保留）</small></div>
    </div><small>得点や合格可能性は表示しません。自己確認の記録です。</small></div>
  ${stale ? `<div class="note">答案はこの端末のブラウザにだけ保存されています。iPhone・iPad は、しばらく開かないサイトのデータを消すことがあります。<b>週に一度は書き出し</b>を。 <button data-nav2="data">記録を書き出す</button></div>` : ''}
  ${m && !S.kv.migrationSeen ? `<div class="note">旧版の答案を引き継ぎました（${m.added}件、描線 ${m.report.strokes} 本）。<button data-act="seen">確認した</button></div>` : ''}
  ${SUBJECTS.map((sj, si) => { const us = UNITS.map((u, i) => ({ u, i, qs: QUESTIONS.filter(q => q.unit === u) })).filter(x => x.qs[0].subject === si); if (!us.length) return ''; const all = us.flatMap(x => x.qs);
    return `<details class="subj"${us.some(x => x.i === openUnit) ? ' open' : ''}><summary><b>${esc(sj)}</b><small>${us.length}単元・${all.length}題・提出済み ${all.filter(q => statusOf(q).done).length}</small></summary>${us.map(({ i, qs }) => `<details class="unit"${i === openUnit ? ' open' : ''}><summary><b>${esc(qs[0].unitTitle)}</b><small>${qs.length}題・提出済み ${qs.filter(q => statusOf(q).done).length}</small></summary>${qs.map(row).join('')}</details>`).join('')}</details>`; }).join('')}
  <p style="margin-top:14px"><button class="plain" data-nav2="list">すべての問題を見る ›</button></p>`;
}

function list() {
  const qs = QUESTIONS.filter(q => filter < 0 || q.subject === filter);
  const units = [...new Set(qs.map(q => q.unit))];
  main.innerHTML = `<div class="bar"><h1>問題集</h1><select id="filter">${['すべての科目', ...SUBJECTS].map((s, j) => `<option value="${j - 1}" ${filter === j - 1 ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
  ${units.map(u => `<h2 style="margin-top:18px">${esc(qs.find(q => q.unit === u).unitTitle)}</h2>` + qs.filter(q => q.unit === u).map(row).join('')).join('') || '<div class="card">該当する問題はありません。</div>'}
  ${(S.kv.stars || []).length ? '<h2 style="margin-top:18px">あとで解く</h2>' + (S.kv.stars || []).map(qById).filter(Boolean).map(row).join('') : ''}`;
  $('#filter').onchange = e => { filter = +e.target.value; list(); };
}

function review() {
  const today = ymd(new Date());
  const due = dueCards(S.cards, today);
  const byQ = new Map();
  for (const c of due) { if (!qById(c.qid)) continue; if (!byQ.has(c.qid)) byQ.set(c.qid, []); byQ.get(c.qid).push(c); }
  const hold = S.cards.filter(c => c.state === 'hold' && qById(c.qid));
  const later = S.cards.filter(c => c.state === 'active' && c.due > today && qById(c.qid)).sort((a, b) => (a.due < b.due ? -1 : 1));
  const cname = c => { const k = qById(c.qid).criteria.find(x => x.id === c.cid); return k ? k.name : c.cid; };
  main.innerHTML = `<h1>復習</h1><p class="muted">できなかった観点だけを出し直します。資料を見ずに書けたときだけ、次の間隔（1・3・7・14・30日）へ進みます。</p>
  <h2 style="margin-top:16px">今日の分　${due.length} 観点</h2>
  ${[...byQ].map(([qid, cs]) => `<button class="row" data-act="redo" data-q="${qid}" data-c="${cs.map(c => c.cid).join(',')}"><span><small>${esc(SUBJECTS[qById(qid).subject])}</small><b>${esc(qById(qid).title)}</b>${cs.map(c => `<span class="chip ${VCLASS[c.lastVerdict] || ''}">${esc(cname(c))}：${c.lastAssisted && c.lastVerdict === 'ok' ? 'ヒントあり' : VLABEL[c.lastVerdict] || ''}</span>`).join(' ')}</span><span class="end">書く ›</span></button>`).join('') || '<div class="card">今日の復習はありません。</div>'}
  ${hold.length ? `<h2 style="margin-top:18px">確認待ち（判定保留）</h2>${hold.map(c => `<button class="row" data-act="openA" data-a="${c.lastAttemptId}"><span><small>${esc(qById(c.qid).title)}</small><b>${esc(cname(c))}</b></span><span class="end">答案を見る ›</span></button>`).join('')}<p class="muted">根拠を確かめたら、同じ問題をもう一度書いて判定してください。</p>` : ''}
  ${later.length ? `<h2 style="margin-top:18px">これからの予定</h2><div class="card"><table>${later.slice(0, 30).map(c => `<tr><td>${c.due.slice(5).replace('-', '/')}</td><td>${esc(qById(c.qid).title)}<br><small>${esc(cname(c))}・自力再現 ${c.successes}回</small></td></tr>`).join('')}</table></div>` : ''}`;
}

// ---------- 演習 ----------
function blankAttempt(q, extra = {}) {
  const id = newId(), at = new Date().toISOString();
  return { id, qid: q.id, qver: q.version, rootId: id, parentId: null, text: '', outline: '', strokes: [], canvas: null, pen: false, elapsedSec: 0, hints: [], confidence: null, focus: null, judging: {}, status: 'draft', createdAt: at, updatedAt: at, submittedAt: null, ...extra };
}
function study(q, given) {
  const a = given || activeAttempt(q.id) || blankAttempt(q);
  cur = { q, a, dirty: false, tick: Date.now(), wasVisible: true };
  const draft = a.status === 'draft';
  const crits = a.focus ? q.criteria.filter(c => a.focus.includes(c.id)) : q.criteria;
  const hist = attemptsOf(q.id).filter(x => x.id !== a.id && (x.status !== 'draft' || hasWork(x)));
  const src = (q.sourceIds || []).map(id => SOURCES[id]).filter(Boolean);
  const starred = (S.kv.stars || []).includes(q.id);
  main.innerHTML = `
  <div class="bar"><button class="plain" data-act="back">‹ 戻る</button><button data-act="star">${starred ? '★ あとで解く（登録済み）' : '☆ あとで解く'}</button></div>
  <div class="card">
    <small>${esc(SUBJECTS[q.subject])}・${esc(FORMATS[q.format])}・目安 ${q.minutes}分　<span class="chip">${esc(q.id)} v${q.version}</span> ${q.review === 'unchecked' ? '<span class="chip warn">出典未照合</span>' : q.review === 'checked' ? '<span class="chip good">原文と照合済み</span>' : '<span class="chip">独自作成</span>'}</small>
    <h2>${esc(q.title)}</h2>
    <p class="q">${esc(q.prompt)}</p>
    ${q.goal ? `<div class="goal">説明できればよいこと：${esc(q.goal)}</div>` : ''}
    ${a.focus ? `<div class="note"><b>今回は次の観点だけ書きます</b><br>${crits.map(c => '・' + esc(c.name)).join('<br>')}</div>` : ''}
    ${draft ? `
    <details data-hint="hint"><summary>考え方のヒント</summary><p>${esc(q.hint)}</p></details>
    ${q.verbatim ? `<details data-hint="cloze"><summary>穴埋めで思い出す</summary><p>${esc(cloze(q.verbatim.text, q.verbatim.cloze))}</p></details>` : ''}
    ${(q.excerpts && q.excerpts.length) || q.text ? `<details data-hint="material"><summary>教材を見る（原文の該当箇所）</summary>${q.text ? `<p>${esc(q.text)}</p>` : ''}${(q.excerpts || []).map(e => `<blockquote><small>${esc(SOURCES[e.sourceId].title)}　${esc(e.where)}</small><br>${esc(e.text)}</blockquote>`).join('')}</details>` : ''}
    <small>ヒント・穴埋め・教材を開くと記録され、その回は「資料なしの再現」に数えません。</small>` : ''}
    ${hist.length ? `<details><summary>これまでの答案（${hist.length}）</summary>${hist.map(x => `<button class="row" data-act="openA" data-a="${x.id}"><span><small>${x.updatedAt ? new Date(x.updatedAt).toLocaleString('ja-JP') : '日時不明（旧版から移行）'}・${x.status === 'reviewed' ? '確認済み' : x.status === 'submitted' ? '提出済み' : '下書き'}${x.id === a.rootId && x.id !== a.id ? '・初稿' : ''}</small><b>${esc((x.text || x.outline || '（手書き）').slice(0, 40))}</b></span><span class="end">›</span></button>`).join('')}</details>` : ''}
  </div>
  <div class="card" id="editor"></div>
  <div id="after"></div>`;
  if (draft) editor(q, a); else { answerView(q, a); if (a.status === 'submitted') judgePanel(q, a, crits); else resultPanel(q, a); }
}

function editor(q, a) {
  $('#editor').innerHTML = `
    <label><b>メモ・骨子</b>　<small>キーワードだけでも保存されます</small>
      <input type="text" id="outline" placeholder="思い出した語、結論の候補" autocomplete="off"></label>
    <div class="bar" style="margin-top:12px"><b>答案</b><small id="saved">自動保存</small></div>
    <div class="flex"><button id="mText">文字入力</button><button id="mPen">手書き</button></div>
    <div id="typing"><textarea id="text" placeholder="${q.verbatim ? '基準の文言を思い出して書く' : '結論と理由を書く'}"></textarea><small id="count"></small></div>
    <div id="paper"><canvas></canvas><div class="flex" style="margin-top:6px"><button data-act="undo">一筆戻す</button><button data-act="png">画像で保存</button><small>手書きは自動判定の対象外です。</small></div></div>
    <div class="sticky"><div class="flex"><button class="primary" data-act="submit">提出して確認する →</button><button data-act="consult">AIに相談</button></div>
      <div class="msg" id="msg"></div></div>
    <div id="conf" hidden class="note"><b>答案例を見る前に：この答案の自信は？</b><div class="flex" style="margin-top:8px">${[[3, '自信あり'], [2, '半々'], [1, '自信なし']].map(([v, t]) => `<button data-act="conf" data-v="${v}">${t}</button>`).join('')}</div><small>提出すると、この答案は初稿として固定されます。直すときは別の答案として残ります。</small></div>
    <div id="consult"></div>`;
  const o = $('#outline'), t = $('#text');
  o.value = a.outline; t.value = a.text;
  const count = () => { $('#count').textContent = [...t.value].length + ' 字'; };
  count();
  o.oninput = () => { a.outline = o.value; changed(); };
  t.oninput = () => { a.text = t.value; count(); changed(); };
  const pad = ink($('canvas'), a, true);
  const mode = pen => { a.pen = pen; $('#paper').hidden = !pen; $('#typing').hidden = pen; $('#mText').className = pen ? '' : 'on'; $('#mPen').className = pen ? 'on' : ''; if (pen) pad.fit(); };
  mode(!!a.pen);
  $('#mText').onclick = () => { mode(false); changed(); };
  $('#mPen').onclick = () => { mode(true); changed(); };
  cur.pad = pad;
}

function answerView(q, a) {
  const root = a.parentId ? S.attempts.find(x => x.id === a.rootId) : null;
  $('#editor').innerHTML = `
    <div class="bar"><b>${a.parentId ? '再答案' : '提出した答案'}${a.legacy ? '（旧版から移行）' : ''}</b><small>${a.submittedAt ? new Date(a.submittedAt).toLocaleString('ja-JP') : '日時不明'}${a.elapsedSec != null ? '・' + Math.floor(a.elapsedSec / 60) + '分' + (a.elapsedSec % 60) + '秒' : ''}</small></div>
    ${a.outline ? `<p class="muted">メモ：${esc(a.outline)}</p>` : ''}
    ${root ? `<div class="cmp" style="margin-top:8px"><div><small>初稿</small>\n${esc(root.text || '（手書き・文字なし）')}</div><div><small>再答案</small>\n${esc(a.text || '（手書き・文字なし）')}</div></div>` : `<blockquote class="q">${esc(a.text) || '<span class="muted">（文字の答案はありません）</span>'}</blockquote>`}
    ${a.strokes && a.strokes.length ? '<canvas></canvas><div class="flex" style="margin-top:6px"><button data-act="png">画像で保存</button></div>' : ''}
    <div class="flex" style="margin-top:10px"><button data-act="consult">AIに相談</button></div><div id="consult"></div>`;
  if (a.strokes && a.strokes.length) cur.pad = ink($('canvas'), a, false);
}

// 手書き。座標は 0〜1 に正規化して保存するので、回転や画面幅が変わっても崩れない。
function ink(cv, a, editable) {
  const ctx = cv.getContext('2d');
  let id = null, penSeen = false;
  const paint = () => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.strokeStyle = '#162e41'; ctx.lineWidth = Math.max(1.5, cv.width / 270); ctx.lineCap = ctx.lineJoin = 'round';
    for (const line of a.strokes) { ctx.beginPath(); line.forEach(([x, y], i) => (i ? ctx.lineTo(x * cv.width, y * cv.height) : ctx.moveTo(x * cv.width, y * cv.height))); if (line.length === 1) ctx.lineTo(line[0][0] * cv.width + 0.1, line[0][1] * cv.height); ctx.stroke(); }
  };
  const fit = () => {
    const w = cv.clientWidth; if (!w) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.style.height = w * 1.25 + 'px';
    cv.width = Math.round(w * dpr); cv.height = Math.round(w * 1.25 * dpr);
    paint();
  };
  if (window.ResizeObserver) new ResizeObserver(fit).observe(cv.parentElement);
  fit();
  if (editable) {
    const pt = e => { const r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1e4) / 1e4, Math.round((e.clientY - r.top) / r.height * 1e4) / 1e4]; };
    cv.onpointerdown = e => {
      if (e.pointerType === 'pen') penSeen = true;
      if (id != null || (penSeen && e.pointerType === 'touch')) return;      // ペンを使い始めたら手のひらは無視
      id = e.pointerId;
      if (!a.canvas) a.canvas = { w: Math.round(cv.clientWidth), h: Math.round(cv.clientWidth * 1.25) };
      a.strokes.push([pt(e)]); paint();
      try { cv.setPointerCapture(id); } catch { /* 取れなくても描ける */ }
      e.preventDefault();
    };
    cv.onpointermove = e => { if (id === e.pointerId) { a.strokes[a.strokes.length - 1].push(pt(e)); paint(); } };
    const end = e => { if (id === e.pointerId) { id = null; changed(); } };
    cv.onpointerup = end; cv.onpointercancel = end; cv.onlostpointercapture = end;
  }
  return { fit, paint };
}

// 提出後：機械で確かめられること → 答案例 → 観点ごとの自己確認
function machineChecks(q, a) {
  const out = [];
  if (!a.text.trim()) return a.strokes.length ? '<p class="muted">手書きの答案は自動では確かめません。答案例と見比べてください。</p>' : '';
  if (q.verbatim) {
    const d = diffChars(q.verbatim.text, a.text), miss = missingPhrases(d);
    out.push(`<b>基準の文言との一致　${Math.round(d.coverage * 100)}%</b>${d.extra ? `<small>　余分な文字 ${d.extra}</small>` : ''}
      <div class="diff">${d.ops.map(o => (o.t === 'eq' ? esc(o.s) : o.t === 'del' ? `<del>${esc(o.s)}</del>` : `<ins>${esc(o.s)}</ins>`)).join('')}</div>
      <small><span class="diff"><del>赤</del></span> は原文にあって答案にない語、<span class="diff"><ins>青の取消線</ins></span> は答案にだけある語。句読点は比べていません。</small>
      ${miss.length ? `<p>落ちた語句：${miss.map(m => `<span class="chip bad">${esc(m)}</span>`).join(' ')}</p>` : ''}`);
  }
  const nums = q.criteria.filter(c => c.number);
  if (nums.length) {
    out.push('<b>数値と単位</b><table>' + nums.map(c => {
      const r = checkNumber(a.text, c.number);
      const t = r.status === 'match' ? '<span class="chip good">数値・単位とも一致</span>' : r.status === 'unit-missing' ? '<span class="chip warn">数字はあるが単位がない</span>' : '<span class="chip bad">一致する数値が見つからない</span>';
      return `<tr><td>${esc(c.name)}</td><td>${t}</td></tr>`;
    }).join('') + '</table><small>桁違い（160,000万円など）や部分一致は一致としません。計算過程の正しさは自分で確かめてください。</small>');
  }
  const flags = findFlags(a.text, q.flags);
  if (flags.length) out.push(`<div class="alert"><b>要確認の表現があります</b><br>${flags.map(esc).join('<br>')}<br><small>語句がそろっていても、結論が逆なら誤りです。該当する観点は「誤り」にしてください。</small></div>`);
  return out.join('<hr style="border:none;border-top:1px solid #eee;margin:12px 0">');
}

function modelBlock(q) {
  return `<details open><summary>答案例${q.review === 'checked' ? '（基準の文言）' : '（独自作成・公式の解答ではありません）'}</summary>
    <p class="q">${esc(q.model)}</p>
    ${(q.sourceIds || []).length ? `<small>根拠：${q.sourceIds.map(id => `<a href="${SOURCES[id].url}" target="_blank" rel="noopener">${esc(SOURCES[id].title)}（${esc(SOURCES[id].version)}）</a>`).join('、')}　${(q.excerpts || []).map(e => esc(e.where)).join('／')}</small>` : '<small class="chip warn">この答案例は一次資料と未照合です。条文・基準で確かめてから覚えてください。</small>'}
  </details>`;
}

function judgePanel(q, a, crits) {
  a.judging ||= {};
  const mc = machineChecks(q, a);
  $('#after').innerHTML = `<div class="card"><h2>答案の確認</h2>
    ${mc ? `<div style="margin-top:10px">${mc}</div>` : ''}
    ${modelBlock(q)}
    <h3 style="margin-top:14px">観点ごとの自己確認</h3>
    <p class="muted">答案例と見比べ、観点ごとに選びます。言い換えでも意味が合っていれば「できた」。根拠を確かめないと決められないものは「保留」。${a.hints.length ? '<br><b>今回はヒント・教材・答案例を見たあとの答案なので、「できた」も自力再現には数えず、明日もう一度出ます。</b>' : ''}</p>
    ${crits.map(c => `<div class="crit" data-c="${c.id}"><b>${esc(c.name)}</b>${c.ok ? `<br><small>十分とする条件：${esc(c.ok)}</small>` : ''}
      <div class="v">${VERDICTS.map(([v, t]) => `<button data-act="judge" data-c="${c.id}" data-v="${v}" class="${a.judging[c.id] === v ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="ask" ${a.judging[c.id] && a.judging[c.id] !== 'ok' && c.ask ? '' : 'hidden'}>問い返し：${esc(c.ask || '')}</div></div>`).join('')}
    <div class="sticky"><div class="flex"><button class="primary" data-act="record" id="rec">記録する</button><small>記録すると、足りなかった観点だけを書き直せます。</small></div><div class="msg" id="msg2"></div></div>
  </div>`;
}

function resultPanel(q, a) {
  const rs = S.reviews.filter(r => r.attemptId === a.id && r.judge === 'self');
  const bad = rs.filter(r => ['partial', 'missing', 'wrong', 'unchecked'].includes(r.verdict));
  const okN = rs.filter(r => r.verdict === 'ok').length;
  const assisted = a.hints && a.hints.length;
  let cal = '';
  if (a.confidence && rs.length) {
    const all = okN === rs.length;
    cal = a.confidence === 3 && !all ? '自信ありでしたが、抜け・誤りがありました。この論点は思っているより定着していません。'
      : a.confidence === 1 && all ? '自信なしでしたが、書けていました。次は時間を短くして試せます。'
        : a.confidence === 3 && all ? '自信どおり書けました。' : '';
  }
  const queue = JSON.parse(sessionStorage.getItem('kn-queue') || '[]').filter(id => id !== q.id);
  $('#after').innerHTML = `<div class="card"><h2>記録</h2>
    <p><b>できた ${okN} / ${rs.length} 観点</b>${assisted ? '　<span class="chip warn">ヒント・教材・答案例を見た回（自力再現に数えません）</span>' : okN ? '　<span class="chip good">資料なしで再現</span>' : ''}</p>
    ${cal ? `<p class="muted">${cal}</p>` : ''}
    <table style="margin-top:8px">${rs.map(r => { const c = q.criteria.find(x => x.id === r.cid); const card = S.cards.find(x => x.id === `${q.id}#${r.cid}`); return `<tr><td>${esc(c ? c.name : r.cid)}</td><td><span class="chip ${VCLASS[r.verdict] || ''}">${VLABEL[r.verdict] || r.verdict}</span></td><td><small>${card ? (card.state === 'hold' ? '確認待ち' : '次回 ' + card.due.slice(5).replace('-', '/')) : ''}</small></td></tr>`; }).join('')}</table>
    ${machineChecks(q, a) && q.verbatim ? `<details><summary>基準の文言との差分</summary>${machineChecks(q, a)}</details>` : ''}
    ${modelBlock(q).replace('<details open>', '<details>')}
    <div class="flex" style="margin-top:12px">
      ${bad.length ? `<button class="primary" data-act="retry" data-c="${bad.map(r => r.cid).join(',')}">不足した観点だけ書き直す</button>` : ''}
      <button data-act="rewrite">最初から書き直す</button>
      ${queue.length ? `<button class="accent" data-act="open" data-q="${queue[0]}">次の問題へ →</button>` : ''}
      <button data-act="home">ホームへ</button></div>
  </div>`;
  sessionStorage.setItem('kn-queue', JSON.stringify(queue));
}

// ---------- AIへの相談（コピー方式。外部には送信しない） ----------
function consultPanel(kind) {
  const { q, a } = cur;
  const box = $('#consult');
  const past = S.consults.filter(c => c.attemptId === a.id);
  if (!kind) {
    box.innerHTML = `<details open><summary>AIに相談する</summary>
      <p class="muted">このアプリは外部に何も送信しません。相談文をコピーして Claude や ChatGPT に貼り付け、返答をここに貼って保存します。</p>
      <div class="flex">${Object.entries(KINDS).map(([k, v]) => `<button data-act="ckind" data-k="${k}">${v.label}</button>`).join('')}</div>
      <div id="cbody"></div>
      ${past.length ? `<details><summary>保存した相談（${past.length}）</summary>${past.map(c => `<div class="crit"><small>${new Date(c.at).toLocaleString('ja-JP')}・${esc(KINDS[c.kind].label)}</small><p class="q">${esc(c.reply.slice(0, 600))}${c.reply.length > 600 ? '…' : ''}</p>${c.objection ? `<p class="muted">異議・メモ：${esc(c.objection)}</p>` : ''}</div>`).join('')}</details>` : ''}
    </details>`;
    return;
  }
  const t = $('#text');
  const selection = t && t.selectionEnd > t.selectionStart ? t.value.slice(t.selectionStart, t.selectionEnd) : '';
  const prompt = buildPrompt({ kind, question: q, attempt: a, selection, sources: SOURCES, contentVersion: CONTENT_VERSION, examYear: (S.kv.settings || {}).examYear });
  $('#cbody').innerHTML = `<p style="margin-top:10px"><b>${esc(KINDS[kind].label)}</b>${selection ? '　<span class="chip">選択した箇所だけを含めました</span>' : ''}</p>
    <textarea class="small" id="prompt"></textarea>
    <div class="flex"><button data-act="copy">相談文をコピー</button><small id="copied">含まれるのは、この設問・資料抜粋・評価観点・この答案だけです。</small></div>
    <p style="margin-top:12px"><b>返答を貼り付けて保存</b></p>
    <textarea class="small" id="reply" placeholder="AIの返答をここに貼る"></textarea>
    <input type="text" id="objection" placeholder="異議・メモ（AIの判定に納得できない点など。任意）" style="margin-top:6px">
    <div class="flex" style="margin-top:6px"><button data-act="saveReply" data-k="${kind}">返答を保存</button></div><div id="replyCheck"></div>`;
  $('#prompt').value = prompt;
}

// ---------- 記録・設定 ----------
async function dataPage(note = '') {
  const m = S.kv.migration, q = S.kv.quarantine || [];
  let usage = '';
  try { const e = await navigator.storage.estimate(); usage = `使用量 約${(e.usage / 1048576).toFixed(1)}MB / 上限 約${(e.quota / 1048576).toFixed(0)}MB${e.usage / e.quota > 0.8 ? '　<span class="chip bad">容量が残り少なくなっています。書き出しを。</span>' : ''}`; } catch { /* 取得できない環境 */ }
  main.innerHTML = `<h1>記録</h1>${note ? `<div class="note">${note}</div>` : ''}
  <div class="card"><h2>書き出しと取り込み</h2>
    <p class="muted">答案 ${S.attempts.length} 件・判定 ${S.reviews.length} 件・復習予定 ${S.cards.length} 件。${usage}<br>最後の書き出し：${S.kv.lastExport ? new Date(S.kv.lastExport).toLocaleString('ja-JP') : 'まだありません'}</p>
    <div class="flex" style="margin-top:8px"><button class="primary" data-act="export">ファイルに書き出す</button><label class="flex"><button data-act="pick">ファイルから取り込む</button><input type="file" id="file" accept=".json,application/json" hidden></label></div>
    <details><summary>ファイルが使えないとき（貼り付けで取り込む）</summary><textarea class="small" id="paste" placeholder="書き出したJSON、または旧版の kn1 の内容を貼る"></textarea><button data-act="pasteIn">貼り付けた内容を取り込む</button></details>
    <div id="exportOut"></div>
    <small>別の端末へ移すときは、書き出したファイルを移した先で取り込みます。同じファイルを二度取り込んでも増えません。同じ答案で内容が違うときは両方を残します。</small></div>
  <div class="card"><h2>旧版（試作）からの引き継ぎ</h2>
    <p class="muted">${m ? `${new Date(m.at).toLocaleString('ja-JP')} に取り込み済み：答案 ${m.added} 件（既にあったもの ${m.skipped} 件）、描線 ${m.report.strokes} 本、隔離 ${m.quarantined} 件。` : 'このブラウザに旧版のデータは見つかっていません。'}<br>旧版を別のサイトで使っていた場合は、そのブラウザの開発者ツール等で localStorage の「kn1」を取り出し、上の貼り付け欄から取り込めます。元のデータは消しません。</p>
    ${m ? `<table>${m.report.map.map(r => `<tr><td>旧番号 ${r.old}</td><td>${esc(r.qid)}</td><td>${r.chars}字・描線${r.strokes}本</td></tr>`).join('')}</table>` : ''}
    ${q.length ? `<p class="alert">読めなかった・対応先のないデータが ${q.length} 件あります。消さずに隔離してあり、書き出しファイルにも含まれます。</p>` : ''}</div>
  <div class="card"><h2>設定</h2>
    <label>受験する年（任意。相談文に入ります）<input type="number" id="examYear" min="2026" max="2040" placeholder="例 2027" value="${esc((S.kv.settings || {}).examYear || '')}"></label>
    <small>未設定でも使えます。科目免除や既習範囲は推定しません。</small></div>
  <div class="card"><h2>教材の出典</h2><p class="muted">教材版 ${CONTENT_VERSION}</p>
    <table>${Object.entries(SOURCES).map(([id, s]) => `<tr><td><a href="${s.url}" target="_blank" rel="noopener">${esc(s.title)}</a><br><small>${esc(s.publisher)}・${esc(s.version)}・確認日 ${s.checkedAt}${s.note ? '<br>' + esc(s.note) : ''}</small></td><td><span class="chip ${s.status === 'checked' ? 'good' : 'warn'}">${s.status === 'checked' ? '照合済み' : '未照合'}</span></td></tr>`).join('')}</table>
    <small>出典：国土交通省ウェブサイト、e-Gov法令検索。設問・答案例・評価観点は独自に作成したもので、公式の解答・採点基準ではありません。「出典未照合」の問題：${QUESTIONS.filter(x => x.review === 'unchecked').length} 題。</small></div>`;
  $('#examYear').onchange = e => commit([kvOp('settings', { ...(S.kv.settings || {}), examYear: e.target.value ? Number(e.target.value) : null })]);
  $('#file').onchange = async e => { const f = e.target.files[0]; if (f) importText(await f.text(), f.name); };
}
async function importText(text, source) {
  let data;
  try { data = JSON.parse(text); } catch { data = null; }
  if (data === null || looksLegacy(data)) {
    const r = await importLegacy(text, source);
    return dataPage(r.error ? esc(r.error) : r.none ? '取り込む内容がありませんでした。' : `旧版のデータを取り込みました：新規 ${r.added} 件、既にあったもの ${r.skipped} 件、隔離 ${r.quarantined} 件。`);
  }
  try {
    const plan = planMerge(S, data);
    const ops = Object.entries(plan.puts).flatMap(([store, recs]) => recs.map(value => ({ store, value })));
    ops.push(kvOp('stars', plan.stars));
    if (!(await commit(ops))) return;
    const s = plan.summary;
    dataPage(`取り込みました：新しい答案 ${s.added} 件、同じ内容で省いたもの ${s.same} 件、内容が違うため両方残したもの ${s.keptBoth} 件。`);
  } catch (e) { dataPage('取り込めませんでした（何も変更していません）：' + esc(e.message)); }
}

// ---------- 操作 ----------
const actions = {
  open: b => go('#/q/' + b.dataset.q),
  openA: b => go('#/a/' + b.dataset.a),
  back: () => history.length > 1 ? history.back() : go('#/home'),
  home: () => go('#/home'),
  seen: async () => { await commit([kvOp('migrationSeen', true)]); home(); },
  slot: b => {
    const slot = SLOTS[+b.dataset.i], qs = pickForSlot(slot);
    if (!qs.length) return;
    const n = slot.minutes >= 15 ? 3 : 1;
    sessionStorage.setItem('kn-queue', JSON.stringify(qs.slice(0, n).map(q => q.id)));
    go('#/q/' + qs[0].id);
  },
  redo: async b => {                                   // 復習：期限の来た観点だけを書く
    const q = qById(b.dataset.q), focus = b.dataset.c.split(',');
    if (!activeAttempt(q.id)) {
      const prev = attemptsOf(q.id).filter(a => a.status === 'reviewed').pop();
      const a = blankAttempt(q, { focus: focus.length < q.criteria.length ? focus : null, parentId: prev ? prev.id : null });
      if (prev) a.rootId = prev.rootId || prev.id;
      await commit([{ store: 'attempts', value: a }]);
    }
    go('#/q/' + q.id);
  },
  star: async () => { const s = new Set(S.kv.stars || []); s.has(cur.q.id) ? s.delete(cur.q.id) : s.add(cur.q.id); const keep = cur; await commit([kvOp('stars', [...s])]); $('[data-act=star]').textContent = s.has(keep.q.id) ? '★ あとで解く（登録済み）' : '☆ あとで解く'; },
  undo: () => { cur.a.strokes.pop(); cur.pad.paint(); changed(); },
  png: () => { const c = $('canvas'); c.toBlob(blob => { const u = URL.createObjectURL(blob); const l = Object.assign(document.createElement('a'), { href: u, download: `${cur.q.id}-手書き.png` }); l.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }); },
  submit: async () => {
    await flush();
    if (!canSubmit(cur.a)) { $('#msg').textContent = hasWork(cur.a) ? 'メモは保存しました。提出には、一文でも答案を書いてください（メモだけでは完答にしません）。' : 'まず一文、答案を書いてみましょう。'; return; }
    $('#msg').textContent = ''; $('#conf').hidden = false; $('#conf').scrollIntoView({ behavior: 'smooth', block: 'center' });
  },
  conf: async b => {                                   // 提出：スナップショットを固定する
    addElapsed();
    const a = cur.a, keep = cur;
    Object.assign(a, { confidence: +b.dataset.v, status: 'submitted', submittedAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    if (await commit([{ store: 'attempts', value: a }, kvOp('last', a.qid)])) study(keep.q, a);
  },
  judge: async b => {
    const a = cur.a; a.judging[b.dataset.c] = b.dataset.v;
    const box = b.closest('.crit');
    box.querySelectorAll('.v button').forEach(x => x.classList.toggle('on', x === b));
    const c = cur.q.criteria.find(x => x.id === b.dataset.c);
    box.querySelector('.ask').hidden = !(b.dataset.v !== 'ok' && c.ask);
    let warn = '';
    if (b.dataset.v === 'ok' && a.text.trim()) {      // 機械の確認と食い違う「できた」には一言だけ添える（止めはしない）
      if (c.kind === 'verbatim' && cur.q.verbatim) { const cov = diffChars(cur.q.verbatim.text, a.text).coverage; if (cov < 0.9) warn = `基準の文言との一致は ${Math.round(cov * 100)}% です。文言の再現としては「一部」が妥当かもしれません。`; }
      if (c.number && checkNumber(a.text, c.number).status !== 'match') warn = '答案から、この数値と単位の一致を確認できませんでした。もう一度見比べてください。';
      if (findFlags(a.text, cur.q.flags).length) warn = '要確認の表現が見つかっています。結論が逆になっていないか確かめてください。';
    }
    $('#msg2').textContent = warn;
    await commit([{ store: 'attempts', value: a }]);
  },
  record: async () => {
    const { q, a } = cur, keep = cur;
    const crits = a.focus ? q.criteria.filter(c => a.focus.includes(c.id)) : q.criteria;
    if (crits.some(c => !a.judging[c.id])) { $('#msg2').textContent = 'すべての観点を選んでください。'; return; }
    const now = new Date(), assisted = a.hints.length > 0, ops = [];
    for (const c of crits) {
      const verdict = a.judging[c.id];
      ops.push({ store: 'reviews', value: { id: `${a.id}:${c.id}:self`, attemptId: a.id, qid: q.id, cid: c.id, judge: 'self', verdict, assisted, at: now.toISOString() } });
      ops.push({ store: 'cards', value: nextCard(S.cards.find(x => x.id === `${q.id}#${c.id}`), { qid: q.id, cid: c.id, verdict, assisted, attemptId: a.id }, now) });
    }
    Object.assign(a, { status: 'reviewed', reviewedAt: now.toISOString(), updatedAt: now.toISOString() });
    ops.push({ store: 'attempts', value: a });
    if (await commit(ops)) { study(keep.q, a); $('#after').scrollIntoView({ behavior: 'smooth' }); }
  },
  retry: async b => actions.rewrite(b),
  rewrite: async b => {                                // 修正は別の答案にする。初稿は残る。
    const { q, a } = cur;
    const focus = b.dataset.c ? b.dataset.c.split(',') : null;
    const n = blankAttempt(q, { parentId: a.id, focus });
    n.rootId = a.rootId || a.id;
    n.hints.push({ kind: 'model', at: new Date().toISOString() });   // 答案例を見た直後の書き直しは、自力再現に数えない
    if (await commit([{ store: 'attempts', value: n }])) { if (location.hash !== '#/q/' + q.id) go('#/q/' + q.id); else study(q, n); scrollTo(0, 0); }
  },
  consult: () => consultPanel(),
  ckind: b => consultPanel(b.dataset.k),
  copy: async () => { const t = $('#prompt'); t.focus(); t.select(); try { await navigator.clipboard.writeText(t.value); $('#copied').textContent = 'コピーしました'; } catch { $('#copied').textContent = '自動でコピーできませんでした。選択された文をそのままコピーしてください。'; } },
  saveReply: async b => {
    const reply = $('#reply').value.trim(); if (!reply) return;
    const { q, a } = cur, chk = checkReply(reply, { question: q, attempt: a });
    const rec = { id: 'c-' + Date.now().toString(36), attemptId: a.id, qid: q.id, kind: b.dataset.k, prompt: $('#prompt').value, reply, check: { problems: chk.problems, criteria: chk.json && Array.isArray(chk.json.criteria) ? chk.json.criteria : null }, objection: $('#objection').value.trim(), at: new Date().toISOString() };
    if (!(await commit([{ store: 'consults', value: rec }]))) return;
    $('#replyCheck').innerHTML = `<div class="note">保存しました。${esc(chk.note)}</div>${chk.problems.length ? `<div class="alert"><b>返答に確認が必要な点があります</b><br>${chk.problems.map(esc).join('<br>')}</div>` : ''}${rec.check.criteria ? `<p><b>AIの判定</b>　<small>未検証です。自己確認とは別に保存し、復習の予定には反映しません。</small></p><table>${rec.check.criteria.map(c => `<tr><td>${esc(c.id)}</td><td>${esc(c.status)}</td><td><small>${esc(c.reason || '')}</small></td></tr>`).join('')}</table>` : ''}`;
  },
  export: async () => {
    await flush();
    const now = new Date(), data = exportAll({ ...S, contentVersion: CONTENT_VERSION }, now), text = JSON.stringify(data);
    const name = `kantei-note-${ymd(now).replaceAll('-', '')}.json`;
    try { const u = URL.createObjectURL(new Blob([text], { type: 'application/json' })); Object.assign(document.createElement('a'), { href: u, download: name }).click(); setTimeout(() => URL.revokeObjectURL(u), 5000); } catch { /* 下の欄から控えられる */ }
    await commit([kvOp('lastExport', now.toISOString())]);
    $('#exportOut').innerHTML = `<p class="muted">${name} を書き出しました。保存されない端末では、下の内容を選択してコピーし、メモなどに控えてください。</p><textarea class="small" readonly id="exportText"></textarea>`;
    $('#exportText').value = text;
  },
  pick: () => $('#file').click(),
  pasteIn: () => { const t = $('#paste').value.trim(); if (t) importText(t, '貼り付け'); },
};
main.addEventListener('click', e => {
  const n = e.target.closest('[data-nav2]'); if (n) return go('#/' + n.dataset.nav2);
  const b = e.target.closest('[data-act]'); if (b && actions[b.dataset.act]) actions[b.dataset.act](b);
});
main.addEventListener('toggle', e => {                 // ヒント・教材を開いたことを記録する
  const d = e.target;
  if (!cur || !d.open || !d.dataset || !d.dataset.hint || cur.a.status !== 'draft') return;
  cur.a.hints.push({ kind: d.dataset.hint, at: new Date().toISOString() });
  changed();
}, true);

// ---------- 起動 ----------
(async () => {
  try {
    await db.open();
    Object.assign(S, await db.loadAll());
  } catch (e) {
    main.innerHTML = `<div class="alert">保存領域を開けませんでした：${esc(e.message || e)}<br>プライベートブラウズでは保存できないことがあります。</div>`;
    return;
  }
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch { /* 任意 */ }
  let raw = null;
  try { raw = localStorage.getItem('kn1'); } catch { /* 使えない環境 */ }
  if (raw && S.kv.legacyRaw !== raw) await importLegacy(raw, 'このブラウザの旧版データ（kn1）');
  render();
})();
