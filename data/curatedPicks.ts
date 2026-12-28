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
  { id: 5557, note: 'トルコ産SerbetliのTurkish Baklava。バクラヴァの蜜とナッツの甘さを狙った、トルコらしいデザート系。' },
  { id: 1752, note: 'ロシア産DarksideのVirgin Peach。ピーチの瑞々しい甘みを素直に狙った、ロシア系フルーツの定番。' },
  { id: 4796, note: '米国産TangiersのNoir Lemon。レモンをタバコ感のあるNoirラインで仕上げた、骨太な柑橘系。' },
  { id: 3565, note: 'エジプト産NakhlaのChocomint。チョコとミントを合わせた、定番のデザート×清涼の組み合わせ。' },
  { id: 5595, note: 'インドネシア産TombaccoのWhiteline Melon。メロンの甘さを軽めのラインで楽しむフルーツ系。' },
  { id: 5115, note: '米国産TrifectaのTobacco Cherry Plum。チェリーとプラムの果実味を合わせたフルーツ系。' },
  { id: 2823, note: '米国産HookafinaのChai Latte。チャイとミルクの組み合わせで、スパイスとクリーミーさが同居する一本。' },
  { id: 3382, note: 'ヨルダン産MazayaのCoffee with Cardamom。コーヒーにカルダモンを合わせた、中東らしい組み合わせ。' },
  { id: 184, note: 'UAE産Al FakherのCola。コーラをそのままフレーバー化した、遊び心のある清涼飲料系。' },
  { id: 4626, note: '米国産StarbuzzのBold Golden Grape。Boldラインのゴールデングレープで、ぶどうの甘みを濃く出した一本。' },
]
