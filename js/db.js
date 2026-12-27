// IndexedDB の薄い包み。答案・描線・判定・復習予定をこのブラウザに保存する。
const NAME = 'kantei-note';
const STORES = ['attempts', 'reviews', 'cards', 'consults'];
let db;

export function open() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in globalThis)) return reject(new Error('このブラウザでは保存領域（IndexedDB）が使えません'));
    const req = indexedDB.open(NAME, 1);
    req.onupgradeneeded = () => {
      for (const s of STORES) req.result.createObjectStore(s, { keyPath: 'id' });
      req.result.createObjectStore('kv', { keyPath: 'key' });
    };
    req.onsuccess = () => { db = req.result; resolve(); };
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error('別のタブで古い版が開いています。そのタブを閉じてください'));
  });
}

export function loadAll() {
  return new Promise((resolve, reject) => {
    const tx = db.transaction([...STORES, 'kv'], 'readonly');
    const out = { kv: {} };
    for (const s of STORES) tx.objectStore(s).getAll().onsuccess = e => { out[s] = e.target.result; };
    tx.objectStore('kv').getAll().onsuccess = e => { for (const r of e.target.result) out.kv[r.key] = r.value; };
    tx.oncomplete = () => resolve(out);
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * 複数の書き込みを1回のトランザクションで行う。途中で失敗すれば全件が取り消される。
 * ops: [{ store, value }]   store が 'kv' のとき value は { key, value }
 */
export function write(ops) {
  return new Promise((resolve, reject) => {
    if (!ops.length) return resolve();
    const tx = db.transaction([...new Set(ops.map(o => o.store))], 'readwrite');
    for (const o of ops) tx.objectStore(o.store).put(o.value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('保存が取り消されました'));
  });
}
