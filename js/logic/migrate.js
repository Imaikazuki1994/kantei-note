// 旧試作（localStorage の kn1）から新しい記録形式への変換。
// 純粋関数だけを置く。保存はしない（呼び出し側が1回のトランザクションで書く）。

export const LEGACY_IDS = [
  'theory-land-01', 'practice-income-01', 'civil-registration-01', 'econ-rent-01',
  'accounting-impairment-01', 'theory-station-01', 'practice-time-01',
];
export const LEGACY_CANVAS = { w: 800, h: 1000 };

/** 文字列を旧形式として読む。壊れていれば ok:false（呼び出し側で隔離する）。 */
export function parseLegacy(raw) {
  if (raw == null || raw === '') return { ok: true, data: null };
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object' || Array.isArray(data)) return { ok: false, error: '旧データがオブジェクトではありません' };
    return { ok: true, data };
  } catch (e) {
    return { ok: false, error: 'JSONとして読めません: ' + e.message };
  }
}

/** 旧形式らしいか（番号キーか last を持つ）。 */
export function looksLegacy(data) {
  if (!data || typeof data !== 'object' || data.format) return false;
  return Object.keys(data).some(k => /^\d+$/.test(k) || k === 'last');
}

function checkEntry(key, e) {
  const bad = m => { throw new Error(`旧番号 ${key}: ${m}`); };
  if (!e || typeof e !== 'object' || Array.isArray(e)) bad('記録の形が不正です');
  if (e.text != null && typeof e.text !== 'string') bad('text が文字列ではありません');
  if (e.outline != null && typeof e.outline !== 'string') bad('outline が文字列ではありません');
  if (e.check != null && !Array.isArray(e.check)) bad('check が配列ではありません');
  if (e.lines != null) {
    if (!Array.isArray(e.lines)) bad('lines が配列ではありません');
    for (const line of e.lines) {
      if (!Array.isArray(line)) bad('描線が配列ではありません');
      for (const p of line) {
        if (!Array.isArray(p) || p.length < 2 || !Number.isFinite(p[0]) || !Number.isFinite(p[1])) bad('描線の座標が不正です');
      }
    }
  }
}

/**
 * 旧データ全体を変換する。既知IDの記録が1件でも壊れていれば例外（全件取消）。
 * 未登録の番号は隔離（quarantine）に回し、失敗にはしない。
 * 生成するIDは決定的なので、二度取り込んでも増えない。
 */
export function convertLegacy(data, importedAt) {
  const out = { attempts: [], reviews: [], cards: [], stars: [], last: null, quarantine: [], report: { found: 0, converted: 0, empty: 0, strokes: 0, map: [] } };
  if (!data) return out;
  for (const key of Object.keys(data)) {
    if (key === 'last') continue;
    const n = /^\d+$/.test(key) ? Number(key) : NaN;
    if (!Number.isInteger(n) || n < 0 || n >= LEGACY_IDS.length) {
      out.quarantine.push({ key, value: data[key], reason: '未登録の旧番号' });
      continue;
    }
    const e = data[key];
    checkEntry(key, e);
    out.report.found++;
    const qid = LEGACY_IDS[n];
    if (e.star) out.stars.push(qid);
    const lines = e.lines || [];
    const hasWork = !!((e.text || '').trim() || (e.outline || '').trim() || lines.length);
    if (!hasWork && !e.done) { out.report.empty++; continue; }
    const id = 'legacy-' + qid;
    const check = [0, 1, 2].map(j => !!(e.check && e.check[j]));
    out.attempts.push({
      id, qid, qver: 1, rootId: id, parentId: null, legacy: true,
      text: e.text || '', outline: e.outline || '',
      strokes: lines.map(l => l.map(p => [p[0] / LEGACY_CANVAS.w, p[1] / LEGACY_CANVAS.h])),
      canvas: { ...LEGACY_CANVAS }, pen: !!e.pen,
      elapsedSec: null, hints: [], confidence: null, focus: null,
      status: e.done ? 'reviewed' : 'draft',
      createdAt: null, updatedAt: null, submittedAt: null, importedAt,
    });
    out.report.converted++;
    out.report.strokes += lines.length;
    out.report.map.push({ old: n, qid, strokes: lines.length, chars: (e.text || '').length });
    if (e.done) {
      check.forEach((ok, j) => {
        const cid = 'c' + (j + 1);
        out.reviews.push({ id: `${id}:${cid}:self`, attemptId: id, qid, cid, judge: 'self', verdict: ok ? 'ok' : 'unchecked', reason: '旧版の自己確認から移行', legacy: true, at: null });
        // 旧版のチェックは「資料なし再現」ではないので、全観点を復習対象に置く。
        out.cards.push({ id: `${qid}#${cid}`, qid, cid, stage: 0, successes: 0, state: 'active', due: importedAt.slice(0, 10), lastVerdict: ok ? 'ok' : 'unchecked', lastAttemptId: id, updatedAt: importedAt });
      });
    }
  }
  if (Number.isInteger(data.last) && data.last >= 0 && data.last < LEGACY_IDS.length) out.last = LEGACY_IDS[data.last];
  return out;
}
