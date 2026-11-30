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
  { id: 451, note: 'ヨルダン産Al WahaのAfter Nine。チョコレートとクールミントが溶け合う、アフター・エイト着想のデザート系定番。' },
  { id: 1316, note: 'ロシア産BoncheのLavender。シーシャでは稀なラベンダー花香を端正に仕立てた、落ち着いたフローラル系の異色作。' },
  { id: 894, note: '米国産AzureのKokutou。日本の黒砂糖に着想した深いコクと芳醇な甘みが際立つ、和洋折衷の希少なデザート系。' },
  { id: 3181, note: 'UAE産LayalinaのCOGNAC。コニャック蒸留酒の豊かな熟成香をシーシャに翻訳した、中東発の大人向け甘香系。' },
  { id: 2928, note: 'ロシア産JentのBourbon Whiskey。バーボンの木樽熟成香とバニラ甘みを再現した、タバコ感と競い合うウイスキー系。' },
  { id: 3757, note: 'スペイン産OverdozzのHeat Wave。欧州発の個性派ブランドが放つ、熱波を想起させる刺激的なフルーツ+スパイス系。' },
  { id: 3863, note: 'トルコ産RevoshiのBiscuit Flavored。甘いバタービスケットの香りをタバコに素直に移植したデザート系の一本。' },
  { id: 3382, note: 'ヨルダン産MazayaのCoffee with Cardamom。コーヒーとカルダモンを融合させた中東の定番コンボを率直に体現。' },
  { id: 4772, note: '米国産TangiersのCane Mint。サトウキビ由来のほのかな甘みを纏った強烈な清涼感が特徴の、ミント系の基準作。' },
  { id: 740, note: 'UAE産AlfakhamahのExotic Jasmine。ジャスミンの濃密な花香を前面に立てた、中東らしい豪奢なフローラル系。' },
]
