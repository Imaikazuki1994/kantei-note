// 機械で確かめられることだけを確かめる。正誤や得点は決めない。
//  - 基準の文言どおりの再現 … 原文との差分
//  - 計算 … 数値と単位の一致（部分一致は認めない）
//  - 要確認の表現 … 結論が逆になっていそうな言い回しの検出（警告のみ）

export const norm = s => String(s ?? '').normalize('NFKC').replace(/\s+/g, '');
const PUNCT = /[、。,.，．・「」『』()（）]/g;
const bare = s => norm(s).replace(PUNCT, '');

/** 文字単位の差分（最長共通部分列）。del=原文にあって答案にない、ins=答案にだけある。 */
export function diffChars(source, answer) {
  const a = [...bare(source)], b = [...bare(answer)];
  const n = a.length, m = b.length;
  const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) {
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  }
  const ops = [];
  const push = (t, ch) => { const last = ops[ops.length - 1]; if (last && last.t === t) last.s += ch; else ops.push({ t, s: ch }); };
  let i = 0, j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) { push('eq', a[i]); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) push('del', a[i++]);
    else push('ins', b[j++]);
  }
  while (i < n) push('del', a[i++]);
  while (j < m) push('ins', b[j++]);
  const same = dp[0][0];
  return { ops, same, sourceLen: n, answerLen: m, coverage: n ? same / n : 0, extra: m - same };
}

/** 原文のうち、答案から落ちた語句（2文字以上のまとまり）。 */
export function missingPhrases(diff) {
  return diff.ops.filter(o => o.t === 'del' && o.s.length >= 2).map(o => o.s);
}

/** 穴埋め表示。phrases に挙げた語句を伏せる。 */
export function cloze(text, phrases) {
  let out = text;
  for (const p of phrases) out = out.split(p).join('（' + '＿'.repeat(Math.min(6, Math.max(2, Math.ceil(p.length / 2)))) + '）');
  return out;
}

/** 文章から数値を拾う。「1億6,000万円」「16,000万円」「0.045」「4.5%」「31.8万円/㎡」など。 */
export function parseNumbers(text) {
  const s = norm(text).replace(/(\d),(?=\d{3})/g, '$1');
  const re = /(\d+(?:\.\d+)?)(億|万)?(?:(\d+(?:\.\d+)?)(万))?(\d+(?:\.\d+)?)?(円|%)?/g;
  const out = [];
  let m;
  while ((m = re.exec(s))) {
    if (!m[0]) { re.lastIndex++; continue; }
    const [raw, n1, u1, n2, , n3, unit] = m;
    let v = Number(n1) * (u1 === '億' ? 1e8 : u1 === '万' ? 1e4 : 1);
    if (n2) v += Number(n2) * 1e4;
    if (n3 && (u1 || n2)) v += Number(n3);
    const scaled = !!(u1 || n2);
    out.push({ raw, value: unit === '%' ? v / 100 : v, plain: Number(n1), money: unit === '円', percent: unit === '%', scaled });
  }
  return out;
}

const close = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

/**
 * 期待値と答案の数値を照合する。
 * spec: { value, unit }  unit は '万円' '円' '万円/㎡' ''（無単位）など。
 * 返り値 status: match / unit-missing（数字は合うが単位がない）/ not-found
 */
export function checkNumber(text, spec) {
  const nums = parseNumbers(text);
  const money = /円/.test(spec.unit || '');
  const factor = /万円/.test(spec.unit || '') ? 1e4 : 1;
  const want = spec.value * factor;
  if (money) {
    if (nums.some(x => x.money && close(x.value, want))) return { status: 'match' };
    if (nums.some(x => !x.money && !x.percent && !x.scaled && close(x.value, spec.value))) return { status: 'unit-missing' };
    return { status: 'not-found' };
  }
  // unit '%'：「2％」でも「r＝2」でも合うものとする
  if (spec.unit === '%') return { status: nums.some(x => x.percent ? close(x.value, spec.value / 100) : (!x.money && close(x.value, spec.value))) ? 'match' : 'not-found' };
  if (nums.some(x => !x.money && !x.percent && close(x.value, want))) return { status: 'match' };
  return { status: 'not-found' };
}

/** 結論が逆、言い過ぎなど「関連語はそろっているが誤りかもしれない」表現を拾う。 */
export function findFlags(text, patterns = []) {
  const s = norm(text);
  return patterns.filter(p => new RegExp(p.re).test(s)).map(p => p.msg);
}

/** 提出できる答案か。骨子（メモ）だけ、空白だけでは提出にしない。 */
export function canSubmit(a) {
  return !!((a.text || '').trim() || (a.strokes && a.strokes.length));
}
export function hasWork(a) {
  return canSubmit(a) || !!(a.outline || '').trim();
}
