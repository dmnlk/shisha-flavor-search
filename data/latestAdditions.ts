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
  5778, // DARKSIDE Blueberry Blast 2.0 30g (ロシア)
  5749, // BAZA Butter 250g (ロシア)
  5783, // JENT Jasmine Oolong 100g 瓶 (ロシア / モルドバ)
  5759, // BAZA Mineral Water 250g (ロシア)
  5785, // JENT Mojito 100g 瓶 (ロシア / モルドバ)
  5684, // Azure Gold Line Matcha Mint 250g (アメリカ) — 前回選定から継続
]
