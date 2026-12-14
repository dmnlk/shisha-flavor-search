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
  { id: 34, note: 'トルコ産AdalyaのHavana。キューバの首都に着想したラム調の甘みとタバコのニュアンスが絡む、ラテン系カクテルテイストの異色作。' },
  { id: 1329, note: 'ロシア産BoncheのSingapore Sling。チェリーリキュールと柑橘が絡む伝説的シンガポールカクテルに着想した、鮮やかなフルーツカクテル系。' },
  { id: 1349, note: 'ヨルダン産ButaのBlueberry Cake。熟したブルーベリーの酸みとケーキ生地のバニラ甘みが一体になった、リッチなデザート系。' },
  { id: 467, note: 'ヨルダン産Al WahaのCinnamon。シナモンの温かいスパイス感と甘みが直球で届く、中東産スパイス系の素材感ある定番。' },
  { id: 5426, note: 'ロシア産DeusのOrange Blossom。オレンジの花から抽出した繊細なフローラルノートと柑橘の軽さが際立つ、華やかな一本。' },
  { id: 3174, note: 'UAE産LayalinaのCafe Cream。コーヒーのコクとクリームのまろやかな甘みが溶け合う、中東産コーヒー系のデザートフレーバー。' },
  { id: 5042, note: '米国産TrifectaのCucumber Mojito。キュウリの清涼なグリーン感とミントのモヒートが組み合わさった、ユニークなハーブ系。' },
  { id: 3012, note: 'トルコ産JiBiARのCardamom。カルダモンの複雑な辛みと芳香が前面に出る、中東茶文化に根ざしたスパイス系の異色作。' },
  { id: 4645, note: '米国産StarbuzzのBold Spiced Chai。シナモン・カルダモン・ジンジャーが折り重なる、本格インドチャイ着想の重厚なスパイス系。' },
  { id: 5327, note: 'ロシア産MustHaveのEarl Grey。ベルガモットの爽やかな柑橘香と紅茶のタンニン感を再現した、本格ティー系の端正な一本。' },
]
