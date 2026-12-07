/**
 * トップページ § 003 「Latest Additions」に載せる手選びフレーバー。
 *
 * shisha-update で新規フレーバーを取り込んだら、その回の追加分から見栄えの良いものを
 * 6 件選んでここを書き換える (手順は .claude/skills/shisha-update/SKILL.md)。
 *
 * - `id` は shishaData の id と一致させる。並び順がそのまま UI の表示順
 * - 画像が public/images/flavors/<id>.<ext> にあるものを選ぶ (無いと空のカードになる)
 * - ブランド・産地・系統が偏らないように選ぶ (同一ブランドは最大 2 件)
 * - 空配列にすると homeSections.getLatestFlavors が自動選定 (lastAddedIds の先頭) にフォールバックする
 */
export const LATEST_ADDITIONS: number[] = [
  5711, // SEBERO Arctic Mix Tropic Berry 100g (ロシア / モルドバ)
  5684, // Azure Gold Line Matcha Mint 250g (アメリカ)
  5731, // SEBERO Classic Tomato 100g (ロシア / モルドバ)
  5693, // Azure Gold Line Root Beer 250g (アメリカ)
  5667, // Tombacco Whiteline VANILLA (インドネシア) — 前回選定から継続
  5625, // Debaj Green Lemon (UAE) — 前回選定から継続
]
