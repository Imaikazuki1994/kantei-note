// 復習間隔。初期値は 1・3・7・14・30日（2週間の試用後に見直す仮説）。
export const INTERVALS = [1, 3, 7, 14, 30];

export function ymd(d) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}
export function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return ymd(new Date(y, m - 1, d + n));
}
export function daysBetween(a, b) {
  const t = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((t(b) - t(a)) / 86400000);
}

/**
 * 観点1つの判定から、次の復習予定を決める。
 * verdict: ok（できた）/ partial（一部）/ missing（抜け）/ wrong（誤り）/ hold（判定保留）
 * assisted: ヒント・教材・穴埋め・答案例を見たうえでの答案か。
 * 「資料なしで再現できたときだけ次へ進める」。
 */
export function nextCard(prev, { qid, cid, verdict, assisted, attemptId }, now) {
  const today = ymd(now);
  const card = prev ? { ...prev } : { id: `${qid}#${cid}`, qid, cid, stage: 0, successes: 0, state: 'active', due: today };
  card.lastVerdict = verdict;
  card.lastAssisted = !!assisted;
  card.lastAttemptId = attemptId;
  card.updatedAt = now.toISOString();
  if (verdict === 'hold') { card.state = 'hold'; card.due = null; return card; }
  card.state = 'active';
  if (verdict === 'ok' && !assisted) {
    card.successes = (card.successes || 0) + 1;
    card.due = addDays(today, INTERVALS[Math.min(card.stage, INTERVALS.length - 1)]);
    card.stage = Math.min(card.stage + 1, INTERVALS.length);
    card.lastSuccessAt = today;
  } else if (verdict === 'ok') {
    card.due = addDays(today, 1);          // ヒントを見た正答は自力再現に数えない。段階も進めない。
  } else {
    card.stage = 0;                         // 誤り・欠落・一部は翌日に戻す。
    card.due = addDays(today, 1);
  }
  return card;
}

/** 今日までに期限が来た観点。期限超過が長い順、次に誤りを先に。 */
export function dueCards(cards, today) {
  const rank = v => (v === 'wrong' ? 0 : v === 'missing' ? 1 : v === 'partial' ? 2 : 3);
  return cards.filter(c => c.state === 'active' && c.due && c.due <= today)
    .sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : rank(a.lastVerdict) - rank(b.lastVerdict)));
}

/** ホームに出す数字。合格確率や得点は出さない。 */
export function stats(attempts, reviews, cards, questions, now) {
  const today = ymd(now);
  const from = addDays(today, -6);
  const byId = new Map(attempts.map(a => [a.id, a]));
  let target = 0, unaided = 0;
  for (const r of reviews) {
    if (r.judge !== 'self' || r.legacy || !r.at) continue;
    const day = ymd(new Date(r.at));
    if (day < from || day > today || r.verdict === 'hold') continue;
    target++;
    const a = byId.get(r.attemptId);
    if (r.verdict === 'ok' && a && !(a.hints && a.hints.length)) unaided++;
  }
  const qById = new Map(questions.map(q => [q.id, q]));
  let inTime = 0;
  for (const a of attempts) {
    if (a.status !== 'reviewed' || a.legacy || !a.submittedAt || ymd(new Date(a.submittedAt)) < from) continue;
    const q = qById.get(a.qid);
    if (q && a.elapsedSec != null && a.elapsedSec <= q.minutes * 60) inTime++;
  }
  return {
    target, unaided, inTime,
    open: cards.filter(c => c.state === 'active' && ['wrong', 'missing', 'partial', 'unchecked'].includes(c.lastVerdict)).length,
    hold: cards.filter(c => c.state === 'hold').length,
    due: dueCards(cards, today).length,
  };
}
