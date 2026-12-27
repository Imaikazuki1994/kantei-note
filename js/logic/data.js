// 書き出しと取り込み（統合）。試行ID単位で統合し、同じIDで内容が違う下書きは両方残す。
export const FORMAT = 'kantei-note';
export const SCHEMA = 1;

export function exportAll(state, now) {
  return {
    format: FORMAT, schema: SCHEMA, exportedAt: now.toISOString(), contentVersion: state.contentVersion || null,
    attempts: state.attempts, reviews: state.reviews, cards: state.cards, consults: state.consults, kv: state.kv,
  };
}

export function validateExport(data) {
  if (!data || data.format !== FORMAT) throw new Error('鑑定ノートの書き出しファイルではありません');
  if (data.schema > SCHEMA) throw new Error('このアプリより新しい形式のファイルです');
  for (const k of ['attempts', 'reviews', 'cards', 'consults']) {
    if (!Array.isArray(data[k])) throw new Error(`${k} がありません`);
    for (const r of data[k]) if (!r || typeof r.id !== 'string') throw new Error(`${k} に id のない記録があります`);
  }
  for (const a of data.attempts) if (typeof a.qid !== 'string') throw new Error('問題IDのない答案があります');
}

function hash(s) { let h = 5381; for (const ch of s) h = ((h * 33) ^ ch.codePointAt(0)) >>> 0; return h.toString(36); }
const body = a => JSON.stringify([a.text, a.outline, a.strokes, a.status]);

/**
 * 取り込む内容を決める（保存はしない）。同じファイルを二度取り込んでも増えない。
 * 返り値: { puts: {store: [records]}, summary }
 */
export function planMerge(state, data) {
  validateExport(data);
  const puts = { attempts: [], reviews: [], cards: [], consults: [] };
  const sum = { added: 0, same: 0, keptBoth: 0, cards: 0 };
  const have = new Map(state.attempts.map(a => [a.id, a]));
  const rename = new Map();
  for (const a of data.attempts) {
    const cur = have.get(a.id);
    if (!cur) { puts.attempts.push(a); have.set(a.id, a); sum.added++; continue; }
    if (body(cur) === body(a)) { sum.same++; continue; }
    const altId = `${a.id}~${hash(body(a))}`;       // 競合した下書きは両方残す
    rename.set(a.id, altId);
    if (have.has(altId)) { sum.same++; continue; }
    const copy = { ...a, id: altId, conflictOf: a.id };
    puts.attempts.push(copy); have.set(altId, copy); sum.keptBoth++;
  }
  const fix = r => (rename.has(r.attemptId) ? { ...r, id: r.id.replace(r.attemptId, rename.get(r.attemptId)), attemptId: rename.get(r.attemptId) } : r);
  for (const store of ['reviews', 'consults']) {
    const ids = new Set(state[store].map(r => r.id));
    for (const r0 of data[store]) { const r = fix(r0); if (!ids.has(r.id)) { puts[store].push(r); ids.add(r.id); } }
  }
  const cards = new Map(state.cards.map(c => [c.id, c]));
  for (const c of data.cards) {
    const cur = cards.get(c.id);
    if (!cur || (c.updatedAt || '') > (cur.updatedAt || '')) { puts.cards.push(c); cards.set(c.id, c); sum.cards++; }
  }
  const stars = [...new Set([...(state.kv.stars || []), ...((data.kv && data.kv.stars) || [])])];
  return { puts, stars, summary: sum };
}
