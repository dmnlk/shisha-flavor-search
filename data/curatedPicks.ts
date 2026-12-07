/**
 * 編集部による手選びフレーバー。トップページ § 005 「Editor's Selection」で使用。
 *
 * - `id` は shishaData の id と一致させる
 * - `note` は 1 行の日本語短評 (省略可。無いときはカードのみ表示)
 * - 画像が public/images/flavors/<id>.<ext> にあるもの優先で選ぶと見栄えが良い
 * - 並び順がそのまま UI の表示順
 */
export interface CuratedPick {
  id: number
  note?: string
}

export const EDITORS_PICKS: CuratedPick[] = [
  { id: 2951, note: 'ロシア産JentのCigar Lavenderシリーズ。ラベンダーの深い花香をシガー調の重厚さで包んだ、類を見ないフローラル系の異色作。' },
  { id: 4831, note: '米国産TangiersのNoir Clove。クローブ（丁子）の刺激的な辛みと甘みが直球で伝わる、スパイス系の剛直な一本。' },
  { id: 86, note: 'インド産AfzalのMango Lassi。熟したマンゴーの甘みにラッシーのまろやかな乳味を合わせた、インド着想のデザート系。' },
  { id: 4069, note: 'ヨルダン産Samurai BlondのDamascus Rose。ダマスクローズの優美な花香が前面に出る、中東産フローラル系の格調ある一本。' },
  { id: 878, note: '米国産AzureのBlack Line Copacabana。ブラジルの海浜地名を冠したトロピカルカクテル風のフルーツ系。' },
  { id: 2418, note: '米国産Eternal SmokeのMasala Chai。インドのスパイス茶に着想した複数のスパイスが絡み合う芳醇なチャイ系。' },
  { id: 5517, note: 'トルコ産SerbetliのIce Bodrum Tangerine。リゾート地ボドルム着想のタンジェリンにクールが加わる、鮮烈な柑橘系。' },
  { id: 2618, note: '米国産FumariのLemon Mint。鮮烈なレモンの酸みとミントの清涼感が一体となった、端正な柑橘ミント系の代表格。' },
  { id: 1202, note: 'ヨルダン産BangBangのCappuccino。エスプレッソの苦みとミルクフォームの甘みが溶け合う定番コーヒー系の安定した一本。' },
  { id: 3880, note: 'トルコ産RevoshiのGrape。熟したグレープの甘みを率直に再現した、ベーシックで使いやすいフルーツ系の素材感ある一本。' },
]
