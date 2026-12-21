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
  { id: 4845, note: '米国産TangiersのNoir Pumpkin。パンプキンの素朴な甘みを据えた、Noirラインらしい濃厚な秋のフレーバー。' },
  { id: 1752, note: 'ロシア産DarksideのVirgin Peach。ピーチの瑞々しい甘みを素直に狙った、ロシア系フルーツの定番。' },
  { id: 2641, note: '米国産FumariのMojito Mojo。ミントとライムのモヒート系で、爽快感を求める人向けの清涼系。' },
  { id: 4297, note: 'トルコ産SerbetliのPistachio Ice Cream。ピスタチオのアイスクリームを思わせるナッツ系デザート。' },
  { id: 3525, note: 'エジプト産El NakhlaのCoconut。ココナッツの甘い香りが主役の、トロピカル系のシンプルな一本。' },
  { id: 5666, note: 'インドネシア産TombaccoのTokyo Matcha Wafer。抹茶とウエハースを組み合わせた、和テイストのデザート系。' },
  { id: 2823, note: '米国産HookafinaのChai Latte。チャイとミルクの組み合わせで、スパイスとクリーミーさが同居する一本。' },
  { id: 3382, note: 'ヨルダン産MazayaのCoffee with Cardamom。コーヒーにカルダモンを合わせた、中東らしい組み合わせ。' },
  { id: 184, note: 'UAE産Al FakherのCola。コーラをそのままフレーバー化した、遊び心のある清涼飲料系。' },
  { id: 5377, note: 'ロシア産DogmaのLemon Drops。レモンキャンディを連想させる、甘酸っぱい柑橘系。' },
]
