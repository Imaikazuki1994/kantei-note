// 教材。問題は固定IDで管理する（並べ替え・挿入をしても答案との対応は変わらない）。
// 設問を直したら、その問題の version を上げる。
import * as G1 from './content/kijun1.js';
import * as G2 from './content/kijun2.js';
import * as G3 from './content/kijun3.js';
import * as G4 from './content/minpo1.js';
import * as G5 from './content/keizai1.js';
import * as G6 from './content/kaikei1.js';
import * as G7 from './content/ryui1.js';
import * as G8 from './content/shoken1.js';
import * as G9 from './content/gyosei1.js';
import * as G10 from './content/kaikei2.js';
import * as G11 from './content/gyosei2.js';
import * as G12 from './content/gyosei3.js';
import * as G13 from './content/kaikei3.js';
import * as G14 from './content/kakomon1.js';
const GEN = [G1, G2, G3, G8, G7, G14, G4, G5, G6, G10, G13, G9, G11, G12];

export const CONTENT_VERSION = '2026-12-29.3';

export const SUBJECTS = ['鑑定理論（論文）', '鑑定理論（演習）', '民法', '経済学', '会計学', '行政法規（短答）'];

export const FORMATS = {
  verbatim: '原文の再現', recall: '想起', outline: '骨子', paragraph: '部分答案', apply: '応用', calc: '計算',
};

// status: checked = 一次資料の文言と照合済み ／ unchecked = 未照合
export const SOURCES = {
  kijun: {
    title: '不動産鑑定評価基準', publisher: '国土交通省', version: '平成26年5月1日一部改正',
    url: 'https://www.mlit.go.jp/common/001204083.pdf', checkedAt: '2026-12-27', status: 'checked',
    note: '国土交通省サイト掲載版と手元の資料が同じ版であることを確認。受験年の出題基準日（前年9月1日が通例）での改正の有無は、受験案内で要確認。',
  },
  ryui: {
    title: '不動産鑑定評価基準運用上の留意事項', publisher: '国土交通省', version: '平成26年5月1日一部改正',
    url: 'https://www.mlit.go.jp/common/001204077.pdf', checkedAt: '2026-12-27', status: 'checked', note: '',
  },
  minpo: {
    title: '民法', publisher: 'e-Gov法令検索（デジタル庁）', version: '明治29年法律第89号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/129AC0000000089', checkedAt: '2026-12-27', status: 'checked',
    note: '条文は e-Gov 法令API から取得した本文をそのまま切り出している。試験で適用される法令の基準日は受験案内で要確認。事例問題の答案例は条文に沿った独自作成で、判例の文言は引用していない。',
  },
  shakka: {
    title: '借地借家法', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成3年法律第90号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/403AC0000000090', checkedAt: '2026-12-27', status: 'checked', note: '',
  },
  toshikei: {
    title: '都市計画法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和43年法律第100号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/343AC0000000100', checkedAt: '2026-12-28', status: 'checked',
    note: '法律の条文だけを取得している。政令・省令で決まる数値（開発許可の面積など）は扱っていない。○×問題は独自作成。',
  },
  kenchiku: {
    title: '建築基準法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和25年法律第201号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/325AC0000000201', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  kokudo: {
    title: '国土利用計画法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和49年法律第92号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/349AC1000000092', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  kukaku: {
    title: '土地区画整理法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和29年法律第119号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/329AC0000000119', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  nochi: {
    title: '農地法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和27年法律第229号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/327AC0000000229', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  kanteiho: {
    title: '不動産の鑑定評価に関する法律', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和38年法律第152号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/338AC0000000152', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  chikakoji: {
    title: '地価公示法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和44年法律第49号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/344AC0000000049', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  tochikihon: {
    title: '土地基本法', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成元年法律第84号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/401AC0000000084', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  kaishaho: {
    title: '会社法', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成17年法律第86号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/417AC0000000086', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  keisankisoku: {
    title: '会社計算規則', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成18年法務省令第13号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/418M60000010013', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  genson: {
    title: '固定資産の減損に係る会計基準', publisher: '金融庁（企業会計審議会）', version: '平成14年8月9日',
    url: 'https://www.fsa.go.jp/news/newsj/14/singi/f-20020809-1/f-20020809c.pdf', checkedAt: '2026-12-28', status: 'checked',
    note: '公表当時の本文。その後の改正で変わった箇所は出題していない。',
  },
  kenkyu: {
    title: '研究開発費等に係る会計基準', publisher: '金融庁（企業会計審議会）', version: '平成10年3月13日',
    url: 'https://www.fsa.go.jp/p_mof/singikai/kaikei/tosin/1a909e2.htm', checkedAt: '2026-12-28', status: 'checked',
    note: '公表当時の本文。その後の改正で変わった箇所は出題していない。',
  },
  zeikoka: {
    title: '税効果会計に係る会計基準', publisher: '金融庁（企業会計審議会）', version: '平成10年10月30日',
    url: 'https://www.fsa.go.jp/p_mof/singikai/kaikei/tosin/1a918b.htm', checkedAt: '2026-12-28', status: 'checked',
    note: '公表当時の本文。その後の改正で変わった箇所は出題していない。表示区分は平成30年の改正（企業会計基準第28号）で変わっている。',
  },
  gaika: {
    title: '外貨建取引等会計処理基準', publisher: '金融庁（企業会計審議会）', version: '平成11年10月22日改訂',
    url: 'https://www.fsa.go.jp/p_mof/singikai/kaikei/tosin/1a924c.htm', checkedAt: '2026-12-28', status: 'checked',
    note: '公表当時の本文。その後の改正で変わった箇所は出題していない。',
  },
  cf: {
    title: '連結キャッシュ・フロー計算書等の作成基準', publisher: '金融庁（企業会計審議会）', version: '平成10年3月13日',
    url: 'https://www.fsa.go.jp/p_mof/singikai/kaikei/tosin/1a909b2.htm', checkedAt: '2026-12-28', status: 'checked',
    note: '公表当時の本文。その後の改正で変わった箇所は出題していない。',
  },
  'asbj-tana': {
    title: '棚卸資産の評価に関する会計基準（企業会計基準第9号）', publisher: '企業会計基準委員会（ASBJ）', version: '取得日時点の最終改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/20200331_03.pdf', checkedAt: '2026-12-28', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  'asbj-aro': {
    title: '資産除去債務に関する会計基準（企業会計基準第18号）', publisher: '企業会計基準委員会（ASBJ）', version: '取得日時点の最終改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/aro.pdf', checkedAt: '2026-12-28', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  'asbj-junshisan': {
    title: '貸借対照表の純資産の部の表示に関する会計基準（企業会計基準第5号）', publisher: '企業会計基準委員会（ASBJ）', version: '取得日時点の最終改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/zeikouka20221028_08.pdf', checkedAt: '2026-12-28', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  'asbj-shueki': {
    title: '収益認識に関する会計基準（企業会計基準第29号）', publisher: '企業会計基準委員会（ASBJ）', version: '取得日時点の最終改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/denshikirokuiten20220826_03.pdf', checkedAt: '2026-12-28', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  'asbj-kinyu': {
    title: '金融商品に関する会計基準（企業会計基準第10号）', publisher: '企業会計基準委員会（ASBJ）', version: '取得日時点の最終改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/zeikouka20221028_10.pdf', checkedAt: '2026-12-28', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  'asbj-gainen': {
    title: '討議資料「財務会計の概念フレームワーク」', publisher: '企業会計基準委員会（ASBJ）', version: '平成18年12月',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/begriff_20061228.pdf', checkedAt: '2026-12-28', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  kubun: {
    title: '建物の区分所有等に関する法律', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和37年法律第69号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/337AC0000000069', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  shuyo: {
    title: '土地収用法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和26年法律第219号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/326AC0100000219', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  saikaihatsu: {
    title: '都市再開発法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和44年法律第38号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/344AC0000000038', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  morido: {
    title: '宅地造成及び特定盛土等規制法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和36年法律第191号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/336AC0000000191', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  dojo: {
    title: '土壌汚染対策法', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成14年法律第53号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/414AC0000000053', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  toki: {
    title: '不動産登記法', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成16年法律第123号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/416AC0000000123', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  takken: {
    title: '宅地建物取引業法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和27年法律第176号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/327AC1000000176', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  keikan: {
    title: '景観法', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成16年法律第110号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/416AC0000000110', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  seisan: {
    title: '生産緑地法', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和49年法律第68号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/349AC0000000068', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  koukaku: {
    title: '公有地の拡大の推進に関する法律', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和47年法律第66号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/347AC0000000066', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  futoku: {
    title: '不動産特定共同事業法', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成6年法律第77号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/406AC0000000077', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  toshin: {
    title: '投資信託及び投資法人に関する法律', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和26年法律第198号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/326AC0100000198', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  ryudoka: {
    title: '資産の流動化に関する法律', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成10年法律第105号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/410AC0000000105', checkedAt: '2026-12-28', status: 'checked',
    note: '',
  },
  'asbj-gensoku': {
    title: '企業会計原則・同注解', publisher: '企業会計基準委員会（ASBJ）', version: '昭和57年4月20日最終改正（ASBJ 会計基準検索システム掲載）',
    url: 'https://www.asb-j.jp/jp/accounting_standards_system/details.html?topics_id=81', checkedAt: '2026-12-29', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  'asbj-chintai': {
    title: '賃貸等不動産の時価等の開示に関する会計基準（企業会計基準第20号）', publisher: '企業会計基準委員会（ASBJ）', version: '取得日時点の最終改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/20190704_13.pdf', checkedAt: '2026-12-29', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  'asbj-chintai-shishin': {
    title: '賃貸等不動産の時価等の開示に関する会計基準の適用指針（企業会計基準適用指針第23号）', publisher: '企業会計基準委員会（ASBJ）', version: '取得日時点の最終改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/fudosan-kaiji_2.pdf', checkedAt: '2026-12-29', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  'asbj-jikokabu': {
    title: '自己株式及び準備金の額の減少等に関する会計基準（企業会計基準第1号）', publisher: '企業会計基準委員会（ASBJ）', version: '取得日時点の最終改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/kansoka_2015_1-1.pdf', checkedAt: '2026-12-29', status: 'checked',
    note: '本文は転載していない。設問の照合と出典の表示にだけ使っている。',
  },
  toshikeirei: {
    title: '都市計画法施行令', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和44年政令第158号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/344CO0000000158', checkedAt: '2026-12-29', status: 'checked',
    note: '',
  },
  kenchikurei: {
    title: '建築基準法施行令', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和25年政令第338号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/325CO0000000338', checkedAt: '2026-12-29', status: 'checked',
    note: '',
  },
  moridorei: {
    title: '宅地造成及び特定盛土等規制法施行令', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和37年政令第16号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/337CO0000000016', checkedAt: '2026-12-29', status: 'checked',
    note: '',
  },
  koukakurei: {
    title: '公有地の拡大の推進に関する法律施行令', publisher: 'e-Gov法令検索（デジタル庁）', version: '昭和47年政令第284号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/347CO0000000284', checkedAt: '2026-12-29', status: 'checked',
    note: '',
  },
  dojokisoku: {
    title: '土壌汚染対策法施行規則', publisher: 'e-Gov法令検索（デジタル庁）', version: '平成14年環境省令第29号（取得日時点の現行条文）',
    url: 'https://laws.e-gov.go.jp/law/414M60001000029', checkedAt: '2026-12-29', status: 'checked',
    note: '',
  },
  'asbj-lease13': {
    title: 'リース取引に関する会計基準（企業会計基準第13号）', publisher: '企業会計基準委員会（ASBJ）', version: '平成19年3月30日改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/Lease_55.pdf', checkedAt: '2026-12-29', status: 'checked',
    note: '本文は転載していない。照合と出典の表示にだけ使っている。第34号の適用により終了する。',
  },
  'asbj-lease13-shishin': {
    title: 'リース取引に関する会計基準の適用指針（企業会計基準適用指針第16号）', publisher: '企業会計基準委員会（ASBJ）', version: '取得日時点の最終改正',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/shihanki-s_9.pdf', checkedAt: '2026-12-29', status: 'checked',
    note: '本文は転載していない。照合と出典の表示にだけ使っている。',
  },
  'asbj-lease34': {
    title: 'リースに関する会計基準（企業会計基準第34号）', publisher: '企業会計基準委員会（ASBJ）', version: '2024年9月13日',
    url: 'https://www.asb-j.jp/jp/wp-content/uploads/sites/4/lease_20240913_02.pdf', checkedAt: '2026-12-29', status: 'checked',
    note: '本文は転載していない。2027年4月1日以後開始する事業年度から適用（2025年4月1日以後開始する事業年度から早期適用可）。',
  },
  r7shushi: {
    title: '令和7年不動産鑑定士試験 論文式試験 出題の趣旨', publisher: '国土交通省', version: '令和7年',
    url: 'https://www.mlit.go.jp/totikensangyo/kanteishi/content/001965381.pdf', checkedAt: '2026-12-27', status: 'checked',
    note: '鑑定理論・問題1が見込地（定義、同一需給圏、変動・予測の原則、最有効使用）。単元「見込地」「変動の原則・予測の原則」「最有効使用」はこの範囲に合わせた。設問は独自に作り直しており、過去問の転載ではない。',
  },
};

const EX = {
  def: { sourceId: 'kijun', where: '総論第2章第1節（土地の種別）', text: '見込地とは、宅地地域、農地地域、林地地域等の相互間において、ある種別の地域から他の種別の地域へと転換しつつある地域のうちにある土地をいい、宅地見込地、農地見込地等に分けられる。' },
  ikou: { sourceId: 'kijun', where: '総論第2章第1節（土地の種別）', text: '移行地とは、宅地地域、農地地域等のうちにあって、細分されたある種別の地域から他の種別の地域へと移行しつつある地域のうちにある土地をいう。' },
  kobetsu: { sourceId: 'kijun', where: '総論第3章第3節（土地に関する個別的要因・見込地及び移行地）', text: '見込地及び移行地については、転換し、又は移行すると見込まれる転換後又は移行後の種別の地域内の土地の個別的要因をより重視すべきであるが、転換又は移行の程度の低い場合においては、転換前又は移行前の種別の地域内の土地の個別的要因をより重視すべきである。' },
  jukyu: { sourceId: 'kijun', where: '総論第6章第1節（同一需給圏の判定・見込地）', text: '同一需給圏は、一般に当該土地が転換すると見込まれる土地の種別の同一需給圏と一致する傾向がある。ただし、熟成度の低い場合には、転換前の土地の種別の同一需給圏と同一のものとなる傾向がある。' },
  saiyuko: { sourceId: 'kijun', where: '総論第6章第2節（最有効使用の判定上の留意点）', text: '価格形成要因は常に変動の過程にあることを踏まえ、特に価格形成に影響を与える地域要因の変動が客観的に予測される場合には、当該変動に伴い対象不動産の使用方法が変化する可能性があることを勘案して最有効使用を判定すること。' },
  takuchi: { sourceId: 'kijun', where: '各論第1章第1節（宅地見込地）', text: '特に都市の外延的発展を促進する要因の近隣地域に及ぼす影響度及び次に掲げる事項を総合的に勘案するものとする。１．当該宅地見込地の宅地化を助長し、又は阻害している行政上の措置又は規制　２．付近における公共施設及び公益的施設の整備の動向　３．付近における住宅、店舗、工場等の建設の動向　４．造成の難易及びその必要の程度　５．造成後における宅地としての有効利用度' },
  ryui: { sourceId: 'ryui', where: '総論第6章関係（地域分析）', text: '見込地及び移行地については、特に周辺地域の地域要因の変化の推移、動向がそれらの土地の変化の動向予測に当たって有効な資料となるものである。' },
};

const MIKOMI_FLAGS = [
  { re: '(必ず|当然に|直ちに)(宅地)?見込地', msg: '「必ず・当然に見込地」と言い切っていませんか。周辺の開発だけでは、対象地を含む地域の転換までは分かりません。' },
  { re: '(地域の)?転換は(不要|関係ない|問わない)', msg: '「地域の転換は不要」は定義と逆です。見込地は地域の種別の転換から捉えます。' },
  { re: '一筆(だけ|のみ)?の(利用|用途)(の)?(変更|転換)(があれば|で足りる)', msg: '一筆の利用変更と、地域の種別の転換は別のものです。' },
];
const UNIT = { unit: 'theory-mikomichi', unitTitle: '見込地', subject: 0, flags: MIKOMI_FLAGS };

const mikomichi = [
  {
    ...UNIT, id: 'theory-mikomichi-def', version: 1, format: 'verbatim', minutes: 3, title: '見込地の定義（基準の文言）',
    prompt: '見込地の定義を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '定義を基準の言葉で再現できる。「転換しつつある地域」「のうちにある土地」が落ちない。',
    hint: '「何と何の相互間で」「どうなりつつある地域の」「どこにある土地か」の順。',
    verbatim: { text: EX.def.text, cloze: ['相互間', '他の種別の地域へと転換しつつある地域', 'のうちにある土地', '宅地見込地、農地見込地'] },
    criteria: [{ id: 'c1', name: '定義を基準の文言で再現', kind: 'verbatim', ok: '地域の種別の相互間／転換しつつある地域／そのうちにある土地、の3点が原文どおり', ask: '「転換が見込まれる土地」と書くと、基準の定義とどこが違うか。' }],
    model: EX.def.text, sourceIds: ['kijun'], excerpts: [EX.def], review: 'checked',
  },
  {
    ...UNIT, id: 'theory-mikomichi-recall', version: 1, format: 'recall', minutes: 1, title: '見込地 ― 何が変わり、どの範囲で見るか',
    prompt: '農地の近くで宅地分譲が始まった。この農地が見込地かどうかを考えるとき、①何が変わるのか ②どの範囲で見るのか を、それぞれ一行で答えなさい。',
    goal: '見込地を「一筆の利用」ではなく「地域の種別の転換」で捉えられる。',
    hint: '土地の種別は、何に応じて分類される区分だったか。',
    criteria: [
      { id: 'c1', name: '変わるのは地域の種別', ok: '農地地域から宅地地域へ、という地域の種別の転換だと示す', ask: '一筆だけ駐車場に変わった場合とどう違うか。' },
      { id: 'c2', name: '対象地を含む地域で見る', ok: '隣の分譲地ではなく、対象地を含む地域が転換しつつあるかで見ると示す', ask: '分譲地と対象地の間に規制の境界があっても同じ判断か。' },
    ],
    model: '①変わるのは個々の土地の利用ではなく、農地地域から宅地地域へという地域の種別である。②近くの分譲地ではなく、対象農地を含む地域が転換しつつあるかどうかで見る。',
    sourceIds: ['kijun'], excerpts: [EX.def], review: 'self-drafted',
  },
  {
    ...UNIT, id: 'theory-mikomichi-outline', version: 1, format: 'outline', minutes: 3, title: '見込地の判断 ― 答案の骨子',
    prompt: '農地の近くで宅地分譲が始まった。対象農地を宅地見込地と判断する前に何を調べるか。見込地の意義に触れながら述べよ。\n\nこの設問の答案の見出しを3つ立て、各見出しに根拠（基準のどの考え方か）を一言ずつ添えなさい。',
    goal: '定義 → 当てはめ → 調査事項、の順で答案の柱を立てられる。',
    hint: '「意義に触れながら」＝定義が最初の柱。「何を調べるか」＝調査事項と、それを調べる理由。',
    criteria: [
      { id: 'c1', name: '見込地の意義（定義）の柱がある', ok: '地域の種別の転換から捉える定義が最初にある', ask: '定義を後回しにすると、当てはめの基準がどうなるか。' },
      { id: 'c2', name: '対象地との関係（当てはめ）の柱がある', ok: '周辺の事実が対象地を含む地域にも及ぶかを分けて検討する柱がある', ask: '分譲の事実は、どの地域についての事実か。' },
      { id: 'c3', name: '調査事項と理由が対応している', ok: '規制、公共施設、建設の動向、造成の難易など、調べる事項と理由が対になっている', ask: 'その資料のどこを見れば結論が変わるか。' },
    ],
    model: '1 見込地の意義 ― 地域の種別の相互間で転換しつつある地域のうちにある土地（土地の種別は地域の種別に応じる）。\n2 周辺の事実と対象地の関係 ― 分譲は周辺地域の事実。対象農地を含む地域に転換が及ぶかは別に判断（周辺地域の地域要因の推移・動向は予測の資料）。\n3 調べる事項 ― 宅地化を助長・阻害する規制、公共施設等の整備、付近の建設の動向、造成の難易、造成後の有効利用度。熟成度の高低で重視する要因が変わる。',
    sourceIds: ['kijun', 'ryui'], excerpts: [EX.def, EX.takuchi, EX.ryui], review: 'self-drafted',
  },
  {
    ...UNIT, id: 'theory-mikomichi-para', version: 1, format: 'paragraph', minutes: 5, title: '見込地の判断 ― 一段落を書く',
    prompt: '農地の近くで宅地分譲が始まった。対象農地を宅地見込地と判断する前に何を調べるか。見込地の意義に触れながら述べよ。',
    goal: '定義・当てはめ・調査事項を、資料を見ずに一段落でつなげられる。',
    hint: '①定義 ②近くの分譲＝周辺の事実にすぎない ③だから何を調べるか、の3文で足りる。',
    criteria: [
      { id: 'c1', name: '定義', ok: '地域の種別相互間の転換（転換しつつある地域のうちにある土地）が示されている', ask: '一筆だけの利用変更とどう違うか。' },
      { id: 'c2', name: '当てはめ', ok: '隣接地の事実が、対象地を含む地域にも及ぶかを区別している', ask: '道路や規制の境界があっても同じ判断か。' },
      { id: 'c3', name: '判断材料', ok: '具体的な調査事項と、それを調べる理由が対応している（すべての列挙は不要）', ask: 'その資料のどこを見れば結論が変わるか。' },
    ],
    model: '見込地とは、宅地地域、農地地域、林地地域等の相互間において、ある種別の地域から他の種別の地域へと転換しつつある地域のうちにある土地をいう。近くで分譲が始まったことは周辺地域の事実であり、それだけでは対象農地を含む地域が宅地地域へ転換しつつあるかは分からない。そこで、宅地化を助長し又は阻害している行政上の規制、付近の公共施設の整備や住宅等の建設の動向、造成の難易を調べ、転換が対象地を含む地域に及んでいるか、及んでいるならその熟成度はどの程度かを判断する。',
    sourceIds: ['kijun', 'ryui'], excerpts: [EX.def, EX.takuchi, EX.ryui], review: 'self-drafted',
  },
  {
    ...UNIT, id: 'theory-mikomichi-apply', version: 1, format: 'apply', minutes: 5, title: '見込地の判断 ― 条件が変わったら',
    prompt: '前問の事例に条件を加える。「近くの分譲地と対象農地の間に、開発規制の境界（市街化区域と市街化調整区域の境）がある」。分譲が始まった事実から導いた結論を、そのまま対象農地に使えるか。理由とともに述べよ。',
    goal: '覚えた結論を当てはめ直せる。事実が変わると判断がどう動くかを説明できる。',
    hint: '転換しつつある「地域」の範囲はどこまでか。熟成度が低いとき、基準は何を重視せよと言っているか。',
    criteria: [
      { id: 'c1', name: 'そのままは使えないという結論と理由', ok: '分譲地と対象地は別の地域に属し得るので、周辺の事実を直ちに対象地に及ぼせないと述べる', ask: '境界がなかった場合と、どの事実が違うのか。' },
      { id: 'c2', name: '地域の範囲の見直し', ok: '規制の境界を踏まえ、対象地を含む地域が転換しつつあるかを改めて判断すると述べる', ask: '規制が見直される見込みが客観的にある場合はどうか。' },
      { id: 'c3', name: '熟成度と重視する要因', ok: '転換の程度が低ければ転換前（農地）の種別の要因・同一需給圏を重視する、という基準の考え方に結びつける', ask: '熟成度が高いと判断した場合、何が変わるか。' },
    ],
    model: 'そのままは使えない。見込地は転換しつつある地域のうちにある土地であり、分譲が進む地域と対象農地を含む地域の間に開発規制の境界があるなら、両者は別の地域に属し得るからである。対象農地の側では宅地化が規制により阻害されており、転換が及んでいるとは直ちにいえない。規制の内容と見直しの動向、公共施設の整備の動向を調べ、なお転換の程度が低いと認められるときは、転換前の種別である農地としての個別的要因や同一需給圏を重視して判断する。',
    sourceIds: ['kijun'], excerpts: [EX.def, EX.kobetsu, EX.jukyu, EX.takuchi], review: 'self-drafted',
  },
  {
    ...UNIT, id: 'theory-mikomichi-jukyu', version: 1, format: 'verbatim', minutes: 3, title: '見込地の同一需給圏（基準の文言）',
    prompt: '見込地の同一需給圏の判定に当たって留意すべき事項を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '原則（転換後の種別）と、ただし書（熟成度の低い場合）を対で再現できる。',
    hint: '原則は「転換すると見込まれる土地の種別」。ただし書は「熟成度」。',
    verbatim: { text: EX.jukyu.text, cloze: ['転換すると見込まれる土地の種別', '一致する傾向', '熟成度の低い場合', '転換前の土地の種別'] },
    criteria: [{ id: 'c1', name: '原則とただし書を基準の文言で再現', kind: 'verbatim', ok: '転換後の種別の同一需給圏と一致／熟成度が低ければ転換前の種別、の両方がある', ask: '「熟成度」とは何の程度を指すか。' }],
    model: EX.jukyu.text, sourceIds: ['kijun', 'r7shushi'], excerpts: [EX.jukyu], review: 'checked',
  },
  {
    ...UNIT, id: 'theory-mikomichi-kobetsu', version: 1, format: 'verbatim', minutes: 3, title: '見込地の個別的要因（基準の文言）',
    prompt: '見込地及び移行地の個別的要因について、どの種別の地域内の土地の個別的要因を重視すべきか。不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '転換後を重視する原則と、転換の程度が低い場合の例外を再現できる。',
    hint: '同一需給圏と同じ構造。「転換後をより重視」←→「程度の低い場合は転換前をより重視」。',
    verbatim: { text: EX.kobetsu.text, cloze: ['転換後又は移行後の種別の地域内の土地の個別的要因', 'より重視すべき', '転換又は移行の程度の低い場合', '転換前又は移行前'] },
    criteria: [{ id: 'c1', name: '原則と例外を基準の文言で再現', kind: 'verbatim', ok: '転換後・移行後を重視／程度が低ければ転換前・移行前、の両方がある', ask: '同一需給圏の規定では「程度の低い場合」に当たる語は何だったか。' }],
    model: EX.kobetsu.text, sourceIds: ['kijun'], excerpts: [EX.kobetsu], review: 'checked',
  },
  {
    ...UNIT, id: 'theory-mikomichi-ikouchi', version: 1, format: 'recall', minutes: 3, title: '見込地と移行地の違い',
    prompt: '見込地と移行地の違いを、それぞれ例を一つ挙げて説明しなさい。',
    goal: '似た概念を取り違えない。「種別の相互間の転換」と「細分された種別への移行」を区別できる。',
    hint: '宅地・農地・林地という大きな区分をまたぐか、宅地地域などの中の細分（住宅・商業・工業）の間か。',
    criteria: [
      { id: 'c1', name: '見込地＝種別の相互間の転換', ok: '宅地地域・農地地域・林地地域等の相互間の転換だと示す', ask: '農地が宅地になりつつある地域の土地は、どちらか。' },
      { id: 'c2', name: '移行地＝細分された種別の間の移行', ok: '宅地地域・農地地域等のうちで、細分された種別の地域から他へ移行しつつある地域の土地だと示す', ask: '住宅地域が商業地域へ変わりつつある地域の土地は、どちらか。' },
      { id: 'c3', name: '例が定義に合っている', ok: '見込地の例は大区分をまたぎ、移行地の例は同じ大区分の中にある', ask: '工場跡地のマンション化が進む地域の土地はどちらに当たるか。' },
    ],
    model: '見込地は、宅地地域、農地地域、林地地域等の相互間において、ある種別の地域から他の種別の地域へと転換しつつある地域のうちにある土地であり、例えば農地地域から宅地地域へ転換しつつある地域内の土地（宅地見込地）がこれに当たる。移行地は、宅地地域、農地地域等のうちにあって、細分されたある種別の地域から他の種別の地域へと移行しつつある地域のうちにある土地であり、例えば住宅地域から商業地域へ移行しつつある地域内の土地がこれに当たる。',
    sourceIds: ['kijun'], excerpts: [EX.def, EX.ikou], review: 'self-drafted',
  },
];

// ── 単元「変動の原則・予測の原則」「最有効使用」──
// 令和7年 論文・問題1（見込地）の後半で問われた範囲。短答でも基準の文言がそのまま問われる。
const K4 = '総論第4章（不動産の価格に関する諸原則）';
const K62 = '総論第6章第2節（個別分析）';
Object.assign(EX, {
  hendo: { sourceId: 'kijun', where: K4 + ' Ⅱ 変動の原則', text: '一般に財の価格は、その価格を形成する要因の変化に伴って変動する。不動産の価格も多数の価格形成要因の相互因果関係の組合せの流れである変動の過程において形成されるものである。したがって、不動産の鑑定評価に当たっては、価格形成要因が常に変動の過程にあることを認識して、各要因間の相互因果関係を動的に把握すべきである。' },
  hendo2: { sourceId: 'kijun', where: K4 + ' Ⅱ 変動の原則', text: '特に、不動産の最有効使用（Ⅳ参照）を判定するためには、この変動の過程を分析することが必要である。' },
  yosoku: { sourceId: 'kijun', where: K4 + ' ⅩⅠ 予測の原則', text: '財の価格は、その財の将来の収益性等についての予測を反映して定まる。不動産の価格も、価格形成要因の変動についての市場参加者による予測によって左右される。' },
  gaizen: { sourceId: 'ryui', where: '総論第6章関係（地域要因が変動する予測を前提とした最有効使用の判定）', text: '地域要因の変動の予測に当たっては、予測の限界を踏まえ、鑑定評価を行う時点で一般的に収集可能かつ信頼できる情報に基づき、当該変動の時期及び具体的内容についての実現の蓋然性が高いことが認められなければならない。' },
  chiikihendo: { sourceId: 'kijun', where: '総論第6章第1節（地域分析の意義）', text: '不動産の属する地域は固定的なものではなく、地域の特性を形成する地域要因も常に変動するものであることから、地域分析に当たっては、対象不動産に係る市場の特性の把握の結果を踏まえて地域要因及び標準的使用の現状と将来の動向とをあわせて分析し、標準的使用を判定しなければならない。' },
  gensoku: { sourceId: 'kijun', where: K4 + ' Ⅳ 最有効使用の原則', text: '不動産の価格は、その不動産の効用が最高度に発揮される可能性に最も富む使用（以下「最有効使用」という。）を前提として把握される価格を標準として形成される。この場合の最有効使用は、現実の社会経済情勢の下で客観的にみて、良識と通常の使用能力を持つ人による合理的かつ合法的な最高最善の使用方法に基づくものである。' },
  genjitsu: { sourceId: 'kijun', where: K4 + ' Ⅳ 最有効使用の原則', text: 'ある不動産についての現実の使用方法は、必ずしも最有効使用に基づいているものではなく、不合理な又は個人的な事情による使用方法のために、当該不動産が十分な効用を発揮していない場合があることに留意すべきである。' },
  kobetsubunseki: { sourceId: 'kijun', where: K62 + ' Ⅰ 個別分析の意義', text: '不動産の価格は、その不動産の最有効使用を前提として把握される価格を標準として形成されるものであるから、不動産の鑑定評価に当たっては、対象不動産の最有効使用を判定する必要がある。個別分析とは、対象不動産の個別的要因が対象不動産の利用形態と価格形成についてどのような影響力を持っているかを分析してその最有効使用を判定することをいう。' },
  ryui123: { sourceId: 'kijun', where: K62 + ' 最有効使用の判定上の留意点(1)〜(3)', text: '（１）良識と通常の使用能力を持つ人が採用するであろうと考えられる使用方法であること。（２）使用収益が将来相当の期間にわたって持続し得る使用方法であること。（３）効用を十分に発揮し得る時点が予測し得ない将来でないこと。' },
  ryui4: { sourceId: 'kijun', where: K62 + ' 最有効使用の判定上の留意点(4)', text: '個々の不動産の最有効使用は、一般に近隣地域の地域の特性の制約下にあるので、個別分析に当たっては、特に近隣地域に存する不動産の標準的使用との相互関係を明らかにし判定することが必要であるが、対象不動産の位置、規模、環境等によっては、標準的使用の用途と異なる用途の可能性が考えられるので、こうした場合には、それぞれの用途に対応した個別的要因の分析を行った上で最有効使用を判定すること。' },
  hyojun: { sourceId: 'kijun', where: '総論第6章第1節（地域分析の意義）', text: '近隣地域の特性は、通常、その地域に属する不動産の一般的な標準的使用に具体的に現れるが、この標準的使用は、利用形態からみた地域相互間の相対的位置関係及び価格形成を明らかにする手掛りとなるとともに、その地域に属する不動産のそれぞれについての最有効使用を判定する有力な標準となるものである。' },
  ryui6: { sourceId: 'kijun', where: K62 + ' 最有効使用の判定上の留意点(6)', text: '現実の建物の用途等が更地としての最有効使用に一致していない場合には、更地としての最有効使用を実現するために要する費用等を勘案する必要があるため、建物及びその敷地と更地の最有効使用の内容が必ずしも一致するものではないこと。' },
  ryui7: { sourceId: 'kijun', where: K62 + ' 最有効使用の判定上の留意点(7)', text: '現実の建物の用途等を継続する場合の経済価値と建物の取壊しや用途変更等を行う場合のそれらに要する費用等を適切に勘案した経済価値を十分比較考量すること。' },
  torikowashi: { sourceId: 'ryui', where: '総論第6章関係（建物及びその敷地の最有効使用の判定）', text: 'ア 物理的、法的にみた当該建物の取壊し、用途変更等の実現可能性 イ 建物の取壊し、用途変更等を行った後における対象不動産の競争力の程度等を踏まえた収益の変動予測の不確実性及び取壊し、用途変更に要する期間中の逸失利益の程度' },
});

const HENDO_FLAGS = [
  { re: '(鑑定士|鑑定評価の主体|評価主体)(自身)?(による|の)予測によって左右', msg: '予測の原則の主語を確かめてください。基準は「市場参加者による予測」です。' },
  { re: '(公表|発表|構想)(された|がある)(以上|のだから|ので)、?(当然|必ず|直ちに)', msg: '公表や構想があるだけで結論を出していませんか。変動の時期と具体的内容について、実現の蓋然性が高いことが必要です。' },
  { re: '(価格形成)?要因(は|を)(固定的|静的|一定)(に|なものとして)?(把握|捉え|とらえ)', msg: '基準は、価格形成要因を「動的に把握すべき」としています。' },
];
const HU = { unit: 'theory-hendo-yosoku', unitTitle: '変動の原則・予測の原則', subject: 0, flags: HENDO_FLAGS };

const hendoYosoku = [
  {
    ...HU, id: 'theory-hendo-def', version: 1, format: 'verbatim', minutes: 5, title: '変動の原則（基準の文言）',
    prompt: '変動の原則について、不動産鑑定評価基準の文言に沿って書きなさい（最有効使用との関係を述べる最後の一文は除く）。',
    goal: '「一般に財の価格は」→「不動産の価格も」→「したがって」の3文の流れで再現できる。「動的に把握」が落ちない。',
    hint: '①財一般：何の変化に伴って変動するか ②不動産：何の「流れ」である変動の過程か ③したがって：何を認識し、どう把握すべきか。',
    verbatim: { text: EX.hendo.text, cloze: ['その価格を形成する要因の変化に伴って', '相互因果関係の組合せの流れである変動の過程', '常に変動の過程にあることを認識して', '動的に把握すべき'] },
    criteria: [{ id: 'c1', name: '3文を基準の文言で再現', kind: 'verbatim', ok: '要因の変化に伴う変動／相互因果関係の組合せの流れである変動の過程／動的に把握、の3点が原文どおり', ask: '「動的に把握する」とは、価格時点の要因だけを見ることとどう違うか。' }],
    model: EX.hendo.text, sourceIds: ['kijun'], excerpts: [EX.hendo, EX.hendo2], review: 'checked',
  },
  {
    ...HU, id: 'theory-yosoku-def', version: 1, format: 'verbatim', minutes: 3, title: '予測の原則（基準の文言）',
    prompt: '予測の原則について、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '2文を再現できる。「市場参加者による予測」「左右される」が落ちない。',
    hint: '①財一般：将来の何についての予測を反映するか ②不動産：何の変動についての、誰による予測か。',
    verbatim: { text: EX.yosoku.text, cloze: ['将来の収益性等についての予測', '価格形成要因の変動', '市場参加者による予測', '左右される'] },
    criteria: [{ id: 'c1', name: '2文を基準の文言で再現', kind: 'verbatim', ok: '将来の収益性等についての予測を反映／価格形成要因の変動についての市場参加者による予測によって左右、が原文どおり', ask: '予測するのは誰か。鑑定士か、市場参加者か。' }],
    model: EX.yosoku.text, sourceIds: ['kijun'], excerpts: [EX.yosoku], review: 'checked',
  },
  {
    ...HU, id: 'theory-hendo-yosoku-chigai', version: 1, format: 'recall', minutes: 1, title: '変動の原則と予測の原則 ― 一行ずつ',
    prompt: '変動の原則と予測の原則は、それぞれ何を述べた原則か。一行ずつで答えなさい。',
    goal: '二つの原則を取り違えない。変動＝要因が変わり価格が動く過程、予測＝将来についての予測が現在の価格を左右する。',
    hint: '変動は「過程」をどう把握するかの話。予測は「誰の」予測が価格にどう効くかの話。',
    criteria: [
      { id: 'c1', name: '変動の原則', ok: '価格は価格形成要因の変化に伴って変動する（要因は常に変動の過程にあり、動的に把握する）と示す', ask: '基準はこの原則を、どの判定に特に必要だと言っているか。' },
      { id: 'c2', name: '予測の原則', ok: '価格は、価格形成要因の変動についての市場参加者の予測に左右されると示す', ask: '将来の変化が、なぜ現在の価格に影響するのか。' },
    ],
    model: '変動の原則：不動産の価格は価格形成要因の変化に伴って変動するので、要因が常に変動の過程にあることを認識し、動的に把握する。\n予測の原則：不動産の価格は、価格形成要因の変動についての市場参加者による予測によって左右される。',
    sourceIds: ['kijun'], excerpts: [EX.hendo, EX.yosoku], review: 'self-drafted',
  },
  {
    ...HU, id: 'theory-hendo-saiyuko', version: 1, format: 'recall', minutes: 3, title: '変動の原則と最有効使用の判定',
    prompt: '変動の原則は、最有効使用の判定とどのように結びつくか。①変動の原則の側の記述 ②最有効使用の判定上の留意点の側の記述 を、それぞれ基準に沿って述べなさい。',
    goal: '原則（第4章）と判定上の留意点（第6章）を対で思い出せる。',
    hint: '①は変動の原則の最後の一文（「特に、…」）。②は判定上の留意点の(5)（「価格形成要因は常に変動の過程にあることを踏まえ…」）。',
    criteria: [
      { id: 'c1', name: '原則の側：変動の過程の分析が必要', ok: '最有効使用を判定するためには、変動の過程を分析することが必要、と示す', ask: 'この一文は、変動の原則のどの位置に置かれているか。' },
      { id: 'c2', name: '留意点の側：地域要因の変動が客観的に予測される場合', ok: '地域要因の変動が客観的に予測される場合には、使用方法が変化する可能性を勘案して判定する、と示す', ask: '「客観的に予測される」と言えるために、留意事項は何を求めているか。' },
    ],
    model: '①変動の原則は、特に、不動産の最有効使用を判定するためには、この変動の過程を分析することが必要であるとする。\n②最有効使用の判定上の留意点は、価格形成要因は常に変動の過程にあることを踏まえ、特に価格形成に影響を与える地域要因の変動が客観的に予測される場合には、当該変動に伴い対象不動産の使用方法が変化する可能性があることを勘案して最有効使用を判定することとする。',
    sourceIds: ['kijun'], excerpts: [EX.hendo2, EX.saiyuko], review: 'self-drafted',
  },
  {
    ...HU, id: 'theory-yosoku-gaizensei', version: 1, format: 'verbatim', minutes: 3, title: '地域要因の変動の予測（留意事項の文言）',
    prompt: '地域要因が変動する予測を前提として最有効使用を判定するに当たっての留意点を、運用上の留意事項の文言に沿って書きなさい。',
    goal: '「予測の限界」「一般的に収集可能かつ信頼できる情報」「時期及び具体的内容」「実現の蓋然性が高い」の4点を再現できる。',
    hint: '何を踏まえ／いつの時点で／どんな情報に基づき／何について／どの程度の蓋然性か。',
    verbatim: { text: EX.gaizen.text, cloze: ['予測の限界を踏まえ', '一般的に収集可能かつ信頼できる情報', '当該変動の時期及び具体的内容', '実現の蓋然性が高い'] },
    criteria: [{ id: 'c1', name: '留意事項の文言で再現', kind: 'verbatim', ok: '予測の限界／鑑定評価を行う時点で一般的に収集可能かつ信頼できる情報／時期及び具体的内容／実現の蓋然性が高い、の4点がある', ask: '「内容」だけでなく「時期」も求めているのはなぜか。' }],
    model: EX.gaizen.text, sourceIds: ['ryui'], excerpts: [EX.gaizen], review: 'checked',
  },
  {
    ...HU, id: 'theory-hendo-yosoku-para', version: 1, format: 'paragraph', minutes: 5, title: '見込地の鑑定評価と変動・予測の原則 ― 一段落',
    prompt: '見込地の鑑定評価に当たって、変動の原則及び予測の原則をどのように活用するか。それぞれの原則の内容に触れながら述べよ。',
    goal: '原則の内容 → 見込地との結びつき → 評価で具体的に何をするか、を一段落でつなげられる。',
    hint: '見込地＝転換しつつある地域のうちにある土地。「しつつある」は変動の過程そのもの。転換後を見込んで買う人の予測が価格を左右する。では何を分析するか。',
    criteria: [
      { id: 'c1', name: '二つの原則の内容', ok: '変動（要因は常に変動の過程・動的に把握）と予測（市場参加者の予測に左右）の内容がそれぞれ示されている', ask: '二つの原則の主語（何が変動し、誰が予測するか）は何か。' },
      { id: 'c2', name: '見込地との結びつき', ok: '見込地が地域の種別の転換の過程にあること、転換後の利用を見込んだ予測が価格に反映されることと結びつけている', ask: '転換が終わった地域の土地と、どこが違うのか。' },
      { id: 'c3', name: '評価で行うこと', ok: '周辺地域の地域要因の推移・動向の分析、転換の時期や蓋然性（熟成度）の判断など、具体的な作業に落としている', ask: 'その分析の結果で、重視する個別的要因や同一需給圏はどう変わるか。' },
    ],
    model: '変動の原則によれば、不動産の価格は多数の価格形成要因の相互因果関係の組合せの流れである変動の過程において形成されるので、価格形成要因が常に変動の過程にあることを認識し、動的に把握すべきである。また予測の原則によれば、不動産の価格は、価格形成要因の変動についての市場参加者による予測によって左右される。見込地は、ある種別の地域から他の種別の地域へと転換しつつある地域のうちにある土地であり、まさに地域要因が変動する過程にあって、その価格は転換後の利用を見込む市場参加者の予測を反映して形成される。したがって見込地の鑑定評価では、周辺地域の地域要因の変化の推移、動向を分析し、宅地化を助長し又は阻害する規制や公共施設の整備の動向等から転換の時期と実現の蓋然性、すなわち熟成度を判断したうえで、転換後又は転換前のいずれの種別の要因を重視するかを決めることになる。',
    sourceIds: ['kijun', 'ryui', 'r7shushi'], excerpts: [EX.hendo, EX.yosoku, EX.def, EX.ryui, EX.kobetsu], review: 'self-drafted',
  },
  {
    ...HU, id: 'theory-hendo-yosoku-apply', version: 1, format: 'apply', minutes: 5, title: '用途地域の変更 ― 二つの段階を比べる',
    prompt: '住宅地域にある更地について、用途地域が商業系へ変更される話がある。次の二つの場合、変更後の用途（店舗）を前提に最有効使用を判定してよいか。理由とともに、それぞれ述べよ。\n①変更が都市計画決定・告示され、施行日も確定している。\n②市の検討会で変更の議論が始まったところで、内容も時期も決まっていない。',
    goal: '同じ「変更の話」でも、時期と内容の実現の蓋然性で扱いが分かれることを、基準と留意事項に沿って説明できる。',
    hint: '基準：地域要因の変動が「客観的に予測される」場合。留意事項：何に基づき、何と何についての蓋然性が高いことが必要か。',
    criteria: [
      { id: 'c1', name: '判断の基準を示す', ok: '一般的に収集可能かつ信頼できる情報に基づき、変動の時期及び具体的内容について実現の蓋然性が高いことが必要、と示す', ask: '「予測の限界を踏まえ」とは、どういう態度を求めているか。' },
      { id: 'c2', name: '①は勘案してよい', ok: '決定・告示済みで時期と内容が確定しており、変動が客観的に予測されるので、使用方法の変化の可能性を勘案して判定する', ask: '施行日が10年先でも同じ結論でよいか（判定上の留意点(3)）。' },
      { id: 'c3', name: '②は前提にできない', ok: '内容も時期も未定で蓋然性が高いとは認められず、変更後の用途を前提にはできない（現行の規制の下で判定する）', ask: 'それでも周辺の取引価格が上がり始めている場合、その事実はどこで把握するか。' },
    ],
    model: '価格形成要因は常に変動の過程にあり、地域要因の変動が客観的に予測される場合には、使用方法が変化する可能性を勘案して最有効使用を判定する。ただし、その予測は、予測の限界を踏まえ、鑑定評価を行う時点で一般的に収集可能かつ信頼できる情報に基づき、変動の時期及び具体的内容についての実現の蓋然性が高いと認められるものでなければならない。①は、決定・告示により変更の内容と時期が確定しており、蓋然性が高いと認められるから、店舗としての使用の可能性を勘案して判定してよい。②は、内容も時期も定まっておらず、蓋然性が高いとは認められないから、変更後の用途を前提とすることはできず、現行の規制の下での使用方法を前提に判定する。',
    sourceIds: ['kijun', 'ryui'], excerpts: [EX.saiyuko, EX.gaizen, EX.yosoku, EX.ryui123], review: 'self-drafted',
  },
];

const SAIYUKO_FLAGS = [
  { re: '現実の使用(方法)?(は|が)(常に|必ず|当然に)?最有効使用(である|に基づ|と一致する)', msg: '現実の使用方法は、必ずしも最有効使用に基づいているものではありません。' },
  { re: '(常に|必ず|当然に)(近隣地域の)?標準的使用と(一致|同じ)', msg: '最有効使用は標準的使用と常に一致するわけではありません。位置、規模、環境等によっては異なる用途の可能性があります。' },
  { re: '(常に|必ず|当然に)(建物を)?(取り?壊し|建て?替え)', msg: '取壊しを即断していませんか。継続する場合と、費用等を勘案した取壊し・用途変更の場合を比較考量します。' },
  { re: '(最も高く売れる|最高(の)?価格(で売れる|がつく))(使用|使い方)', msg: '最有効使用は「効用が最高度に発揮される可能性に最も富む使用」です。合理的かつ合法的という限定も確かめてください。' },
];
const SU = { unit: 'theory-saiyuko', unitTitle: '最有効使用', subject: 0, flags: SAIYUKO_FLAGS };

const saiyuko = [
  {
    ...SU, id: 'theory-saiyuko-gensoku', version: 1, format: 'verbatim', minutes: 5, title: '最有効使用の原則（基準の文言）',
    prompt: '最有効使用の原則について、不動産鑑定評価基準の文言に沿って書きなさい（「なお」以下は除く）。',
    goal: '最有効使用の定義（1文目）と、その内容の限定（2文目）を再現できる。',
    hint: '①「効用が最高度に発揮される可能性に最も富む使用」を前提とした価格を「標準として」形成 ②どんな情勢の下で、どんな人による、どんな使用方法か。',
    verbatim: { text: EX.gensoku.text, cloze: ['効用が最高度に発揮される可能性に最も富む使用', '前提として把握される価格を標準として', '現実の社会経済情勢の下で客観的にみて', '良識と通常の使用能力を持つ人', '合理的かつ合法的な最高最善の使用方法'] },
    criteria: [{ id: 'c1', name: '2文を基準の文言で再現', kind: 'verbatim', ok: '可能性に最も富む使用／価格を標準として形成／現実の社会経済情勢の下で客観的に／良識と通常の使用能力を持つ人／合理的かつ合法的な最高最善、がある', ask: '「可能性に最も富む」と「最高度に発揮される」は、同じ意味か。' }],
    model: EX.gensoku.text, sourceIds: ['kijun'], excerpts: [EX.gensoku], review: 'checked',
  },
  {
    ...SU, id: 'theory-saiyuko-genjitsu', version: 1, format: 'verbatim', minutes: 3, title: '現実の使用と最有効使用（基準の文言）',
    prompt: '最有効使用の原則の「なお」以下（現実の使用方法との関係）を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '現実の使用方法が最有効使用とは限らない理由を、基準の言葉で言える。',
    hint: '「必ずしも…ではなく」「どんな事情による使用方法のために」「何を発揮していない場合があるか」。',
    verbatim: { text: EX.genjitsu.text, cloze: ['必ずしも最有効使用に基づいているものではなく', '不合理な又は個人的な事情による使用方法', '十分な効用を発揮していない場合'] },
    criteria: [{ id: 'c1', name: '基準の文言で再現', kind: 'verbatim', ok: '必ずしも最有効使用に基づいていない／不合理な又は個人的な事情／十分な効用を発揮していない場合がある、の3点がある', ask: '「個人的な事情」の例を一つ挙げられるか。' }],
    model: EX.genjitsu.text, sourceIds: ['kijun'], excerpts: [EX.genjitsu], review: 'checked',
  },
  {
    ...SU, id: 'theory-saiyuko-kobetsubunseki', version: 1, format: 'verbatim', minutes: 3, title: '個別分析の意義（基準の文言）',
    prompt: '個別分析の意義について、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '最有効使用を判定する必要がある理由（1文目）と、個別分析の定義（2文目）を再現できる。',
    hint: '①価格は何を前提として把握される価格を標準として形成されるか→だから何が必要か ②個別的要因が「何と何」についてどのような影響力を持つかを分析して、何を判定するか。',
    verbatim: { text: EX.kobetsubunseki.text, cloze: ['最有効使用を前提として把握される価格を標準として', '対象不動産の最有効使用を判定する必要がある', '利用形態と価格形成', 'その最有効使用を判定すること'] },
    criteria: [{ id: 'c1', name: '2文を基準の文言で再現', kind: 'verbatim', ok: '判定が必要な理由（価格は最有効使用を前提とした価格を標準として形成）／個別分析の定義（利用形態と価格形成への影響力を分析して最有効使用を判定）がある', ask: '地域分析で判定するものは何で、個別分析で判定するものは何か。' }],
    model: EX.kobetsubunseki.text, sourceIds: ['kijun'], excerpts: [EX.kobetsubunseki], review: 'checked',
  },
  {
    ...SU, id: 'theory-saiyuko-ryui123', version: 1, format: 'verbatim', minutes: 3, title: '判定上の留意点(1)〜(3)（基準の文言）',
    prompt: '最有効使用の判定上の留意点のうち、すべての不動産に共通する最初の3つ（(1)〜(3)）を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '人・持続性・時点の3点を、基準の言葉で並べられる。',
    hint: '(1)誰が採用するであろう使用方法か (2)使用収益がどうあり得る使用方法か (3)効用を発揮し得る時点がどうでないことか。',
    verbatim: { text: EX.ryui123.text, cloze: ['良識と通常の使用能力を持つ人が採用するであろう', '将来相当の期間にわたって持続し得る', '予測し得ない将来でないこと'] },
    criteria: [{ id: 'c1', name: '3項目を基準の文言で再現', kind: 'verbatim', ok: '良識と通常の使用能力を持つ人が採用／将来相当の期間にわたって持続／効用を十分に発揮し得る時点が予測し得ない将来でない、の3点がある', ask: '(3)は、予測の原則や地域要因の変動の予測とどう関係するか。' }],
    model: EX.ryui123.text, sourceIds: ['kijun'], excerpts: [EX.ryui123], review: 'checked',
  },
  {
    ...SU, id: 'theory-saiyuko-hyojun', version: 1, format: 'recall', minutes: 3, title: '標準的使用と最有効使用の関係',
    prompt: '近隣地域の標準的使用と、個々の不動産の最有効使用は、どのような関係にあるか。①原則 ②標準的使用と異なる用途があり得る場合 に分けて述べなさい。',
    goal: '「標準的使用＝最有効使用」と短絡しない。制約下にあるという原則と、例外の条件を言える。',
    hint: '①最有効使用は一般に何の「制約下」にあるか。②対象不動産の何によっては異なる用途の可能性があるか。そのとき何をするか。',
    criteria: [
      { id: 'c1', name: '原則：地域の特性の制約下', ok: '最有効使用は一般に近隣地域の地域の特性の制約下にあり、標準的使用との相互関係を明らかにして判定する（標準的使用は有力な標準）と示す', ask: '標準的使用は、地域分析と個別分析のどちらで判定するか。' },
      { id: 'c2', name: '例外：位置・規模・環境等', ok: '対象不動産の位置、規模、環境等によっては、標準的使用の用途と異なる用途の可能性があると示す', ask: '戸建住宅地域の中の大規模な画地は、どう扱われ得るか。' },
      { id: 'c3', name: '例外のときにすること', ok: 'それぞれの用途に対応した個別的要因の分析を行った上で判定すると示す', ask: '用途が違うと、着目すべき個別的要因はどう変わるか。' },
    ],
    model: '①個々の不動産の最有効使用は、一般に近隣地域の地域の特性の制約下にある。標準的使用は最有効使用を判定する有力な標準となるので、個別分析に当たっては、近隣地域に存する不動産の標準的使用との相互関係を明らかにして判定する。\n②ただし、対象不動産の位置、規模、環境等によっては、標準的使用の用途と異なる用途の可能性が考えられる。この場合には、それぞれの用途に対応した個別的要因の分析を行った上で最有効使用を判定する。',
    sourceIds: ['kijun'], excerpts: [EX.ryui4, EX.hyojun], review: 'self-drafted',
  },
  {
    ...SU, id: 'theory-saiyuko-tatemono', version: 1, format: 'verbatim', minutes: 3, title: '建物及びその敷地の最有効使用 ― 比較考量（基準の文言）',
    prompt: '建物及びその敷地の最有効使用の判定に当たり、現実の建物の用途等を継続する場合と、取壊しや用途変更等を行う場合とをどのように扱うか。不動産鑑定評価基準の文言（判定上の留意点(7)）に沿って書きなさい。',
    goal: '「継続する場合の経済価値」と「費用等を適切に勘案した経済価値」を「十分比較考量」する、を再現できる。',
    hint: '何と何を比べるか。取壊し・用途変更の側には、何を勘案するという限定が付くか。',
    verbatim: { text: EX.ryui7.text, cloze: ['現実の建物の用途等を継続する場合の経済価値', '建物の取壊しや用途変更等を行う場合', 'それらに要する費用等を適切に勘案した経済価値', '十分比較考量'] },
    criteria: [{ id: 'c1', name: '基準の文言で再現', kind: 'verbatim', ok: '継続する場合の経済価値／取壊しや用途変更等に要する費用等を適切に勘案した経済価値／十分比較考量、がある', ask: '更地としての最有効使用と、建物及びその敷地の最有効使用が一致しないことがあるのはなぜか（留意点(6)）。' }],
    model: EX.ryui7.text, sourceIds: ['kijun'], excerpts: [EX.ryui7, EX.ryui6], review: 'checked',
  },
  {
    ...SU, id: 'theory-saiyuko-outline', version: 1, format: 'outline', minutes: 3, title: '最有効使用 ― 答案の骨子',
    prompt: '最有効使用の意義を述べ、鑑定評価において最有効使用の判定が必要とされる理由と、判定に当たっての留意点を説明せよ。\n\nこの設問の答案の見出しを3つ立て、各見出しに根拠（基準のどの箇所か）を一言ずつ添えなさい。',
    goal: '意義 → 必要な理由 → 留意点、の順で柱を立て、それぞれ基準のどこに根拠があるかを言える。',
    hint: '意義＝第4章の原則。理由＝第6章第2節の個別分析の意義の1文目。留意点＝同節の(1)〜(7)をどうまとめるか。',
    criteria: [
      { id: 'c1', name: '意義の柱', ok: '効用が最高度に発揮される可能性に最も富む使用／合理的かつ合法的な最高最善の使用方法、という定義が最初にある', ask: '現実の使用方法との関係（なお書）は、どの柱に入れるか。' },
      { id: 'c2', name: '必要な理由の柱', ok: '価格は最有効使用を前提として把握される価格を標準として形成されるから、という理由が独立した柱になっている', ask: '理由を定義の中に埋めてしまうと、設問のどの部分に答えていないことになるか。' },
      { id: 'c3', name: '留意点の柱', ok: '共通の留意点（人・持続性・時点、標準的使用との関係、変動の予測）と、建物及びその敷地の留意点（費用等、比較考量）が整理されている', ask: '7項目を全部並べる時間がないとき、どうまとめて書くか。' },
    ],
    model: '1 最有効使用の意義 ― 効用が最高度に発揮される可能性に最も富む使用。客観的にみて、良識と通常の使用能力を持つ人による合理的かつ合法的な最高最善の使用方法（最有効使用の原則）。現実の使用方法は必ずしもこれに基づかない。\n2 判定が必要な理由 ― 価格は最有効使用を前提として把握される価格を標準として形成される（個別分析の意義）。\n3 判定上の留意点 ― (1)〜(3)人・持続性・時点、(4)標準的使用との相互関係と異なる用途の可能性、(5)地域要因の変動の予測、(6)(7)建物及びその敷地では費用等を勘案し、継続と取壊し等を比較考量。',
    sourceIds: ['kijun'], excerpts: [EX.gensoku, EX.genjitsu, EX.kobetsubunseki, EX.ryui123, EX.ryui4, EX.saiyuko, EX.ryui6, EX.ryui7], review: 'self-drafted',
  },
  {
    ...SU, id: 'theory-saiyuko-para', version: 1, format: 'paragraph', minutes: 5, title: '低利用の土地 ― 現実の使用と最有効使用',
    prompt: '高層の店舗・事務所ビルが建ち並ぶ商業地域の中に、所有者が長年、青空駐車場として使っている土地がある。この土地の価格は、駐車場としての使用を前提に把握すべきか。最有効使用の原則に触れながら述べよ。',
    goal: '原則 → 現実の使用との関係 → 当てはめ、を一段落で書ける。',
    hint: '①価格は何を前提として把握される価格を標準として形成されるか ②現実の使用方法は必ず最有効使用か ③この地域の標準的使用は何か。対象地にそれを妨げる事情はあるか。',
    criteria: [
      { id: 'c1', name: '最有効使用の原則', ok: '価格は最有効使用を前提として把握される価格を標準として形成される、と示す', ask: '最有効使用は「誰による」「どんな」使用方法か。' },
      { id: 'c2', name: '現実の使用との関係', ok: '現実の使用方法は必ずしも最有効使用に基づかず、不合理な又は個人的な事情により十分な効用を発揮していない場合がある、と示す', ask: '駐車場のままにしている所有者の事情は、価格にどう扱われるか。' },
      { id: 'c3', name: '当てはめと結論', ok: '標準的使用（高層の店舗・事務所）との関係から最有効使用を判定し、駐車場を前提にはしないと結論する（対象地固有の制約があれば別、と留保できるとなおよい）', ask: '対象地が極端に狭い、又は接道が悪い場合は、結論は変わるか。' },
    ],
    model: '駐車場としての使用を前提に把握すべきではない。不動産の価格は、その不動産の効用が最高度に発揮される可能性に最も富む使用、すなわち最有効使用を前提として把握される価格を標準として形成されるからである。現実の使用方法は必ずしも最有効使用に基づいているものではなく、不合理な又は個人的な事情による使用方法のために、十分な効用を発揮していない場合がある。本件の近隣地域の標準的使用は高層の店舗・事務所ビルの敷地であり、個々の不動産の最有効使用は一般にこの地域の特性の制約下にあるから、対象地についても、規模や形状、接道等の個別的要因に特段の制約がない限り、高層の店舗・事務所ビルの敷地としての使用が最有効使用と判定され、これを前提に価格を把握する。',
    sourceIds: ['kijun'], excerpts: [EX.gensoku, EX.genjitsu, EX.ryui4, EX.hyojun], review: 'self-drafted',
  },
  {
    ...SU, id: 'theory-saiyuko-apply', version: 1, format: 'apply', minutes: 5, title: '古い建物がある土地 ― 取壊しを即断できるか',
    prompt: '容積率に大きな余裕を残した築45年の低層の賃貸店舗と、その敷地がある。周辺では高層ビルへの建替えが進んでいる。この不動産の最有効使用を「建物を取り壊して高層ビルを建てること」と直ちに判定してよいか。理由とともに述べよ。',
    goal: '更地の最有効使用と、建物及びその敷地の最有効使用を区別し、比較考量の中身を具体的に書ける。',
    hint: '基準の留意点(6)(7)。留意事項は、比較考量で特に何に留意せよと言っているか（実現可能性／収益の不確実性と期間中の逸失利益）。',
    criteria: [
      { id: 'c1', name: '直ちには判定できないという結論', ok: '更地としての最有効使用と、建物及びその敷地の最有効使用は必ずしも一致しないと述べる', ask: '一致しないのは、何を勘案する必要があるからか。' },
      { id: 'c2', name: '比較考量の枠組み', ok: '現況の用途等を継続する場合の経済価値と、取壊し等に要する費用等を勘案した経済価値を比較考量すると述べる', ask: '取壊しの側の経済価値から差し引かれるものを挙げられるか。' },
      { id: 'c3', name: '比較で確かめる具体的な事項', ok: '取壊し等の物理的・法的な実現可能性（賃借人の立退き等）、建替え後の収益予測の不確実性、工事期間中の逸失利益などを挙げる', ask: '賃借人が営業を続けている場合、どの事項に影響するか。' },
    ],
    model: '直ちには判定できない。現実の建物の用途等が更地としての最有効使用に一致していない場合には、更地としての最有効使用を実現するために要する費用等を勘案する必要があるため、建物及びその敷地の最有効使用は、更地のそれと必ずしも一致しないからである。そこで、現実の建物の用途等を継続する場合の経済価値と、取壊しを行う場合のそれに要する費用等を適切に勘案した経済価値とを十分比較考量する。その際は、賃借人の立退きの可否など物理的、法的にみた取壊しの実現可能性、建替え後の競争力を踏まえた収益の変動予測の不確実性、取壊しと建築に要する期間中の逸失利益の程度に特に留意する。比較の結果、取壊しを行う場合の経済価値が上回ると認められるときに、はじめて取壊しを前提とした使用が最有効使用と判定される。',
    sourceIds: ['kijun', 'ryui'], excerpts: [EX.ryui6, EX.ryui7, EX.torikowashi], review: 'self-drafted',
  },
];

// ── 単元「地域分析」「価格の種類」──
// 短答・論文の両方で、定義の文言がそのまま問われる範囲。
const K61 = '総論第6章第1節（地域分析）';
const K53 = '総論第5章第3節（価格の種類）';
Object.assign(EX, {
  chiikiigi: { sourceId: 'kijun', where: K61 + ' Ⅰ 地域分析の意義', text: '地域分析とは、その対象不動産がどのような地域に存するか、その地域はどのような特性を有するか、また、対象不動産に係る市場はどのような特性を有するか、及びそれらの特性はその地域内の不動産の利用形態と価格形成について全般的にどのような影響力を持っているかを分析し、判定することをいう。' },
  kinrin: { sourceId: 'kijun', where: K61 + ' 近隣地域', text: '近隣地域とは、対象不動産の属する用途的地域であって、より大きな規模と内容とを持つ地域である都市あるいは農村等の内部にあって、居住、商業活動、工業生産活動等人の生活と活動とに関して、ある特定の用途に供されることを中心として地域的にまとまりを示している地域をいい、対象不動産の価格の形成に関して直接に影響を与えるような特性を持つものである。' },
  kinrin2: { sourceId: 'kijun', where: K61 + ' 近隣地域', text: '近隣地域は、その地域の特性を形成する地域要因の推移、動向の如何によって、変化していくものである。' },
  ruiji: { sourceId: 'kijun', where: K61 + ' 類似地域', text: '類似地域とは、近隣地域の地域の特性と類似する特性を有する地域であり、その地域に属する不動産は、特定の用途に供されることを中心として地域的にまとまりを持つものである。この地域のまとまりは、近隣地域の特性との類似性を前提として判定されるものである。' },
  jukyuken: { sourceId: 'kijun', where: K61 + ' 同一需給圏', text: '同一需給圏とは、一般に対象不動産と代替関係が成立して、その価格の形成について相互に影響を及ぼすような関係にある他の不動産の存する圏域をいう。それは、近隣地域を含んでより広域的であり、近隣地域と相関関係にある類似地域等の存する範囲を規定するものである。' },
  jukyuken2: { sourceId: 'kijun', where: K61 + ' 同一需給圏', text: '一般に、近隣地域と同一需給圏内に存する類似地域とは、隣接すると否とにかかわらず、その地域要因の類似性に基づいて、それぞれの地域の構成分子である不動産相互の間に代替、競争等の関係が成立し、その結果、両地域は相互に影響を及ぼすものである。' },
  jutaku: { sourceId: 'kijun', where: K61 + ' 同一需給圏の判定（住宅地）', text: '同一需給圏は、一般に都心への通勤可能な地域の範囲に一致する傾向がある。ただし、地縁的選好性により地域的範囲が狭められる傾向がある。' },
  meikaku: { sourceId: 'ryui', where: '総論第6章関係（近隣地域の地域分析）', text: 'この対象不動産の存する近隣地域の明確化及びその近隣地域の特性の把握に当たっては、対象不動産を中心に外延的に広がる地域について、対象不動産に係る市場の特性を踏まえて地域要因をくり返し調査分析し、その異同を明らかにしなければならない。' },
  kasen: { sourceId: 'ryui', where: '総論第6章関係（近隣地域の範囲の判定）', text: '川幅が広い河川等は、土地、建物等の連たん性及び地域の一体性を分断する場合があること。' },
  kakakusou: { sourceId: 'kijun', where: K53, text: '不動産の鑑定評価によって求める価格は、基本的には正常価格であるが、鑑定評価の依頼目的に対応した条件により限定価格、特定価格又は特殊価格を求める場合があるので、依頼目的に対応した条件を踏まえて価格の種類を適切に判断し、明確にすべきである。' },
  seijo: { sourceId: 'kijun', where: K53 + ' 正常価格', text: '正常価格とは、市場性を有する不動産について、現実の社会経済情勢の下で合理的と考えられる条件を満たす市場で形成されるであろう市場価値を表示する適正な価格をいう。' },
  seijo1: { sourceId: 'kijun', where: K53 + ' 正常価格（市場の条件(1)）', text: '市場参加者が自由意思に基づいて市場に参加し、参入、退出が自由であること。' },
  seijo2: { sourceId: 'kijun', where: K53 + ' 正常価格（市場の条件(2)(3)）', text: '（２）取引形態が、市場参加者が制約されたり、売り急ぎ、買い進み等を誘引したりするような特別なものではないこと。（３）対象不動産が相当の期間市場に公開されていること。' },
  sankasha: { sourceId: 'kijun', where: K53 + ' 正常価格（市場参加者の要件）', text: 'なお、ここでいう市場参加者は、自己の利益を最大化するため次のような要件を満たすとともに、慎重かつ賢明に予測し、行動するものとする。① 売り急ぎ、買い進み等をもたらす特別な動機のないこと。② 対象不動産及び対象不動産が属する市場について取引を成立させるために必要となる通常の知識や情報を得ていること。③ 取引を成立させるために通常必要と認められる労力、費用を費やしていること。④ 対象不動産の最有効使用を前提とした価値判断を行うこと。⑤ 買主が通常の資金調達能力を有していること。' },
  soutou: { sourceId: 'ryui', where: '総論第5章関係（正常価格・相当の期間）', text: '相当の期間とは、対象不動産の取得に際し必要となる情報が公開され、需要者層に十分浸透するまでの期間をいう。' },
  gentei: { sourceId: 'kijun', where: K53 + ' 限定価格', text: '限定価格とは、市場性を有する不動産について、不動産と取得する他の不動産との併合又は不動産の一部を取得する際の分割等に基づき正常価格と同一の市場概念の下において形成されるであろう市場価値と乖離することにより、市場が相対的に限定される場合における取得部分の当該市場限定に基づく市場価値を適正に表示する価格をいう。' },
  genteirei: { sourceId: 'kijun', where: K53 + ' 限定価格（例示）', text: '（１）借地権者が底地の併合を目的とする売買に関連する場合（２）隣接不動産の併合を目的とする売買に関連する場合（３）経済合理性に反する不動産の分割を前提とする売買に関連する場合' },
  tokutei: { sourceId: 'kijun', where: K53 + ' 特定価格', text: '特定価格とは、市場性を有する不動産について、法令等による社会的要請を背景とする鑑定評価目的の下で、正常価格の前提となる諸条件を満たさないことにより正常価格と同一の市場概念の下において形成されるであろう市場価値と乖離することとなる場合における不動産の経済価値を適正に表示する価格をいう。' },
  tokushu: { sourceId: 'kijun', where: K53 + ' 特殊価格', text: '特殊価格とは、文化財等の一般的に市場性を有しない不動産について、その利用現況等を前提とした不動産の経済価値を適正に表示する価格をいう。' },
});

const CHIIKI_FLAGS = [
  { re: '類似地域(は|とは)、?近隣地域(に|と)(隣接|近接)(する|している)地域', msg: '類似地域は隣接している必要はありません。基準は「隣接すると否とにかかわらず」としています。' },
  { re: '同一需給圏(は|とは)、?近隣地域(より|よりも)(狭|小さ)', msg: '同一需給圏は、近隣地域を含んでより広域的な圏域です。' },
  { re: '近隣地域(の範囲)?は(固定的|変化しない|変わらない)', msg: '近隣地域は、地域要因の推移、動向によって変化していくものです。' },
];
const CU = { unit: 'theory-chiiki-bunseki', unitTitle: '地域分析', subject: 0, flags: CHIIKI_FLAGS };

const chiikiBunseki = [
  {
    ...CU, id: 'theory-chiiki-igi', version: 1, format: 'verbatim', minutes: 3, title: '地域分析の意義（基準の文言）',
    prompt: '地域分析の意義について、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '「どのような地域に存するか」「地域の特性」「市場の特性」「利用形態と価格形成への影響力」の4点を順に再現できる。',
    hint: '①どのような地域に存するか ②その地域の特性 ③対象不動産に係る市場の特性 ④それらが何と何について全般的にどのような影響力を持つか → 分析し、判定する。',
    verbatim: { text: EX.chiikiigi.text, cloze: ['どのような地域に存するか', '対象不動産に係る市場はどのような特性を有するか', '利用形態と価格形成について全般的に', '分析し、判定すること'] },
    criteria: [{ id: 'c1', name: '基準の文言で再現', kind: 'verbatim', ok: '地域／地域の特性／市場の特性／利用形態と価格形成への全般的な影響力、の4点がある', ask: '個別分析の定義と比べて、「全般的に」に当たる語は個別分析では何か。' }],
    model: EX.chiikiigi.text, sourceIds: ['kijun'], excerpts: [EX.chiikiigi], review: 'checked',
  },
  {
    ...CU, id: 'theory-kinrin-def', version: 1, format: 'verbatim', minutes: 5, title: '近隣地域の定義（基準の文言）',
    prompt: '近隣地域の定義を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '長い一文を、区切りごとに再現できる。「用途的地域」「地域的にまとまり」「直接に影響」が落ちない。',
    hint: '①対象不動産の属する何的地域か ②何の内部にあるか ③何に関して、何を中心として、どう「まとまり」を示すか ④価格の形成にどう影響する特性か。',
    verbatim: { text: EX.kinrin.text, cloze: ['対象不動産の属する用途的地域', '都市あるいは農村等の内部', 'ある特定の用途に供されることを中心として地域的にまとまりを示している地域', '直接に影響を与えるような特性'] },
    criteria: [{ id: 'c1', name: '基準の文言で再現', kind: 'verbatim', ok: '対象不動産の属する用途的地域／都市あるいは農村等の内部／特定の用途を中心とした地域的なまとまり／価格の形成に直接に影響、の4点がある', ask: '近隣地域の範囲は固定的か。基準は続けて何と言っているか。' }],
    model: EX.kinrin.text, sourceIds: ['kijun'], excerpts: [EX.kinrin, EX.kinrin2], review: 'checked',
  },
  {
    ...CU, id: 'theory-ruiji-def', version: 1, format: 'verbatim', minutes: 3, title: '類似地域の定義（基準の文言）',
    prompt: '類似地域の定義を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '2文を再現できる。「近隣地域の地域の特性と類似する特性」「類似性を前提として判定」が落ちない。',
    hint: '①何と類似する特性を有する地域か。その地域に属する不動産はどうまとまるか ②そのまとまりは何を前提として判定されるか。',
    verbatim: { text: EX.ruiji.text, cloze: ['近隣地域の地域の特性と類似する特性を有する地域', '地域的にまとまりを持つ', '近隣地域の特性との類似性を前提として判定'] },
    criteria: [{ id: 'c1', name: '2文を基準の文言で再現', kind: 'verbatim', ok: '近隣地域の特性と類似する特性／特定の用途を中心とした地域的なまとまり／類似性を前提として判定、の3点がある', ask: '類似地域は近隣地域に隣接している必要があるか。' }],
    model: EX.ruiji.text, sourceIds: ['kijun'], excerpts: [EX.ruiji, EX.jukyuken2], review: 'checked',
  },
  {
    ...CU, id: 'theory-jukyuken-def', version: 1, format: 'verbatim', minutes: 3, title: '同一需給圏の定義（基準の文言）',
    prompt: '同一需給圏の定義を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '定義（代替関係・相互に影響・圏域）と、近隣地域・類似地域との位置関係の2文を再現できる。',
    hint: '①対象不動産と何が成立して、価格の形成についてどういう関係にある他の不動産の存する「圏域」か ②近隣地域との広さの関係、類似地域等との関係。',
    verbatim: { text: EX.jukyuken.text, cloze: ['代替関係が成立して', '相互に影響を及ぼすような関係にある他の不動産の存する圏域', '近隣地域を含んでより広域的', '類似地域等の存する範囲を規定する'] },
    criteria: [{ id: 'c1', name: '2文を基準の文言で再現', kind: 'verbatim', ok: '代替関係の成立／相互に影響を及ぼす関係にある他の不動産の存する圏域／近隣地域を含んでより広域的／類似地域等の存する範囲を規定、がある', ask: '「地域」ではなく「圏域」と言っているのはなぜだと考えるか。' }],
    model: EX.jukyuken.text, sourceIds: ['kijun'], excerpts: [EX.jukyuken], review: 'checked',
  },
  {
    ...CU, id: 'theory-hyojun-def', version: 1, format: 'verbatim', minutes: 5, title: '標準的使用の意義（基準の文言）',
    prompt: '近隣地域の特性と標準的使用の関係、及び標準的使用の役割について、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '標準的使用の二つの役割（地域相互間の位置関係・価格形成の手掛り／最有効使用を判定する有力な標準）を再現できる。',
    hint: '①近隣地域の特性は何に具体的に現れるか ②標準的使用は何を明らかにする「手掛り」か ③何を判定する「有力な標準」か。',
    verbatim: { text: EX.hyojun.text, cloze: ['一般的な標準的使用に具体的に現れる', '利用形態からみた地域相互間の相対的位置関係及び価格形成を明らかにする手掛り', '最有効使用を判定する有力な標準'] },
    criteria: [{ id: 'c1', name: '基準の文言で再現', kind: 'verbatim', ok: '特性は標準的使用に具体的に現れる／地域相互間の相対的位置関係及び価格形成を明らかにする手掛り／最有効使用を判定する有力な標準、の3点がある', ask: '標準的使用の判定に当たり、現状だけでなく何をあわせて分析するか。' }],
    model: EX.hyojun.text, sourceIds: ['kijun'], excerpts: [EX.hyojun, EX.chiikihendo], review: 'checked',
  },
  {
    ...CU, id: 'theory-jukyuken-jutaku', version: 1, format: 'verbatim', minutes: 3, title: '住宅地の同一需給圏（基準の文言）',
    prompt: '住宅地の同一需給圏の判定に当たって留意すべき事項を、不動産鑑定評価基準の文言に沿って書きなさい（「なお」以下は除く）。',
    goal: '原則（通勤可能な地域の範囲）と、ただし書（地縁的選好性）を対で再現できる。',
    hint: '原則は「都心への○○可能な地域の範囲」。ただし書は「○○的選好性」で範囲がどうなるか。',
    verbatim: { text: EX.jutaku.text, cloze: ['都心への通勤可能な地域の範囲', '一致する傾向', '地縁的選好性', '狭められる傾向'] },
    criteria: [{ id: 'c1', name: '原則とただし書を基準の文言で再現', kind: 'verbatim', ok: '都心への通勤可能な地域の範囲に一致する傾向／地縁的選好性により狭められる傾向、の両方がある', ask: '見込地の同一需給圏の規定と、文の構造はどこが似ているか。' }],
    model: EX.jutaku.text, sourceIds: ['kijun'], excerpts: [EX.jutaku], review: 'checked',
  },
  {
    ...CU, id: 'theory-chiiki-3', version: 1, format: 'recall', minutes: 1, title: '近隣地域・類似地域・同一需給圏 ― 一行ずつ',
    prompt: '近隣地域、類似地域、同一需給圏を、それぞれ一行で説明しなさい。',
    goal: '三つを取り違えない。近隣地域＝対象不動産が属する、類似地域＝特性が類似する、同一需給圏＝代替関係が成立する不動産の存する圏域。',
    hint: '「対象不動産が属する」のはどれか。「より広域的」なのはどれか。',
    criteria: [
      { id: 'c1', name: '近隣地域', ok: '対象不動産の属する用途的地域で、対象不動産の価格の形成に直接に影響を与える特性を持つ、と示す', ask: '近隣地域の特性は、何に具体的に現れるか。' },
      { id: 'c2', name: '類似地域', ok: '近隣地域の地域の特性と類似する特性を有する地域、と示す', ask: '類似地域は隣接していなければならないか。' },
      { id: 'c3', name: '同一需給圏', ok: '対象不動産と代替関係が成立し、価格の形成について相互に影響を及ぼす他の不動産の存する圏域（近隣地域を含んでより広域的）、と示す', ask: '同一需給圏の広さは、何によって変わるか。' },
    ],
    model: '近隣地域：対象不動産の属する用途的地域であって、対象不動産の価格の形成に関して直接に影響を与えるような特性を持つ地域。\n類似地域：近隣地域の地域の特性と類似する特性を有する地域。\n同一需給圏：対象不動産と代替関係が成立して、その価格の形成について相互に影響を及ぼすような関係にある他の不動産の存する圏域で、近隣地域を含んでより広域的である。',
    sourceIds: ['kijun'], excerpts: [EX.kinrin, EX.ruiji, EX.jukyuken], review: 'self-drafted',
  },
  {
    ...CU, id: 'theory-chiiki-para', version: 1, format: 'paragraph', minutes: 5, title: '類似地域の事例を使える理由 ― 一段落',
    prompt: '対象不動産の存する近隣地域には、適切な取引事例がない。離れた場所にある類似地域の取引事例を、対象不動産の価格を求める資料として使えるのはなぜか。同一需給圏の意義に触れながら述べよ。',
    goal: '同一需給圏の定義 → 近隣地域と類似地域の関係（代替・競争）→ だから事例が使える、を一段落で書ける。',
    hint: '①同一需給圏とは何か ②近隣地域と同一需給圏内の類似地域の間には、隣接していなくても何が成立するか ③その結果、価格についてどう言えるか。使うときに必要な作業は何か。',
    criteria: [
      { id: 'c1', name: '同一需給圏の意義', ok: '代替関係が成立し、価格の形成について相互に影響を及ぼす関係にある他の不動産の存する圏域、と示す', ask: '同一需給圏の外の類似地域の事例は、同じ理由で使えるか。' },
      { id: 'c2', name: '近隣地域と類似地域の関係', ok: '隣接すると否とにかかわらず、地域要因の類似性に基づいて不動産相互の間に代替、競争等の関係が成立し、両地域は相互に影響を及ぼす、と示す', ask: '「離れている」ことは、なぜ妨げにならないのか。' },
      { id: 'c3', name: '結論と必要な作業', ok: 'だから類似地域の事例は対象不動産の価格の指標となり得ると結び、地域要因の比較（及び個別的要因の比較）が必要なことに触れる', ask: '近隣地域の事例を使う場合と比べて、何の作業が増えるか。' },
    ],
    model: '同一需給圏とは、一般に対象不動産と代替関係が成立して、その価格の形成について相互に影響を及ぼすような関係にある他の不動産の存する圏域をいい、近隣地域を含んでより広域的である。近隣地域と同一需給圏内に存する類似地域とは、隣接すると否とにかかわらず、その地域要因の類似性に基づいて、それぞれの地域の構成分子である不動産相互の間に代替、競争等の関係が成立し、その結果、両地域は相互に影響を及ぼす。したがって、離れた場所にあっても、同一需給圏内の類似地域に存する不動産の取引価格は、対象不動産の価格と相互に関連して形成されており、価格を求める資料として使うことができる。ただし、近隣地域と類似地域とでは地域要因に差があるから、両地域の地域要因を比較し、さらに個別的要因を比較して、価格の差を補正する必要がある。',
    sourceIds: ['kijun'], excerpts: [EX.jukyuken, EX.jukyuken2, EX.ruiji], review: 'self-drafted',
  },
  {
    ...CU, id: 'theory-chiiki-apply', version: 1, format: 'apply', minutes: 5, title: '川をはさんだ住宅地 ― 近隣地域の範囲',
    prompt: '対象不動産は、川幅の広い河川の東岸にある戸建住宅地の中にある。西岸にも、街並みのよく似た戸建住宅地が広がっている。西岸の住宅地を、対象不動産の近隣地域に含めてよいか。含めない場合、西岸の住宅地はどのように位置づけられるか。理由とともに述べよ。',
    goal: '「似ている」ことと「同じ近隣地域である」ことを区別し、範囲の判定の考え方と、含めない場合の位置づけを説明できる。',
    hint: '留意事項は、川幅の広い河川が何を分断する場合があると言っているか。近隣地域は「地域的にまとまり」を示す地域。まとまりが切れているなら、西岸は何地域か。',
    criteria: [
      { id: 'c1', name: '直ちには含められない理由', ok: '近隣地域は地域的にまとまりを示す地域であり、川幅の広い河川は連たん性・地域の一体性を分断する場合がある、と示す', ask: '橋が多く、生活圏が一体になっている場合は結論が変わるか。' },
      { id: 'c2', name: '範囲の判定の方法', ok: '外延的に広がる地域について地域要因をくり返し調査分析し、その異同を明らかにして判定する（河川があることだけで決めない）、と示す', ask: '東岸と西岸で比べるべき地域要因を二つ挙げられるか。' },
      { id: 'c3', name: '含めない場合の位置づけ', ok: '特性が類似し代替・競争の関係があれば、同一需給圏内の類似地域として位置づけられる（事例を使うときは地域要因の比較が必要）、と示す', ask: '西岸の事例を使うとき、近隣地域の事例にはない作業は何か。' },
    ],
    model: '街並みが似ていることだけでは、西岸を近隣地域に含めることはできない。近隣地域は、ある特定の用途に供されることを中心として地域的にまとまりを示している地域であるところ、川幅が広い河川等は、土地、建物等の連たん性及び地域の一体性を分断する場合があるからである。そこで、対象不動産を中心に外延的に広がる地域について地域要因をくり返し調査分析し、東岸と西岸とで、最寄り駅や学校、商業施設への接近性などの地域要因に異同があるかを明らかにして、範囲を判定する。その結果、河川により一体性が分断され、地域要因を共通にしないと認められるときは、西岸は近隣地域には含まれない。この場合でも、西岸の住宅地は、近隣地域の特性と類似する特性を有し、不動産相互の間に代替、競争等の関係が成立するのであれば、同一需給圏内の類似地域として位置づけられ、その取引事例は地域要因の比較を行ったうえで用いることができる。',
    sourceIds: ['kijun', 'ryui'], excerpts: [EX.kinrin, EX.kasen, EX.meikaku, EX.ruiji, EX.jukyuken2], review: 'self-drafted',
  },
];

const KAKAKU_FLAGS = [
  { re: '(限定価格|特定価格)(は|とは)、?(一般的に)?市場性を有しない', msg: '限定価格と特定価格は「市場性を有する不動産」について求める価格です。市場性を有しない不動産について求めるのは特殊価格です。' },
  { re: '特殊価格(は|とは)、?市場性を有する不動産', msg: '特殊価格は、文化財等の「一般的に市場性を有しない不動産」について求める価格です。' },
  { re: '隣(接)?地.{0,12}(常に|必ず|当然に)限定価格', msg: '隣接地の取得が常に限定価格になるわけではありません。併合によって、正常価格と同一の市場概念の下での市場価値と乖離する場合です。' },
  { re: '正常価格(は|とは).{0,20}(実際に|現実に)(成立した|取引された)価格', msg: '正常価格は実際の取引価格ではなく、合理的と考えられる条件を満たす市場で「形成されるであろう」市場価値を表示する価格です。' },
];
const PU = { unit: 'theory-kakaku-shurui', unitTitle: '価格の種類', subject: 0, flags: KAKAKU_FLAGS };

const kakakuShurui = [
  {
    ...PU, id: 'theory-seijo-def', version: 1, format: 'verbatim', minutes: 3, title: '正常価格の定義（基準の文言）',
    prompt: '正常価格の定義を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '「市場性を有する不動産」「合理的と考えられる条件を満たす市場」「形成されるであろう市場価値」「適正な価格」を再現できる。',
    hint: '①どんな不動産について ②どんな情勢の下で、どんな条件を満たす市場で ③形成される「であろう」何を表示する ④どんな価格か。',
    verbatim: { text: EX.seijo.text, cloze: ['市場性を有する不動産', '現実の社会経済情勢の下で合理的と考えられる条件を満たす市場', '形成されるであろう市場価値', '適正な価格'] },
    criteria: [{ id: 'c1', name: '基準の文言で再現', kind: 'verbatim', ok: '市場性を有する不動産／現実の社会経済情勢の下で合理的と考えられる条件を満たす市場／形成されるであろう市場価値を表示／適正な価格、がある', ask: '「形成された」ではなく「形成されるであろう」となっているのはなぜか。' }],
    model: EX.seijo.text, sourceIds: ['kijun'], excerpts: [EX.seijo], review: 'checked',
  },
  {
    ...PU, id: 'theory-seijo-shijo', version: 1, format: 'recall', minutes: 3, title: '正常価格 ― 市場の三つの条件',
    prompt: '正常価格の前提となる「現実の社会経済情勢の下で合理的と考えられる条件を満たす市場」の三つの条件を挙げなさい。',
    goal: '参加の自由／取引形態／公開期間、の三つを落とさず言える。',
    hint: '(1)市場参加者について (2)取引形態について (3)対象不動産と市場の関係について。',
    criteria: [
      { id: 'c1', name: '(1) 自由意思による参加、参入・退出の自由', ok: '市場参加者が自由意思に基づいて市場に参加し、参入、退出が自由であること', ask: 'ここでいう市場参加者には、さらにどんな要件が付いているか。' },
      { id: 'c2', name: '(2) 取引形態が特別なものでない', ok: '取引形態が、市場参加者が制約されたり、売り急ぎ、買い進み等を誘引したりするような特別なものではないこと', ask: '競売は、この条件を満たすか。' },
      { id: 'c3', name: '(3) 相当の期間、市場に公開', ok: '対象不動産が相当の期間市場に公開されていること', ask: '留意事項は「相当の期間」をどう説明しているか。' },
    ],
    model: '(1) 市場参加者が自由意思に基づいて市場に参加し、参入、退出が自由であること。\n(2) 取引形態が、市場参加者が制約されたり、売り急ぎ、買い進み等を誘引したりするような特別なものではないこと。\n(3) 対象不動産が相当の期間市場に公開されていること。',
    sourceIds: ['kijun', 'ryui'], excerpts: [EX.seijo1, EX.seijo2, EX.soutou], review: 'self-drafted',
  },
  {
    ...PU, id: 'theory-seijo-sankasha', version: 1, format: 'verbatim', minutes: 5, title: '正常価格 ― 市場参加者の要件（基準の文言）',
    prompt: '正常価格の前提となる市場における「市場参加者」が満たすべき要件を、柱書（「なお、ここでいう市場参加者は…」）と五つの要件について、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '柱書（自己の利益を最大化／慎重かつ賢明に予測し、行動）と、①〜⑤（動機・知識や情報・労力や費用・最有効使用・資金調達能力）を再現できる。',
    hint: '①特別な「動機」 ②通常の「知識や情報」 ③通常必要な「労力、費用」 ④「最有効使用」を前提とした価値判断 ⑤買主の通常の「資金調達能力」。',
    verbatim: { text: EX.sankasha.text, cloze: ['自己の利益を最大化するため', '慎重かつ賢明に予測し、行動する', '売り急ぎ、買い進み等をもたらす特別な動機のないこと', '通常の知識や情報', '最有効使用を前提とした価値判断', '通常の資金調達能力'] },
    criteria: [{ id: 'c1', name: '柱書と五要件を基準の文言で再現', kind: 'verbatim', ok: '柱書（利益の最大化、慎重かつ賢明）と、動機／知識や情報／労力・費用／最有効使用／資金調達能力の五つがある', ask: '④があることで、正常価格と最有効使用の原則はどうつながるか。' }],
    model: EX.sankasha.text, sourceIds: ['kijun'], excerpts: [EX.sankasha], review: 'checked',
  },
  {
    ...PU, id: 'theory-gentei-def', version: 1, format: 'verbatim', minutes: 5, title: '限定価格の定義（基準の文言）',
    prompt: '限定価格の定義を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '「併合又は分割等に基づき」「市場価値と乖離することにより」「市場が相対的に限定される場合」「取得部分の当該市場限定に基づく市場価値」を再現できる。',
    hint: '①どんな不動産について ②何に基づき（併合・分割）③何と乖離することにより ④市場がどうなる場合の ⑤どの部分の、何に基づく市場価値か。',
    verbatim: { text: EX.gentei.text, cloze: ['不動産と取得する他の不動産との併合', '不動産の一部を取得する際の分割等', '正常価格と同一の市場概念の下において形成されるであろう市場価値と乖離する', '市場が相対的に限定される場合', '取得部分の当該市場限定に基づく市場価値'] },
    criteria: [{ id: 'c1', name: '基準の文言で再現', kind: 'verbatim', ok: '併合又は分割等／正常価格と同一の市場概念の下での市場価値と乖離／市場が相対的に限定／取得部分の当該市場限定に基づく市場価値、がある', ask: '「市場が相対的に限定される」とは、買い手がどうなることか。' }],
    model: EX.gentei.text, sourceIds: ['kijun'], excerpts: [EX.gentei], review: 'checked',
  },
  {
    ...PU, id: 'theory-gentei-rei', version: 1, format: 'recall', minutes: 3, title: '限定価格を求める場合 ― 三つの例',
    prompt: '不動産鑑定評価基準が、限定価格を求める場合として例示している三つを挙げなさい。',
    goal: '底地の併合／隣接不動産の併合／経済合理性に反する分割、の三つを言える。',
    hint: '併合が二つ、分割が一つ。併合の一つは借地関係。',
    criteria: [
      { id: 'c1', name: '借地権者による底地の併合', ok: '借地権者が底地の併合を目的とする売買に関連する場合', ask: '第三者が底地を買う場合と、何が違うのか。' },
      { id: 'c2', name: '隣接不動産の併合', ok: '隣接不動産の併合を目的とする売買に関連する場合', ask: '隣地を買えば必ず限定価格になるか。' },
      { id: 'c3', name: '経済合理性に反する分割', ok: '経済合理性に反する不動産の分割を前提とする売買に関連する場合', ask: '「経済合理性に反する」分割とは、残る土地がどうなる分割か。' },
    ],
    model: '(1) 借地権者が底地の併合を目的とする売買に関連する場合\n(2) 隣接不動産の併合を目的とする売買に関連する場合\n(3) 経済合理性に反する不動産の分割を前提とする売買に関連する場合',
    sourceIds: ['kijun'], excerpts: [EX.genteirei, EX.gentei], review: 'self-drafted',
  },
  {
    ...PU, id: 'theory-tokutei-def', version: 1, format: 'verbatim', minutes: 5, title: '特定価格の定義（基準の文言）',
    prompt: '特定価格の定義を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '「法令等による社会的要請を背景とする鑑定評価目的」「正常価格の前提となる諸条件を満たさない」「乖離することとなる場合」「経済価値」を再現できる。',
    hint: '①どんな不動産について ②何を背景とする鑑定評価目的の下で ③何を満たさないことにより ④何と乖離することとなる場合の ⑤不動産の何を表示する価格か。',
    verbatim: { text: EX.tokutei.text, cloze: ['法令等による社会的要請を背景とする鑑定評価目的の下で', '正常価格の前提となる諸条件を満たさないこと', '市場価値と乖離することとなる場合', '不動産の経済価値を適正に表示する価格'] },
    criteria: [{ id: 'c1', name: '基準の文言で再現', kind: 'verbatim', ok: '市場性を有する不動産／法令等による社会的要請を背景とする鑑定評価目的／正常価格の前提となる諸条件を満たさない／市場価値と乖離することとなる場合／経済価値、がある', ask: '限定価格の定義は「市場価値」で終わるが、特定価格は何で終わるか。' }],
    model: EX.tokutei.text, sourceIds: ['kijun'], excerpts: [EX.tokutei], review: 'checked',
  },
  {
    ...PU, id: 'theory-tokushu-def', version: 1, format: 'verbatim', minutes: 3, title: '特殊価格の定義（基準の文言）',
    prompt: '特殊価格の定義を、不動産鑑定評価基準の文言に沿って書きなさい。',
    goal: '「文化財等の一般的に市場性を有しない不動産」「利用現況等を前提とした」「経済価値」を再現できる。',
    hint: '①どんな不動産について ②何を前提とした ③不動産の何を表示する価格か。',
    verbatim: { text: EX.tokushu.text, cloze: ['文化財等の一般的に市場性を有しない不動産', 'その利用現況等を前提とした', '不動産の経済価値を適正に表示する価格'] },
    criteria: [{ id: 'c1', name: '基準の文言で再現', kind: 'verbatim', ok: '文化財等の一般的に市場性を有しない不動産／利用現況等を前提／経済価値を適正に表示、の3点がある', ask: '四つの価格のうち、「市場性を有しない」不動産について求めるのはどれだけか。' }],
    model: EX.tokushu.text, sourceIds: ['kijun'], excerpts: [EX.tokushu], review: 'checked',
  },
  {
    ...PU, id: 'theory-kakaku-4', version: 1, format: 'recall', minutes: 1, title: '四つの価格 ― 何が違うか',
    prompt: '正常価格、限定価格、特定価格、特殊価格を、「市場性のある不動産か」と「正常価格との違いが生じる理由」の二点で、一行ずつ整理しなさい。',
    goal: '四つの価格を、市場性の有無と、乖離の原因（併合・分割／法令等による社会的要請）で見分けられる。',
    hint: '市場性を有しないのは一つだけ。残り三つのうち、基本はどれか。乖離の原因が「併合・分割」なのはどれ、「法令等による社会的要請」なのはどれか。',
    criteria: [
      { id: 'c1', name: '正常価格が基本', ok: '市場性を有する不動産について求める基本の価格（合理的と考えられる条件を満たす市場での市場価値）と示す', ask: '基準は、求める価格は「基本的には」何だと言っているか。' },
      { id: 'c2', name: '限定価格と特定価格の区別', ok: 'どちらも市場性を有する不動産。限定価格は併合・分割等、特定価格は法令等による社会的要請を背景とする鑑定評価目的、と原因で分けている', ask: '証券化対象不動産の投資採算価値は、どちらに当たり得るか。' },
      { id: 'c3', name: '特殊価格', ok: '一般的に市場性を有しない不動産（文化財等）について、利用現況等を前提に求める、と示す', ask: '特殊価格に「市場価値」という語が出てこないのはなぜか。' },
    ],
    model: '正常価格：市場性を有する不動産。合理的と考えられる条件を満たす市場で形成されるであろう市場価値を表示する、基本となる価格。\n限定価格：市場性を有する不動産。併合又は分割等により市場が相対的に限定され、正常価格の市場価値と乖離する。\n特定価格：市場性を有する不動産。法令等による社会的要請を背景とする鑑定評価目的の下で、正常価格の前提となる諸条件を満たさないため乖離する。\n特殊価格：文化財等の一般的に市場性を有しない不動産。利用現況等を前提とした経済価値を表示する。',
    sourceIds: ['kijun'], excerpts: [EX.kakakusou, EX.seijo, EX.gentei, EX.tokutei, EX.tokushu], review: 'self-drafted',
  },
  {
    ...PU, id: 'theory-kakaku-apply', version: 1, format: 'apply', minutes: 5, title: '隣地の買い増し ― 求める価格の種類',
    prompt: 'Aは、間口が狭く使いにくい自分の土地の隣にあるB所有地を買い取り、自分の土地と一体で利用したいと考えている。AがB所有地を取得する際の鑑定評価で求める価格の種類は何か。理由とともに述べよ。また、Aの土地と一体にしても価値の増加が生じない場合はどうか。',
    goal: '限定価格の定義を事例に当てはめ、「隣地だから」ではなく「乖離が生じるから」という理由で説明できる。乖離がない場合を区別できる。',
    hint: '①併合によって何が生じるか（増分価値）②その結果、Aにとっての価値は、一般の第三者にとっての価値とどう違うか ③それが定義のどの語に当たるか。',
    criteria: [
      { id: 'c1', name: '結論：限定価格', ok: '隣接不動産の併合を目的とする売買に関連する場合であり、限定価格を求めると示す', ask: '基準の三つの例示のうち、どれに当たるか。' },
      { id: 'c2', name: '理由：乖離と市場の限定', ok: '併合により一体としての価値が増すため、Aにとっての価値が正常価格と同一の市場概念の下での市場価値と乖離し、市場が相対的に限定される、と定義に沿って説明する', ask: 'B所有地を第三者が買う場合の価格は、何価格か。' },
      { id: 'c3', name: '増加が生じない場合', ok: '乖離が生じないので市場は限定されず、正常価格を求めることになると示す', ask: '「隣地の取得＝限定価格」と覚えると、どこで誤るか。' },
    ],
    model: '求める価格は限定価格である。限定価格とは、市場性を有する不動産について、不動産と取得する他の不動産との併合等に基づき正常価格と同一の市場概念の下において形成されるであろう市場価値と乖離することにより、市場が相対的に限定される場合における取得部分の当該市場限定に基づく市場価値を適正に表示する価格をいう。本件は隣接不動産の併合を目的とする売買に関連する場合に当たる。AがB所有地を自分の土地と一体にすれば、間口の狭さが解消されて一体としての価値が増すから、Aにとっては、一般の第三者が取得する場合の市場価値を上回る価格で取得しても合理性がある。このように、併合に基づき市場価値との乖離が生じ、その価格で取得できる者がAに限定されるので、限定価格を求める。これに対し、一体にしても価値の増加が生じない場合には、市場価値との乖離が生じず、市場が限定されることもないから、求める価格は正常価格である。',
    sourceIds: ['kijun'], excerpts: [EX.gentei, EX.genteirei, EX.seijo], review: 'self-drafted',
  },
];

// 旧試作の7題。IDは移行仕様のとおり。theory-land-01 は定義を基準の文言に直した（version 2）。
// それ以外は計算・結論を検算したが、一次資料との照合は第2段階で行う（review: 'unchecked'）。
const L = (id, subject, title, prompt, hint, text, criteria, model, extra = {}) => ({
  id, version: 1, subject, title, prompt, hint, text, criteria, model, format: subject === 1 ? 'calc' : 'paragraph',
  minutes: 5, unit: 'legacy', unitTitle: '基礎演習（旧版から）', sourceIds: [], excerpts: [], review: 'unchecked', ...extra,
});
const cr = (...names) => names.map((n, i) => (typeof n === 'string' ? { id: 'c' + (i + 1), name: n } : { id: 'c' + (i + 1), ...n }));

const legacy = [
  L('theory-land-01', 0, '見込地の意義', '農地の周辺で宅地開発が進んでいる。見込地の定義を示し、この農地を宅地見込地と判断するための確認事項を述べよ。', '現況の説明から、地域の将来像へ。',
    '見込地は、地域の種別の転換という観点から捉える。隣接地の開発だけで判断せず、対象地を含む地域に転換の見込みがあるかを検討する。',
    cr('地域の範囲', '種別の転換', '転換の具体的根拠'),
    '見込地とは、宅地地域、農地地域、林地地域等の相互間において、ある種別の地域から他の種別の地域へと転換しつつある地域のうちにある土地をいう。本件では、宅地化を助長し又は阻害している規制、公共施設の整備や付近の建設の動向、造成の難易を調べ、対象農地を含む地域が宅地地域へ転換しつつあると認められるかを判断する。',
    { version: 2, sourceIds: ['kijun'], excerpts: [EX.def, EX.takuchi], flags: MIKOMI_FLAGS, review: 'self-drafted' }),
  L('practice-income-01', 1, '直接還元法で求める収益価格', '年間総収益960万円、年間総費用240万円、還元利回り4.5％。他の調整は不要とする。純収益と収益価格を万円単位で示し、計算過程を説明せよ。', '利回りは小数に直して使う。',
    '一期間の純収益を還元利回りで割る。分子と利回りは同じ収益概念に対応させる。',
    cr({ name: '純収益（万円）', number: { value: 720, unit: '万円' } }, { name: '利回りの換算', number: { value: 0.045, unit: '' } }, { name: '収益価格（万円）', number: { value: 16000, unit: '万円' } }),
    '年間純収益は960－240＝720万円。還元利回りは4.5÷100＝0.045である。よって収益価格は720÷0.045＝16,000万円となる。'),
  L('civil-registration-01', 2, '二重譲渡と登記', 'Aは土地をBに売った後、事情を知らないCにも売り、Cが先に移転登記を得た。未登記のBはCに所有権取得を対抗できるか。', '誰が先に何を備えたか。',
    '民法177条の第三者に該当する理由を、同じ土地について権利が競合する点から述べる。',
    cr('根拠条文', '第三者への当てはめ', '対抗の可否'),
    '民法177条により、不動産の物権変動は登記がなければ第三者に対抗できない。Cは同一土地の買主として登記の欠缺を主張する正当の利益を有する第三者であり、先に登記を得た。未登記のBはCに所有権取得を対抗できない。',
    { flags: [{ re: 'Bは(Cに)?(所有権(取得)?を)?対抗できる(?!か)', msg: '結論が逆になっていませんか。未登記のBは、登記を備えたCに対抗できません。' }] }),
  L('econ-rent-01', 3, '家賃規制と超過需要', '右下がりの需要曲線と右上がりの供給曲線を想定する。均衡家賃より低い上限を設けると、住宅市場に何が起きるか。', '同じ上限家賃で需要量と供給量を比べる。',
    '価格の変化による曲線上の移動を考える。上限が均衡より高ければ規制は効かない。',
    cr('需要量の変化', '供給量の変化', '市場の状態'),
    '均衡家賃より低い上限家賃では、均衡時より需要量は増え、供給量は減る。需要量が供給量を上回るため超過需要が生じ、住宅が不足する。',
    { flags: [{ re: '超過供給', msg: '上限家賃が均衡より低いとき、生じるのは超過需要です。' }] }),
  L('accounting-impairment-01', 4, '固定資産の減損判定', '日本基準を前提とする。減損の兆候がある資産グループについて、減損損失の認識と測定の違いを説明せよ。', 'どの段階で割引前の金額を使うか。',
    '認識は損失を計上するかの判定、測定は計上額の決定。回収可能価額は正味売却価額と使用価値の高い方。',
    cr('割引前の比較', '比較対象', '減額先'),
    '割引前将来キャッシュ・フローの総額が帳簿価額を下回る場合、減損損失を認識する。測定では帳簿価額を回収可能価額まで減額し、その差額を減損損失とする。'),
  L('theory-station-01', 0, '新駅計画と最有効使用', '住宅地域で新駅の構想が公表された。駅前店舗への転用を最有効使用と即断できない理由を、予測の観点から述べよ。', '構想と事業決定を区別する。',
    '将来の変化が現在の価格に及ぼす影響を検討するには、実現の蓋然性と時期を吟味する。',
    cr('実現の確度', '時間軸', '採算の検証'),
    '構想段階では新駅の実現可能性や開業時期が不明である。計画の熟度、店舗需要、転用費用を検証し、住宅利用の継続とも収益性を比較する必要がある。',
    { sourceIds: ['kijun', 'ryui'], excerpts: [EX.saiyuko, EX.gaizen], review: 'self-drafted' }),
  L('practice-time-01', 1, '時点修正の方向', '事例の取引単価は30万円／㎡。価格指数は取引時100、価格時点106。他の補修正は不要とする。修正後の単価と理由を述べよ。', '基準となる時点の指数を分母に置く。',
    '取引価格を価格時点の水準へそろえる。上昇局面で結果が小さくなっていないか検算する。',
    cr('取引時の指数を分母に置く', '価格時点の指数を分子に置く', { name: '単価（万円／㎡）', number: { value: 31.8, unit: '万円/㎡' } }),
    '取引時から価格時点までに価格水準が6％上昇したため、取引時の指数100を分母に置く。30×106÷100＝31.8万円／㎡となる。'),
];

export const QUESTIONS = [...mikomichi, ...hendoYosoku, ...saiyuko, ...chiikiBunseki, ...kakakuShurui, ...GEN.flatMap(g => g.questions), ...legacy];
// ホームと問題集に出す順。鑑定理論は基準の章立てではなく、過去問の出方に沿って並べる。
export const UNITS = ['theory-mikomichi', 'theory-hendo-yosoku', 'theory-saiyuko', 'theory-chiiki-bunseki', 'theory-kakaku-shurui', ...GEN.flatMap(g => g.units)];
export const qById = id => QUESTIONS.find(q => q.id === id);

// 時間別の入口。空き時間に合う形式を選ぶ。
export const SLOTS = [
  { minutes: 1, label: '1分', formats: ['recall'], desc: '結論候補を一行' },
  { minutes: 3, label: '3分', formats: ['outline', 'verbatim', 'recall'], desc: '骨子・原文の再現' },
  { minutes: 5, label: '5分', formats: ['paragraph', 'apply', 'calc'], desc: '一段落を自力で' },
  { minutes: 15, label: '15分', formats: ['paragraph', 'apply'], desc: '単元を通して' },
];
