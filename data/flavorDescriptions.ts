import { normalizeFlavorName } from '../lib/tags/flavorTagger'
import { brandSlug } from '../lib/utils/brandNormalizer'
import type { ShishaFlavor } from '../types/shisha'

import { EDITORS_PICKS } from './curatedPicks'

/**
 * フレーバー詳細ページ「Tasting note」用の日本語説明。
 *
 * - キーは `flavorDescriptionKey(manufacturer, productName)` の結果
 *   (`brandSlug` + `normalizeFlavorName` の複合キー)。同一フレーバーの
 *   サイズ違い・表記ゆれ id をまとめて 1 エントリでカバーする。
 * - 公知のテイスト情報に基づく記述のみ。確信が持てないフレーバーは
 *   このファイルに載せず未記載のままにする方針 — 根拠のない捏造をしないこと。
 * - 大半のフレーバーには説明が無い前提。呼び出し側 UI は `null` のとき
 *   セクションごと非表示にする (brandDescriptions.ts と同じ扱い)。
 * - トップページ Editor's Selection の手書き `note` (curatedPicks.ts) は
 *   id フォールバックとして再利用する。名前キーのエントリが優先。
 *
 * Client-safe: fs 非依存。ただし詳細ページはサーバー側で解決して props で渡す。
 */

const AL_FAKHER_TWO_APPLES =
  'りんごにアニス(八角様)の薬草的な香りを重ねた中東伝統のダブルアップル。Al Fakherの看板であり、シーシャの定番中の定番。'
const AL_FAKHER_TWO_APPLES_MINT =
  'ダブルアップルにミントの清涼感を加えたバリエーション。アニスの甘い香りと冷涼な後味の組み合わせ。'
const TANGIERS_CANE_MINT =
  'ダークリーフのTangiersを代表するピュアミント。強い清涼感とタバコ感を併せ持ち、単体でもミックスのベースでも定番。'

// SEBERO — 財務省公告に別名で登録されている同一商品向けの共有説明
const SEBERO_EZHEVIKA =
  '熟したブラックベリーの野性的な甘酸っぱさを再現。htreviewsでは評価数が少なく賛否が割れており、「ソロだと石鹸っぽさが出るのでミックス向き」という指摘が目立つ (リピート意向50%)。'
const SEBERO_BLACK_FEIJOA =
  'フェイジョアの果肉の甘酸っぱさを狙った一本。htreviewsでは「草っぽい甘さのフェイジョアでハーブ系ミックスに合う」という評と「フェイジョアに程遠い」という酷評が拮抗し、リピート意向33%と評価は厳しい。'
const SEBERO_BLACK_SOURNESS =
  'シベリア産を謳う酸っぱいクランベリー。htreviewsでは「クランベリーとは分かるが香りが弱く、土っぽさを感じる」という指摘が多く、4点評価が中心ながらリピート意向59%と評価は伸び切らない。'

// Azure — Black Line / Gold Line で着香が共通の銘柄向けの共有説明
const AZURE_ALASKAN_ICE =
  '甘さやビターさを排した純粋な清涼感だけのアイス系。hookah-reviews.comでは90点で「AFBMのPolar Freezeに近いクリアでシャープな冷たさ」と高く評価された。単体では単調だが3〜4g混ぜるだけで効くのでミックスの清涼剤として使いやすい。'
const AZURE_APPLE_CIDER =
  'シナモンやナツメグ、オールスパイスを効かせた青りんご系。hookah-reviews.comでは66点で「りんご2・青りんご1・シナモン1ほどの構成だが、余韻でシナモンの土っぽさが悪目立ちする」と辛口に評された。'
const AZURE_BARISTAS_CHOICE =
  'ビターさが前に立つストレートなコーヒー。hookah-reviews.comでは65点ながら「クラシックなコーヒー系と今風の中間で、適当に調節しても焦げたり崩れたりしにくい」と評価 (評者自身がコーヒー系を苦手と明記)。バニラ系やチョコ系との少量ミックス向き。'
const AZURE_BERMUDA_MINT =
  'Azure最強を謳うミント。hookah-reviews.comでは77点で「クリアでシャープな清涼感に控えめな甘さと微かなビター」と評され、清涼感の強さは同社Morocco Menthaより少し上、TFDのDurty Mintと同程度とされる。フルーツ系との相性が良い。'
const AZURE_BERRYMANIA =
  'ブルーベリー4・ストロベリー2・ラズベリー1ほどのベリーミックス。hookah-reviews.comでは79点で「濃いブルーベリーキャンディやジャムのような分かりやすい香り」と評価。htreviewsでも4点評価が中心で、火加減が適当でも崩れにくい。'
const AZURE_CACTUS_BLAST =
  '名前に反してサボテンではなく、パイナップル主体にマンゴーを重ねたトロピカルソーダ。hookah-reviews.comでは76点で「紙パックのフルーツオレのような香り」と評された。htreviewsでは賛否が分かれリピート意向は50%。'
const AZURE_CALIFORNIA_BLUE =
  'ブルーベリーにミントを合わせた鉄板ミックス。hookah-reviews.comでは76点で「Berrymaniaが濃いブルーベリーキャンディなら、こちらはブルーベリーの板ガムに少しの清涼感」と評され、清涼感はAl Fakherのミントの1/3ほどと穏やか。'
const AZURE_COCOMANIA =
  'ブルーベリー系にココナッツを少量重ねたミックス。hookah-reviews.comでは77点で「半透明のココナッツジュースと乳白色のココナッツミルクを半々にしたようなイメージ」と評され、ココナッツ系にありがちな辛みやゴム臭が無いのが利点。'
const AZURE_COLA =
  'コーラ飲料そのものの再現を狙った一本。hookah-reviews.comでは72点で「吐き終わりの余韻はコーラを飲んだ後の口中そのものだが、吸っている最中は輪郭がぼやけてコーララムネ寄り」と評価。htreviewsは母数こそ少ないが5点評価が付いている。'
const AZURE_COPACABANA =
  'リオデジャネイロのビーチ名を冠したスイカ×ミント。代理店は「フレッシュウォーターメロンミント」と紹介しており、日本では馴染みの薄い組み合わせだが海外では各社が作る定番構成。'
const AZURE_COSMOS =
  '公式はグレープフルーツにラズベリーを合わせたミックスとするが、hookah-reviews.comでは80点で「ラズベリーはほとんど分からず、厚みのあるビターさが特徴のグレープフルーツ単体と思った方が楽しめる」と評価。弱火でビター、強火で酸味が立つ。'
const AZURE_CUCUMELON =
  'メキシコなどで食べられる小さなウリ「キューカメロン」を模した変わり種。代理店は「Cool Cucumberからミントを抜いてスイカの甘みを足した感じ」と説明しており、青臭さが強いためウリ系好き向け。'
const AZURE_D_CHERRY =
  '赤黒く濃厚なダークチェリー。代理店によればTangiersのDark Cherryを手本に「使いやすく分かりやすいダークチェリーが他に無かった」ことから開発された銘柄で、チェリーパイのジャムのような濃さが特徴。'
const AZURE_DUBAI_APPLE =
  '玄人好みのダブルアップル。hookah-reviews.comでは77点で「粉コショウのような香りが主役でリコリスは控えめ」と評され、他社のダブルアップルとは大きく異なる。火加減で香りが変わりにくく扱いやすい一方、単体では飽きやすい。'
const AZURE_GRAPEFRUIT =
  '代理店がAzure本社に依頼して共同開発したグレープフルーツ。作りやすさと味持ちをテーマに設計されており、ファンネルでは爽やかに、エジプシャンボウルでは酸味が出やすいとされる。'
const AZURE_ICE_PEAR =
  'カリフォルニア産の西洋梨の甘みとジューシーさをアイスで引き締めた一本。代理店によれば梨7・アイス3ほどの構成であくまで梨が主役で、味持ちの良さが持ち味。バニラを足すとデザート系にもなる。'
const AZURE_LEMONGRASS =
  '酸味の控えめなライトなレモン系に、若草のようなクセの無いグリーンな香りを重ねたハーブ系。hookah-reviews.comでは79点で「レモングラスを知っていれば納得の再現度」と評価。やや弱めの火加減で維持しないと酸味に埋もれる。'
const AZURE_LIFES_PEACH =
  '缶ジュースのネクターを少し濃くしたような、甘さの強い桃。hookah-reviews.comでは77点で「実物の桃ではなくジュース寄りだが、輪郭がはっきりしてメリハリがある」と評価された。火の調節は難しくない。'
const AZURE_LIME =
  'カクテル用ライムシロップやリキュールを思わせるライム単体。hookah-reviews.comでは79点で「TFDのLimeやSBVのFresh Limeとよく似た、実物より皮を強調した香り」と評され、輪郭が明確でミックスでも主張が残る。'
const AZURE_LIME_COLA =
  'ライムとコーラを1本にまとめた銘柄。2023年にAzure工場で試作され、代理店曰く「黄金比率」を突き詰めて製品化が決まった経緯を持つ。人気の2種を混ぜる手間なく吸えるのが利点。'
const AZURE_LIMONCELLO =
  'イタリアのレモンリキュールを模した、シーシャでは珍しく酸味の立つレモン。hookah-reviews.comのGold Line評は81点で「クラシックなレモン系にアルコールを模した人工的なビターさが少し乗る」。火が強いと酸味が出過ぎるので弱めが無難。'
const AZURE_MANGO_CHEESECAKE =
  'マンゴーとクリームがほぼ半々のデザート系。hookah-reviews.comでは84点で「チーズ感はほとんど無く実質マンゴー×クリームだが、濃いめのマンゴーラッシーとして完成度が高い」と評価。火加減が適当でも崩れにくい。'
const AZURE_MEXICOLA =
  'メキシコの瓶コーラを模したスパイシー寄りのコーラ。hookah-reviews.comでは79点で「実物のコーラとコーララムネの中間で、シーシャのコーラ系としては珍しく再現度が高い」と評価。シナモン感は中盤でピークアウトする。'
const AZURE_PAPAYA =
  '熟したパパイヤの果汁感を主役にしたトロピカル系。代理店は「一番近いのはTangiersのPapaya Sorbet」と表現し、Royal MangoやQueen Of Fruits、Passion Fruitが好きな人向けと位置づけている。'
const AZURE_PASSION_FRUIT =
  '甘酸っぱさが軽やかな常夏系パッションフルーツ。代理店は単体でも吸える上にマンゴー・グアバ・パインなど何と混ぜても喧嘩しない使いやすさを推しており、神津島の特産に着想を得てAzureへ製造を依頼した経緯がある。'
const AZURE_PINKY =
  'ピンクグレープフルーツにストロベリー、少量のラズベリーを重ねたミックス。代理店によればAzure代表がロシアでMustHaveのPinkmanを吸って気に入り、それを手本に作らせたAzure版ピンクマン。'
const AZURE_POMEGRANATE =
  'ザクロの再現度が高い一本。hookah-reviews.comでは74点で「甘さの後ろに実物特有の土臭さがあり、MustHaveのRed Bombと双璧」と評価された。陶器のファンネルだと土臭さが強く出る。'
const AZURE_QUEEN_OF_FRUITS =
  '代理店の11周年記念フレーバーで、テーマはマンゴスチン。倒産したHookahHookah社のMangosteenを約1年かけてAzure工場で復刻したもので、トロピカルフルーツの甘さと透明感を併せ持つ。'
const AZURE_RASPBERRY_VANILLA =
  '同社Royal Raspberry7・Vanilla Bean3ほどのバランスで作られた濃厚なラズベリー。代理店は「グリコのパナップにそっくり」と表現しており、売れ行きに苦戦したラズベリーと品切れ続きのバニラを掛け合わせた企画と説明している。'
const AZURE_SOLANA_BEACH =
  'カリフォルニアのビーチ名を冠したメロン系ミックス。代理店によればかき氷のメロンシロップを軸にした甘い構成で、Azure代表がTangiersのForeplay on the Beachを念頭に作ったとされる。'
const AZURE_SOUR =
  'ハリボーのサワーグミのザラメを舐めたような、柑橘系の酸味を前面に出した一本。Azure代表企画の銘柄で、代理店はエジプシャンボウルで作るとより酸味が出ること、フルーツ系に30〜40%足す使い方を勧めている。'
const AZURE_STRAWBERRY_GUAVA =
  'ストロベリー3・グアバ1ほどのミックス。hookah-reviews.comでは68点で「イチゴのヘタのような青臭さが強いクラシック系ストロベリーが主体で、グアバは分かりにくい」と評され、htreviewsでも評価は低調。'
const AZURE_STRONG_LYCHEE =
  'どんな作り方でも濃厚に出るよう2024年に調整されたライチ。シリコンボウルなどで薄く感じる人がいたことを受けて香りを強めた改良版で、代理店の看板であるライチ系の中ではミックス用途に重宝される。'
const AZURE_WATERMELON =
  '甘くさっぱりとしたスイカ。公式は「スイカバーのような瑞々しい甘さ」と表現しており、夏向けの素直なフルーツ系として位置づけられている。'
const AZURE_CINNAMON_COOKIE =
  'シナモン入りのバターキャンディのような焼き菓子系。hookah-reviews.comでは79点で「主役はヴェルタース・オリジナル系のバターキャンディ香で、そこにシナモンが少々」と評価。バターは強火、シナモンは弱火で出るため火の調節が難しい。'

// DEUS — 財務省公告に別表記で登録されている同一銘柄向けの共有説明
const DEUS_GUINNESS =
  'スタウトビールを模した、麦芽の甘みとホップの苦みにコーヒーやチョコのニュアンスが乗る味。htreviewsではDEUSでも上位の人気で (評価161件・4点61%・5点21%・リピート意向88%)、黒パンやクワスに近い香ばしさが好評。アルコール感は薄く、甘くない変化球として支持されるがミックス相手は選ぶ。'
const DEUS_PINK_GRAPEFRUIT =
  'ピンクグレープフルーツの果肉を思わせる甘酸っぱさに、ほのかな苦みと花のニュアンス。htreviewsではDEUSの中でも安定した高評価で (評価54件・4点61%・5点13%・リピート意向83%)、ソロでもミックスでも使いやすいと好評。ただしロットによってバラの香りが前に出るという報告があり、過熱にも弱い。'

export const FLAVOR_DESCRIPTIONS: Record<string, string> = {
  // Al Fakher — Two Apples 系 (サイズ・表記ゆれをキー別にカバー)
  'al-fakher:two apple': AL_FAKHER_TWO_APPLES,
  'al-fakher:two apples': AL_FAKHER_TWO_APPLES,
  'al-fakher:shisha molasses two apple': AL_FAKHER_TWO_APPLES,
  'al-fakher:two apples mint': AL_FAKHER_TWO_APPLES_MINT,
  'al-fakher:two apples with mint': AL_FAKHER_TWO_APPLES_MINT,
  'al-fakher:shisha molasses two apples with mint': AL_FAKHER_TWO_APPLES_MINT,

  // Adalya
  'adalya:love66':
    'パッションフルーツ・スイカ・メロンにミントを効かせたAdalyaの看板ミックス。甘さと清涼感のバランスで世界的に人気。',
  'adalya:lady killer':
    'メロン・マンゴー・ブルーベリーにミントを重ねたフルーツミックス。Love66と並ぶAdalyaの代表作。',
  'adalya:the two apples':
    'トルコ・Adalya流のダブルアップル。りんごの甘みにアニスの香りを効かせた伝統系フレーバー。',

  // Azure — hookah-reviews.com (byダビデ) / htreviews.org / 日本総代理店 tokyoshisha.com /
  // ばんびえん (vangviengshisha.com) の情報を要約 (2026-09 時点)。
  // Black Line = カリフォルニア産ダークリーフ (重め)、Gold Line = ウォッシュド (軽め) で、
  // 同名フレーバーは着香が共通。hookah-reviews.com は原則 Black Line 版のみをレビューして
  // いるため、Gold 側では点数の出典ラインを本文に明記している。
  // 公開情報が見つからなかった Black Berry / Cherry Coke / Green Apple / MXN Cola /
  // Whisky / White Chai / White Jasmine Chai は意図的に未記載。
  'azure:hookah tobacco black line alaskan ice': AZURE_ALASKAN_ICE,
  'azure:hookah tobacco black line apple cider': AZURE_APPLE_CIDER,
  'azure:hookah tobacco black line barista s choice': AZURE_BARISTAS_CHOICE,
  'azure:hookah tobacco black line bermuda mint': AZURE_BERMUDA_MINT,
  'azure:hookah tobacco black line berrymania': AZURE_BERRYMANIA,
  'azure:hookah tobacco black line blueberry':
    'ダークリーフらしい吸いごたえのあるブルーベリージャム系。hookah-reviews.comでは71点で「香りはややサッパリめだが甘さは強めという変わったブルーベリーで、ツンとしたキレが強く輪郭がはっきりしている」と評され、ミックスでも主張が残る。',
  'azure:hookah tobacco black line cactus blast': AZURE_CACTUS_BLAST,
  'azure:hookah tobacco black line california blue': AZURE_CALIFORNIA_BLUE,
  'azure:hookah tobacco black line cocomania': AZURE_COCOMANIA,
  'azure:hookah tobacco black line cola': AZURE_COLA,
  'azure:hookah tobacco black line copacabana': AZURE_COPACABANA,
  'azure:hookah tobacco black line cosmos': AZURE_COSMOS,
  'azure:hookah tobacco black line cucumelon': AZURE_CUCUMELON,
  'azure:hookah tobacco black line d cherry': AZURE_D_CHERRY,
  'azure:hookah tobacco black line down under':
    'キウイ5・ブルーベリー3・アイス2ほどのミックス。Azureのオーストラリア法人が現地限定で開発した銘柄で、現地でAl Fakherのキウイ×ブルーベリー×ミントの組み合わせが人気だったことから製品化された。代理店は飽きの来ない味と評価している。',
  'azure:hookah tobacco black line dubai apple': AZURE_DUBAI_APPLE,
  'azure:hookah tobacco black line grapefruit': AZURE_GRAPEFRUIT,
  'azure:hookah tobacco black line green tea':
    '日本限定のグリーンティーをダークリーフで仕上げた濃厚版。代理店は「Gold Lineより渋く深く重い、苦味手前のくどいぐらい濃厚な仕上がり」「京都の抹茶のよう」と表現しており、味が濃く寿命が長いためミックスのベースにも向く。',
  'azure:hookah tobacco black line grow a pear':
    '甘みと酸味の均衡した洋梨。hookah-reviews.comでは82点で「熟していない固めの洋ナシ、あるいはシンプルな青りんご系」と評され、弱めの火加減で維持すると洋梨らしさが出る。ダークリーフのBlack LineはGold Lineより果実感が強いとされる。',
  'azure:hookah tobacco black line guavi':
    'グアバ50・キウイ30・ライム20のミックス。グアバの濃厚な甘み、キウイの刺すような酸味、ライムのほろ苦い酸味が時間差で来る構成で、同じ代理店が考案したDown Underと方向性が近い。',
  'azure:hookah tobacco black line ice lime':
    '凍らせたライムの鋭い酸味と強い冷感を組み合わせたアイス系。アメリカで人気化して2026年3月に日本へ入ってきた新しい銘柄で、公開されている情報は代理店の告知にとどまる。',
  'azure:hookah tobacco black line ice pear': AZURE_ICE_PEAR,
  'azure:hookah tobacco black line island city blend':
    'ドラゴンフルーツにマンゴーやパインを重ねたトロピカルミックス。hookah-reviews.comでは75点で「実質はややマッタリしたパイナップル系」と評された。Black Lineの中では比較的軽く、ダークリーフ入門にも向く。',
  'azure:hookah tobacco black line jasmine':
    'ジャスミン茶の湯気をそのまま煙にしたような一本。代理店によれば倒産したGIXOM社のジャスミンを復刻した銘柄で、甘さ控えめで茶葉の渋みがベースにある。グリーンティーとの50/50ミックスが定番。',
  'azure:hookah tobacco black line jungle juice':
    '完熟マンゴーの甘みとパイナップルのジューシーさに、ガムミント系を効かせて後味を引き締めたトロピカルミックス。代理店は甘いのに吸い疲れしない点を推しており、少し強めの火加減でマンゴーの甘さを引き出すことを勧めている。',
  'azure:hookah tobacco black line kokutou':
    '日本限定フレーバー第2弾の黒糖 (第1弾はグリーンティー)。2022年10月にAzure工場で代理店とAzure代表・調合師が試作して生まれた共同開発品で、黒糖を70〜80%のベースにして緑茶やバニラ、紅茶系と混ぜる使い方が公式に推奨されている。',
  'azure:hookah tobacco black line lemongrass': AZURE_LEMONGRASS,
  'azure:hookah tobacco black line life s peach': AZURE_LIFES_PEACH,
  'azure:hookah tobacco black line lime': AZURE_LIME,
  'azure:hookah tobacco black line lime cola': AZURE_LIME_COLA,
  'azure:hookah tobacco black line limoncello': AZURE_LIMONCELLO,
  'azure:hookah tobacco black line lychee':
    'Gold Lineのライチの透明感とStrong Lycheeの甘さに、ダークリーフの重さを足した2024年の派生版。代理店はAzureのライチ3種の中でもっとも煙が多く強く出やすい玄人向けと位置づけている。',
  'azure:hookah tobacco black line mango cheesecake': AZURE_MANGO_CHEESECAKE,
  'azure:hookah tobacco black line mangosteen':
    '財務省公告にMangosteenとして登録された銘柄。代理店ブログによれば米国側で名称が変わる可能性があるとされ、最終的に日本ではマンゴスチンをテーマにしたQueen Of Fruitsの名で発売された経緯がある。',
  'azure:hookah tobacco black line mexicola': AZURE_MEXICOLA,
  'azure:hookah tobacco black line moroccan tea':
    '紅茶3・レモン2・ミント1ほどのシトラスミントティー。hookah-reviews.comでは78点で「他社より紅茶系の香りが濃いめで分かりやすく、微かな清涼感が全体をサッパリさせている」と評価された。火が強いとレモンの酸味に紅茶が埋もれる。',
  'azure:hookah tobacco black line new grape mint':
    'カリフォルニアのぶどう産地にこだわって作られたグレープミント。代理店は「爽やかな甘さで吸いやすく、強すぎないミントで水々しさを表現している」と評し、サンプルから改良を重ねた最終版で取扱いを決めたと述べている。',
  'azure:hookah tobacco black line orange crush':
    '2023年にAzure工場で「シンプルなフルーツの決定版を」という話から生まれたオレンジ。代理店によればBlack Lineはホテルの朝食にある100%フレッシュジュースのような味わいで、Gold Lineとは印象がかなり異なるという。',
  'azure:hookah tobacco black line papaya': AZURE_PAPAYA,
  'azure:hookah tobacco black line passion fruit': AZURE_PASSION_FRUIT,
  'azure:hookah tobacco black line pineapple':
    '本物のパイナップルのように頬や顎に響く酸味まで再現したパイン単体。代理店はダークリーフのパインならこれと評価する一方、本品は後継のPineapple Expressに生まれ変わって廃盤になったとしている。',
  'azure:hookah tobacco black line pineapple express':
    '2023年にAzure工場で作られたパイナップルの決定版。同社の名作ライチのような透明感のある水々しいパインで、Black Line Pineappleを下敷きに改良された経緯を代理店が明かしている。',
  'azure:hookah tobacco black line pinky': AZURE_PINKY,
  'azure:hookah tobacco black line pomegranate': AZURE_POMEGRANATE,
  'azure:hookah tobacco black line queen of fruits': AZURE_QUEEN_OF_FRUITS,
  'azure:hookah tobacco black line raspberry vanilla': AZURE_RASPBERRY_VANILLA,
  'azure:hookah tobacco black line royal citrus':
    'レモン6・グレープフルーツ4ほどのシトラスミックス。hookah-reviews.comでは78点で「吐き終わりの厚いビターさが特徴だが、レモンとの混合で主張は控えめ」と評価。酸味が強く出るので序盤はやや弱めの火加減が良い。',
  'azure:hookah tobacco black line royal mango':
    '完熟マンゴーを大胆に打ち出した一本。hookah-reviews.comのGold Line評は83点で「ワックス様のツンとした香りが控えめで、フィリピン産より国産マンゴー寄りの再現度」と高評価。Black Lineはダークリーフのぶん重さが乗る。',
  'azure:hookah tobacco black line royal orange':
    'Azureのオレンジ。代理店は「Al Fakher以来11年ぶりにハマったオレンジ」と評し、Black Lineはダークリーフながら重さを感じるのは最初の30分ほどで以降は軽さが続くため、ダークリーフ入門にも向くとしている。',
  'azure:hookah tobacco black line royal raspberry':
    'ややサッパリめのラズベリー。hookah-reviews.comでは76点で「少し酸っぱいラズベリーキャンディに、ストロベリー的な丸い甘さと少しの青臭さが混じる」と評価。htreviewsでもリピート意向100%。火が強いと酸味で輪郭がぼやける。',
  'azure:hookah tobacco black line solana beach': AZURE_SOLANA_BEACH,
  'azure:hookah tobacco black line sour': AZURE_SOUR,
  'azure:hookah tobacco black line strawberry guava': AZURE_STRAWBERRY_GUAVA,
  'azure:hookah tobacco black line strong lychee': AZURE_STRONG_LYCHEE,
  'azure:hookah tobacco black line vanilla bean':
    '「単体でも吸える短命ではないバニラ」をコンセプトに代理店がAzureへ依頼して作らせた特注品。バニラともミルクともココナッツともつかない甘さが特徴で、短時間で味が飛びやすい他社のバニラの弱点を補うことを狙っている。',
  'azure:hookah tobacco black line watermelon': AZURE_WATERMELON,
  'azure:hookah tobacco gold line alaskan ice': AZURE_ALASKAN_ICE,
  'azure:hookah tobacco gold line apple cider': AZURE_APPLE_CIDER,
  'azure:hookah tobacco gold line barista s choice': AZURE_BARISTAS_CHOICE,
  'azure:hookah tobacco gold line bermuda mint': AZURE_BERMUDA_MINT,
  'azure:hookah tobacco gold line berrymania': AZURE_BERRYMANIA,
  'azure:hookah tobacco gold line blue mist':
    'ブルーベリーの甘酸っぱさにミントの清涼感を重ねた定番ミックス。Azure Gold Lineの人気銘柄。',
  'azure:hookah tobacco gold line blueberry muffin':
    '小麦とバターを焼いたふっくらした甘さに、ジャム寄りのブルーベリーを重ねた焼き菓子系。hookah-reviews.comのBlack Line評は84点だが「弱火維持とフンワリ詰めが必須で安定感は平均以下」とされ、酸味が出たら火が強すぎる合図。',
  'azure:hookah tobacco gold line cactus blast': AZURE_CACTUS_BLAST,
  'azure:hookah tobacco gold line california blue': AZURE_CALIFORNIA_BLUE,
  'azure:hookah tobacco gold line candy':
    'スキットルズを何粒かまとめて噛んだような、レモンとオレンジを軸にしたキャンディ系。hookah-reviews.comでは67点で「ケミカルだが丸みのあるお菓子っぽい甘さ」と評された。代理店も着色料の暴力と評するほど分かりやすい駄菓子系。',
  'azure:hookah tobacco gold line carolina peach':
    'ピーチ味のタブレット菓子を何粒も噛んだような、人工的で分かりやすい桃。hookah-reviews.comのBlack Line評は70点で「マッタリした甘さが強く輪郭がはっきりしている」。代理店はアールグレイ系と混ぜてピーチティーにする使い方を勧めている。',
  'azure:hookah tobacco gold line chai masala':
    'ターメリックやナツメグ、クローブ、カルダモンを重ねた本格派のマサラチャイ。hookah-reviews.comのBlack Line評は50点で「そこそこクセが強い」とされる一方、実物のマサラチャイとしての再現度は高いと評価が分かれる癖の強い銘柄。',
  'azure:hookah tobacco gold line cherry muffin':
    '熟したチェリーにマフィンの焼き菓子香を重ねたデザート系。hookah-reviews.comのBlack Line評は78点で「酸味の無いモワッとした甘さのチェリーに、後味で小麦とバターの焼き菓子香が来る」。弱めの火加減で焼き菓子感がはっきり出る。',
  'azure:hookah tobacco gold line chocolate cake':
    'ビターチョコに寄せたチョコレート系。hookah-reviews.comでは76点で「ウォッシュドのチョコ系としては珍しく再現度が高く、ココアシガレット的な粉っぽさが非常に少ない」と評価。名前に反して焼き菓子の香りは入っていない。',
  'azure:hookah tobacco gold line chocolate mint':
    'コンビニのチョコミント乳飲料のような一本。hookah-reviews.comのBlack Line評は71点で「チョコ部分はクラシックだがダークチョコのビターさは無く、清涼感もマットで穏やか」とされ、良くも悪くも基本に忠実で目新しさは薄いという評価。',
  'azure:hookah tobacco gold line cinamon cookie': AZURE_CINNAMON_COOKIE,
  'azure:hookah tobacco gold line cinnamon cookie': AZURE_CINNAMON_COOKIE,
  'azure:hookah tobacco gold line cinnamon cookies': AZURE_CINNAMON_COOKIE,
  'azure:hookah tobacco gold line cocomania': AZURE_COCOMANIA,
  'azure:hookah tobacco gold line cola': AZURE_COLA,
  'azure:hookah tobacco gold line cool cucumber':
    'よく冷えたきゅうりに少し砂糖をかけてかじったような一本。hookah-reviews.comのBlack Line評は77点で「サッパリした甘さと強めのウリ臭さに微かな清涼感」。陶器のファンネルで作ると甘さがすっきり出て名前どおりの涼しさになる。',
  'azure:hookah tobacco gold line copacabana': AZURE_COPACABANA,
  'azure:hookah tobacco gold line cosmos': AZURE_COSMOS,
  'azure:hookah tobacco gold line cucumelon': AZURE_CUCUMELON,
  'azure:hookah tobacco gold line d cherry': AZURE_D_CHERRY,
  'azure:hookah tobacco gold line dubai apple': AZURE_DUBAI_APPLE,
  'azure:hookah tobacco gold line fun at the beach':
    'マンゴー3・パイナップル2・ココナッツ3ほどのトロピカルミックス。hookah-reviews.comでは76点で「ワックス感のあるマンゴーとクセの無いココナッツが前面で、パイナップルは押され気味」と評された。ココナッツのぶん煙はウェット寄り。',
  'azure:hookah tobacco gold line grapefruit': AZURE_GRAPEFRUIT,
  'azure:hookah tobacco gold line green tea':
    '日本限定フレーバー第1弾のグリーンティー。2020年に代理店がAzureへ製造を依頼して生まれた銘柄で、スターバックスの抹茶フラペチーノをモデルに再現したもの。黒糖やバニラビーン、ジャスミンとのミックスが定番。',
  'azure:hookah tobacco gold line grow a pear':
    'ラフランスのジャムのような甘さに、ほのかな酸味を添えた洋梨。hookah-reviews.comのBlack Line評は82点で「熟していない固めの洋ナシ、あるいはシンプルな青りんご系」とされ、弱めの火加減で維持すると洋梨らしさが出る。',
  'azure:hookah tobacco gold line ice pear': AZURE_ICE_PEAR,
  'azure:hookah tobacco gold line lemon muffin':
    '柑橘のレモンにマフィンの焼き菓子香を合わせた一本。hookah-reviews.comのBlack Line評は79点で「レモンが主体で吐き終わりに小麦とバターの焼き菓子香」。弱めの火加減が必須で、強いと酸味が出過ぎて崩れる。',
  'azure:hookah tobacco gold line lemongrass': AZURE_LEMONGRASS,
  'azure:hookah tobacco gold line life s peach': AZURE_LIFES_PEACH,
  'azure:hookah tobacco gold line lime': AZURE_LIME,
  'azure:hookah tobacco gold line lime cola': AZURE_LIME_COLA,
  'azure:hookah tobacco gold line limoncello': AZURE_LIMONCELLO,
  'azure:hookah tobacco gold line lychee':
    'Azureを世界的に知らしめた看板のライチ。hookah-reviews.comでは87点で「再現度が高く、他社のライチにありがちな渋みやタバコ臭が無い」と同サイトのライチ系で最高評価。やや弱めの火加減で水々しさが出る。陶器ボウル推奨。',
  'azure:hookah tobacco gold line mango cheesecake': AZURE_MANGO_CHEESECAKE,
  'azure:hookah tobacco gold line matcha mint':
    '急須で濃いめに入れた緑茶のような、甘さのほとんど無い抹茶系にマットな清涼感を重ねた一本。hookah-reviews.comのBlack Line評は79点だが「火加減で香りの出方が大きく変わり正解が分かりにくいのが最大の癖」と指摘されている。',
  'azure:hookah tobacco gold line melon green tea':
    'メロンとグリーンティーという緑つながりのミックス。代理店は「実際に混ぜると不味いのに煙にすると意外に合う」「境目が無く無理なく調和している」と評しており、メロン部分はStarBuzzのSafari Melon Dewを濃くしたような風味とされる。',
  'azure:hookah tobacco gold line melonmania':
    'かき氷のメロンシロップを思わせる駄菓子っぽいメロン。hookah-reviews.comのBlack Line評は65点で「ケミカルさにカドがあり長時間はクドい」、htreviewsでも2〜3点評価が中心と辛口。一方でメロン系にしては火の調節が安定している。',
  'azure:hookah tobacco gold line mexicola': AZURE_MEXICOLA,
  'azure:hookah tobacco gold line napa grape':
    '他社に珍しいサッパリした白ぶどう系。hookah-reviews.comのBlack Line評は77点で「Al Fakherのグレープを下敷きにした多くのグレープ系と違い、実物のマスカットに寄せた努力が見える」。輪郭はボンヤリ気味でミックスでは押し負けやすい。',
  'azure:hookah tobacco gold line orange crush':
    '2023年にAzure工場で「シンプルなフルーツの決定版を」という話から生まれたオレンジ。代理店によればGold Lineは瓶のハイシーオレンジのような透明感のある爽やかさで、Black Lineとは味わいがはっきり異なるという。',
  'azure:hookah tobacco gold line orange my guava':
    'マッタリした甘さの強いオレンジに、青臭さの控えめなグアバを重ねたミックス。hookah-reviews.comのBlack Line評は66点で「名前から想像するサッパリ感より甘くマッタリで、グアバがストロベリーのように感じられることもある」。',
  'azure:hookah tobacco gold line papaya': AZURE_PAPAYA,
  'azure:hookah tobacco gold line passion fruit': AZURE_PASSION_FRUIT,
  'azure:hookah tobacco gold line pep cream':
    'ペパーミントにバニラクリームを重ねたクリームミント。hookah-reviews.comのBlack Line評は78点で「典型的なクリーム系だがマッタリした甘さは抑えめで、Al FakherのCream with Mintよりスッキリして万人受けする」。ミックスにも使いやすい。',
  'azure:hookah tobacco gold line pina colada':
    'パイナップルとココナッツが半々のピニャコラーダ。hookah-reviews.comでは77点で「パイン飴的な駄菓子っぽさはあるが濃縮還元のパインジュースとして納得の香り、ココナッツはツンとしたクセが無い」と評価。パイン系としては安定感が高い。',
  'azure:hookah tobacco gold line pinky': AZURE_PINKY,
  'azure:hookah tobacco gold line pomegranate': AZURE_POMEGRANATE,
  'azure:hookah tobacco gold line queen of fruits': AZURE_QUEEN_OF_FRUITS,
  'azure:hookah tobacco gold line raspberry vanilla': AZURE_RASPBERRY_VANILLA,
  'azure:hookah tobacco gold line rio mint':
    'やや強めだが穏やかでマットな清涼感のシンプルなミント。hookah-reviews.comのBlack Line評は77点で「Al Fakherのミントから後味の渋みとグリーンな香りを抜き、清涼感を少し強めた感じ」。代理店は単品で吸いたい玄人向けと位置づけている。',
  'azure:hookah tobacco gold line root beer':
    'バニラとシナモンの甘いスパイスミックスに、ルートビア特有の湿布のような香りを乗せた一本。hookah-reviews.comのBlack Line評は65点だが「StarBuzz Vintageのものより湿布感が弱くクセ控えめで、無難にまとまっている」と評されている。',
  'azure:hookah tobacco gold line route 66':
    '公式はパッションフルーツとメロンにクーリングミントを重ねたミックスとするが、hookah-reviews.comのBlack Line評は77点で「体感はメロン3・スイカ2・スペアミント1ほどで、パッションフルーツは分かりにくい」。ウリ臭さとミントでキレは良い。',
  'azure:hookah tobacco gold line royal mango':
    '人工的でなくフレッシュな甘さのマンゴー。hookah-reviews.comでは83点で「ワックス様のツンとした香りが控えめで、フィリピン産より国産マンゴー寄りの再現度」と高評価。ただし火が強いとワックス感が出過ぎるため見極めはややシビア。',
  'azure:hookah tobacco gold line royal queen':
    'ベルガモットの香りにリアリティのあるアールグレイ系。hookah-reviews.comのBlack Line評は84点で、LavooのRussian Teaよりベルガモットが控えめで穏やか、TFDやStarBuzz Serpentの紅茶系より甘さが控えめとされる。',
  'azure:hookah tobacco gold line royal raspberry':
    '際立った甘さの中にほのかな酸味を感じるラズベリー。hookah-reviews.comのBlack Line評は76点で「少し酸っぱいラズベリーキャンディに丸い甘さと少しの青臭さ」とされる。Gold Lineは同名のBlack Lineより軽く上品な出方になる。',
  'azure:hookah tobacco gold line solana beach': AZURE_SOLANA_BEACH,
  'azure:hookah tobacco gold line sour': AZURE_SOUR,
  'azure:hookah tobacco gold line spiced berry':
    'ラズベリー6・シナモン3・八角1ほどの構成で、余韻に微かなアニスの香りが残るスパイスドベリー。hookah-reviews.comのBlack Line評は79点で「SBVのSpice Me Redと同構造だがクローブでなくシナモンなので穏やかで丸い」と評価。',
  'azure:hookah tobacco gold line strawberry guava': AZURE_STRAWBERRY_GUAVA,
  'azure:hookah tobacco gold line strawberry passion':
    'ストロベリー3〜4・パッションフルーツ1ほどのミックス。hookah-reviews.comのBlack Line評は73点で「実物のイチゴより安いイチゴジャム寄りで、パッションは押され気味ながら甘さにコクを与えている」。ミックス用途に向く。',
  'azure:hookah tobacco gold line strong lychee': AZURE_STRONG_LYCHEE,
  'azure:hookah tobacco gold line tomahawk':
    'レモン3・ライム2・ミント2ほどのソフトなシトラスミックス。hookah-reviews.comでは75点で「酸味やビターさが非常に控えめで軽やか、強めの火加減でも酸味が出過ぎず柑橘系としては扱いやすい」と評された王道の構成。',
  'azure:hookah tobacco gold line tropical citrus':
    'メロン5・レモン2ほどのミックス。hookah-reviews.comでは82点で「クセの無いメロンに、クラシックで酸味の強いレモンがアクセントとして効いて甘さを引き締めている」と高評価。名前に反してマンゴーやココナッツの香りはしない。',
  'azure:hookah tobacco gold line tropical paradise':
    'パイナップルを軸にココナッツを重ねたトロピカルミックス。hookah-reviews.comでは76点で「パイン主体のサッパリしたフルーツミックスをマッタリしたココナッツが覆う」と評された。ミルクやバニラを足すとピニャコラーダ寄りになる。',
  'azure:hookah tobacco gold line twisted teabag':
    '酸味とビターさの強いクラシックなレモンに、甘めの紅茶を少し重ねたレモンティー系。hookah-reviews.comでは70点で「火が強いとレモンの酸味が勝って紅茶がほぼ消えるため、やや弱めの火加減で維持するのが無難」と指摘されている。',
  'azure:hookah tobacco gold line viva la horchata':
    '米とシナモンのメキシコの飲料オルチャータを再現した一本。hookah-reviews.comのBlack Line評は70点で「ローストナッツ的な香ばしさのあるクリーム系にシナモンと土臭さが少々、チャイ系なのか香ばしいクリーム系なのかどっちつかず」。',
  'azure:hookah tobacco gold line watermelon': AZURE_WATERMELON,
  'azure:hookah tobacco gold line white gummi bear':
    'パイナップル系を軸にしたフルーツミックスに、煙を吐き終える際にグミの後味のような人工的な甘い香りが鼻を抜ける。hookah-reviews.comでは77点で「FumariのWhite Gummi Bearに近く、主な違いは煙の質」と評価。適当な火加減でも特徴が出る。',
  'azure:hookah tobacco gold line winter berries':
    'ミント2〜3にラズベリー1ほどを重ねたサッパリ系。hookah-reviews.comでは69点で「透明感のあるミントが主体で、背後に酸味と渋みの控えめなラズベリー」と評されたが、王道すぎて目新しさに欠けるとも指摘されている。',
  'azure:hookah tobacco gold line winter lemon':
    '酸味やビターさを抑え、ソフトさに特化した軽やかなレモンミント。hookah-reviews.comでは77点で「FumariのLemonやLemon Mintに近い作り」と評価。火が強いと少し酸味が出る程度で、かなり適当に調節しても崩れない安定感がある。',
  'azure:hookah tobacco gold line winter peach':
    'フローラル2・アプリコット1・ミント1ほどの構成で、名前ほどピーチらしくない変化球。hookah-reviews.comでは79点で「Tangiersのフローラル系に似た、少し渋みのあるフワッとした甘さ」と評され、ウォッシュドの軽さで楽しめる点が評価されている。',
  'azure:hookah tobacco gold line winter rose':
    'シトラス6・香草系4ほどの構成で、他社のローズ系には珍しい仕上がり。hookah-reviews.comでは81点で「レモンとライムを半々にしたようなシトラス感に、クセの無いフレッシュハーブのような香りが乗る」と評価。火は気持ち弱めが良い。',
  'azure:lemon sage gold line':
    'フレッシュなレモンにセージの土のようなハーブ感を合わせた変わり種。代理店はレモンセージというハーブそのものの香りだとし、Azureのフレーバーの中でも再現度と完成度が高い一本と位置づけている。',

  // Tangiers — Cane Mint 系
  'tangiers:cane mint': TANGIERS_CANE_MINT,
  'tangiers:noir cane mint': TANGIERS_CANE_MINT,
  'tangiers:noir a cane mint': TANGIERS_CANE_MINT,

  // DARKSIDE — htreviews.org と hookah-reviews.com のレビューを要約 (2026-08 時点)。
  // 日本流通品は輸出版 Core ライン (htreviews のロシア国内版とはライン表記が異なる場合がある)
  'darkside:admiral acbar cereal':
    'ベリー入りオートミール粥を再現したクリーミーなデザート系。htreviewsでは「何でも上に乗せられる伝説的ミックスベース」と評される一方、ソロでは弱く香りが飛びやすいとの指摘も。',
  'darkside:bananapapa':
    '完熟バナナの濃厚な甘さ。htreviewsではバナナガム的でソロだと甘すぎとされ、イチゴ等と合わせるデザートミックス用の定番。hookah-reviews.comでは71点で「後味のエグみが控えめで地味に良く出来ている」。',
  'darkside:barvy citrus':
    'オレンジ・レモン・グレープフルーツのシトラスミックス。htreviewsでは低評価が優勢な癖の強い銘柄で (リピート意向13%)、乾いた皮の苦みを好むかで評価が分かれる。',
  'darkside:barvy orange':
    'オレンジジュースを再現した明るい柑橘系。htreviewsでは「果汁感ある明るいオレンジ」派と「皮っぽく薄い」派で賛否。ミントや針葉樹系とのミックス推奨が多い。',
  'darkside:basil blast':
    '摘みたてグリーンバジルのフレッシュな香り。htreviewsでは「本物のバジルそのもの」「バジル系の頂点」と絶賛される高評価銘柄 (4点以上94%)。非常に濃厚で1〜2割をミックスに挿す使い方が定番。',
  'darkside:bassberry':
    '花のニュアンスを持つエルダーベリー (ニワトコ)。htreviewsでは蜂蜜っぽい甘さで少量でもミックスに存在感が出るとされ、チャイや森ベリー系と好相性。ソロは単調との声が多い。',
  'darkside:bergamonstr':
    '名前どおり「モンスター級」に濃厚なベルガモット。htreviewsでは強い渋みでソロはほぼ不可とされ、5〜15%を紅茶系ミックスに挿すのが定石 (リピート意向89%)。',
  'darkside:blackberry':
    '摘みたてブラックベリーの甘い香り。htreviewsでは「石鹸的」との酷評と「自然な甘酸っぱさ」で評価が二極化。hookah-reviews.comでは66点で「クセなく万人受けする珍しいブラックベリー単体もの」。',
  'darkside:blackcurrant':
    'カシス (黒スグリ) の渋みある香り。htreviewsでは「カシスジャムそのもの」と評され、ソロ・ミックス両用で持続も良好と好意的な声が多数。',
  'darkside:bloody orange':
    'シチリアオレンジの甘さ控えめな柑橘系。htreviewsでは序盤の甘さから15〜20分でピールの苦みに移る変化が語られ、ミックス適性が高評価 (リピート意向90%)。',
  'darkside:blueberry blast':
    '森のブルーベリー系。htreviewsでは評価が割れるが、hookah-reviews.comでは66点で「中東メーカー風のサッパリ系ブルーベリー+軽いフローラル」と評される。',
  'darkside:bounty hunter':
    'クリーミーなトロピカルココナッツ。htreviewsではソロは薄く退屈とされるが、ピニャコラーダや焼き菓子系ミックスの素材として高評価。hookah-reviews.comでは79点で「ココナッツミルクそのものの無難で高水準な出来」。',
  'darkside:breaking red':
    '果汁から皮・種の渋みまで再現した本格ザクロ。htreviewsでは絶賛が多くソロ・ミックス両対応 (4点以上78%)。香りが強くミックスでは1〜2.5割で十分とされる。',
  'darkside:c r e a m s o d a':
    'バニラを効かせたクリームソーダ系。htreviewsではクリーミーなバニラ基調が好評 (リピート意向85%) だが「炭酸感は薄い」との声も。コーラ系と合わせるミックスが推される。',
  'darkside:cherry rocks':
    'チェリーキャンディの濃厚な甘酸っぱさ。htreviewsでは「探していた最高のチェリー」と人気が高く (評価165件・4点以上83%)、コーラや炭酸系とのミックスが定番。hookah-reviews.comでは71点で「バナナ香がチェリーの刺激を丸めている」と分析。',
  'darkside:code cherry':
    '完熟チェリーの甘酸っぱさがコンセプト。htreviewsでは「化学的」「種・アーモンド感が支配的」と酷評が目立ち、同社Cherry Rocksを勧める声が多い。hookah-reviews.comでは63点で「無難だが凡庸」。',
  'darkside:cosmo flower':
    'ベリーの後味を伴うフローラル系。htreviewsではブルーベリー+ライラック様の花香で賛否が分かれるが、hookah-reviews.comでは78点で「DSのベリー系で一番の当たり」と高評価。',
  'darkside:cosmos':
    'カクテル「コスモポリタン」を再現したライム+クランベリー。htreviewsでは「ミックスに酸味と捻りを加えるDS屈指の名作」と「洗剤のよう」で評価が二極化する。',
  'darkside:crystal grape':
    '濃縮ジュース級に濃く甘い白ブドウ。htreviewsでは最初の10分は攻撃的なほど強烈とされ (4点以上74%)、ミックスでは15〜20%に抑えないと他を潰すと言われる。',
  'darkside:cyber kiwi':
    'キウイスムージーの甘酸っぱさがコンセプト。htreviewsでは「薄い・果肉感がない」という不満が支配的な低調銘柄で、ミックスの脇役向きとされる。過熱すると辛くなるとの指摘も。',
  'darkside:dark icecream':
    'チョコチップ入りアイスがコンセプト。htreviewsでは「実際はミント+チョコで、クリーム感よりメントールが前に出る」という指摘が支配的で賛否が割れる。',
  'darkside:dark passion':
    '甘酸っぱいパッションフルーツ。htreviewsでは「マラクヤが欲しい時の定番」とミックス適性が高評価 (4点以上84%)。hookah-reviews.comでは78点で「輪郭がハッキリした甘めのパッションフルーツ単体でシンプルかつ良い出来」。',
  'darkside:darkside cola':
    'レモンスライス入りコーラ。htreviewsでは「コーラグミ」と形容される再現度でソロ・ミックス両対応の人気銘柄 (評価177件・4点以上80%)。SupernovaやLemon Blastとの定番ミックスが知られる。',
  'darkside:darksupra':
    '日本の煎茶にジャスミンを効かせた緑茶系。htreviewsでは再現度が高くミックスのベースとして理想的と評され、リピート意向89%。口が乾きやすいためジューシー系と割るのが推奨される。',
  'darkside:deep blue sea':
    'クリームのニュアンスを持つシュガークッキー系。htreviewsでは「ミルクに浸したクッキー」と好評で、ベリーや柑橘と合わせるデザートミックスのベースとして優秀とされる。',
  'darkside:desert eagle':
    'サボテン (カクタス) の甘さと渋い後味。htreviewsではキウイ+青リンゴ様の草っぽさをミックスに足す名脇役と評され (リピート意向86%)、ライムやレモネード系と好相性。',
  'darkside:falling star':
    'マンゴーとパッションフルーツのトロピカルカクテル系。htreviewsでは「外れなしの鉄板トロピカルミックス」と好意的。hookah-reviews.comでは73点で「丸みのある甘さの穏やかなマンゴー系」。',
  'darkside:fruittallity':
    '森のベリー果汁入りソフトキャンディ (フルテラ風)。htreviewsではキャンディの再現度が好評だが甘ったるさへの批判もあり賛否両論。少量でも香りが出るためミックス向き。hookah-reviews.comでは65点。',
  'darkside:fruity dust':
    'ピタヤ (ドラゴンフルーツ) 主体のエキゾチックフルーツ系。htreviewsでは「ソロではほぼ無味」との声が支配的でミックスの角取り用途向きとされる一方、「市場最高のピタヤ」との絶賛も。',
  'darkside:generis raspberry':
    '熟したラズベリーの繊細な甘さ。htreviewsでは「可もなく不可もない基本のラズベリー」評が主流でミックス向き。hookah-reviews.comでは57点で「後味に発酵茶のような独特のキレが残る変わった作り」。',
  'darkside:glitch ice tea':
    '冷たいピーチティー系。htreviewsでは「紅茶感はあるがピーチが弱い」という声と「ネスティーそっくり」という絶賛が混在。ピーチや蜂蜜系を重ねるミックスが推される。',
  'darkside:goal':
    'ブルーベリーエナジードリンク+軽い清涼感。2018年ロシアW杯限定から定番化した銘柄で、htreviewsではブルーベリーは感じるがエナジードリンク感が弱いという指摘が多く賛否二分。',
  'darkside:grape core':
    '熟したブドウ果肉のグレープ系。htreviewsでは「市場最高峰」と「草っぽくて弱い」に真っ二つ。ベリー・ミント・コーラ系と好相性とされる。hookah-reviews.comでは55点と辛口。',
  'darkside:green beam':
    'フェイジョアを再現した希少なグリーン系。htreviewsでは再現度は好評だが好みが分かれ、少量ミックス用途が推される。hookah-reviews.comでは67点で「青臭さを少量で足すミックス用途に有用」。',
  'darkside:green mist':
    'アルコールのノートを効かせたシトラスカクテル。htreviewsでは評価が低め (リピート意向29%) の上級者向けで、ジントニック風に5〜10%だけミックスに足す使い方なら有用とされる。',
  'darkside:guava rebel':
    '軽い渋みを添えたグアバ果肉。htreviewsでは「草っぽく甘いグアバ」という中庸評価が主流で、グアバを主役にしたいミックス (コーラ・ベリー・柑橘) 向き。',
  'darkside:honey dust':
    '百花蜂蜜の甘さにかすかな渋み。htreviewsでは花蜂蜜の再現度が高評価 (リピート意向100%) だがソロでは甘すぎとされ、茶系・ナッツ・ベリーとのミックスに2割以下で使うのが推奨される。',
  'darkside:ice granny':
    'グラニースミス青リンゴ+ほのかな清涼感。htreviewsでは「凡庸だが手堅い」評。hookah-reviews.comでは72点で「駄菓子の青リンゴガムのようなクセのない万人受け系」。',
  'darkside:kalee grapefruit 2 0':
    'グレープフルーツの果肉と皮の苦み・渋みを再現したリニューアル版。htreviewsではシトラスミックスの主軸として好評 (リピート意向88%)。',
  'darkside:kashmir goa java':
    'グアバの渋みにインドスパイスの後味を効かせた限定系。htreviewsではスパイスは期待通りだが濃度が物足りないという指摘が繰り返され、ピーチやマンゴーと合わせるミックス向き。',
  'darkside:killer milk':
    '練乳の濃厚な甘さ。htreviewsではラズベリーと合わせる「ピンクミルク」などデザートミックスにクリーミーさを足すベース素材として定評。ソロは激甘で不評が多い。',
  'darkside:lemonblast':
    '熟したレモンの酸味とほのかな苦み。htreviewsでは「市場屈指の模範的レモン」と酸味担当のミックス素材として高評価。hookah-reviews.comでは77点で「後味にラムネ菓子感のあるクセのないレモン」。',
  'darkside:mango lassi':
    '完熟マンゴーの濃厚な甘さ (旧版)。htreviewsでは「市場最高の完熟マンゴー」と「未熟で草っぽい」で真っ二つ。名前に反しラッシー感は無いという点は共通認識で、ミックス推奨。',
  'darkside:mango lassi 2 0':
    '旧Mango Lassiのリニューアル版。htreviewsでは鮮やかで非常に甘いマンゴーと安定した評価 (4点以上85%) で、ソロだと甘すぎるためピーチやパイナップルで割るミックスが推奨される。',
  'darkside:mary jane 2 0':
    'DARKSIDEのハーブ系の再始動版。htreviewsでは実際の味は「刈りたての芝生」「スイバ似の甘い草」とされ、ハーブ/グリーン系ミックスに渋みと厚みを足す素材として好評。',
  'darkside:needls':
    'モミ・松の針葉樹系という個性派。htreviewsでは「市場最高クラスのモミ」としてミックス素材の定番 (評価200件・5点47%・リピート意向94%)。みかん8:本品2のような使い方が語られる。',
  'darkside:nordberry':
    '冷やしたクランベリーモルス (果汁ドリンク) 系。htreviewsでは軽い苦みを「一滴」足すミックス用途に向くとされるが、香りが15〜20分で消えるという不満も。hookah-reviews.comでは55点。',
  'darkside:pear':
    '洋梨レモネードの甘いアロマ。htreviewsでは「洋梨ソーダ的」でミックス向きと賛否が割れる。hookah-reviews.comでは77点で「皮と実の境目のような微かな渋みがコクを生む独特な洋梨」と評価。強火だと渋みが出るため弱めの火力推奨。',
  'darkside:pineapple pulse':
    'ジューシーなパイナップル。htreviewsではリピート意向96%と支持される一方「缶詰シロップ的で酸味不足」との指摘もあり、ソロは単調でミックス向きとの評が多い。',
  'darkside:polar cream':
    'ピスタチオアイスクリーム系。htreviewsではナッツ+クリーム+清涼感の構成で評価が分かれる。hookah-reviews.comでは77点で「ピスタチオミルクセーキのような再現度」、陶器ファンネル推奨。',
  'darkside:pomelow':
    '甘いポメロ (ブンタン) の柑橘系。htreviewsでは「苦み控えめの甘いグレープフルーツ似」でソロは地味、ミックスで映えるという評価でほぼ一致 (4点63%)。',
  'darkside:raf in the jungle':
    'オレンジピール添えラフコーヒーのクリーミーチョコ系。htreviewsでは「ミルクコーヒーは感じるがオレンジはほぼ無い」との指摘が多数派で、デザート好きが試す一本という位置づけ。',
  'darkside:red alert':
    '蜂蜜メロンのノートを効かせたスイカドリンク系。htreviewsでは実態はスイカ主体とされ、「まともなスイカが少ない市場では最良クラス」という消極的支持が多い (リピート意向86%)。',
  'darkside:red rush':
    'ロシアの駄菓子バルバリス飴を再現した濃厚な甘さ。htreviewsでは「あの飴1:1」と再現度への称賛でほぼ一致し (リピート意向91%)、ソロ・ミックス両用の定番。',
  'darkside:red tea':
    'ハイビスカスティー (カルカデ) のスパイシーな赤い紅茶系。htreviewsではソロでは弱く、赤ベリー系と合わせるミックス向きが定番評。長時間だとシナモンだけが残るとの指摘も。',
  'darkside:red zeppelin':
    '赤グーズベリーの甘酸っぱさと渋み。htreviewsでは「グーズベリーに似ていない」が大勢の癖の強い一本で、草っぽさや渋みをミックスに足す前提の銘柄とされる。',
  'darkside:retro apple':
    '旧式ダブルアップル香料へのオマージュ的な赤リンゴ。htreviewsでは果肉より皮寄りでアニスの残り香を感じるという指摘が頻出。ソロよりミックス向き。',
  'darkside:salbei':
    '摘みたてセージの葉の薬草系。htreviewsでは「のど飴・薬草そのもの」と再現度への評価が高く (4点以上84%)、非常に強力なため5〜10%の少量ミックス専用が定説。',
  'darkside:space jam':
    'シロップ漬けイチゴジャム系。htreviewsでは「ケミカルでイチゴがいない」という批判が目立ち、高温だとタバコ臭に転ぶため熱控えめ+デザート系ミックス推奨。',
  'darkside:starlime':
    '包み込むようなライム果汁。htreviewsでは皮の苦みや化学臭が控えめな素直なライムとして高評価 (4点67%・リピート意向93%)。ソロ・ミックス両用。',
  'darkside:strawberry light':
    '庭イチゴの繊細な甘さ。htreviewsでは「弱く薄い」と酷評が主流だが、hookah-reviews.comでは対照的に73点で「ケーキ用イチゴピューレ的な丸い甘さで良くできている」と好意的。',
  'darkside:supermint':
    '甘いペパーミント+冷感。htreviewsではミントガム系として好評で、少量ミックス向き。入れすぎやソロだと苦みが出るとされる。',
  'darkside:supernova':
    '「突き抜ける冷たさ」が代名詞のDARKSIDEを代表する超強メンソール。htreviewsでは冷感ブースターの定番として評価246件・5点56%を集め、葉1〜2枚をミックスに添える使い方が標準とされる。',
  'darkside:sweet comet':
    'クランベリーにバナナを添えたベリー系。htreviewsでは「バナナはほぼ感じずクランベリー主体」との声が大勢。hookah-reviews.comでは62点で「再現度は高いが好みが分かれる」。',
  'darkside:top gum':
    'イチゴとスイカのチューインガム系。htreviewsでは「駄菓子ガムの再現度が高い」と好評が主流 (リピート意向70%)。香りが30〜40分で飛ぶとの不満もあり、ミックスの甘み足しに便利とされる。',
  'darkside:torpedo':
    'メロンとスイカのクラシック系。htreviewsでは酷評が多い一方「昔からの定番メロンとしてカルト的存在」という擁護も。hookah-reviews.comでは69点で、渋みが出やすいため弱めの火加減推奨。',
  'darkside:tropic ray':
    'ココナッツとパイナップルのカリブ風カクテル (ピニャコラーダ) 系。htreviewsではクリーミーなココナッツ優勢でミックスのベース向き。hookah-reviews.comでは75点で「王道ミックスの無難で高水準な出来」。',
  'darkside:virgin melon':
    '砂糖メロンの柔らかい甘さ。htreviewsでは「昔ながらのメロン」という位置づけで、レモンやSupernovaと合わせると化けるという報告が複数ある。',
  'darkside:virgin peach':
    '蜂蜜桃のベルベットのような味わい (旧版)。htreviewsでは「地味でジューシーさに欠ける」という評が支配的で、メーカー自身が改良版2.0を出した経緯がレビューでも語られる。',
  'darkside:virgin peach 2 0':
    '果肉と果汁感を強化した桃のリニューアル版。htreviewsでは「旧版から大幅改善された甘くジューシーな桃」と高評価 (4点以上90%・リピート意向97%) で、ソロ・ミックス両対応。',
  'darkside:waffle shuffle':
    'クリーミーなレモンワッフルのデザート系。htreviewsでは再現度への高評価が多数だが賛否も割れる。熱を上げるとレモンが焦げ味に転ぶため熱管理注意。練乳系と合わせると「レモンパイ」になるとの声。',
  'darkside:wild forest':
    '野イチゴ主導の森ベリーミックス。htreviewsではミックスのベリーベースとして優秀とされ (4点80%)、hookah-reviews.comでは69点で「クセなく目立った欠点も無い定番ベリーMix」。',
  'darkside:wildberry':
    '深い森のベリー系。htreviewsでは「どのベリーか判別できない無難な森ベリー」で一致し、ソロは退屈だがミックスのベリーベースとして優秀 (リピート意向92%)。',
  'darkside:yagoda malina':
    '甘酸っぱいラズベリーのジャム的な再現。htreviewsでは「化学臭のない甘酸っぱさで旧Raspberryから大幅改善」と高評価 (4点以上92%・リピート意向97%)。ソロ・ミックス両対応で耐熱性も良好。',

  // DOGMA — htreviews.org の公式説明とレビュー/コメント欄の傾向を要約 (2026-08 時点)
  'dogma:apple punch':
    'スパイスを効かせた焼きリンゴの菓子系アロマ。htreviewsのレビューではシナモン入りアップルケーキやシュトゥルーデルに例える声が多く、クリーム系・生地系フレーバーとのミックス適性が好評。',
  'dogma:bashkir honey':
    'バシコルトスタン産オーガニック蜂蜜でベースを煮た実験ライン。htreviewsでは「市場最高のハチミツフレーバー」との賛辞が並び、べたつかない花の蜂蜜の香りと紅茶・レモン・ベリー系ミックスへの強さが高評価 (リピート意向96%)。',
  'dogma:black orchid':
    '香水着想「シガーパフューム」ラインの一本。カシスやイランイラン、バニラ・ムスクを重ねたTom Fordの同名香水を思わせる濃厚なフローラルで、htreviewsでは単体では強すぎるため1〜2割だけミックスに使う楽しみ方が定番とされる。',
  'dogma:chinese pear':
    '渋みを残した甘すぎない枝付きの梨がコンセプト。htreviewsでは「キャンディではなく本物の梨」と香りの自然さが好評で、吸い進めるとジャム様に甘さが増す。桜や蜂蜜系とのミックス報告も多い。',
  'dogma:crimean lavender':
    'ラベンダーとシガーリーフを織り合わせた実験ライン。htreviewsでは化学臭のないナチュラルな花の香りが絶賛され (5点評価71%)、2〜3割をミックスに混ぜる使い方が特に好評。',
  'dogma:cubita columbia':
    'コロンビア産シガーリーフ (セコ) のノンアロマモノソート。ラベル記載のノートは革・レモン・白樺の樹液で、htreviewsでもノートどおりの味と再現度が好評。マイルドでノンアロマ入門にも向く。',
  'dogma:guerlinade for him':
    'ジャスミンやベチバー、サンダルウッドを重ねた男性香水着想の一本。htreviewsでは「男性用コロンそのもの」と好みが真っ二つに割れ、ウイスキー系や洋梨系ミックスに1〜2割加えるスパイス使いが多数派。',
  'dogma:gummi bears':
    '白いグミベアを再現した甘酸っぱいデザート系。htreviewsでは評価が割れており、熱に非常に弱く低温運用が必須とされる一方、ベリー系・レモン系とのミックスでは好評。',
  'dogma:habano garcia':
    'コロンビア産シガーリーフのノンアロマモノソート。ノートはゼフィール (マシュマロ菓子)・バニラ・カシスで、ライン中でも軽い部類。htreviewsではバニラ様の甘さとクリーミーさが好評で、ノンアロマ入門向きとされる。',
  'dogma:k t broadleaf':
    '米国産コネチカット・ブロードリーフ (2019年収穫・5年熟成) のノンアロマモノソート。ノートは胡椒・ウイスキー・ヘーゼルナッツ。htreviewsでは序盤の胡椒からウイスキー樽様の燻香への変化が語られ、十分な予熱が必須とされる。',
  'dogma:lemon drops':
    '吐息に酸味が残る甘いレモンキャンディ。htreviewsでは「昔ながらのレモンキャンディそのもの」と再現度への称賛が圧倒的で、リピート意向98%とブランド屈指の高評価。弱火ではキャンディ、高火力ではレモンの皮が前に出る。',
  'dogma:mata fina':
    'ブラジル産の著名品種マタ・フィナ (5年熟成) のノンアロマモノソート。ノートは栗・カルダモン・コーヒー。htreviewsでは序盤のカルダモンとナッツ感が20〜30分でコーヒーの苦みへ移る時間変化が好評。',
  'dogma:olor carbonell':
    'ドミニカ産オロール種 (3年熟成) のノンアロマモノソート。ノートはザクロの皮とチェリーウッド。htreviewsでは「DOGMAのノンアロマで一番おいしい」との声もある人気銘柄で、軽めなので初心者やミックス使いにも推される。',
  'dogma:piloto cubano':
    'キューバ由来の古典品種ピロート・クバーノをドミニカで栽培したノンアロマモノソート (3年熟成)。ノートはダークウーロン茶・トネリコ・チェリー。htreviewsでは濃い茶の渋みと木質感が語られ、ミックスのボディ足しに理想的との評が多い。',
  'dogma:play':
    'ピーチや白い花、バニラを重ねた繊細な香水着想の一本。htreviewsでは「香水ライン入門に最適」とされ、リピート意向96%とライン内で最も支持が高い。フルーツ・ベリー系とのミックス耐性も高い。',
  'dogma:pure dogma':
    'ドミニカ・インドネシア・カメルーンのシガーリーフを合わせたDOGMAのノンアロマベースそのもの。htreviewsでは「ノンアロマ入門に最適」と高評価が集中し、木や革、コーヒーの風味が語られる。ミックスに3割ほど混ぜるブースター用途も定番。',
  'dogma:raspberry compot':
    'ラズベリーコンポートを再現したベリー系。htreviewsでは化学臭のないナチュラルな甘さと「ジャムではなくコンポート」の軽やかさが称賛され、リピート意向98%。香りが飛びやすく熱管理はシビアとされる。',
  'dogma:sakura':
    'ドリンクのニュアンスを伴う桜の繊細なアロマがコンセプト。htreviewsでは「花のニュアンスを持つチェリー」として評され、後半にアーモンド様の風味が出るという声も。ソロよりミックス向きという評価が多い。',

  // MustHave — htreviews.org と hookah-reviews.com のレビューを要約 (2026-08 時点)
  'musthave:alova':
    'ピンクグアバとアロエを合わせたジューシーなミックス。htreviewsでは甘いグアバにアロエのハーブ感が添うと好評で、ソロ・ミックス両用 (リピート意向87%)。ベリー系やレモネード系との組み合わせが推される。',
  'musthave:cucunade':
    'きゅうりシロップにレモン果肉とペパーミントを合わせたキュウリレモネード。htreviewsでは「実質レモネードでミックス向き」との評が主流。hookah-reviews.comでは強めのウリ香+ライムと評され、夏のミックスのキレ出しに推される。',
  'musthave:earl grey':
    'ベルガモットを効かせたクラシックな紅茶フレーバー。htreviewsでは「市場のアールグレイ系でトップ級」と絶賛が並ぶ高評価銘柄 (5点評価52%・リピート意向96%)。ソロではやや渋く、ティーミックスのベースとして人気。',
  'musthave:honey holls':
    '蜂蜜の甘さに強い清涼感を合わせたハニーのど飴系。htreviewsでは蜂蜜の再現度が高い一方ソロでは甘さと冷えが強いとされ、ミックス添加用が主流。hookah-reviews.comでは80点で「納得のいくハチミツ」と評価。',
  'musthave:kiwi smoothie':
    'キウイにペパーミントとリンゴジュースを効かせたスムージー系。htreviewsでは評価が割れる銘柄だが、hookah-reviews.comでは82点で「ハズレの多いキウイ系では珍しい良作」。弱火+陶器ボウル推奨とされる。',
  'musthave:lemon tonic':
    'レモンにトニックの苦みを効かせた炭酸ドリンク系。htreviewsではトニックの苦みとシュワ感の再現度が好評で (リピート意向91%)、ジンやコーラ系などドリンク風ミックスのベースとして人気。',
  'musthave:lemon lime':
    'レモンとライムの甘酸っぱいシトラスミックス。htreviewsでは「酸味を足すミックスベースの定番」との位置づけ。hookah-reviews.comでは87点で、Tangiersの人気作New Lemon-Limeに似た完成度と評される。',
  'musthave:mad pear':
    '洋梨ネクターの濃厚な甘さがコンセプト。htreviewsでは洋梨キャンディ様のドリンク的な梨として賛否が分かれる。hookah-reviews.comでは82点で、再現度高めの洋梨としてソロでも吸える良作と評価。',
  'musthave:melonade':
    'メロン・スイカ・バーバリスシロップのレモネード系。htreviewsでは実質メロン主体との指摘が多く夏の定番ながら賛否両論。hookah-reviews.comでは「サッパリしてキレが良い清涼飲料水系」と評され、焦げにくく扱いやすい。',
  'musthave:milky rice':
    '甘いミルク粥を再現したノスタルジックなクリーム系。htreviewsではMustHave屈指の人気デザート系で (リピート意向90%)、マンゴーと合わせる「マンゴースティッキーライス」などクリーミーなミックスのベースとして絶賛される。',
  'musthave:pinkman':
    'グレープフルーツ・イチゴ・ラズベリーを合わせたMustHaveの看板ミックス。htreviewsでは「迷ったらこれ」と言われるロシアの定番 (評価606件)。hookah-reviews.comでも84点で「非常に完成度が高い」と評される。',
  'musthave:red bomb':
    'ザクロの渋みと後味の苦みを再現したフルーツ系。htreviewsでは「実ではなく皮の味」と評価が二極化する上級者向け。hookah-reviews.comでは泥臭さまで含めて「明らかに再現度が高いザクロ」と忠実さが評価される。',
  'musthave:tropic juice':
    'パイナップルとパッションフルーツの濃厚なトロピカルジュース系。htreviewsでは「懐かしいマルチフルーツジュース」と評される無難な良作でミックスのベース向き。hookah-reviews.comでは希少なパッションフルーツ主体系として価値ありと評価。',
  'musthave:violet':
    'ブルーベリー・メロン・スパイスを謳うクリーミーシェイク系。htreviewsでは「実際は甘いクリーム系が支配的」との指摘が多く賛否が割れるが、デザートミックスのクリーミーさ補強用としては好評。',

  // BONCHE — htreviews.org のレビューを要約 (2026-08 時点)。ダークリーフ系プレミアムで
  // 公式強度は「強」表記。Happy New Year は htreviews 上では「New Year 2026」。
  'bonche:base':
    '香料を使わずシガーリーフそのものを楽しむBONCHEのノンアロマベース。htreviewsではコーヒーや木、ナッツの風味が時間とともに変化する「シガーリーフ入門に最適」な一本と好評 (リピート意向93%)。',
  'bonche:basil':
    'ミックス用「Notes」ラインのバジル。htreviewsでは「市場最高クラスのバジル再現」と命名どおりの再現度が絶賛され (リピート意向100%)、スパイス系ミックスの素材として高評価。',
  'bonche:brownie':
    'チョコの表層としっとり生地を再現したブラウニー。htreviewsでは「本当にブラウニーの味」と称賛が主流 (リピート意向94%)。30分ほどで香りが落ちシガーリーフが前面に出るブランド仕様への言及も。',
  'bonche:caramel':
    'クレームブリュレのカラメルからトフィーのクリーミーさへ展開するキャラメル。htreviewsでは「現時点で市場最高のキャラメル」と絶賛され (リピート意向95%)、ミックスに15〜20%加える使い方が推奨される。',
  'bonche:cherry':
    'ダークリーフのチェリー。htreviewsでは「完璧な再現」と「果肉ではなく種の味」で最も評価が割れる銘柄で、ソロよりミックス向きとされる。',
  'bonche:clove':
    '丁子 (クローブ) のスパイス系。htreviewsでは「10%足すだけで効く超鮮烈なクローブ」としてチャイやグリューワイン系ミックスの隠し味に高評価。ソロには不向き。',
  'bonche:clover club':
    'ジン・レモン・ラズベリーの古典カクテルを再現したBartenderラインの一本。htreviewsでは甘いラズベリーとレモンの皮の爽やかさが前面と評され、4点中心の堅実な評価 (リピート意向83%)。',
  'bonche:coffee':
    'シガーリーフとコーヒー豆を合わせたビターなコーヒー。htreviewsでは「市場最高のコーヒー」と絶賛が大勢のBONCHE屈指の人気銘柄 (評価144件・5点54%)。ソロでも吸える苦みが持ち味。',
  'bonche:dark chocolate':
    '濃厚なダークチョコレート。htreviewsでは「業界に少ない本格ダークチョコの決定版」とソロ・ミックス両方で高評価のブランド最人気クラス (評価197件・リピート意向96%)。',
  'bonche:gimlet':
    'ジンとライムのカクテル「ギムレット」を再現したBartenderラインの一本。htreviewsではシロップ的な甘いライムと控えめなジュニパーのバランスが良いと好評 (リピート意向94%)。',
  'bonche:happy new year':
    'ココア・メープルシロップ・シナモンを合わせた年末限定フレーバー (htreviews上は「New Year 2026」)。htreviewsでは評価が低調で (リピート意向43%)、初期ロットでは記載にないアニス・リコリス様の味が出たという報告が相次いだ。低温運用でココアとメープルの甘さが出るとブランドは案内している。',
  'bonche:honey':
    '花蜜系のナチュラルな蜂蜜 (Notesライン)。htreviewsでは「市場最高の蜂蜜」との声が複数あり3点以下ゼロという安定した高評価 (5点65%・リピート意向98%)。ミルク系・フルーツ系ミックスで支持される。',
  'bonche:irga':
    'イルガ (ジューンベリー) の甘みに天然の渋みと酸味を添えたベリー系。htreviewsでは「ドライベリーのコンポート風でシガーベースと好相性」と好意的な評価が優勢。',
  'bonche:kiwi':
    '酸味と穏やかな甘みのキウイ。htreviewsでは「皮の苦みまで再現されたナチュラルなキウイ」と「水っぽい」で二分され、緑系やレモネード系ミックスの脇役推奨が多い。',
  'bonche:lavender':
    'ウッディなノートを加えた濃厚なラベンダー。htreviewsでは「石鹸っぽさのない本物のエッセンシャルオイル的ラベンダー」として少量で効くミックス素材として高評価 (リピート意向94%)。',
  'bonche:lychee':
    '「市場で最もナチュラルなライチ」と絶賛されるBONCHEの看板フレーバー。htreviewsでは5点55%・リピート意向91%と圧倒的な高評価で、甘く花のような再現度が支持される。',
  'bonche:mango':
    '完熟マンゴーの濃厚な甘さ。htreviewsでは「青臭さのない強い香りでミックスでも主役を奪う」との評価が主流で、マンゴー好きへの推奨が多い。',
  'bonche:olive':
    '黒オリーブのオイリーな塩気という唯一無二のガストロ系。htreviewsでは「ミックスに油脂っぽい質感を加える名脇役」と評される一方、香りの持続が20分程度と短い点が弱点とされる。',
  'bonche:passion fruit':
    'パッションフルーツ (マラクヤ)。htreviewsでは「市場最高・お手本のパッションフルーツ」「甘みから酸味へ表情が変わる」と絶賛が多く、ソロで完結する完成度と評される (リピート意向86%)。',
  'bonche:rum':
    'オーク樽やスパイスのニュアンスを持つ本物寄りのラム。htreviewsでは「モノで吸える市場最高のラムの一つ」と評され、ピニャコラーダなどカクテルミックスの材料として人気 (リピート意向89%)。',
  'bonche:salami':
    '燻製サラミという衝撃のガストロ系。htreviewsでは「命中率が衝撃的」と絶賛され (評価114件)、オリーブやトマト系と合わせるピザ風ミックスが定番。強烈な香りで好みは明確に割れる。',
  'bonche:singapore sling':
    'パイナップル・チェリー・柑橘のカクテル「シンガポールスリング」を再現したBartenderラインの一本。htreviewsでは甘いパイナップルシロップが主役という評が大勢で、ノンアルカクテル風と好意的な声が多い。',
  'bonche:vanilla':
    'クリーミーで化学臭のない上質なバニラ (Notesライン)。htreviewsでは「ミックスを主張しすぎず支える教科書的な脇役」と評され、リピート意向97%と高い支持。ベリーや焼き菓子系と好相性。',
  'bonche:wild strawberry':
    '森の野いちご (ゼムリャニカ) を再現したベリー系。htreviewsでは「唯一まともに野いちごを実現した銘柄」との絶賛と「ジャム寄り」との指摘があるが、おおむね好評 (リピート意向78%)。',
  // SEBERO — htreviews.org のレビューを要約 (2026-09 時点)。hookah-reviews.com には
  // Sebero の記事が無いため htreviews のみを出典としている。財務省公告の銘柄名と
  // htreviews のライン表記は必ずしも一致しない (例: 「Classic Coco Like」「Classic Fruit
  // Yogurt」は htreviews では Arctic Mix ライン、「Waffle」「Bilberry」等の無印は Classic)
  // ため、説明ではライン名や生産状況を断定していない。
  // 同一商品を指す別登録名は同じ説明を共有する:
  //   Berry Black / Classic Blackberry = Ежевика、Black Feiberry / Black Feijoa = Feiberry、
  //   Black Sourness / Black Sour Cranberry = Sourness (Клюква)。
  'sebero:apricot':
    '甘くベルベットのような口当たりに軽い酸味を添えたアプリコット。htreviewsでは「ケミカル感のない自然な杏」「砂糖控えめのコンポートや自家製ジャムのよう」と評され、リピート意向100%の堅実な評価。ミックスの甘み補強に使う声が多い。',
  'sebero:arctic':
    '香りを持たず冷涼感だけを足すクールブースター。htreviewsでは「余計な匂いがなく純粋に冷える」との評が大半で (評価71件・リピート意向85%)、効きが強いため入れ過ぎ注意という指摘が定番。',
  'sebero:arctic mix caramel glass':
    'カラメルをかけたワッフルコーンのアイスを謳うデザート系。htreviewsでは「香りは良いが吸うとアイスもワッフルも出ず、薄いカラメルと冷涼感だけが残る」という辛口が優勢で評価は伸びない (3点評価44%・リピート意向55%)。',
  'sebero:arctic mix peanut latte':
    'カラメルトッピングとピーナッツを効かせたアイスラテ。htreviewsでは4点評価が過半を占める安定した人気で (リピート意向81%)、ナッツの香ばしさが主役でコーヒーとカラメルは控えめという指摘が多い。低温でゆっくり熱を入れる運用が推奨される。',
  'sebero:banana':
    'ストレートなバナナ。htreviewsでは評価数が少なく、「甘く煙量のあるバナナ」という声と「青いバナナで物足りない」という声に分かれる (3点評価43%)。ミックスでは他の香りに埋もれやすいという指摘がある。',
  'sebero:banana chocolate':
    'バナナにチョコレートを重ねたデザート系。htreviewsでは「軽いミルクチョコにバナナがほのかに乗る」という評が中心だが、全体に香りが薄いという指摘が多く評価は割れる (リピート意向50%)。',
  'sebero:banana strawberry':
    'バナナとイチゴを合わせた、Love isのガムを思わせる甘いミックス。htreviewsでは「説明どおりガムそのもの」と再現度は認められる一方、甘さが強すぎるという声も多く評価は割れる (リピート意向60%)。',
  'sebero:barberry':
    'ロシアで定番のバーバリス (メギ) キャンディを再現。htreviewsでは「甘さから15分ほどで酸味が立つ本物のバーバリス飴」と再現度が好評 (リピート意向71%)。香りが主張しすぎず、ミックス素材としても使いやすいとされる。',
  'sebero:berry black': SEBERO_EZHEVIKA,
  'sebero:bilberry':
    'みずみずしく甘いブルーベリー (ビルベリー)。htreviewsではリピート意向94%と安定した支持で、「ヨーグルト的な甘さのある素直なベリー」と評される。香りが強く、入れ過ぎると他を消すためミックスでは少量が推奨される。',
  'sebero:black amarena cherry':
    'イタリアのアマレーナチェリーを思わせる、酸味と渋みのある濃いチェリー。htreviewsでは「果汁というより濃厚なコンポートやチェリーリキュール」と評され、リピート意向89%と好評。ソロはやや重いという声もある。',
  'sebero:black apple juice':
    '搾りたてのリンゴジュースを謳うベース向けフレーバー。htreviewsでは「果肉感がなく皮だけのような薄いリンゴ」という酷評が優勢で、リピート意向27%と低調な銘柄。',
  'sebero:black barberry':
    'バーバリス飴に軽い渋みと酸味を効かせた一本。htreviewsでは評価数が少ないながら「香りが弱く乾いた印象」という辛口が中心 (3点評価71%・リピート意向50%)。',
  'sebero:black bilberry':
    '摘みたてのビルベリーの、やや渋みのある味わい。htreviewsでは「石鹸っぽさのない素直なベリー」という声と「花のようなケミカル感がある」という声に分かれる (リピート意向50%)。',
  'sebero:black blueberry':
    '甘く香り高いブルーベリー (голубика) に軽い酸味を添えた一本。htreviewsでは「甘さを強く振ってあり実物より濃い」との指摘が多く、ソロよりミックス向きという評が中心 (リピート意向43%)。',
  'sebero:black bubble gum':
    '00年代のフルーツガムをイメージしたノスタルジックなバブルガム。htreviewsでは「香りが弱く葉の風味が前に出る」という指摘が多く評価は伸びない (3点評価50%・リピート意向57%)。',
  'sebero:black cactus':
    'サボテンの果肉にイチゴ・マンゴー・キウイのニュアンスを重ねた一本。htreviewsではリピート意向82%と数字は悪くないが、「ソロでは単調で石鹸っぽく、ミックス前提」というレビューが目立つ。',
  'sebero:black cola':
    'よく知られた炭酸飲料をなぞった、甘さのはっきりしたコーラ。htreviewsでは「派手さはないが最後まで安定して吸える無難なコーラ」との評が中心で (リピート意向70%)、ミックス素材として推す声が多い。',
  'sebero:black cookie monster':
    'ココナッツを散らしたクッキーを謳うデザート系。htreviewsでは「ソロだと乾いたクッキーで物足りない」という指摘が多くリピート意向38%と低調。ミルク系を合わせると化けるという使い方が紹介されている。',
  'sebero:black feiberry': SEBERO_BLACK_FEIJOA,
  'sebero:black feijoa': SEBERO_BLACK_FEIJOA,
  'sebero:black garnet':
    '搾りたてのザクロジュースを謳う濃い果実系。htreviewsでは「ザクロというより酸味と渋みにアルコール様のニュアンスが乗る独特の味」という指摘が多く、ソロよりミックス向きとされる (リピート意向33%)。',
  'sebero:black grape':
    '濃い色のブドウの甘さと香りをまとめたグレープ。htreviewsでは「缶の香りは良いが吸うと石鹸っぽさやレーズン様の癖が出る」という低評価が多く、リピート意向33%と賛否の激しい銘柄。',
  'sebero:black grapefruit':
    'グレープフルーツのフレッシュジュースの、ほろ苦さを含む香り。htreviewsではリピート意向88%と評価が高く、「酸味と苦みのバランスが良くミックスで映える」という声が中心。香りが強いため入れ過ぎ注意という指摘もある。',
  'sebero:black green pear':
    '青梨にレモネードのニュアンスを重ねた一本。htreviewsでは評価数が少なく、「ドゥシェス (梨のソーダ飴) そのものだが15分ほどで香りが弱くなる」という評が共通している。',
  'sebero:black herbal currant':
    '黒スグリの甘さにルバーブの青い爽やかさを合わせた変化球。htreviewsではSebero Black屈指の高評価で (リピート意向87%)、「葉ごと摘んだスグリのような香り」と再現度が支持される。香りが強くミックスでは主役になりやすい。',
  'sebero:black kiwi':
    '熟したキウイの果肉のやわらかい甘さ。htreviewsでは「草っぽさと軽い甘さが中心で主張は控えめ」という評が多く、ソロでは香りが飛びやすいという指摘がある (リピート意向64%)。',
  'sebero:black lemon bomb':
    'シチリアレモンの果肉とすりおろした皮をイメージした強い酸味のレモン。htreviewsでは「ミックスに酸味を足す用途で優秀」と好評で4点評価が8割 (リピート意向86%)。喉に来やすいという指摘もある。',
  'sebero:black lemon candy':
    'サトウキビの甘さを添えたレモンキャンディ系。htreviewsでは評価数が少なく、「苦みのない飴らしいレモン」という好評と「石鹸っぽさが出る」という酷評が並ぶ。',
  'sebero:black lemon waffle':
    'レモンクリームを挟んだバニラワッフル。htreviewsでは「レモンは良いがワッフルが遠い」「皮の苦みが出る」といった指摘が多く評価が割れる銘柄 (リピート意向43%)。',
  'sebero:black limonchello':
    'レモンの果肉とシロップで組み立てたリモンチェッロ。htreviewsではリピート意向90%と安定した人気で、「軽いラインのリモンチェッロと同じ味でボディだけ強い」という評が定番。',
  'sebero:black mango yogurt':
    'トロピカルなマンゴーをヨーグルトのクリーミーさで包んだミックス。htreviewsではSebero Blackで最も評価数の多い人気銘柄 (評価79件・リピート意向81%)。マンゴーが前に出てヨーグルトは背景という指摘が多く、香りが強いためミックスでは主役になる。',
  'sebero:black mellow mango':
    '熟したマンゴーの甘さを前面に出した一本。htreviewsでは評価数が少なく、「甘さは出るが青い草っぽさが残る」という指摘が中心。同ラインのMango Yogurtと比べられることが多い銘柄。',
  'sebero:black mint':
    'ペパーミントそのものの味。htreviewsでは評価数こそ少ないが全員がリピート意向を示しており、「主張しすぎず他の香りを消さないミックス向きのミント」と好評。入れ過ぎると苦みが出るとされる。',
  'sebero:black nitro':
    'タバコの風味そのものを香りにした、強さを足すためのノンアロマ系ブースター。htreviewsでは「ライ麦パンやカカオ、ナッツを思わせる風味でニコチン感が強い」と評され、ミックスの強度調整用という位置づけ (リピート意向57%)。',
  'sebero:black prunes':
    '燻香とナッツのニュアンスを持つ濃厚なプルーン。htreviewsでは「手に入れやすいプルーンの代表格」として支持され (リピート意向71%)、ソロでもミックスでも使えるという声が多い。',
  'sebero:black raspberry':
    '摘みたてのラズベリーに軽い酸味を添えた一本。htreviewsでは「素直だが単純で物足りない」という評が中心で、ロットによる苦みや喉への刺激を指摘する声もある (リピート意向57%)。',
  'sebero:black root beer':
    'スパイスとクリーミーさを併せ持つアメリカのルートビア。htreviewsではSebero Black屈指の高評価で (5点評価41%・リピート意向88%)、「香りの密度はやや軽いが完成度は高い」と評される。',
  'sebero:black snickers':
    'チョコレート・ピーナッツ・ヌガーでスニッカーズを狙ったデザート系。htreviewsでは「ナッツとチョコは出るがスニッカーズには届かない」という評が多く、評価は中位に落ち着く (評価42件・リピート意向57%)。',
  'sebero:black sour cranberry': SEBERO_BLACK_SOURNESS,
  'sebero:black sourness': SEBERO_BLACK_SOURNESS,
  'sebero:black strawberry':
    '甘く香りの高い露地イチゴ。htreviewsでは「香料感が強く、軽いラインのイチゴに比べると分が悪い」という評が目立ち、リピート意向44%と評価は割れる。',
  'sebero:black strawberry banana':
    'イチゴとバナナを合わせた定番ミックス。htreviewsでは「バナナ寄りで甘さが強く、まとまりに欠ける」という辛口が多く評価は割れる (リピート意向50%)。',
  'sebero:black strawberry guava':
    'イチゴとグアバに青い草のニュアンスを効かせたミックス。htreviewsでは「グアバが主役でイチゴは控えめ」という指摘が多く賛否が分かれるが、鋭い柑橘を和らげるミックス素材としては好評 (リピート意向50%)。',
  'sebero:black top':
    'イチゴと茹でトウモロコシに清涼感を合わせたSeberoの看板ミックスを強めの葉で再構成した一本。htreviewsでは「トウモロコシのクリーミーさが立つ」と支持する声と「単調」という声が拮抗する (3点評価46%・リピート意向50%)。',
  'sebero:black watermelon':
    'スイカとハネデューメロンを合わせた夏向けのミックス。htreviewsでは「メロンが優勢でケミカル感が出る」という指摘が多く、リピート意向43%と評価は低め。',
  'sebero:black western':
    'シガーリーフの渋みとスパイスを主役にしたノンアロマ系の一本。htreviewsでは評価数は少ないものの「理想的なノンアロマ」「木肌や乾いた果実を思わせる」と好意的な評が並ぶ (リピート意向75%)。',
  'sebero:black wild berries':
    '森のベリーを詰め込んだ甘酸っぱいミックス。htreviewsでは「迷ったときの無難な一本」として安定した高評価で (4点評価62%・リピート意向87%)、スグリ寄りの渋みが感じられるという声が多い。',
  'sebero:bubble gum':
    'シナモンをほのかに効かせた甘いバブルガム。htreviewsでは「派手さはないが素直なガムでミックスの土台に良い」との評が中心 (評価40件・リピート意向64%)。ソロでは飽きが来やすいという指摘もある。',
  'sebero:chocolate':
    'ストレートなチョコレート。htreviewsでは「ダーク寄りの素直なチョコ」と4点評価が過半を占めるが、終盤に葉の風味が出るという指摘もある。ミックスで真価を発揮するという声が多い。',
  'sebero:citrus fizz':
    'ブラッドオレンジのレモネードにベルガモットの渋みと香りを重ねた一本。htreviewsではリピート意向92%と好評で「紅茶系が好きな人向け」という評が多い。吸い始めはベルガモット、後半にオレンジが出るという声が目立つ。',
  'sebero:classic blackberry': SEBERO_EZHEVIKA,
  'sebero:classic cactus':
    'サボテンをテーマにした草っぽい甘さのフレーバー。htreviewsでは評価数が少なく「渋みと石鹸っぽさが出る」「香りが過剰」という辛口が中心で、ソロよりミックス向きとされる。',
  'sebero:classic coco like':
    'ミルクチョコレートにココナッツのプラリネを合わせ、軽い清涼感を添えたデザート系。htreviewsでは「バウンティに近い」と好評で (4点評価58%・リピート意向78%)、チョコが主役でココナッツは後味に出るという評が多い。',
  'sebero:classic coffee':
    'エスプレッソを謳うコーヒー。htreviewsでは「苦みや酸味のない砂糖入りコーヒー」と評され、ミルクや練乳と合わせてアイスコーヒー風にする使い方が定番 (リピート意向83%)。',
  'sebero:classic fruit yogurt':
    'マンゴーの甘さとラズベリーの酸味をヨーグルトのクリーミーさでまとめた一本。htreviewsでは「マンゴーが優勢でヨーグルトは背景」という指摘が多く、香りが穏やかで主張が弱いという評が中心 (リピート意向63%)。',
  'sebero:classic halloween pumpkin':
    '熟したカボチャの果肉を再現した季節限定系。htreviewsでは「甘く柔らかい本物のカボチャ」という絶賛と「実際はメロンに近い」という指摘が拮抗する賛否両論の銘柄 (リピート意向57%)。',
  'sebero:classic milk':
    '加糖練乳を思わせる甘いミルク。htreviewsでは評価93件・リピート意向91%とSebero屈指の人気で、ミックスに甘さとまろやかさを足す定番素材とされる。入れ過ぎると甘くなりすぎるという注意が多い。',
  'sebero:classic papaya':
    '南国の果肉の甘さを持つパパイヤ。htreviewsではリピート意向96%と非常に高く、「トロピカル系ミックスで映える」と支持される。ソロではガム的な甘さに感じるという声もある。',
  'sebero:classic passion fruit':
    '軽い酸味を持つジューシーなパッションフルーツ。htreviewsでは4点以上が全てを占め全員がリピート意向を示しており、「ミックスでも埋もれない明快なマラクヤ」と評価が安定している。他社より甘め寄りという指摘がある。',
  'sebero:classic tiramisu':
    'ビスキュイ・リキュール・コーヒー・カカオをバニラでまとめたティラミス。htreviewsでは「エスプレッソの苦みとマスカルポーネのクリーミーさが両方出る」と好評 (リピート意向85%)。',
  'sebero:classic tropic rose':
    'トロピカルフルーツにバラの花びらを重ねたフローラル系。htreviewsでは「花屋にいるような香り」と評価する声と「香水のようで重い」という声に分かれる (リピート意向71%)。バラが主役で後半に木のニュアンスが出るとされる。',
  'sebero:feijoa':
    'コーカサスの熟したフェイジョアの甘酸っぱさ。htreviewsでは「試した中で最高のフェイジョア」という絶賛が並ぶ高評価銘柄で (5点評価64%・リピート意向100%)、ジャムのような濃さと草っぽさのバランスが支持される。',
  'sebero:garnet cherry':
    'チェリーとザクロを合わせた甘酸っぱい一本。htreviewsでは評価55件・リピート意向90%と人気が高く、「チェリージュースの甘さにザクロの渋みが程よく乗る」とバランスの良さが評価される。',
  'sebero:grapes':
    'イザベラ種のブドウの甘さと香りをまとめたグレープ。htreviewsでは「軽いラインでは最良のブドウ」という支持がある一方、「濃さが足りない」という声もあり評価は分かれる (リピート意向80%)。',
  'sebero:kivi fresh':
    'キウイのフレッシュジュースを思わせる甘酸っぱい一本。htreviewsでは「草っぽい緑の風味がミックスに映える」と好評 (リピート意向83%)。熱に弱く、温度を上げすぎると苦みが出るという指摘が多い。',
  'sebero:limoncello':
    'ほどよい酸味の柑橘をまとめたリモンチェッロ。htreviewsでは評価93件・リピート意向98%とSeberoでも屈指の評価で、「アルコール感はほぼなく自然なレモン」と支持される。香りの持続は30分ほどという指摘がある。',
  'sebero:lychee':
    'ライチの素直な甘さ。htreviewsでは「ケミカル感が少なく、ミックスで他を邪魔しないライチ」として評価が高い (リピート意向100%)。ほのかな花のニュアンスがあるとされる。',
  'sebero:mango':
    'ストレートなマンゴー。htreviewsでは「青くて草っぽく、甘みが足りない」という指摘が多くリピート意向33%と評価は厳しい。蜂蜜など甘い香りと合わせて補正する使い方が紹介されている。',
  'sebero:mint':
    'ストレートなミント。htreviewsでは評価数がごく少なく、「刺激が強すぎない穏やかなミント」という評と「後半は草っぽさだけが残る」という評が並ぶ。',
  'sebero:orange':
    '素直なオレンジ。htreviewsでは「マーマレード的な甘さの飴っぽいオレンジ」との評が中心で、果肉感の薄さを指摘する声が多い (3点評価50%)。ソロよりミックス向きとされる。',
  'sebero:orange chocolate':
    'オレンジとチョコレートを合わせたデザート系。htreviewsでは「チョコが背景に回り柑橘を潰さない」とバランスが評価される一方、甘さが強いという声もある (リピート意向57%)。',
  'sebero:pineapple':
    'ストレートなパイナップル。htreviewsでは「酸味だけが立ってパイナップルらしさが消える」という酷評が優勢で、1点評価41%・リピート意向17%と厳しい評価が並ぶ銘柄。',
  'sebero:raspberries':
    '夏の熟したラズベリーに軽い酸味を添えた一本。htreviewsでは「ケミカル感のない上質なラズベリー」として高評価で (リピート意向93%)、あらゆるミックスに入れやすい定番素材とされる。',
  'sebero:strawberry':
    'Seberoを代表するイチゴ。htreviewsでは評価103件・リピート意向91%と看板級の人気で、「軽いラインでは最高のイチゴ」「甘すぎず自然」という絶賛が並ぶ。ミックスの甘さ補強にも定番。',
  'sebero:thai':
    'ラムベースのカクテル「マイタイ」をイメージした甘酸っぱいトロピカル系。htreviewsでは「カクテルというより濃いエキゾチックフルーツ」という評が多く、香りの持続の良さが支持される (リピート意向100%)。',
  'sebero:vanilla':
    '濃厚で香りの立つバニラ。htreviewsでは評価105件・5点評価43%とSebero Classicの人気銘柄で、「ケミカル感のないミックスの土台」として支持される。10〜15分で香りが弱まるという指摘もある。',
  'sebero:waffle':
    '焼きたてのワッフルを思わせるデザート系。htreviewsでは「乾いておらずクリーミーで甘さも程よい」と好評 (評価57件・リピート意向80%)。チョコやミルク系と合わせる使い方が定番。',
  // Fumari — 日本語レビューブログ hookah-reviews.com (byダビデ) の各フレーバー記事を要約
  // (2026-09 時点)。記事は全て通常ラインのため、財務省公告名が Fumari Dark の銘柄では
  // 本文に「通常ライン版レビューでは」と出典ラインを明記している。
  // 表記ゆれは同一商品として同じ記事を共有: Blackberry = Black Berry、
  // Fumari (Apple Blend) = Fumari、Limoncello = Limonchello、
  // Red Gummi Bear = Red Gummy Bear、Tutti Fruitti = Tutti Frutti、
  // Mandarinzest = Mandarin Zest。
  // 記事が見つからなかった Apple Squared / Banana Custard / Caramel Kiss /
  // Cinnamon Latte / Dark Earl Grey / Earl Grey Brulee / Enlighten Mint /
  // Hola Peaches / Mandarin Mint / Orange Gummi Bear / Peach N Ice /
  // Peaches N Honey / Pink Gummi Bear / Raspberry Swirl / Razzberry Bliss / RGB /
  // Salep / Shaka Guava / Strawberry Jam / Summer Sorbetto / Watermelon Sugarush /
  // WGB は意図的に未記載。
  'fumari:aloha mango':
    'トロピカルフルーツらしい濃くマッタリした甘さのマンゴーに、ごく微かなクリーム系のテイストが混じり、マンゴラッシーを思わせる仕上がり。hookah-reviews.comでは82点で「良く出来ていると思った。好きな人は多いと思う」と評された。ウェットな煙との相性が良く、火の調節もしやすい。',
  'fumari:ambrosia':
    'マスクメロンの中心部のような、甘さではなく香りの濃さで表現したシックなメロン。hookah-reviews.comでは84点で「甘さではなく香りの濃さでメロンを表現しており、煙の質もMelon系ながら非常にスムーズ」と評された。ストレートボウルだと火の調節は難しめ。',
  'fumari:apple mint':
    'ややマッタリした甘いアップルに、Fumariにしては強めのキリッとした清涼感が重なる一本。hookah-reviews.comでは60点で「FumariのFakhfakhinaやGranny SmithやTriple Appleと比べると少し見劣りする」と評され、平凡な香りと辛口に評価された。煙はウェットでボリュームがある。',
  'fumari:blackberry':
    'ビターさや酸味はなく、ベリーの皮のような野趣味あるテイストが特徴の甘い香り。hookah-reviews.comでは77点で「スッとした軽い煙の吸い心地と香りの相性が良かったので、高得点をつけた」と評された。後味に少しクセがあり、香りの持ちはやや短め。',
  'fumari:blueberry muffin':
    'ブルーベリー7に小麦とバターとバニラの焼き菓子らしい香り3が重なり、確かにブルーベリーマフィンと分かる斬新な香り。hookah-reviews.comの通常ライン版レビューでは79点で「名前だけ聞くとゲテモノっぽいが、非常に美味しい。香りも煙も実に優秀」と評された。',
  'fumari:caribbean colada':
    'ココナッツ2対パイナップル1のピニャコラーダ系で、バニラ寄りのクリームやミルクのようなテイストが強く、カドのないマッタリした甘さ。hookah-reviews.comでは81点で「これは結構楽しめた」と評され、ウェットな煙と香りの相性の良さが評価された。',
  'fumari:cherry':
    '真っ黒に熟れたアメリカンチェリーの皮、あるいはシロップ漬けのダークチェリー缶詰のような、コクのあるシックな香り。hookah-reviews.comでは76点で「ケミカルなクセが無い割に、香りに良い特徴がありハッキリしている」と評された。香りを出すにはやや強めの火加減が要る。',
  'fumari:citrus mint':
    'オレンジ主体のシトラスに控えめなミントの清涼感を重ねた、全体にやや薄味で優しい作り。hookah-reviews.comでは50点で「このレベルのCitrus Mintは他社にもあるので、目新しさなどは無い」「過度に期待するとハズレるだろう」と辛口に評された。',
  'fumari:citrus tea':
    '華やかな紅茶8にレモン寄りのシトラス2で、ビターでフローラルなアールグレイ調の香り。hookah-reviews.comでは50点で「調節にさえ気を使えば、かなりアールグレイっぽい香りだと思った」と評されたが、Fumariのベースの香りとぶつかりやすく安定感には欠ける。',
  'fumari:dark blueberry muffin':
    'ブルーベリー7に小麦とバターとバニラの焼き菓子らしい香り3が重なり、確かにブルーベリーマフィンと分かる斬新な香り。hookah-reviews.comの通常ライン版レビューでは79点で「名前だけ聞くとゲテモノっぽいが、非常に美味しい。香りも煙も実に優秀」と評された。',
  'fumari:dark mint':
    'ほんのりした甘さに弱めのメンソール感でスペアミント香はなく、濃霧のように異様にウェットな煙の質が最大の特徴。hookah-reviews.comの通常ライン版レビューでは75点で「単体で吸いたいフレーバーではないが、Mix素材としての使い勝手は非常に良い」と評された。',
  'fumari:dark orange cream':
    '穏やかでソフトなオレンジを、バニラを思わせるソフトなクリームの香りが薄く覆う、一体感のあるミックスバランス。hookah-reviews.comの通常ライン版レビューでは76点で「ピーク時の香りは非常に美味しい」と評される一方、香りの持ちの短さが難点とされた。',
  'fumari:dark spiced chai':
    'マイルドなクリーム系6〜7にトゲのないシナモン4〜3で、砂糖多めのチャイあるいはシナモンキャラメルのような香り。hookah-reviews.comの通常ライン版レビューでは79点で「香りも煙も良い。甘いSpice系の香りが好きならば、さらに高得点がつくだろう」と評された。',
  'fumari:dark white peach':
    '果物というよりシーシャのピーチ然とした香りで、マッタリした甘さと厚みが調和した洗練された仕上がり。hookah-reviews.comの通常ライン版レビューでは86点で「定番の香りが非常な高水準でまとまっている」と評された。香りの持ちも長く、火の調節も容易。',
  'fumari:double apple':
    'リコリスの香りが混じるダブルアップルで、Nakhlaより果物のリンゴらしい甘さが強く、クセは控えめで吸いやすい。ボリュームのあるウェットな煙で、タバコ的には軽いが満足感のある吸いごたえがある。hookah-reviews.comでは70点で「煙にFumariの特徴が出ていて良い」と評された。',
  'fumari:fakhfakhina':
    '実物のリンゴに近いナチュラルで穏やかな甘さが特徴で、青リンゴ系でもリコリス入りのダブルアップル系でもない路線。ボリュームがありながらウェットでスムーズな煙。hookah-reviews.comでは79点で「Triple Appleと甲乙つけがたい優秀な出来」と評された。',
  'fumari:french vanilla':
    'バニラの粒を思わせる濃いめの甘い香りだが、StarBuzzのVanillaよりケミカルさが控えめで軽やか。火が強すぎるとタバコっぽさと煙のドライさが出るため火加減はやや難しく、香りの持ちは長め。hookah-reviews.comでは73点で「無難かつ優秀なまとまり」と評された。',
  'fumari:fumari apple blend':
    '青リンゴか早熟れの洋ナシを思わせる香りで、Triple Apple・Granny Smith・Blackberryを混ぜたような調和のある仕上がり。甘さは強めだがApple系のキレで締まる。hookah-reviews.comでは77点で「細かいことをゴチャゴチャ考えずに吸うと非常に美味しい」と評された。',
  'fumari:granny smith':
    '青リンゴ味の菓子のような香りにリコリスが加わり、吐くときにスッと抜けるキレがある。甘さは強いがスッキリまとまり、火加減やボウルの種類で香りの出方が変わる。hookah-reviews.comでは79点で「他社には見かけない、Apple系の香りへの新しいアプローチ」と評された。',
  'fumari:grape':
    '巨峰などの紫色のブドウを思わせる、穏やかな甘さとコクのBlack Grape系。ノドに残るクドさもAl Fakherのような酸味も無く、StarBuzzのBlack Grapeよりサッパリ軽めで火の調節も安定。hookah-reviews.comでは75点で「手堅い作り」と評された。',
  'fumari:guava':
    '水々しい果物を思わせるサッパリした甘い香りで、Guava系特有の鼻を抜けるテイストが他社より控えめで吸いやすい。煙はスムーズで香りの持ちも平均より長め。hookah-reviews.comでは73点で「Fumariらしくバランスなどの完成度は高い」と評された。',
  'fumari:island papaya':
    'ややマッタリしたシッカリめの甘さに、フルーツの表面のような青味が重なり、甘いのにどことなくサッパリした余韻。水々しくキメ細かい煙がしっかり出る。hookah-reviews.comでは77点で「Fumariらしいキメ細かく水々しい煙で、吸い心地が良かった」と評された。',
  'fumari:jasmine':
    'マイルドさと甘さが強いフローラルな香りで、辛さやビターさは無いが全体にマッタリしてややクドめ。煙はウェットでスムーズなものの、hookah-reviews.comでは55点と辛口で「途中からクドく感じて飽きが来た」と評された。ローズ系が好きな人向け。',
  'fumari:lemon':
    '他社より薄味な作りで、酸味やビターさが非常に控えめなフレッシュなレモンの果肉らしい香り。皮目のようなビターさが奥行きを与え、低刺激ながら吸いごたえのある煙。hookah-reviews.comでは78点で「香りと余韻のバランスや煙の質など優秀な部類」と評された。',
  'fumari:lemon loaf':
    'ソフトなレモンに、バター多めのシットリしたマフィンのような焼き菓子の香りが重なる、アイシングのかかったパウンドケーキ然とした一本。焼き菓子の香りが最後まで続き扱いやすい。hookah-reviews.comでは82点で「焼き菓子っぽい香りの出来が良く、それがハッキリと出る」と評された。',
  'fumari:lemon mint':
    'FumariのLemonの薄味ながら奥行きのあるレモンに、キリッとした強めの清涼感を重ねたミックス。煙はスムーズで、PhunnelとCoco Naraの組み合わせなら火の調節も容易。hookah-reviews.comでは76点で「FumariのLemonの出来も良かったが、これも出来が良い」と評された。',
  'fumari:limoncello':
    '酸味のようなテイストが強くビターさは控えめなレモンで、Citrus系らしいガッシリしたボディのある吸いごたえが特徴。煙のドライさは無く、強めの火加減でも崩れない安定感。hookah-reviews.comでは79点で「基本に忠実かつ良く出来ている」と評された。',
  'fumari:mandarin zest':
    'かすかにビターさのある、キレと爽やかさを備えたシーシャらしいオレンジの香り。Fumariらしいウェットで濃い煙が爽やかさを邪魔せず、強めの火加減でも崩れないが、30〜40分で香りが薄れ始める。hookah-reviews.comでは73点で「香りの持ちは悪いが香り自体は美味しい」と評された。',
  'fumari:mandarinzest':
    'かすかにビターさのある、キレと爽やかさを備えたシーシャらしいオレンジの香り。Fumariらしいウェットで濃い煙が爽やかさを邪魔せず、強めの火加減でも崩れないが、30〜40分で香りが薄れ始める。hookah-reviews.comでは73点で「香りの持ちは悪いが香り自体は美味しい」と評された。',
  'fumari:mimosa':
    'サッパリしたピーチ系の香りとFumariのオレンジを1対2ほどで合わせたような、甘めのフルーツミックス。ボリュームのあるスムーズな煙で香りの持ちも良く、調節も容易。hookah-reviews.comでは65点で「シンプルに吸えば普通に美味しいが、Fumariの他のフルーツ系と比べると少し霞む」と評された。',
  'fumari:mint':
    'ほんのりした甘さに弱めのメンソール感でスペアミント香はなく、濃霧のように異様にウェットな煙の質が最大の特徴。hookah-reviews.comの通常ライン版レビューでは75点で「単体で吸いたいフレーバーではないが、Mix素材としての使い勝手は非常に良い」と評された。',
  'fumari:mint chocolate chill':
    'ミルクの甘さを感じるクドさのないチョコレートに、Fumariとしては強めの清涼感を重ねたチョコミント。粉っぽさが無くザラつかない煙で、清涼感もチョコの香りも長く続く。hookah-reviews.comでは73点で「駄菓子っぽくないチョコレートの香りを求めるならオススメできる」と評された。',
  'fumari:mochaccino':
    '外国のキャンディに入ったコーヒークリームのような、クリーム系の甘さに焦げたビターさが混じる香り。ウェットな煙が苦味のザラつきを抑え、香りの持ちも長めで火の調節も容易。hookah-reviews.comでは65点で「欠点は無いが最近のCoffee系の典型でやや没個性的」と評された。',
  'fumari:mojito mojo':
    'ガムシロップ多めのモヒートのような香りで、アルコールを思わせるテイストが強く、余韻にライムの絞り汁らしい香りが残る。清涼感はFumariとしては強めで、煙は軽く扱いやすい。hookah-reviews.comでは74点で「他社には無いモヒートへのアプローチで実物の再現度も高い」と評された。',
  'fumari:nectarine':
    '桃を剥かずに嗅いだようなコクがあり、強い甘さに負けない濃い口でハッキリしたピーチの香り。ボリュームと密度のある煙が濃厚な甘さと噛み合い、強めの火加減でも崩れず安定感も良い。hookah-reviews.comでは84点で「他社のPeach系と比べてもかなり良く出来た部類」と評された。',
  'fumari:orange':
    'シトラスらしいシャープさを抑えた、トゲのないソフトで甘く穏やかなオレンジ。ウェットでボリュームのある煙は良いが香りとの相性は今ひとつで、持ちも短く早めにグリセリンっぽい甘さが出る。hookah-reviews.comでは60点で「Orange系の割に香りと煙をソフトにまとめすぎ」と評された。',
  'fumari:orange cream':
    '穏やかでソフトなオレンジを、バニラを思わせるソフトなクリームの香りが薄く覆う、一体感のあるミックスバランス。hookah-reviews.comの通常ライン版レビューでは76点で「ピーク時の香りは非常に美味しい」と評される一方、香りの持ちの短さが難点とされた。',
  'fumari:passion fruit':
    'トロピカルフルーツらしいマッタリした甘さにかすかな酸味と、マンゴー系に通じるワックスっぽさが微かに混じる香り。やや薄味ながら再現性は高く、香りの持ちも少し長め。hookah-reviews.comでは68点で「出来は良く、マッタリしたTropical Fruit系が好きならもっと高得点」と評された。',
  'fumari:plum':
    '爽やかさと水々しさが際立つ、非常にサッパリした仕上がりのピーチ系で、スモモやアンズらしく香りの焦点がハッキリしている。ウェットでボリュームのある煙が最後までシッカリ香る。hookah-reviews.comでは73点で「非常に軽くサッパリしたPeach系を探しているならオススメできる」と評された。',
  'fumari:prickly pear':
    'クドさのない甘い香りに、果物の青味とサワーアップル系のような水々しさが少し混じるサッパリした一本。煙の質はFumariの平均よりやや粗いが、持ちは少し長めで安定感は問題ない。hookah-reviews.comでは78点で「サッパリしていて美味しく、Strawberry系が好きなら試す価値はある」と評された。',
  'fumari:purple grape':
    'ホワイトグレープ系とブラックグレープ系が1対1ほどの、渋みと酸味が控えめで穏やかなシーシャらしいグレープミックス。ボウル次第で香りの出方が変わり、陶器のPhunnel系の方が特徴が出る。hookah-reviews.comでは73点で「商品名にある紫色のブドウとは言いにくい」と評された。',
  'fumari:raspberry':
    '酸味のあるフルーツらしいサッパリした甘い香りだが、他社のRaspberryと比べてかなり薄味で輪郭が掴みにくい。煙は厚くウェットで良いものの序盤の香りのノリが悪く、調節に手間がかかる。hookah-reviews.comでは40点で「ラズベリーっぽい香りが薄く、個人的にはイマイチ」と評された。',
  'fumari:red gummi bear':
    'チェリーのコクにラズベリーのような酸味を重ねた、クセのない穏やかな甘さの赤いフルーツミックス。グミらしいケミカルさは控えめで、きめ細かく軽い煙は45分ほど香りが持つが序盤は蒸らしが要る。hookah-reviews.comでは75点で「クセが無く吸いやすく割とオススメ」と評された。',
  'fumari:sour cherry':
    'ドッシリとしたシックな香りに少々の酸味が乗る、他社には珍しいチェリー系。ツンとしたケミカルな感じが控えめで、漠然としたフルーツ感がシックなコクを生む。hookah-reviews.comでは72点で「他社には珍しい面白い出来」と評され、ウェットな煙との相性も良く、火を強めても崩れにくいとされる。',
  'fumari:spiced chai':
    'マイルドなクリーム系6〜7にトゲのないシナモン4〜3で、砂糖多めのチャイあるいはシナモンキャラメルのような香り。hookah-reviews.comの通常ライン版レビューでは79点で「香りも煙も良い。甘いSpice系の香りが好きならば、さらに高得点がつくだろう」と評された。',
  'fumari:strawberry':
    'どことなくクリーミィな甘さのストロベリーで、いちごみるくのキャンディを思わせる優しい香り。青味やエグさは無いが、序盤はベースの香りが強いスロースターター。hookah-reviews.comでは70点で「群を抜いた出来ではないが、平均点はクリアしている」と評された。',
  'fumari:sweet mint':
    'ややマッタリした甘さが強めのスペアミント系で、清涼感はシャープで強め。少々のビターさとグリーンな香りがクドさを上手く抑えている。hookah-reviews.comでは77点で「良く出来たSpear Mint系」と評され、香りの持ちも平均より少し長い。',
  'fumari:tangelo':
    '穏やかでマッタリとした厚みのあるビターさが主役のグレープフルーツ系で、その陰に丸みのある甘いオレンジの香りが漂う。hookah-reviews.comでは80点で「マッタリしたビターさが非常に特徴的かつ美味」と評され、ウェットな煙の質との相性も良いとされる。',
  'fumari:triple apple':
    'リコリスの香りが無い、キレのある爽やかな甘さのアップル系。ダブルアップルの遠い延長線上にある力強さがあり、穏やかなFakhfakhinaとは対照的。hookah-reviews.comでは80点で「キレのある力強い香り」と評され、火の調節も容易とされる。',
  'fumari:tropical mango':
    '他社より少しアッサリした軽めのマンゴーで、シーシャらしい香りと実物っぽさが半々。強い甘さやワックスっぽさが少なく吸いやすい。hookah-reviews.comでは71点で、香りの出来は悪くないものの「香りのノリの悪さや持ちの悪さ」から点数は低めにつけられた。',
  'fumari:tropical punch':
    '酸味のある爽やかなオレンジが主役で、コクのあるチェリーがアクセントに乗るフルーツミックス系。マンゴーやココナッツの香りはしない。hookah-reviews.comでは78点で「最初からCalifornia Dream系と思って吸えば非常に美味しい」と評され、煙の質と香りの持ちも優秀。',
  'fumari:tutti fruitti':
    'バニラとクリームのお菓子っぽい可愛らしい甘さに、漠然としたフルーツ感が混じるバニラアイス系の香り。hookah-reviews.comでは71点で、香り自体はなかなかの完成度としつつ「火の調節の難が悔やまれる」と評された。強めの火加減で蒸らす工夫が要る。',
  'fumari:watermelon':
    'Nakhlaよりマッタリした甘さに皮っぽい香りが少々混じり、余韻にウリ科特有の青っぽさが強く出るスイカ。hookah-reviews.comでは73点で「Fumariにしては香りの輪郭がハッキリしていて分かりやすい」と評された。煙はやや粗めで火加減に気を使う。',
  'fumari:white grape':
    'クセのないスッキリした甘さの定番グレープで、Al FakherのGrapeに似ながら酸味のようなテイストが穏やかでソフト。hookah-reviews.comでは77点で「Grape系としては文句なく美味しい」と評され、Al Fakherよりずっと軽く香りの持ちも長いとされる。',
  'fumari:white gummi bear':
    'お菓子っぽい人工的なミックスフルーツの香りで、吐き終わりに残るグミの後味のようなケミカルさが特徴。StarBuzzより穏やかでクセは少ない。hookah-reviews.comでは73点で「クセのないお菓子っぽいミックスフルーツの香りをソフトに楽しみたいならオススメ」と評された。',
  'fumari:white peach':
    '果物というよりシーシャのピーチ然とした香りで、マッタリした甘さと厚みが調和した洗練された仕上がり。hookah-reviews.comの通常ライン版レビューでは86点で「定番の香りが非常な高水準でまとまっている」と評された。香りの持ちも長く、火の調節も容易。',
  // StarBuzz — 日本語レビューブログ hookah-reviews.com (byダビデ) の各フレーバー記事を要約
  // (2026-09 時点)。Original / Bold / Vintage / ACID の 4 ライン。財務省公告名の表記ゆれは
  // 同一記事を共有する (Blue Sufer = Blue Surfer、Grapefruits = Grapefruit、
  // Marlett = Marlette、Vintage Timisue = Vintage Tiramisu)。
  // 公告名に Bold が付かない Pink Lady は Bold 版の記事しか無いため、本文で出典ラインを明記。
  // 記事が見つからなかった Bold French Buzz / Bold Apple Mist / Vintage Cheers /
  // Vintage P Spice / Vintage Tart Choco と、ライン (Original / Bold) を特定できなかった
  // Mint Colossus / Peach Queen / Queen of Sex は意図的に未記載。
  'starbuzz:acid blue':
    '序盤はBlue Mistに似た清涼感とフルーティな香りで、10〜15分ほど経つとスモーキーでマイルドな甘さが主体になるマッタリ系。煙はきめ細かくスムーズ。hookah-reviews.comでは45点で「味の完成度はBlue Mistの方が上」と評された。',
  'starbuzz:acid gold':
    'チョコレートとオレンジがほぼ半々で、オレンジの爽やかさがチョコの粉っぽさと甘さを引き締める。細かく濃密な煙が大量に出て、最後までバランスが崩れない。hookah-reviews.comでは85点で「Acidラインで一番のヒット、欠点らしい欠点がない」と評された。',
  'starbuzz:acid purple':
    'ピーチをメインにグレープを重ねたような、まったりと濃いめの甘い香り。煙はStarBuzzにしてはドライでノドに障り、時間とともに味が濃くなっていく。hookah-reviews.comでは45点で「濃い甘さが好きな人向けだが長く吸うのはキツい」と評された。',
  'starbuzz:acid red':
    '何の味か判別しがたいほど極端にケミカルな甘い香りで、複数のエナジードリンクを混ぜたような強烈さ。煙の量と質自体は悪くないが、味のインパクトに全て持っていかれる。hookah-reviews.comでは2点で「二度と買わない」と酷評された。',
  'starbuzz:apple americano':
    'リコリスがごく控えめに香るApple系で、序盤はキレのあるサッパリした甘さ、中盤からややケミカルなマッタリした甘さが出る。煙はボリュームがあり火の調節も簡単。hookah-reviews.comでは72点で「目新しさはないが配合のバランスは良い」と評された。',
  'starbuzz:apple cinnamon':
    'まったりした甘めのアップル7に、ソフトなシナモン3ほどのバランス。シナモン入りながらノドへの当たりが柔らかく、きめ細かく濃い煙で吸い心地が良い。hookah-reviews.comでは60点で「香りも煙の質も平均点以上、あとは好みの問題」と評された。',
  'starbuzz:apple martini':
    '軽い甘さのサッパリしたグリーンアップルに、薬草やアルコールを思わせる香りが半々ほど混じる。薄味でクセは強くないが、火加減で香りが崩れやすい。hookah-reviews.comでは50点で「マズくはないが、まずはSour Apple系から当たりを探す方が無難」と評された。',
  'starbuzz:apricot':
    '酸味のないアンズらしい果物の香りと、濃すぎず薄すぎない優しい甘さ。水々しくノド越しの良い煙が特徴で、特別気を使わなくても崩れない安定感がある。hookah-reviews.comでは75点で「甘さと吸い心地のバランスが絶妙」と評された。',
  'starbuzz:arabian coffee':
    'スパイスがほんのり効いた、甘さ控えめでビターなコーヒー系。アラビックコーヒーとしての再現度には疑問が残るが、クセがなく煙は他社のコーヒー系より優秀。hookah-reviews.comでは55点で「Coffee系としての出来は良い」と評された。',
  'starbuzz:banana':
    'バナナオレのようなお菓子っぽい甘い香りに、まろやかな渋みが少し混じる。煙はStarBuzzにしてはややドライでノドに障り、味の持ちは長いが出来は平凡。hookah-reviews.comでは40点で「不味くも美味しくもなく、味自体は非常に平凡」と評された。',
  'starbuzz:blackberry':
    '酸味はなく、深みとコクのあるベリーの香りにクドすぎない甘さを合わせたやや濃口のベリー系。ウェットでボリュームのある煙だが、StarBuzzにしては焦げやすい。hookah-reviews.comでは70点で「しっかりベリー系の香りがする点が評価できる」と評された。',
  'starbuzz:blackgrape':
    '巨峰の皮を思わせるコクと、奥行きのあるマッタリした甘さが両立した濃いめのグレープ。煙はスムーズだが、火が強すぎるとコクが出すぎるため弱めの火加減が要る。hookah-reviews.comでは75点で「Black Grape系の中では欠点が少ない」と評された。',
  'starbuzz:blue mist':
    '濃口でまったりしたブルーベリーの香りに、ミント系ともIce系とも違う独特の清涼感を重ねたStarBuzzの看板商品。吸い心地は軽やかだが、火が強すぎるとMist感が損なわれ調節に難がある。hookah-reviews.comでは76点で「クセがなく万人受けする香り」と評された。',
  'starbuzz:blue sufer':
    'お菓子っぽさのあるパイナップルを主役に、ほんのりした清涼感とブルーベリーを重ねたMist系。Blue Mistよりサッパリした仕上がりで、焦げにくく香りの持ちも長い。hookah-reviews.comでは77点で「Blue Mistの甘さが強いと感じる人に強くオススメ」と評された。',
  'starbuzz:blue surfer':
    'お菓子っぽさのあるパイナップルを主役に、ほんのりした清涼感とブルーベリーを重ねたMist系。Blue Mistよりサッパリした仕上がりで、焦げにくく香りの持ちも長い。hookah-reviews.comでは77点で「Blue Mistの甘さが強いと感じる人に強くオススメ」と評された。',
  'starbuzz:blueberry':
    'ブルーベリーの皮ごと食べたようなみずみずしい甘さで、Al FakherやNakhla Mizoのブルーベリーに見られるツンとした酸味はなくマイルド。hookah-reviews.comでは75点で「甘過ぎず濃すぎないのに香りがハッキリしていて良かった」と評された。弱めの火加減の方が持ち味が出る。',
  'starbuzz:blueberry grape':
    'メインはブルーベリーで、時間が経つとブラックグレープらしい味わいが出てくる濃口の甘さ。hookah-reviews.comでは45点で「まずまず美味しい部類だが、ノドへの当たりが気になる」と評され、ベリー系に優秀なものが多いStarBuzzとしては微妙という辛口。20〜30分で香りが変化する。',
  'starbuzz:bold apple doppio':
    'リコリスのキレとマッタリした甘さを併せ持つダブルアップルで、NakhlaのDouble Appleよりキレが控えめで丸みのある甘さが強い。hookah-reviews.comでは71点で「変なクセやケミカルさは無い」と評される一方、中盤からキレが薄れ甘さ主体になる点が減点された。',
  'starbuzz:bold asian persuasion':
    '巨峰の皮のようなコクのあるブラックグレープに、薄っすらとした緑茶の香りが重なる薄味でボンヤリした構成。hookah-reviews.comでは77点で「緑茶っぽい香りはかなり良く出来ている」と評された。煙はウェットできめ細かく、やや弱めの火加減で持ち味が出る。',
  'starbuzz:bold black mint':
    'リコリスだとハッキリ分かる濃いめの甘い香りに、Nakhla Mizoのミントに匹敵する強い清涼感が重なる。hookah-reviews.comでは77点で「Mixのバランスが非常に良く、シンプルながら完成度はなかなか高い」と評された。火の調節は容易で、重くないのに吸いごたえがある。',
  'starbuzz:bold black peach mist':
    '人工的なホワイトピーチ系の香りが7割、ブラックベリー系の穏やかな甘さが3割で、そこにMist系のソフトな清涼感が乗るサッパリした仕上がり。hookah-reviews.comでは78点で「香りのバランスが絶妙で良くまとまっている」と評された。清涼感が出やすいストレートボウル向き。',
  'starbuzz:bold brownie':
    'チョコレート系とコーヒー系が半々のミックスで、焦げたカラメルのようなビターさを持つコーヒー寄りの香り。hookah-reviews.comでは60点で「正直あんまりブラウニーっぽく無い」と辛口に評された。煙はドライさがなく吸いやすく、甘めのコーヒー系として割り切るなら悪くない。',
  'starbuzz:bold code blue':
    'Blue Mistらしいマッタリしたブルーベリーとシットリした弱めの清涼感に、吐き終わりからチョコレートの甘い余韻が続く。hookah-reviews.comでは78点で「意外さのあるMixながら、全体の調和がとれている」と評された。火が強すぎると清涼感が損なわれるので調節が要る。',
  'starbuzz:bold cosmo power':
    'ホワイトピーチとホワイトグレープと思われるフルーツの香りが主体で、ジャスミンに近いフローラルな香りとほのかな清涼感が重なる。hookah-reviews.comでは66点で「強めのフローラルな香りを期待するとハズレるが、それなりに美味しい」と評された。ボウルで香りの出方が変わる。',
  'starbuzz:bold dibs on ashley':
    'バブルガムやゼリービーンズのような人工的なお菓子系の甘さが主体で、吐き終わりにレモン系のかすかな香りが混じる。hookah-reviews.comでは57点で「マズくはないが、美味しくもない」と評され、何の香りか判然としないイメージ先行型という辛口。煙の質と安定感は良い。',
  'starbuzz:bold french orange':
    '動物性クリームのようなコクのあるマッタリした香りが7割、ビターなオレンジが3割で、オレンジがアクセントになり飽きにくい。hookah-reviews.comでは75点で「Mixのバランスが良い」と評された。香りの持ちは長く、最後まで一定してガッシリ香る。',
  'starbuzz:bold geisha':
    '甘さの強いホワイトピーチ系が主役で、StarBuzzらしいストレートでガッシリ濃い香りに軽い清涼感が乗る。hookah-reviews.comでは81点で「ケミカルさと甘さは強いが、エグさやクセは無い」と高く評された。甘さが立ちすぎないPhunnel向きで、ミントとの相性も良い。',
  'starbuzz:bold golden grape':
    'Al Fakherのグレープから酸味を抜いて薄めたような、非常にアッサリと軽やかなホワイトグレープ。hookah-reviews.comでは79点で「White Grape系の中では間違いなくアタリの部類」と評された。ウェットで吸いごたえのある煙で、軽やかさが出るPhunnelが推奨されている。',
  'starbuzz:bold grape freeze':
    'Nakhla MizoとAl Fakherのグレープの中間のようなサッパリしたホワイトグレープに、弱めのアイス系のヒンヤリしたテイストが重なる。hookah-reviews.comでは75点で「無難かつ高水準にまとまっている」と評された。火が強いと甘さが立ち清涼感が損なわれる。',
  'starbuzz:bold grapefruit mint':
    'スウィーティーのような淡いグレープフルーツの香りで、かすかなビターさとスペアミント寄りの清涼感が爽やかさを引き立てる。hookah-reviews.comでは78点で「サッパリしたCitrus系の中では、間違いなくアタリの部類」と評された。火が強いと煙が粗くなるため調節が少し必要。',
  'starbuzz:bold green savior':
    '白檀のようなウッド系の香りが主軸で、そこにアッサリしたレモンと弱めの清涼感、控えめな甘さが重なる。薬っぽいクセは強いものの煙の質と吸い心地はスッキリし、火の調節も容易で安定感がある。hookah-reviews.comでは65点で「クセが強いので吸う人を選ぶ」と評された。',
  'starbuzz:bold irish kiss':
    'ピーチ味のタブレット菓子のような、やや人工的で分かりやすい甘いピーチに、序盤は強めのミントの清涼感が乗る王道ミックス。ケミカルなクセは無く吸いやすいが、清涼感は中盤で薄れる。hookah-reviews.comでは72点で「王道のMixが無難に良く出来ている」と評された。',
  'starbuzz:bold irish peach':
    'キレのある爽やかなピーチが2に対し、ココナッツ系に似たマッタリした甘さが1ほど混じり、吐き出す際に甘さが鼻を抜ける。香りの持ちは長いが、ケミカルさが強くピーチの爽やかさを甘さが邪魔するとの指摘も。hookah-reviews.comでは50点で他社のピーチ系に見劣りすると評された。',
  'starbuzz:bold jack the ripper':
    '近ごろ珍しいブラックグレープ系で、クドくないマッタリした甘さと奥行きのある紫ブドウの香りが特徴。公式が謳うスパイス感はほぼ無く、煙の質・香りの持ち・安定感ともソツがない。hookah-reviews.comでは78点で、入手しやすいブラックグレープ系の有力な選択肢と評された。',
  'starbuzz:bold lady in red':
    'マッタリしたチェリーと、トゲの無い穏やかなシナモンが半々のミックスで、吐いた後の余韻に濃いチェリーが残るシックな甘さ。ノドへの刺激は少なく、香りの持ちや火加減の扱いやすさも良好。hookah-reviews.comでは70点で「全体のまとまりはなかなか良い」と評された。',
  'starbuzz:bold margarita freeze':
    'ライムを思わせるシトラスの香りに純粋な清涼感と、酒の口当たりを模したケミカルなビターさが加わりスッキリ仕上がる。序盤は美味だが中盤以降はビニルっぽい後味が出て、独特の重さも残る。hookah-reviews.comでは60点で、後味のクセが惜しいと評された。',
  'starbuzz:bold mighty freeze':
    'ビターさや酸味の無い透明感のあるレモンに、やや強めの清涼感を合わせたクリアなレモンミント。ノドに障りやすいシトラス系ながら煙は非常にスムーズで、火の調節も容易。hookah-reviews.comでは78点で「レモンミントとしての完成度はかなり高い」と評された。',
  'starbuzz:bold mint colossus':
    'イチヤクソウ由来のわずかに湿布っぽい甘さと、他社より弱めで非常にソフトな清涼感を持つミント。香りは穏やかでクセも少ないが、煙がドライでノドに障り、香りと清涼感が早めに薄れて火加減も面倒。hookah-reviews.comでは50点で、中途半端という辛口評価。',
  'starbuzz:bold peach ice tea':
    '今どきの白桃系に近いピーチの香りに、吐き終わりで微かなフローラルさとビターさのある紅茶が重なりスッキリまとまる。ケミカルさは控えめで、きめ細かい煙と扱いやすさも評価が高い。hookah-reviews.comでは77点で、絶妙なミックスバランスと評された。',
  'starbuzz:bold peach mist':
    'サッパリしたホワイトピーチ系の甘い果実感に、Mistラインらしい穏やかな清涼感を合わせた分かりやすい一本。吸い心地は良く安定感もあるが、余韻がややケミカルでクセが残る。hookah-reviews.comでは69点で、今どきの白桃系として及第点と評された。',
  'starbuzz:bold peach queen':
    'ハッキリした濃い口のピーチに、アールグレイのような紅茶っぽいビターさがわずかに重なるピーチティー。香りの持ちと煙のボリュームは良いが、吐き終わりから余韻が非常にケミカルでクセが強い。hookah-reviews.comでは50点で、吸う人を選ぶと評された。',
  'starbuzz:bold pineapple freeze':
    '生のパイナップルと缶詰の中間ほどの輪郭のはっきりした香りに、吐くとき少しヒンヤリする程度の控えめな清涼感。駄菓子っぽさが抑えられ、煙もスムーズで火加減は適当でも崩れにくい。hookah-reviews.comでは78点で「地味に良く出来ている」と評された。',
  'starbuzz:bold purple savior':
    'ファンタグレープのような分かりやすいブドウの香りに、炭酸の爽快感を模した弱い清涼感を合わせたやや薄味な仕上がり。吸い心地はスムーズだが、スパイシーでケミカルなクセが狙いを外している。hookah-reviews.comでは55点で、定番のグレープ系としては非力と評された。',
  'starbuzz:bold queen of sex':
    '酸味を伴うマッタリしたライムが主体で、微かにトロピカルフルーツとココナッツの甘さが混じるボディのあるシトラス系。ケミカルさは強めだが香りの持ちが良く、輪郭が明快でミックスにも使いやすい。hookah-reviews.comでは74点で、出来は悪くないと評された。',
  'starbuzz:bold simply mango':
    'ガッシリと濃いマンゴーで、吐いた後の余韻は実物に近い果実感。ワックスっぽさはそれなりだがケミカルなクセは少なく、煙の質はスムーズかつボディがあり、火の調節も簡単。hookah-reviews.comでは76点で、濃いめのマンゴー系の良作と評された。',
  'starbuzz:bold simply mint':
    '清涼感とかすかな甘さだけで構成されたミニマルなミントで、Al FakherのMintと同程度かやや強い清涼感ながら喉には障らない。hookah-reviews.comでは70点で「純粋な清涼感のみというStarBuzzらしい突き抜け方だが、持ちが少し悪い」と評された。',
  'starbuzz:bold spiced chai':
    '少し焦がしたキャラメルのようなビターさとローストナッツの香ばしさを持つCream系で、ミルクキャラメルやベイリーズを思わせる。スパイス感は控えめ。hookah-reviews.comでは83点で「珍しい香りが高水準にまとまっている」と評され、煙の質や香りの持ち、高温への強さも良好。',
  'starbuzz:bold tropicool':
    '駄菓子のパイン飴を思わせるハッキリしたパインの香りに、ヒンヤリした清涼感が重なる。クドさやクセはなくスッキリ吸える。hookah-reviews.comでは77点で「出来は悪くない」と評され、火の調節も容易。パインを出すならPhunnel推奨とされる。',
  'starbuzz:bold watermelon freeze':
    '皮の香りが少ないマッタリ甘めのスイカに、ミント感のない純粋な清涼感を重ねたIce系。序盤はサッパリだが中盤から清涼感が薄れる。hookah-reviews.comでは70点で「清涼感の持ちが残念」と評され、煙の質や火の扱いやすさは良好とされた。',
  'starbuzz:bold white bear':
    'FumariのWhite Gummi Bearを意識した一本で、濃縮還元のパイナップルジュースのようなPineapple系が主体。グミっぽさは控えめ。hookah-reviews.comでは77点で「グミを期待すると外れるが、Pineapple系と割り切れば普通に良く出来ている」と評された。',
  'starbuzz:bold white chai':
    'Cream系の柔らかな甘さと微かなスパイス感はあるものの、紅茶らしさは乏しくWhite Peachのようなピーチの香りが全面に出る。hookah-reviews.comでは60点で「不味くはないがチャイを期待するとハズレる」という辛口評価。煙はシルキーで吸い心地は良い。',
  'starbuzz:bold white mint':
    '清涼感の強いキリッとしたスペアミントに、湿布のようなイチヤクソウの甘い香りが微かに混じる。時間とともに甘さが強くなる。hookah-reviews.comでは68点で「清涼感のピークがもっと続いて欲しかった」と評されたが、喉への負担の少なさは好評。',
  'starbuzz:bubble gum':
    'フルーツガムというより、輪郭のボヤけたケミカルなお菓子の甘さが主体で、StarBuzzのCandyに近い漠然とした甘さが目立つ。hookah-reviews.comでは40点で「バブルガムらしい香りが早々に薄れるのが致命的」と辛口に評された。',
  'starbuzz:candy':
    '砂糖と僅かな香料だけの昔ながらの飴玉のような、漠然と甘いだけのシンプルな味でクセは皆無。味の持ちは非常に長い。hookah-reviews.comでは60点で「恐ろしく無難、シンプルの極み」と評され、Al FakherのMintに少量混ぜるミックス素材として推されている。',
  'starbuzz:cantaloupe':
    '渋みとスモーキーさが強い、クラシックなシーシャのメロン。hookah-reviews.comでは「昔ながらのシーシャのメロンをStarBuzzなりにリメイクした香り」と評され、NakhlaやAl Fakherのメロンに通じるがビターさは強め。煙が粗く喉に障りやすい点は辛口に指摘されている。',
  'starbuzz:cappuccino':
    'コーヒー味の菓子に使われるカラメル香料のような、苦めのコーヒーキャンディの香り。甘さは控えめでビターにまとまる。hookah-reviews.comでは25点で「ベースの香りが強くカプチーノが分かりにくい」と低評価。現在は生産されていないとみられる。',
  'starbuzz:caramel apple':
    'リコリスの効いたダブルアップルをベースに、わずかにビターなマッタリしたキャラメルの甘さを重ねた一本で、アップルのシャープさは残る。hookah-reviews.comでは75点で「リコリスのクセをキャラメルがカバーしつつキレも残る絶妙なバランス」と高く評された。',
  'starbuzz:caramel macchiato':
    '吸うときと吐くときはミルクジャムのような甘い香り、余韻はビターで、確かにキャラメルと分かる濃い香り。ビターな余韻のおかげでクドくなりにくい。hookah-reviews.comでは65点で「最後まで飽きずに吸えた」と評された。',
  'starbuzz:cherry':
    'よく熟したアメリカンチェリーのような甘みの強い香りで、お菓子っぽさやツンとしたクセは控えめ、フルーツ寄りのサッパリした甘さ。hookah-reviews.comでは70点で「他社のチェリーと比べても劣らない出来」と評されたが、味の持ちはやや短い。',
  'starbuzz:chocolate mint':
    'ココアシガレットのような粉っぽいチョコレートが主役で、ミントの清涼感は脇役。時間が経つと粉っぽさが抜けチョコレートらしくなる。hookah-reviews.comでは45点で「駄作揃いのチョコミントの中では良く出来ている」と評された。',
  'starbuzz:chocolate strawberry':
    'サッパリしたストロベリーとミルクチョコレートをほぼ半々で重ねた香りで、粉っぽさがなくナチュラルな甘さ。煙はStarBuzzの平均で、最後までバランスが崩れない安定感がある。hookah-reviews.comでは78点で「甘いがクドくない」と評された。',
  'starbuzz:citrus mint':
    '皮のニュアンスを伴うオレンジが主体で、吸うときにほんのりミントのメンソール感が乗る。喉に障らないスムーズな煙だが、中盤以降によく分からないケミカルなクドい甘さが出る。hookah-reviews.comでは50点で「ほとんどオレンジミントで無難すぎる」と評された。',
  'starbuzz:citrus mist':
    'Blue Mist系のブルーベリーの香りにライムらしいシトラスが重なり、時間とともにシトラスが強まって甘さ控えめにサッパリしていく。ひんやりした喉越しで軽く、最後まで安定して香る。hookah-reviews.comでは75点で「Blue Mistの甘さが強いと感じる人にすすめられる」と評された。',
  'starbuzz:classic cola':
    '炭酸のチクチク感がないマイルドなコーラ単体の香りで、駄菓子のコーララムネ寄りの甘さがやや強め。喉越しはスムーズで焦げにくいが、香りの持ちは平均より少し短い。hookah-reviews.comでは65点で「可もなく不可もないまずまずの出来」と評された。',
  'starbuzz:classic mojito':
    '透明感のある甘さのミントにライムが重なった薄味ながらしっかり香るモヒートで、煙の質と味の持ちは良好。ただしニコチンとは別の得体の知れない重さがあり、評価は大きく割れる。hookah-reviews.comでは30点で「味だけなら80点だが謎の鎮静作用が不気味」と辛口に評された。',
  'starbuzz:cocojumbo':
    'ライム7にココナッツ3ほどの配分で、スッキリしたライムのビター感をココナッツのマイルドな後味が支える。中盤から濃い煙が大量に出て、最後まで爽やかなライムが続く持ちの良さも評価された。hookah-reviews.comでは77点で「ミックスのバランスが良いダークホース」と評された。',
  'starbuzz:coconut':
    'ココナッツジュースを思わせる水々しく控えめな甘さで、ココナッツ系の中ではサッパリした部類。煙は軽く吸い心地が良い一方、香りの持ちは平均よりやや短く、StarBuzzにしては少し焦げやすいとされる。hookah-reviews.comでは65点で「ミックスの幅が広がる」と評された。',
  'starbuzz:code 69':
    '8割がたコーラで、吐くときに奥からアプリコット系のマイルドな甘いフルーツが香る。序盤は炭酸らしいチクチクした当たりがあるが20分ほどで消え、その後は薄めのコーラのような物足りなさが残る。hookah-reviews.comでは60点で「変なクセがなく無難な出来」と評された。',
  'starbuzz:cosmopolitan':
    'スッキリしたライムを軸にオレンジとクランベリーの甘さが混じり、Nakhlaの同名品より角の取れたマイルドな仕上がり。ボリュームのある煙ながら喉に障らず、カクテル系にありがちな妙な酩酊感もない。hookah-reviews.comでは75点で「シトラス系が好きなら試す価値が大きい」と評された。',
  'starbuzz:double apple':
    'リコリスの香りを伴う昔ながらのダブルアップルで、Nakhlaのそれよりマイルドな甘さが強くキレ感は控えめ。しっかりした煙量とがっしりした吸いごたえがあり、崩れずに最後まで安定して香る。hookah-reviews.comでは75点で「ダブルアップル好きなら大きく外さない」と評された。',
  'starbuzz:egyptian pharos':
    'ローストしたアーモンドやピーカンナッツのような香ばしさに香木っぽさが混じるクリーム系で、甘さは控えめ。ウェットでスムーズな煙が持ち味だが、火が強すぎるとクリーム系の香りが崩れやすい。hookah-reviews.comでは68点で「キワモノを無難にまとめており思ったより良い」と評された。',
  'starbuzz:flower power':
    'ジャスミン系のフローラルとお菓子っぽいソフトなレモンがほぼ半々で、全体としてはマッタリしたフローラル寄り。喉に障らないどっしりした煙で持ちも長いが、フローラル系は好みが分かれる。hookah-reviews.comでは55点で「ミックスのチョイスとバランスは非常に良い」と評された。',
  'starbuzz:fruit sensation':
    'StarBuzzらしいケミカルでハッキリしたチェリーが主役で、サッパリしたマスカット系のグレープが脇を固める。甘さは強いが抜けが良く、最後まで崩れない味の持ちの良さがある。hookah-reviews.comでは67点で「チェリー好きには自信をもってすすめられる」と評された。',
  'starbuzz:fuzzy lemonade':
    'ラムネ菓子を思わせる甘さのあるレモネード系で、喉に障らない程度のビター感と酸味がスッキリ効く。序盤数分だけホコリっぽさがあるが以降は安定し、濃い煙と火の調節のしやすさが評価された。hookah-reviews.comでは75点で「吸いごたえが非常に良い」と評された。',
  'starbuzz:fuzzy naval':
    'ピーチ7にマイルドなオレンジ3ほどの配分で、まったり甘いピーチをオレンジがややサッパリさせる名前どおりのカクテル。きめ細かい煙で喉越しは良いが、カクテル系にありがちな妙な重さがわずかにある。hookah-reviews.comでは60点で「香り自体は良く出来ているが妙な重さが残念」と評された。',
  'starbuzz:grapefruit':
    'シトラス系としてはやや甘めで、ほんのりしたビターさを伴う黄色い果肉のグレープフルーツの香り。Al Fakherのものより苦味はずっと控えめで、ケミカルさのないマイルドな仕上がり。hookah-reviews.comでは73点で「弱めの火加減ならサッパリと香る、なかなかの煙」と評された。',
  'starbuzz:grapefruits':
    'シトラス系としてはやや甘めで、ほんのりしたビターさを伴う黄色い果肉のグレープフルーツの香り。Al Fakherのものより苦味はずっと控えめで、ケミカルさのないマイルドな仕上がり。hookah-reviews.comでは73点で「弱めの火加減ならサッパリと香る、なかなかの煙」と評された。',
  'starbuzz:guava':
    'グァバらしい爽やかな甘い香りが主体で、水々しさは控えめ、果物らしいテイストが前に出る。StarBuzzには珍しくサッパリ系と言い切れる仕上がりで、煙もノドへの当たりが柔らかい。hookah-reviews.comでは65点で「グァバの中では確実にアタリの部類」と評された。',
  'starbuzz:hard rush':
    'ルートビアを思わせるケミカルな清涼感に、スッキリめのフルーツミックスを重ねた香り。清涼感が強い割にノドへの負担は少なく、後半はフルーツが薄れて清涼感が前に出る。hookah-reviews.comでは65点で「まとまりは良いがルートビア系の香りの好みが分かれる」と評された。',
  'starbuzz:holiday mix':
    'バナナのようなマッタリした甘さと、シナモンやジンジャー、クローブらしいスパイスが半々のジンジャーブレッド風ミックス。スパイス系にしては甘さ控えめでキレがあり、煙はウェットで火の調節も容易。hookah-reviews.comでは65点で「甘さが控えめでそれなりに楽しめた」と評された。',
  'starbuzz:honeyberry':
    'スプーンですくったハチミツのような濃厚な甘い香りが主体で、後味にマイルドなベリーがほんのり抜ける。煙はボリュームがあり吸いごたえ十分だが、濃いハチミツの香りは序盤で薄れやすい。hookah-reviews.comでは70点で「Honey系としては良く出来ている」と評された。',
  'starbuzz:kiwi':
    '酸味のないケミカルな甘い香りが中心で、水々しさはあるもののキウイにしてはややモッタリした印象。クセがなく吸いやすい一方、後半はタバコ的な重さが気になるとの指摘もある。hookah-reviews.comでは50点で「キゥイらしい爽やかさを期待するとハズレる」と評された。',
  'starbuzz:kiwi strawberry':
    'ストロベリー7〜6にキウイ3〜4ほどの配合で、序盤はストロベリーが強くキウイは分かりづらい。火が強いとストロベリーだけになり安定感を欠くが、吸いごたえはシッカリしている。hookah-reviews.comでは45点で「マズくはないがキウイが分かりづらい」と評された。',
  'starbuzz:lebanese bombshell':
    '甘さがほとんど無く、針葉樹林のような清々しい森の香りを再現した異色のフレーバー。煙は細かくスムーズでタバコ的な重さも軽く、香りの持ちも長い。hookah-reviews.comでは75点で「他社に無い香りで好き嫌いは分かれるが清々しさが魅力」と評された。',
  'starbuzz:lemon':
    '甘さ控えめで、果物のレモンらしい酸味とビターさが印象的な香り。StarBuzzらしくケミカルさやお菓子っぽさは少なく、シトラス系にしては煙がスムーズで吸いやすい。hookah-reviews.comでは70点で「明らかな欠点は無く無難によく出来ている」と評された。',
  'starbuzz:lemon mint':
    'ビターさを抑えたレモンの香りに、ほんのりした清涼感を合わせた軽やかでサッパリした仕上がり。煙はウェットでノドへの負担がなく、火加減による崩れも少ない。hookah-reviews.comでは75点で「他社のLemon Mintと比べても見劣りしない出来」と評された。',
  'starbuzz:lemon tea':
    'アールグレイ寄りの紅茶7にレモン3ほどの配合で、時間が経つとペットボトルのホットレモンティーのようなマッタリした香りに落ち着く。序盤10分ほどはノドに障るが、その後は安定する。hookah-reviews.comでは50点で「レモンティーの再現度は評価できる」と評された。',
  'starbuzz:man go':
    'ワックス臭さが控えめで、まったりしたトロピカルな甘さが前に出る濃厚なマンゴー。煙はボリュームと密度があり、ノドに障らず芯のある吸いごたえだが、中盤までは甘さが喉に残る。hookah-reviews.comでは65点で「無難によく出来ており、ミックスにも使いやすい」と評された。',
  'starbuzz:margarita':
    'オレンジとレモン（あるいはライム）を思わせるシトラスが主体で、甘さ控えめのシャープでキリッとした香り。煙はやや硬めでノドに当たる感じがあり、時間とともに香りは薄味になる。hookah-reviews.comでは62点で「キレのあるサッパリしたシトラス系」と評された。',
  'starbuzz:marlett':
    '当初はパッションフルーツやグァバのような香りとローズ寄りのフローラルのミックスだが、10分ほどで個々の要素を拾えない混沌とした甘い香りに変化する。甘さが強く煙もやや重め。hookah-reviews.comでは20点で「重いフローラルと雑然とした甘さが苦手」という辛口評価だった。',
  'starbuzz:marlette':
    'パッションフルーツやグァバを思わせる香りにローズ寄りのフローラルさが重なるが、10分ほどで個々の要素を判別しづらい雑然とした甘さへ変化する。甘さがノドに障り、煙の質は同社平均をやや下回る。hookah-reviews.comでは20点で「謎フレーバー」と評された。',
  'starbuzz:melon blue':
    '無難によく出来たメロンの香りにMist系の清涼感を重ね、後味に緑茶のような奥行きが残る変わり種。甘さはやや強めだが煙はスムーズで、火の調節も簡単で安定している。hookah-reviews.comでは75点で「Melon系が好きであれば試して損は無い」と評された。',
  'starbuzz:orange':
    'ミカンのような甘さにオレンジらしい酸味とビターさが乗った、ケミカルさのないスッキリ系。煙の量・質は同社平均で、シトラス系特有のノドへの当たりも他社より弱め。hookah-reviews.comでは75点で「基本に忠実な作りで他社の良いオレンジと比べても遜色ない」と評された。',
  'starbuzz:passion fruit':
    '酸味はほとんどなく、パッションフルーツのピューレを思わせるトロンとした甘い香りに、Al FakherのMango系に近いワックスっぽさが重なる。煙はウェットで同社平均より明らかに質が良く、火の調節も安定。hookah-reviews.comでは80点で「なかなかの再現度」と評された。',
  'starbuzz:passion fruit mojito':
    'パッションフルーツの香りは薄く、モヒートらしいミントの清涼感もない。余韻にアルコールを思わせるビニールっぽいビターさが残る程度で、のっぺりした甘さが目立つ。煙は細かく濃いものの、hookah-reviews.comでは30点で「これといった特徴が無くオススメしにくい」と評された。',
  'starbuzz:passion kiss':
    'パッションフルーツ系らしいマッタリした甘さが半分、残りは漠然としたフルーツ系という輪郭のぼやけたミックスで、酸味はほぼない。煙はきめ細かくスムーズで、扱いやすさは同社平均以上。hookah-reviews.comでは62点で「メインの香りがハッキリせず焦点が定まらない」と評された。',
  'starbuzz:peaches n cream':
    '無難によく出来たピーチの香りに、まろやかなクリームのテイストを4割ほど重ねた構成。クリームがピーチ特有のノドへの当たりを覆い、煙は同社平均よりきめ細かくウェットな吸い心地。hookah-reviews.comでは70点で「欠点を上手に隠している」と評された。',
  'starbuzz:pina colada':
    'ココナッツとパインアップルに、フローズン仕立てを思わせるMist系のヒンヤリしたテイストを重ねた分かりやすい構成。煙の量・質は同社平均より良く、清涼感のおかげでココナッツ入りでもクドくない。hookah-reviews.comでは60点で「トロピカルテイストが好きな人にはヒットする可能性はある」と評された。',
  'starbuzz:pineapple':
    '駄菓子のパイン飴を思わせる、どことなく深みのある甘いパインアップルの香り。ただし煙の質が同社平均以下でノドへの当たりが強く、弱めの火加減にするなどの工夫が要る。hookah-reviews.comでは50点で「香りは確かにパインだが煙の質が悪すぎる」と評された。',
  'starbuzz:pink':
    'ストロベリーを軸にラズベリーとピーチを重ねた王道のベリーミックスで、序盤はストロベリー、時間が経つとラズベリーとピーチが前に出る。煙はややドライだが香りとの相性は良く飽きにくい。hookah-reviews.comでは83点で「中身は普通に美味しい王道ミックス」と評された。',
  'starbuzz:pink lady':
    'コクのある甘いフルーツの香りに透明感のあるライム系がほんのり混じり、薄味ではないのに全体へ淡さが漂うのが特徴。煙はシットリとソフトで、香りの持ちも同社平均より長く安定感がある。hookah-reviews.comのBold版レビューでは73点で「薄味でないのに淡いという珍しい特徴がある」と評された。',
  'starbuzz:pirate s cave':
    'ライム味のガムやラムネ菓子を思わせるケミカルで濃いめのライムで、フレッシュさよりマイルドな存在感が身上。シトラス系の割にノドに障らず、香りが濃いためミックスでも負けにくい。hookah-reviews.comでは74点で「良く売れるのも納得できる香りと煙」と評された。',
  'starbuzz:plum':
    'アプリコット系にピーチを少し混ぜたような甘めのまったり系で、序盤のわずかな水々しさが特徴だが、後半はボンヤリしたフルーツの甘さに寄る。火が強すぎると水々しさが飛ぶため多少の調節が要る。hookah-reviews.comでは45点で「ハッキリした焦点が無い香り」と評された。',
  'starbuzz:pomberry':
    'ザクロ6にベリー4ほどの割合で、クランベリーのようなサッパリした甘さの後に、青臭く泥臭いザクロの皮の後味が残る。煙はややドライで疎く、炭の加減で味が崩れやすく安定感に欠ける。hookah-reviews.comでは57点で「あえて買う必要は無い」と評された。',
  'starbuzz:pomegranate':
    '酸味はなく、果実というよりザクロジュースに近い水っぽい香り。序盤は甘さが強くザクロ感が伝わりにくいが、甘さが薄れてからはクセのないサッパリした薄口のテイストになる。hookah-reviews.comでは30点で「不味くはないが特に美味しくもない」と評された。',
  'starbuzz:pumpkin pie':
    'シナモンを中心にクローブらしさも混じるスパイス系で、余韻にかぼちゃの香りがほのかに残る。hookah-reviews.comでは63点で「優しい甘さのスパイス系」と評されたが、カボチャが意識しないと分かりにくい点やボウルを選ぶ点は難点。強火だと煙がドライになるため弱めの火加減が向く。',
  'starbuzz:raspberry':
    '他社のラズベリー系より薄味でサッパリしており、酸味やケミカルさがなく穏やかな甘さ。非常にウェットな煙で水々しいテイストが出るのが持ち味。hookah-reviews.comでは76点で「みずみずしいラズベリー」と評され、地味な掘り出し物と位置づけられた。',
  'starbuzz:rose':
    '甘さ強めでまったりした濃口のローズ単体の香りで、火加減を弱めるとサッパリ、強めると濃厚になる。hookah-reviews.comでは30点で「火の具合で香りが変わる」と評されたが、これは評者がローズを苦手とするためで、ウェットでスムーズな煙自体は高評価。',
  'starbuzz:royal grape':
    '睡蓮のお香やムスクを思わせる優雅な香りが主体で、グレープはごく控えめに甘さを添える程度。hookah-reviews.comでは60点で「ロータスのお香のような香り」と評され、評者がお香系を苦手とするための低めの点数ながら、フローラル系好きには試す価値が大きいとされた。',
  'starbuzz:safari melon dew':
    'クラシックなメロン系とFumariのAmbrosiaの中間にあたり、余韻にクセのないウリらしさが出る。煙が粗くなりがちなメロン系としては吸い心地がスムーズ。hookah-reviews.comでは76点で「よく出来た普通のメロン」と評され、自信をもって勧められる出来とされた。',
  'starbuzz:sex on the beach':
    'マンゴーを軸にしたトロピカルフルーツとココナッツのミックスで、StarBuzzにしては薄味でサッパリめ。hookah-reviews.comでは35点で「トロピカルフルーツとココナッツのMix」と評されたが、低い点数は評者がココナッツを苦手とするためで、クドさのない作り自体は無難と評価された。',
  'starbuzz:sour apple':
    '焦点のぼやけた甘酸っぱい香りで、アップルらしさはほとんど伝わってこず、喉の奥に残る酸味のようなタッチが特徴。hookah-reviews.comでは60点で「ぼんやりした味」と評され、水々しくきめ細かな煙は良いがあえて買うほどではないという辛口。',
  'starbuzz:spearmint':
    'スペアミントらしいフレッシュな香りに、Al Fakherのミントの半分ほどの控えめな甘さを合わせた完全なサッパリ系。hookah-reviews.comでは78点で「キレがあるのにスムーズなミント」と評され、ミント好きの評者が買い足すほどの高評価だった。',
  'starbuzz:spicy red':
    '人工的でハッキリしたガムの香り3に対しシナモン1ほどのミックスで、吐き終わりにシナモンが鼻を抜けるスパイシーな仕上がり。hookah-reviews.comでは61点で「Al FakherのGumとシナモンのMix」と評され、歯磨き粉のようなクセがあり万人受けはしないとされた。',
  'starbuzz:strawberry':
    'ヘタのような青臭さがなく、日本のイチゴに近い親しみやすい甘さのストロベリーで、丁度よい濃さでクドくない。hookah-reviews.comでは70点で「クセのないストロベリー」と評され、煙も平均より良く、定番として無難かつ優秀な出来と評価された。',
  'starbuzz:strawberry daiquiri':
    'クセのない甘さのストロベリー7にライム3ほどで、単体のストロベリーよりサッパリした薄味の仕上がり。hookah-reviews.comでは45点で「サッパリめのストロベリー」と評され、ダイキリ感は伝わらずあえて選ぶ理由に乏しいという辛口。',
  'starbuzz:strawberry margarita':
    'StarBuzzのMargaritaにStrawberryを重ねた配分で、シトラスの爽やかさとストロベリーの優しい甘さが両立している。hookah-reviews.comでは68点で「サッパリした優しい甘さ」と評され、ミックスのバランスと喉に負担のない吸いごたえが好評だった。',
  'starbuzz:sweet apple':
    'キャンディーのようなお菓子っぽい甘さ7に今時のアップル3ほどで、序盤はアップルが分かりにくいのっぺりした甘さ。hookah-reviews.comでは45点で「のっぺりした甘さのアップル」と評され、煙はきめ細かいものの狙いが不明瞭という評価にとどまった。',
  'starbuzz:sweet melon':
    'ほぼメロン一色のマイルドな香りで、Safari Melon Dewよりやや人工的な甘さが強い。hookah-reviews.comでは50点で「よく出来た普通のメロン」と評され、ストレートボウルでは焦げやすく、安定感ではSafari Melon Dewに劣るとされた。',
  'starbuzz:tangerine dream':
    '酸味やシャープさを抑えた、マイルドで甘さの強いオレンジ。喉当たりの強いシトラス系としては吸いやすく、炭の調節が簡単で味も崩れにくい。hookah-reviews.comでは60点で「マイルドなオレンジ」と評され、平均点以上の手堅い作りで万人受けするとされた。',
  'starbuzz:tequila sunrise':
    'テキーラ、オレンジ、グレナディンのカクテルを模した、甘さ控えめでキリッとしたシトラス系。アルコールを思わせるケミカルな香りが混じり、時間が経つとそれが薄れて普通のシトラス系になる。hookah-reviews.comでは45点で「吸えなくはないが好みでもない」と評され、あえて選ぶ理由はないという辛口。',
  'starbuzz:tropical fruit':
    'マンゴーを軸に何のフルーツか掴みにくい香りが重なるトロピカル系で、ココナッツ感はなく甘さも控えめ。煙はきめ細かくスムーズだが味の持ちは短めで、焦げると香りが崩れやすい。hookah-reviews.comでは50点で「マズくはないが特別おいしいわけでもない」と評された。',
  'starbuzz:turkish apple':
    '赤リンゴの香りにDouble Apple特有のキレ感が混じり、リコリスは控えめ。ウェットで吸いごたえのある煙が出て、火加減も容易で安定感が高い。hookah-reviews.comでは76点で、クラシックなDouble Appleを丁寧にリメイクした出来だがインパクトには欠けると評された。',
  'starbuzz:u f o':
    'マッタリした花の香りとシトラス系のミックスで、20分ほどでフローラルさが薄れNakhlaのCosmopolitanに似た柑橘が主役になる。密度のある煙がよく出てタバコ的には軽め。hookah-reviews.comでは72点で、ケミカルさ込みで割り切って吸えばそこそこ美味しいと評された。',
  'starbuzz:vanilla':
    'シーシャのバニラ系としては濃いめだが、ケミカルさやノドに残る甘さは少なく、キレのよい素直なバニラ。味の持ちは長い一方、燃えすぎると酸っぱく崩れる。hookah-reviews.comでは55点で、濃くなり過ぎないラインを上手く見極めた出来と評され、ミックスにも使いやすい。',
  'starbuzz:vintage dark caribbean':
    '薄っすらとしたライムを軸に、輪郭のぼんやりしたフルーツが重なる穏やかなミックス。クドさやクセがなく、煙はしっとりスムーズで香りの持ちも長い。hookah-reviews.comでは65点で、香りの焦点が定まらない点にモヤモヤするがソフトで吸いやすいと評された。',
  'starbuzz:vintage dark mist':
    'ブラックベリーの絵柄に反しブルーベリーが主役の、甘さ控えめでケミカルさの少ないBlue Mist系。土っぽいベースの香りが奥行きを与え、煙はウェットで扱いやすい。hookah-reviews.comでは77点で、Al FakherのBlueberry with Mintが好きなら試す価値は非常に大きいと評された。',
  'starbuzz:vintage dark vanilla':
    'バニラ自体は素朴で程よいが、マッタリした甘さが非常に強く、弱めの火加減にしないとクドくなる。香りと煙の質を同時に良く出すのが難しく、火の調節は難物。hookah-reviews.comでは35点と低評価で、コッテリしたバニラ系を探す人向けと評された。',
  'starbuzz:vintage fresh lime':
    '爽やかな酸味のライムがハッキリ出た柑橘系で、わずかな甘さを伴いながらケミカルさは抑えめ。柑橘系としては煙が非常にスムーズで、火加減も容易で扱いやすい。hookah-reviews.comでは79点で、ワザとらしさがなくミックスにも使いやすいとオススメされた。',
  'starbuzz:vintage ginkco':
    'マッタリした甘さのクリーム系に微かなビターさと土っぽさが混じり、中国茶でいれたミルクティのような一風変わった香り。ココナッツは後ろに隠れ気味。煙はウェットで安定感もあり、hookah-reviews.comでは68点で、好みは分かれるがフルーツ以外とのクリーム系として貴重と評された。',
  'starbuzz:vintage honey dew me':
    '熟したメロンの中心部を思わせる、クラシックなシーシャのメロン系を一回り洗練させた香りで、酸っぱさやノドに障る甘さはない。メロン系には珍しく火の調節が容易で安定感が高い。hookah-reviews.comでは77点で、クラシックなメロン系を探すなら試す価値は非常に大きいとオススメされた。',
  'starbuzz:vintage morning breeze':
    '華やかな紅茶の香りが主役で、微かな柑橘がベルガモットのように効いたアールグレイのアイスティ風。煙は極めてスムーズだが、時間が経つとグリセリンっぽい甘さが出やすい。hookah-reviews.comでは76点で、煙の質の良いアールグレイを求めるなら試す価値は極めて大きいと評された。',
  'starbuzz:vintage orange chocolate':
    'オレンジピールに薄くダークチョコレートをかけたオランジェットのような香りで、比率はオレンジ3対チョコレート1ほど。柑橘系ながら煙はスムーズで火の調節も容易。hookah-reviews.comでは75点で、他社に珍しい組み合わせが狙い通りに仕上がっているとオススメされた。',
  'starbuzz:vintage spice me red':
    'ラズベリーを軸にストロベリーとクローブを重ねたミックスで、吐いた後の余韻に甘くクスリっぽいクローブがしっかり残る。煙はボリュームがありスムーズで安定感も良い。hookah-reviews.comでは65点で、スパイス系が苦手な筆者ゆえの低めの点数とされ、シナモン系が好きな人向けと評された。',
  'starbuzz:vintage sweet cigar':
    'バニラのような甘い香りに、葉巻の余韻を薄めたようなスモーキーなタバコの葉の香りが混じる。煙の質はやや乾いてノドに障るが、火の調節は容易で香りの持ちは長め。hookah-reviews.comでは55点で、誰に勧めるべきか分からないイロモノという辛口の評価だった。',
  'starbuzz:vintage timisue':
    'Al FakherのCappuccinoに似たクラシックなコーヒー系を軸に、ダークバニラと微かなチョコレートが重なるベイリーズ風の甘い香り。焦げたビターさや煙のドライさは控えめで、やや弱めの火加減のほうが香りと煙の質が出る。hookah-reviews.comでは65点で「確かにティラミスで通じる香り」と評された。',
  'starbuzz:vintage tiramisu':
    'Al FakherのCappuccinoに似たクラシックなコーヒー系を軸に、ダークバニラと微かなチョコレートが重なるベイリーズ風の甘い香り。焦げたビターさや煙のドライさは控えめで、やや弱めの火加減のほうが香りと煙の質が出る。hookah-reviews.comでは65点で「確かにティラミスで通じる香り」と評された。',
  'starbuzz:vintage tokyo spice':
    'ライムを思わせる軽やかで薄味のシトラス系に、序盤だけごく微かな清涼感が乗る香り。ケミカルさは控えめで輪郭はややぼやけるが、Al FakherのMojitoに近い方向性で、煙は安定して焦げにくい。hookah-reviews.comでは83点で「ケミカルさ控えめで軽やかなライム系を吸いたいなら試す価値は非常に大きい」と評された。',
  'starbuzz:watermelon':
    '皮の青さより実の甘さが立つスイカで、サッパリ系ではなくマッタリした甘い香りが強い。煙はボリュームがあり、NakhlaのWatermelonより質はウェットでスムーズ。hookah-reviews.comでは45点で「もっとクリアでキレのあるライトな香りであって欲しかった」と辛口に評された。',
  'starbuzz:white grape':
    'ホワイトグレープながら酸味はなく、巨峰のようなコクのあるマッタリした甘さが前に出る。時間が経つとサッパリしてくるが、同社Black Grapeに似た香りが混じる点は好みが分かれる。hookah-reviews.comでは65点で「ホワイトグレープとしては少しマッタリした甘さが強い」と評された。',
  'starbuzz:white peach':
    '甘めのピーチが主体で、吐くときにスッキリしたテイストが鼻を抜ける。FumariのWhite Peachより香りの輪郭がハッキリしてキレがあり、煙はシットリとソフトで火加減も容易。hookah-reviews.comでは80点で「出来の良い定番の香りという点で確実にアタリの部類」と評された。',
  'starbuzz:wild mint':
    'ミントらしい清涼感に、ココナッツのようなマッタリした甘さが重なるまろやかな香り。煙の量と質は良くノドへの当たりもソフトだが、ミントとしては甘さがクドいという指摘がある。hookah-reviews.comでは30点で「各社がシノギを削るMint系でこの出来というのは見劣りがする」と厳しく評された。',
  'starbuzz:wildberry':
    'ラズベリー6にブルーベリー4ほどの、非常にハッキリした甘いベリーの香り。濃いめながら水々しさがあって吐き心地は爽やかで、序盤のケミカルさも5分ほどで気にならなくなる。hookah-reviews.comでは75点で「香りの濃さと吐き心地のスムーズさを両立」と評された。',
  'starbuzz:wildberry mint':
    'Al FakherのFresh Mistのような薄口でサッパリしたベリーの香りに、吸うときの清涼感が乗る。同社Wildberryより軽くクセがなく、しっとりスムーズでボリュームのある煙が続く。hookah-reviews.comでは75点で「クセが無く煙も良いので万人受けしそう」と評された。',
  'starbuzz:winter fresh':
    'ルートビアや湿布を思わせる独特のメンソール感が甘さに勝つ、非常にスッキリした香り。ケミカルさはStarBuzzの中でも随一で好みは分かれるが、冷たく澄んだノド越しで煙の質は平均以上。hookah-reviews.comでは72点で「他社に無い斬新で確かなフレッシュさ」と評された。',
  // Tangiers — 日本語レビューブログ hookah-reviews.com (byダビデ) の各フレーバー記事を要約
  // (2026-09 時点)。記事はほぼ全てが Noir ラインのため、財務省公告名が Burley など別ライン
  // の銘柄では本文に「Noir版レビューでは」と出典ラインを明記している。
  // 既存の Cane Mint 系 3 キー (ファイル冒頭の TANGIERS_CANE_MINT) はそのまま維持。
  // 記事が見つからなかった Aussie Juice / Birquq Ololiuqui / Birquq Panic Punch /
  // Maraschino Cherry / Peach Cobbler / Noir Bacon / Noir Lime (New Lime とは別商品) /
  // Noir Banana Foster / Noir Bubblegum / Noir Caramel Apple / Noir Cardamom Cheesecake /
  // Noir Coconut / Noir Dark Cherry / Noir Ginger Pear / Noir Kashmir Lime /
  // Noir Ololiuqui / Noir Vanilla は意図的に未記載。
  'tangiers:2005 blueberry':
    'クリーム系4：ブルーベリー系1ほどの構成で、トロンとした甘さのクリーム系が主体、ブルーベリーは吐き終わりに華やぎを添える隠し味程度。TangiersのWelsh Creamよりアッサリした質感で、煙の質と香りの持ちも良好。hookah-reviews.comでは85点で「Cream系単体に近い香りは意外と珍しく、試す価値は大きい」と評された。',
  'tangiers:burley a cane mint':
    '甘さ控えめでやや強めのシャープな清涼感に少々のビターさが乗り、ダークリーフの土っぽいベース香がほどよく抑えられたバランス型のミント。焦げにくくボウルも選ばない。hookah-reviews.comのNoir版レビューでは96点で「最も売れているだけの出来で家に常備している」と評された。',
  'tangiers:burley canemint':
    'やや強めのシャープな清涼感に控えめな甘さと少々のビターさが乗り、土っぽいダークリーフのベースの香りが程よく活きたミント系。焦げにくくボウルも選ばない扱いやすさが持ち味。hookah-reviews.comのNoir版レビューでは96点で「Tangiersは苦手だがこれだけは好きという人も多い」と評された。',
  'tangiers:cane mint alpha':
    '控えめな甘さと少々のビターさ、やや強めでシャープな清涼感が土っぽいダークリーフのベースの香りをうまく抑え込んだバランス型のミント系。安定感が高く焦げにくいうえ、煙の量と質もTangiers平均以上。hookah-reviews.comでは96点で「Mint系が好きならば一度は試す価値がある」と評された。',
  'tangiers:cool strawberry':
    '少々の青臭さを伴う中東の会社にありそうなストロベリー系に、ケミカルなチェリー系特有のツンと鼻を抜ける感じが微かに混じるサッパリめの香りで、商品名に反して清涼感は無い。比較的高温にも耐え扱いやすい。hookah-reviews.comでは69点で「TangiersのStrawberryの方が分かりやすい」と再現度の低さを指摘された。',
  'tangiers:foreplay on the peach':
    'TangiersのJuicy PeachとApricot Spring Blendの中間、ややJuicy Peach寄りのピーチ系で、アプリコット系に似たフワッとした香りが微かなアクセントになる。ケミカルさは控えめで輪郭はハッキリ。hookah-reviews.comでは80点で「無難に良く出来ている」と評されたが、Juicy Peachと似るため片方あれば足りるとも指摘された。',
  'tangiers:horchata':
    'ライトでフンワリしたクリーム系のテイストに、後味のシナモン系の甘い香りとローストナッツのような香ばしさが重なるチャイ系。その香ばしさがTangiersのベースの香りをうまく溶け込ませている。hookah-reviews.comでは81点で「Cream系のテイストが強めのChai系を探しているのであれば、試す価値はある」と評された。',
  'tangiers:kashmir guajava':
    '砂糖入りのフレッシュなグァバジュースを思わせるマッタリ甘いグァバ系に、ターメリックやナツメグに似たクセのあるスパイス系の香りが強く混じる。煙はTangiersの平均で可もなく不可もなし。hookah-reviews.comでは70点で、スパイスが出来の良いグァバ系を邪魔しており「Guajava単体で良い」と評された。',
  'tangiers:melon blend':
    '人工香料100％のメロンゼリーやメロンソーダのような、輪郭のハッキリしたケミカルなメロン系。火が強くても酸っぱくなりにくく、メロン系としては扱いやすいのが利点。hookah-reviews.comでは63点と辛口で「ワザとらしさが目立つ」「定番のMelon系でこの出来は少し微妙」と評された。',
  'tangiers:mime':
    '渋味が少なく軽やかな酸味のレモン系に、ライム系と弱い清涼感を重ねたクリアなシトラス系のミックスで、ケミカルさは非常に少ない。ノドへの当たりもソフトで扱いやすい。hookah-reviews.comでは91点で、TangiersのNew Lemon-Limeよりクリアで軽やかな仕上がりと評された。',
  'tangiers:noir 2005 blueberry':
    'クリーム系とブルーベリー系を4：1ほどで合わせ、トロンとした甘さとマッタリした煙の質を持つクリーム系が主体。ブルーベリーは吐き終わりにわずかな華やぎを添える程度で、香りの持ちも長め。hookah-reviews.comでは85点で、TangiersのWelsh Creamと甲乙つけがたい出来と評された。',
  'tangiers:noir blitzsturm':
    'ハーブティー用の乾燥ラベンダーのようなハッキリしたフローラルの香りに、マットで甘さのあるそこそこ強めの清涼感が重なる。ベースの香りは控えめで、焦げにくく扱いやすい。hookah-reviews.comでは91点で「ラベンダーの香りが非常に分かりやすい」と評され、TangiersのLeviathanとほぼ同じ香りとも指摘された。',
  'tangiers:noir blue gumball 2 0':
    'Al FakherとStarBuzzの中間あたりに位置するブルーベリー系で、輪郭はハッキリしつつケミカルさは控えめ。ダークリーフのベースが皮の渋みのように溶け込みコクを出している。hookah-reviews.comでは77点で「基本に忠実で無難に良く出来ている」と評された一方、目新しさは無いとも指摘された。',
  'tangiers:noir cherry limeade':
    '鼻を抜けるツンとしたアメリカの会社らしいケミカルなチェリー系と、輪郭のハッキリしたライム系をほぼ1：1で合わせた、清涼飲料水を思わせる香り。煙はTangiersの平均的。hookah-reviews.comでは68点で「Mixのチョイス自体は割と捻りが無い」としつつ、ドクターペッパー好きに向くと評された。',
  'tangiers:noir chocolate iced cream':
    'キスチョコやココアシガレットを思わせるクラシックなチョコレートに、バニラ入りのマッタリしたクリームが重なる、紙パックのココアのような香り。hookah-reviews.comでは74点で「Chocolate系の基本に忠実だが商品名の割に目新しさが無い」と評された。粉っぽさが少なく高温にも比較的耐える。',
  'tangiers:noir chocolate mint':
    'キスチョコのような駄菓子っぽいチョコレートにミントペーストを混ぜたクラシックなチョコミントで、清涼感は吐き出しに軽くヒンヤリする程度。hookah-reviews.comでは70点で、ベースの土臭い香りがチョコにビターな奥行きを与える点は良いが好き嫌いは分かれると評された。火が強すぎると粉っぽさが出る。',
  'tangiers:noir clove':
    '鼻にツンと抜けるスパイス感と少々の甘さを持つ、クローブそのものの再現度が非常に高い香り。ベース香の有機的なニュアンスで精油的な他社品よりホールの粒に近く、ミックス素材にも使える。hookah-reviews.comでは72点で「スパイス系が好きでなければ好みではないが、用途と需要はある」と評された。',
  'tangiers:noir cocoa':
    'ココアシガレット的なクラシックChocolate系に粉乳っぽい乳臭さを強めた、薄めの缶ココアのような香り。バニラやコーヒーは入らないシンプルな作りで、hookah-reviews.comでは73点で「言われてみれば確かにココアで再現度は高いが、香り自体の目新しさは薄い」と評された。やや弱めの火加減向き。',
  'tangiers:noir cooling':
    '甘さもビターさも持たず、冷たく切り込むシャープな清涼感とTangiersのベース香だけという極めてシンプルな構成。そのベース香が強く、他社フレーバーとのミックスでは邪魔になりやすい。hookah-reviews.comでは68点で「単体で吸うならCane Mintの方がずっと良い」と評された。',
  'tangiers:noir foreplay on the peach':
    'マッタリした甘さのピーチ系に、アプリコットに似たフワッとした香りが微かなアクセントを添える。ケミカルさは目立たず輪郭は明瞭で、高温にも耐えて扱いやすい。hookah-reviews.comでは80点で「無難によく出来ているが、Juicy Peachと似ておりどちらか一つで足りる」と評された。',
  'tangiers:noir french jelly':
    '微かにツンとした青臭さのある香草系で、余韻にうっすらセロリらしさが出る程度。全体の8割がTangiersのベースの香りに押され、フレーバー自体が分かりにくい。hookah-reviews.comでは51点で、香りの持ちも悪くKiwiやPearと同じくTangiersの残念な出来の典型と評された。',
  'tangiers:noir it s like that one breakfast cereal':
    'シロップ漬けチェリー主体にオレンジが少し混じり、吐き終わりにクッキーのような焼き菓子感が広がる、砂糖多めのフルーツグラノーラ風の香り。中盤からはジェリービーンズ寄りに変化する。hookah-reviews.comでは68点で、香りの変化は気になるが煙はきめ細かく扱いやすいと評された。',
  'tangiers:noir kashmir':
    'タイムやレモングラスのようなスッキリした香草感に、ターメリック系のスパイスが4対1ほどで加わる、甘さ控えめでキレのある香り。hookah-reviews.comのライン表記「Tangiers」のレビューでは点数は付されていないが、Kashmir系の中で最も好みで煙の質も扱いやすさも優秀と評された。',
  'tangiers:noir kashmir apple':
    'ターメリックやナツメグのようなマッタリしたスパイス香が支配的で、アップルの甘さは奥にぼんやり感じられる程度。煙質と香りの持ちは良いがクセは強い。hookah-reviews.comでは55点で「ベースの果実香が立たず、オススメしにくい」と評された。',
  'tangiers:noir kashmir black':
    'ターメリックやナツメグに似たクセのある甘いスパイスが主体で、スパイス多めのチャイのようなマッタリした香り。Kashmir単体よりキレは控えめ。hookah-reviews.comでは70点で、キレのあるKashmirの方が好みとしつつ、マッタリしたSpice系が好きなら合うと評された。安定感はやや良い。',
  'tangiers:noir kashmir peach':
    'Al Fakher系に近いマッタリ甘いピーチに、Kashmir系共通のターメリックのようなスパイスが重なる香り。hookah-reviews.comでは70点で、濃いめのフルーツとスパイスの相性は良い部類だがクセが強く勧めにくいと評された。煙はきめ細かく香りの持ちも良い。',
  'tangiers:noir kosmik':
    'Al FakherのTwo Applesに近い、ボディのあるマッタリ甘いダブルアップル系。ダークリーフのベース香と重さが加わってドッシリした仕上がりで、煙も程よくソリッド。hookah-reviews.comでは76点で「基本に忠実で、重さによる満足感がしっかりしている」と評された。',
  'tangiers:noir lemon':
    '酸味のシッカリしたクラシックなレモンで、Al Fakherより酸味とビターさが穏やか。ベースの香りも悪目立ちしない。hookah-reviews.comでは85点で「目新しさは無いがバランスが良く、オーソドックスなLemon系が半歩リファインされている」とオススメされた。強めの火加減でも崩れにくい。',
  'tangiers:noir lemon lime':
    'TangiersのNew LimeとLemonを3対2で混ぜた構成で、レモンがライム特有のケミカルさだけを消し、キュッとした輪郭は残るライム系単体のような香り。hookah-reviews.comでは90点で、他社を含めてもライム系で一番との高評価。ただしタバコ的には重い。',
  'tangiers:noir lemon tea':
    '酸味控えめでラムネ菓子のような甘さが混じるレモン系で、瓶詰めの甘め濃いめのレモネードを思わせる香り。商品名の紅茶感はベース香に押されて分かりにくい。hookah-reviews.comでは79点で「変なクセがなく万人受けする」と評された。',
  'tangiers:noir mime':
    'ケミカルさの少ないスッキリした酸味のLemon系に軽やかなLime系を重ねたCitrus系で、Mint由来の弱い清涼感も少し感じられる。hookah-reviews.comでは91点で「New Lemon-Limeよりクリアで軽やかな仕上がり」と評された。酸味はあるがノドへの当たりはソフトで、火の調節も難しくない。',
  'tangiers:noir mimon':
    'Al Fakherのレモンを穏やかにして少し甘くしたソフトなレモンに、Spear Mint感の無い純粋な清涼感を合わせたレモンミント。hookah-reviews.comでは88点で、ベースの香りが上手く活かされた無難に良い出来と評された。ノド越しが良く高温にも比較的耐える。',
  'tangiers:noir mixed fruit 6':
    '王道のグレープフルーツを薄めてサッパリさせた香りが7割、マッタリした甘いパッションフルーツ系が3割ほどのミックス。hookah-reviews.comでは79点で、個々の香りは拾いづらいものの焦点は定まっており好みと評された。煙も安定感もTangiersの平均的な水準。',
  'tangiers:noir nectarine':
    'Al FakherのPeachを1.5〜2倍濃くしたような、丸みのある甘さのマッタリめなPeach系。ケミカルさは控えめで香りの輪郭はハッキリしている。hookah-reviews.comでは75点で「目新しさは無いが、そのぶん無難によく出来ている」と評された。火が強すぎると煙がドライで粗くなる。',
  'tangiers:noir new lemon lime':
    'TangiersのNew LimeとLemonを3対2で混ぜた構成で、レモンがライム特有のケミカルさだけを消し、キュッとした輪郭は残るライム系単体のような香り。hookah-reviews.comでは90点で、他社を含めてもライム系で一番との高評価。ただしタバコ的には重い。',
  'tangiers:noir new lime':
    'ライムリキュール的なケミカルさは少し残るものの、ライムの輪郭がハッキリ出たLime系。ベースの香りが邪魔をせず煙もスムーズだが、火加減を強めるとケミカルさが出やすい。hookah-reviews.comでは88点で「Lime系単体の中で最も良く出来ている」と評された。',
  'tangiers:noir papaya sorbet':
    'パパイアというより濃いめのGreen Apple系に、Melon系のような青臭さ・ウリ臭さが重なるサッパリした甘い香り。きめ細かくスッキリした煙で、高温にも比較的強く扱いやすい。hookah-reviews.comでは87点で「Tangiersの中では間違いなくアタリの部類」と評された。',
  'tangiers:noir passionfruit lemonade':
    '酸味とビターさが程よいクラシックなLemon系に、後味でラムネ菓子のようなお菓子っぽさが少し混じる。パッションフルーツらしさは分かりにくく、煙はTangiersの平均で可もなく不可もなし。hookah-reviews.comでは79点で「少し変わったLemon系単体」と評された。',
  'tangiers:noir peach iced tea':
    '中東系とアメリカ系の中間のようなマッタリ甘いピーチが主体で、後味にダージリンのような華やぎのある紅茶感がホンノリ混じる。紅茶がピーチのクドさを抑え、香りの持ちはやや長め。hookah-reviews.comでは77点で「Mixのバランスは地味に良い」と評された。',
  'tangiers:noir pineapple':
    '缶詰のパインとパイン飴の中間のようなマッタリした香りに、醗酵の進んだ土っぽいダークリーフのベースが強く乗る。煙自体は平均的で扱いやすいが、ベースがパイナップルの香りとぶつかる。hookah-reviews.comでは53点で「他社のPineapple系の方が間違いなく無難」と評された。',
  'tangiers:noir pink grapefruit':
    '厚みのあるビターさが特徴のGrapefruit系で、FumariのTangeloのコクにAl FakherのGrapefruitの酸味を足したような濃い口の香り。hookah-reviews.comでは75点で「サッパリ系好きの好みからは外れるが、Tangelo系の厚みが好きなら気に入る」と評された。タバコ感は重め。',
  'tangiers:noir pumpkin':
    '焼き色のついたパンプキンパイのフィリングのような、少しビターな香ばしさを伴うカボチャの香りに、強めのClove系が重なる。hookah-reviews.comでは78点で「他社より再現度が高く、ベースの香りとも調和して良く出来ている」と評された。やや弱めの火加減が向くが扱いは容易。',
  'tangiers:noir raspberry iced tea':
    '酸味のシッカリしたRaspberry系と、やや渋めに入れたダージリンのような紅茶系が半々のMix。両者が混ざって輪郭がぼやけ、hookah-reviews.comでは55点で「意識して吸わないと何の香りか分かりづらい」と評された。煙持ちと扱いやすさは良いが、Mixのバランスに難がある。',
  'tangiers:noir static starlight':
    '酸味のあるガッシリしたBlack Grape系に、ビターさのあるフローラル系が少し重なりマイルドな余韻を作る。序盤は火が強いと煙がイガイガしやすく、弱めの火加減で維持する必要がある。hookah-reviews.comでは72点で「どちらか1つあれば事足りる」とTangiersのRed Grapeと比較され評された。',
  'tangiers:noir strawberry':
    'イチゴジャムの後味のような、酸味を抑えたマッタリ甘いStrawberry系。中東系にありがちなヘタの青臭さがなく煙もスムーズで香りの持ちは長めだが、タバコ的な重さとベースの香りは残る。hookah-reviews.comでは71点で「Tangiersの中では割と楽しめる部類」と評された。',
  'tangiers:noir summer resort':
    'キュウリを思わせるウリ臭さの強いサッパリした甘い香りに、LemonとLimeのCitrus系が微かに混じる。ソリッドな吸いごたえで香りの持ちも長めだが、低めの火加減で維持する方が調子が良い。hookah-reviews.comでは77点で「キュウリを使った甘いカクテルと思えばキュウリらしさを感じる」と評された。',
  'tangiers:noir tropical punch':
    'ジェリービーンズや缶詰のチェリーを思わせる、酸味とツンとしたケミカルさの強いCherry系が主体で、Orange系はほとんど埋もれている。煙は平均的で焦げにくいがクセは強い。hookah-reviews.comでは60点で「あまり日本人受けはしないと思う」と評された。',
  'tangiers:noir welsh cream':
    'ベイリーズやアーモンドクリームのような、Vanilla系のマッタリした甘さと後味の香ばしさを持つCream系。煙はボリュームとウェットさに優れ、高温にも比較的強く扱いやすい。hookah-reviews.comでは86点で「Tangiersの中では間違いなくアタリの部類」と評された。',
  'tangiers:noir wintergreen':
    '湿布のような清涼感にVanilla系の丸い甘さが加わり、ルートビアと言われても納得の再現度。煙はスムーズでノド越しが良く、火加減も比較的適当で維持できる。hookah-reviews.comでは66点で「ルートビアが好きならかなり良い」と評された。',
  'tangiers:noir yunnan shaddok':
    '和ミカンのようなライトで穏やかなOrange系をベースに、吐き終わりへGrapefruit系に似た微かなビターさが乗るCitrus系。hookah-reviews.comでは83点で「サッパリしたフルーツ系として楽しめる、少し変わった仕上がり」と評された。酸味が控えめで高温にも比較的強い。',
  'tangiers:orange soda':
    'オレンジと和ミカンの中間のような、酸味とビターさを抑えた丸みのある甘さのOrange系で、商品名のソーダらしさは皆無。Citrus系としてはノドへの当たりが穏やかで香りの持ちも良い。hookah-reviews.comのNoir版レビューでは76点で「無難に良く出来ている」と評された。',
  'tangiers:papaya sorbet':
    'パパイアというより濃いめのGreen Apple系に、Melon系のような青臭さ・ウリ臭さが重なるサッパリした甘い香り。きめ細かくスッキリした煙で、高温にも比較的強く扱いやすい。hookah-reviews.comのNoir版レビューでは87点で「Tangiersの中では間違いなくアタリの部類」と評された。',
  'tangiers:pink grapefruit':
    '厚みのあるビターさが際立つグレープフルーツ系で、FumariのTangeloとAl Fakherのグレープフルーツを合わせたような濃い口。酸味と苦味ゆえ喉への当たりはあるが、高温でも焦げにくい。hookah-reviews.comでは75点で「サッパリ系好みには合わないが、香りだけなら気に入る人はいる」と評された。',
  'tangiers:pumpkin':
    '焼き色のついたパンプキンパイのフィリングを思わせる香ばしい甘さに、クローブ系のスパイスがはっきり重なる香り。皮の土臭さのようなベース香とも調和し、他社のパンプキン系より再現度が高い。hookah-reviews.comでは78点で「よく出来ている」と評された。',
  'tangiers:schnozzberry':
    'ブルーベリー系とメロン系がほぼ半々のミックスで、輪郭のはっきりした甘さに人工的なキレのあるウリ臭さがアクセントとして乗る。煙は安定していて扱いやすいが、駄菓子めいたケミカルさは好みが分かれる。hookah-reviews.comでは70点で「マズくはないが好きでもない」と評された。',
  'tangiers:sevilla orange':
    'ベルガモット、あるいは着香の強いアールグレイのような香りで、甘さ控えめに柑橘の皮のビターさが出た引き締まった味。ベース香が紅茶らしさを補い、高温にも耐えて扱いやすい。hookah-reviews.comでは88点で「よく出来ている、オススメ」と評された。',
  'tangiers:summer resort':
    'キュウリを思わせるウリ臭さの強いサッパリした甘さが主体で、吐き終わりにレモン系とライム系が微かに混じる。AzureのCool Cucumberに近いがやや甘めで、煙はTangiersの平均的な質。hookah-reviews.comでは77点で「濃いウリ臭さに新しさがあり、暑い日に良さそう」と評された。',
  'tangiers:watermelon':
    'スイカの中心部だけをくり抜いたようなマッタリ甘いアメリカ系のウォーターメロンで、ウリっぽい青臭さは控えめ。土っぽいベース香が目立つ一方、煙質と火加減の安定感は良好。hookah-reviews.comでは75点で「目新しさはない」と評された。',
  // Trifecta — 日本語レビューブログ hookah-reviews.com (byダビデ) の各フレーバー記事を要約
  // (2026-09 時点)。Blonde / Dark の 2 ライン。財務省公告名は「Trifecta Tobacco <名前>」
  // のようにライン表記が無いものが多いため、説明文の冒頭で記事側のライン
  // (Blonde / Dark) を明示している。同一銘柄が複数の公告名で登録されている場合は
  // 同じ記事を出典として同じ説明を共有する (56 記事 → 99 キー)。
  // 公告名が Blonde だが記事は Dark ライン版のみの Blonde Peppermint Shake は
  // 本文に出典ラインを明記。
  // 記事が見つからなかった Apple 509 / Pineapple Iced Tea / Raspberry Lemon Roll /
  // The Buzz は意図的に未記載。
  'trifecta:arak':
    'Darkラインの、アニスあるいはリコリスの香りを軸にした一本で、マッタリした甘さと薬っぽいキレ感が強く全体に濃い口。hookah-reviews.comでは50点で「個人的にLicorice系の香りが苦手なので、これも好きではなかった」と評された。開封後は半日ほど空気に晒す必要がある。',
  'trifecta:b d s':
    'Blondeラインの、甘めのピーチ味タブレット菓子を思わせる、香りの輪郭がハッキリしたPeach系単体。hookah-reviews.comでは77点で「アメリカの会社らしいPeach系として無難に良く出来ている」と評された。ボウルによる差が大きく、陶器のPhunnel系だと甘さが控えめになる。',
  'trifecta:bds':
    'Blondeラインの、甘めのピーチ味タブレット菓子を思わせる、香りの輪郭がハッキリしたPeach系単体。hookah-reviews.comでは77点で「アメリカの会社らしいPeach系として無難に良く出来ている」と評された。ボウルによる差が大きく、陶器のPhunnel系だと甘さが控えめになる。',
  'trifecta:blonde nawar':
    'Blondeラインの、バラの入浴剤や芳香剤を思わせるシンプルで濃い口のRose系単体。hookah-reviews.comでは69点で「個人的にRose系が苦手なので、点数は不当に低い可能性が高い」と評された。煙はAl FakherのRoseよりウェットでソフトで、香りとの相性が良い。',
  'trifecta:blonde peppermint shake':
    'ややアッサリしたCream系とシャープな清涼感に微かなChocolate系を重ねた、ミントシロップとチョコチップ入りのバニラシェイクのような香り。hookah-reviews.comのDarkライン版レビューでは85点で「個々の香りのバランスも絶妙」と評された。陶器のPhunnel系で作ると特徴がよりハッキリ出る。',
  'trifecta:blue strawberry':
    'Blondeラインの、外国のイチゴ味のガムやキャンディを思わせる人工的なStrawberry系。他社に多いヘタのような青臭さが無く、可愛らしい甘さとウェットな煙の相性も良い。hookah-reviews.comでは72点で「お菓子っぽいイチゴの香りで、割と珍しいタイプのStrawberry系」と評された。',
  'trifecta:bohemian mix':
    'BlondeラインのSpice系Mixで、濃いめのCardamon系を軸に少々のClove系とフンワリした紅茶っぽい香りが重なり、ほんのり甘くEarthyに仕上がる。hookah-reviews.comでは79点で「Cardamon系の香りが濃いめでハッキリしているフレーバーは珍しい」と評された。',
  'trifecta:bonafide':
    'Blondeラインの、紙パックのバナナオレのように輪郭がハッキリしたBanana系に、Clove系とCinnamon系らしきスパイスが微かなアクセントとして重なる一本。hookah-reviews.comでは77点で「他社には珍しいMixでちゃんと形にもなっている」と評された。火加減はBlondeラインの平均で扱いやすい。',
  'trifecta:cherry berry':
    'BlondeラインのCherry系とBlueberry系のMixで、杏仁やアマレットのようなツンとした感じが強いアメリカ的なCherry系が主役。hookah-reviews.comでは69点で「普通にアメリカの会社っぽいCherry系」と評された。陶器のPhunnel系で作るとBlueberry系が分かりやすい。',
  'trifecta:coconut ginger':
    'Blondeラインの、ココナッツミルクのようなマッタリした甘さのCoconut系に、すりおろしショウガの絞り汁のようなピリッとした香りがアクセントで乗る。hookah-reviews.comでは81点で「思った以上に楽しめた」と評され、人を選ぶクセが無く吸いやすい点も評価された。',
  'trifecta:cucumber mojito':
    'BlondeラインのLime系をメインに、キュウリを思わせるウリっぽい青臭さと控えめな清涼感が重なる、キレのあるスッキリした甘い香り。hookah-reviews.comでは79点で「キュウリの香りの入ったフレーバーの中では、これが一番好きだった」と評され、煙の質と扱いやすさも良好。',
  'trifecta:dark pineapple':
    'Darkラインの、缶詰のパイナップルとパイン飴の中間のような、Al FakherのPineappleに近い香り。hookah-reviews.comでは50点で「短所ばかりが目立つ」と評された。開封後に数時間空気へ晒さないと気管支に負担のかかる煙になり、手間の割に香りは凡庸。',
  'trifecta:death by ice':
    'Darkラインの、シャープで冷たい清涼感に特化したMint系。湿布のようなイチヤクソウの香りは控えめで、微かなビターさとホンノリした甘さで全体が引き締まる。hookah-reviews.comでは77点で「ある程度の重さや少々のイチヤクソウの香り、鮮烈な清涼感を求めるのであれば、試す価値はある」と評された。',
  'trifecta:earl grey':
    'Darkラインの、ベルガモットが強めで再現度の極めて高いアールグレイ。甘さは控えめでストレートの紅茶らしいビターさが出るが安定感は皆無で、作り方と火加減の工夫が要る。hookah-reviews.comでは83点で「香り自体はLavooのRussian Teaと優劣つけがたい出来」と評された。',
  'trifecta:huckleberry':
    'Blondeラインの、紅茶や少し渋めのフローラルを思わせるフンワリした広がりのあるBlueberry系に、微かな清涼感が混じるStarBuzzのBlue Mist系の香り。hookah-reviews.comでは77点で「甘さはあるが意外とキレが良い」と評された。',
  'trifecta:iced orange mint':
    'Blondeラインの、皮のようなビターさが強く酸味は控えめなOrange系に、グリーンな香りのMint系が重なる一本。hookah-reviews.comでは73点で「ボウルによって香りの出方が結構違い、幅があって面白い」と評された。気持ち弱めの火加減が向く。',
  'trifecta:indianan kheer':
    'Darkラインの、砂糖を入れたホットミルクのような甘い牛乳の香りに、Cardamon系のキリッとしたアクセントを重ねたMix。香りと煙の質がマッチし、火の調節で苦労することも無い。hookah-reviews.comでは88点で「個人的にはTrifecta Darkの中で1番の当たりだと思った」と評された。',
  'trifecta:lavender mint':
    'Darkラインの、甘さの無い生花のようなラベンダーの香りと、シャープでキリッとした強めの清涼感の組み合わせ。後味の少々のビターさが芳香剤っぽさを抑えている。hookah-reviews.comでは83点で「他社には無い香りながら再現度が高く、良く出来ている」と評された。',
  'trifecta:lemon mint':
    'Blondeラインの、酸味とビターさを残しつつ丸みのある甘さが強めのLemon系に、微かな清涼感を添えた香り。ノドへの当たりが抑えられ、クラシックなLemon系よりソフトで吸いやすい。hookah-reviews.comでは78点で「丸みのある甘さが強いが、確かにLemon系らしい香りはハッキリ感じられる」と評された。',
  'trifecta:lychee':
    'Darkラインの、ボンヤリしたマッタリめの甘さとCoconut系寄りのトロピカルなテイストが実物のライチらしい香り。ただし安定感に欠け、長めの空気晒しと弱めの火加減が要る。hookah-reviews.comでは77点で「煙まわりに難を感じるが、珍しい香りだし個人的にも好みなので割と楽しめた」と評された。',
  'trifecta:mango smoothie':
    'Blondeラインの、ワックスっぽいツンとしたテイストのあるMango系に、Vanilla系っぽい甘さのマッタリしたCream系が少々加わる一本。hookah-reviews.comでは80点で「Mango系とCream系の相性が良い」と評され、着香が濃いめで香りの持ちも長め。',
  'trifecta:mediterranean mint':
    'Blondeラインの、グリーンな香りと丸みのある甘さでクセを抑えたSpear Mint系。清涼感はAl FakherのMint程度で、歯磨き粉っぽさは無い。hookah-reviews.comでは73点で「Spear Mint系の中では割と良く出来ている」と評されたが、Mixでの使い勝手は劣るとされる。',
  'trifecta:melon melange':
    'Blondeラインの、ウリ臭さがやや強めでマッタリと甘いMelon系。メロン味のチューイングキャンディを思わせるお菓子っぽさがあり、hookah-reviews.comでは77点で「無難かつ高水準にまとまっている」と評された。火が強いと甘さがノドに残りやすい。',
  'trifecta:moro zest':
    'Blondeラインの、バヤリースのオレンジジュースを何倍にも濃くしたような、やや甘めでハッキリした着香のOrange系。酸味が控えめで吸いやすい反面、やや人工的でわざとらしさもある。hookah-reviews.comでは75点で「吸いやすく分かりやすいこれは、Orange系の入り口に良いと思う」と評された。',
  'trifecta:morozest':
    'Blondeラインの、バヤリースのオレンジジュースを何倍にも濃くしたような、やや甘めでハッキリした着香のOrange系。酸味が控えめで吸いやすい反面、やや人工的でわざとらしさもある。hookah-reviews.comでは75点で「吸いやすく分かりやすいこれは、Orange系の入り口に良いと思う」と評された。',
  'trifecta:mountain fog':
    'Blondeラインの、ライムの香料が入った炭酸飲料を濃くしたような、甘めでケミカルなLime系。ツンとした感じは同系統のものより穏やかで、香りの持ちはやや長い。hookah-reviews.comでは77点で「輪郭がハッキリした香りで甘めだったので、分かりやすくて良いと思った」と評された。',
  'trifecta:nawar':
    'Blondeラインの、バラの入浴剤や芳香剤を思わせるシンプルで濃い口のRose系単体。hookah-reviews.comでは69点で「個人的にRose系が苦手なので、点数は不当に低い可能性が高い」と評された。煙はAl FakherのRoseよりウェットでソフトで、香りとの相性が良い。',
  'trifecta:p3':
    'Blondeラインの、パインアメのようなやや甘いPineapple系にサッパリしたBlueberry系を3:1ほどで重ねたMix。hookah-reviews.comでは72点で「商品名の割に素直なMixだと思った」と評され、Pineapple系単体と割り切っても吸える香りとされる。煙の質は問題の出やすいPineapple系としては優秀。',
  'trifecta:peach mint':
    'Blondeラインの、気になるケミカルさが無く実物の桃を思わせるPeach系に、ノドがスッとする程度の控えめな清涼感を添えた一本。hookah-reviews.comでは83点で「派手さは無いが完成度は高い」と評された。モワッとした煙との相性が良く、単体でも吸えMixの邪魔にもならない。',
  'trifecta:pearfect':
    'Darkラインの、ラ・フランスのような洋梨をトロンとした甘い余韻まで再現した再現度の高いフレーバー。hookah-reviews.comでは83点で「やや火の調節は厄介だが、オススメ」と評された。序盤は弱めの火加減で維持する必要があるが、中盤からは落ち着き煙の質も良くなる。',
  'trifecta:peppermint shake':
    'ややアッサリしたCream系とシャープな清涼感に微かなChocolate系を重ねた、ミントシロップとチョコチップ入りのバニラシェイクのような香り。hookah-reviews.comのDarkライン版レビューでは85点で「個々の香りのバランスも絶妙」と評された。陶器のPhunnel系で作ると特徴がよりハッキリ出る。',
  'trifecta:persian melon':
    'Blondeラインの、Melon系としてはアッサリした甘さで、ダークリーフを思わせる土っぽい微かな渋みが混じるクラシック寄りの一本。hookah-reviews.comでは68点で「Melon系としては引き締まった香り」と評される一方、万人受けはしにくいとされた。',
  'trifecta:pineapple':
    'Darkラインの、缶詰のパイナップルとパイン飴の中間のような、Al FakherのPineappleに近い香り。hookah-reviews.comでは50点で「短所ばかりが目立つ」と評された。開封後に数時間空気へ晒さないと気管支に負担のかかる煙になり、手間の割に香りは凡庸。',
  'trifecta:pineapple guava':
    'Blondeラインの、パインアメっぽい甘めのPineapple系にGuava系の青臭さを2:1ほどで効かせたMix。hookah-reviews.comでは75点で「無難に良く出来ていた」と評された。青臭さが甘さを引き締めMixのバランスも良く、火の調節も難しくない。',
  'trifecta:pumpkin somethin':
    'Blondeラインの、缶詰のカボチャペーストのようなモッタリしたイモっぽい香りに、Cinnamon系主体のスパイスが強めに重なる一本。hookah-reviews.comでは60点で「イマイチだった」と評され、カボチャと分かる香りかは想像力で補完が要るとされた。',
  'trifecta:ruby':
    'Darkラインの、ウリ臭さと青臭さが強いクラシックなMelon系にツンとしたCherry系とCinnamon系が重なり、全体ではリコリスのような香草系っぽさが立つ一本。hookah-reviews.comでは69点で「ややクセはあるが、地味に凝ったMix」と評された。',
  'trifecta:spiced java':
    'Blondeラインの、Cream系のテイストがある甘めのCoffee系に、ごく微かなSpice系のアクセントを効かせた一本。hookah-reviews.comでは66点で「個人的にCoffee系があまり好きでないので、点数は不当に低い」と断りつつ評された。同系統より薄味でクドさが控えめのライトな仕上がり。',
  'trifecta:tko':
    'Darkラインの、ヘーゼルナッツ入りチョコレート、いわばヌテラを思わせる香りで、余韻の香ばしさが特徴。hookah-reviews.comでは82点で「Chocolate系単体やそれに近い香りが好きであれば、試す価値は大きい」と評された。安定感があって扱いやすく、煙の量と質を両立しやすい。',
  'trifecta:tnt':
    'Blondeラインの、ワックスっぽいツンとしたMango系と微かなビターさのあるGrapefruit系を1:1で合わせたMix。hookah-reviews.comでは80点で「他社には珍しい感じのスッキリ感が出ているのが良かった」と評された。清涼感はほぼ無く、火の調節でも苦労しない。',
  'trifecta:tobacco apple pie':
    'Darkラインの、リコリス感のあるDouble Apple系とCinnamon系に、クッキーのような焼き菓子の香りが濃く重なるアップルパイ系。hookah-reviews.comでは79点で「再現度が高く、かなり頑張ってる部類」と評された。火加減は弱めが無難。',
  'trifecta:tobacco arak':
    'Darkラインの、アニスあるいはリコリスの香りを軸にした一本で、マッタリした甘さと薬っぽいキレ感が強く全体に濃い口。hookah-reviews.comでは50点で「個人的にLicorice系の香りが苦手なので、これも好きではなかった」と評された。開封後は半日ほど空気に晒す必要がある。',
  'trifecta:tobacco bdh':
    'Darkラインの、ウリ臭さが強めのWatermelon系とMelon系を、Vanilla系っぽいCream系のテイストで柔らかくまとめた一本。hookah-reviews.comでは78点で「万人受けする」と評され、煙の質の良さと火加減に強い扱いやすさも評価された。',
  'trifecta:tobacco bds':
    'Blondeラインの、甘めのピーチ味タブレット菓子を思わせる、香りの輪郭がハッキリしたPeach系単体。hookah-reviews.comでは77点で「アメリカの会社らしいPeach系として無難に良く出来ている」と評された。ボウルによる差が大きく、陶器のPhunnel系だと甘さが控えめになる。',
  'trifecta:tobacco blue strawberry':
    'Blondeラインの、外国のイチゴ味のガムやキャンディを思わせる人工的なStrawberry系。他社に多いヘタのような青臭さが無く、可愛らしい甘さとウェットな煙の相性も良い。hookah-reviews.comでは72点で「お菓子っぽいイチゴの香りで、割と珍しいタイプのStrawberry系」と評された。',
  'trifecta:tobacco bohemian mix':
    'BlondeラインのSpice系Mixで、濃いめのCardamon系を軸に少々のClove系とフンワリした紅茶っぽい香りが重なり、ほんのり甘くEarthyに仕上がる。hookah-reviews.comでは79点で「Cardamon系の香りが濃いめでハッキリしているフレーバーは珍しい」と評された。',
  'trifecta:tobacco bona fide':
    'Blondeラインの、紙パックのバナナオレのように輪郭がハッキリしたBanana系に、Clove系とCinnamon系らしきスパイスが微かなアクセントとして重なる一本。hookah-reviews.comでは77点で「他社には珍しいMixでちゃんと形にもなっている」と評された。火加減はBlondeラインの平均で扱いやすい。',
  'trifecta:tobacco cherry berry':
    'BlondeラインのCherry系とBlueberry系のMixで、杏仁やアマレットのようなツンとした感じが強いアメリカ的なCherry系が主役。hookah-reviews.comでは69点で「普通にアメリカの会社っぽいCherry系」と評された。陶器のPhunnel系で作るとBlueberry系が分かりやすい。',
  'trifecta:tobacco cherry plum':
    'Darkラインの、梅ガムや梅キャンディを思わせる香り。典型的なチェリー系のミックスではなく、酸味はほとんど無く香りに一体感があるのが特徴。hookah-reviews.comでは80点で「梅ガムや梅キャンディと思えば再現度が高く、かなり楽しめた」と評された。',
  'trifecta:tobacco coconut ginger':
    'Blondeラインの、ココナッツミルクのようなマッタリした甘さのCoconut系に、すりおろしショウガの絞り汁のようなピリッとした香りがアクセントで乗る。hookah-reviews.comでは81点で「思った以上に楽しめた」と評され、人を選ぶクセが無く吸いやすい点も評価された。',
  'trifecta:tobacco concord grape':
    'Darkラインの濃いめのブラックグレープ系で、巨峰やデラウェアの皮の近くのフォクシー香を何倍にも濃くしたような香り。単体では濃すぎて分かりにくいが、ミント系などとミックスして薄めると実物のブドウらしさが際立つ。hookah-reviews.comでは78点で、余韻の再現度は非常に高いと評された。',
  'trifecta:tobacco cucumber mojito':
    'BlondeラインのLime系をメインに、キュウリを思わせるウリっぽい青臭さと控えめな清涼感が重なる、キレのあるスッキリした甘い香り。hookah-reviews.comでは79点で「キュウリの香りの入ったフレーバーの中では、これが一番好きだった」と評され、煙の質と扱いやすさも良好。',
  'trifecta:tobacco death by ice':
    'Darkラインの、シャープで冷たい清涼感に特化したMint系。湿布のようなイチヤクソウの香りは控えめで、微かなビターさとホンノリした甘さで全体が引き締まる。hookah-reviews.comでは77点で「ある程度の重さや少々のイチヤクソウの香り、鮮烈な清涼感を求めるのであれば、試す価値はある」と評された。',
  'trifecta:tobacco deja dew':
    'Darkラインの、ライム味の炭酸飲料やリキュールを思わせるケミカルなライム系。StarBuzzのPirate\'s Caveと同系統でケミカルさはさらに強く、好き嫌いが分かれる。hookah-reviews.comでは73点で「まぁまぁ楽しめた」ものの飽きる人もいそうと評された。',
  'trifecta:tobacco earl gray':
    'Darkラインの、ベルガモットが強めで再現度の極めて高いアールグレイ。甘さは控えめでストレートの紅茶らしいビターさが出るが安定感は皆無で、作り方と火加減の工夫が要る。hookah-reviews.comでは83点で「香り自体はLavooのRussian Teaと優劣つけがたい出来」と評された。',
  'trifecta:tobacco earl grey':
    'Darkラインの、ベルガモットが強めで再現度の極めて高いアールグレイ。甘さは控えめでストレートの紅茶らしいビターさが出るが安定感は皆無で、作り方と火加減の工夫が要る。hookah-reviews.comでは83点で「香り自体はLavooのRussian Teaと優劣つけがたい出来」と評された。',
  'trifecta:tobacco enigma':
    'Darkラインの、ブルーベリー系を軸にしたフルーツミックスで、後味にサンダルウッドのような香木の香りがアクセントとして乗る。甘さは控えめでキレが良く、煙の質も平均以上。hookah-reviews.comでは82点で「最初は違和感があるが何度か吸ううちに妙にクセになる」と評された。',
  'trifecta:tobacco grapefruit':
    'Darkラインの、酸味とビターさが非常に控えめでアッサリ方面に特化したグレープフルーツ系。スウィーティのような可愛らしくキレの良い甘さで、最後までサッパリ吸える。hookah-reviews.comでは81点で、他社には珍しい仕上がりと評された。',
  'trifecta:tobacco hipster mint':
    'Darkラインの、シャープで冷たい強めの清涼感に主張の控えめなガム系（スペアミント系）の香りを重ねたミント系。Al FakherのGumほどの主張やクセは無い。hookah-reviews.comでは74点で、同ラインのDeath by IceやDurty Mintの方が万人受けしそうと評された。',
  'trifecta:tobacco huckleberry':
    'Blondeラインの、紅茶や少し渋めのフローラルを思わせるフンワリした広がりのあるBlueberry系に、微かな清涼感が混じるStarBuzzのBlue Mist系の香り。hookah-reviews.comでは77点で「甘さはあるが意外とキレが良い」と評された。',
  'trifecta:tobacco iced orange mint':
    'Blondeラインの、皮のようなビターさが強く酸味は控えめなOrange系に、グリーンな香りのMint系が重なる一本。hookah-reviews.comでは73点で「ボウルによって香りの出方が結構違い、幅があって面白い」と評された。気持ち弱めの火加減が向く。',
  'trifecta:tobacco indian kheer':
    'Darkラインの、砂糖を入れたホットミルクのような甘い牛乳の香りに、Cardamon系のキリッとしたアクセントを重ねたMix。香りと煙の質がマッチし、火の調節で苦労することも無い。hookah-reviews.comでは88点で「個人的にはTrifecta Darkの中で1番の当たりだと思った」と評された。',
  'trifecta:tobacco lavender mint':
    'Darkラインの、甘さの無い生花のようなラベンダーの香りと、シャープでキリッとした強めの清涼感の組み合わせ。後味の少々のビターさが芳香剤っぽさを抑えている。hookah-reviews.comでは83点で「他社には無い香りながら再現度が高く、良く出来ている」と評された。',
  'trifecta:tobacco lemon mint':
    'Blondeラインの、酸味とビターさを残しつつ丸みのある甘さが強めのLemon系に、微かな清涼感を添えた香り。ノドへの当たりが抑えられ、クラシックなLemon系よりソフトで吸いやすい。hookah-reviews.comでは78点で「丸みのある甘さが強いが、確かにLemon系らしい香りはハッキリ感じられる」と評された。',
  'trifecta:tobacco lemon pie':
    'Darkラインの、ライム入りのレアチーズケーキやムースのような香り。キリッとしたレモン＋ライムのシトラス系とマッタリしたクリーム系のコントラストが持ち味。hookah-reviews.comでは83点で、他社に珍しいミックスで満足感があると評された。',
  'trifecta:tobacco lime':
    'Darkラインの、アメリカのブランドによくあるライム系だがケミカルさはやや控えめで、微かなビターさが良い。StarBuzz VintageのFresh Limeに近い香り。hookah-reviews.comでは79点で、目新しさは無いがバランスは悪くないと評された。',
  'trifecta:tobacco lychee':
    'Darkラインの、ボンヤリしたマッタリめの甘さとCoconut系寄りのトロピカルなテイストが実物のライチらしい香り。ただし安定感に欠け、長めの空気晒しと弱めの火加減が要る。hookah-reviews.comでは77点で「煙まわりに難を感じるが、珍しい香りだし個人的にも好みなので割と楽しめた」と評された。',
  'trifecta:tobacco mango smoothie':
    'Blondeラインの、ワックスっぽいツンとしたテイストのあるMango系に、Vanilla系っぽい甘さのマッタリしたCream系が少々加わる一本。hookah-reviews.comでは80点で「Mango系とCream系の相性が良い」と評され、着香が濃いめで香りの持ちも長め。',
  'trifecta:tobacco manzanas':
    'Darkラインの、リコリスやアニス特有のキレが非常に強いダブルアップル系。NakhlaのDouble Appleにマッタリした甘さを足したような濃い口で、クラシックな作りに忠実。hookah-reviews.comでは78点で、キレと甘さがシッカリして満足感があると評された。',
  'trifecta:tobacco mediterranean mint':
    'Blondeラインの、グリーンな香りと丸みのある甘さでクセを抑えたSpear Mint系。清涼感はAl FakherのMint程度で、歯磨き粉っぽさは無い。hookah-reviews.comでは73点で「Spear Mint系の中では割と良く出来ている」と評されたが、Mixでの使い勝手は劣るとされる。',
  'trifecta:tobacco melon melange':
    'Blondeラインの、ウリ臭さがやや強めでマッタリと甘いMelon系。メロン味のチューイングキャンディを思わせるお菓子っぽさがあり、hookah-reviews.comでは77点で「無難かつ高水準にまとまっている」と評された。火が強いと甘さがノドに残りやすい。',
  'trifecta:tobacco morning glory':
    'Darkラインの、ミルクと砂糖のたっぷり入ったコーヒーキャンディのような香り。クリーム系とバニラ系が多めで、焦げたようなビターさは控えめで吸いやすい。hookah-reviews.comでは64点で、よくあるアメリカのブランドのコーヒー系で没個性的と評された。',
  'trifecta:tobacco moro zest':
    'Blondeラインの、バヤリースのオレンジジュースを何倍にも濃くしたような、やや甘めでハッキリした着香のOrange系。酸味が控えめで吸いやすい反面、やや人工的でわざとらしさもある。hookah-reviews.comでは75点で「吸いやすく分かりやすいこれは、Orange系の入り口に良いと思う」と評された。',
  'trifecta:tobacco mountain fog':
    'Blondeラインの、ライムの香料が入った炭酸飲料を濃くしたような、甘めでケミカルなLime系。ツンとした感じは同系統のものより穏やかで、香りの持ちはやや長い。hookah-reviews.comでは77点で「輪郭がハッキリした香りで甘めだったので、分かりやすくて良いと思った」と評された。',
  'trifecta:tobacco natural order':
    'Darkラインの、ローズマリーやセージのようなスッキリした香草系にライム系と清涼感を重ねた香り。陶器のファンネル系ボウルで作ると香草系の香りがハッキリ出る。hookah-reviews.comでは81点で、他社に無い香りが欠点も無く無難にまとまっていると評された。',
  'trifecta:tobacco p3':
    'Blondeラインの、パインアメのようなやや甘いPineapple系にサッパリしたBlueberry系を3:1ほどで重ねたMix。hookah-reviews.comでは72点で「商品名の割に素直なMixだと思った」と評され、Pineapple系単体と割り切っても吸える香りとされる。煙の質は問題の出やすいPineapple系としては優秀。',
  'trifecta:tobacco peach mint':
    'Blondeラインの、気になるケミカルさが無く実物の桃を思わせるPeach系に、ノドがスッとする程度の控えめな清涼感を添えた一本。hookah-reviews.comでは83点で「派手さは無いが完成度は高い」と評された。モワッとした煙との相性が良く、単体でも吸えMixの邪魔にもならない。',
  'trifecta:tobacco pearfect':
    'Darkラインの、ラ・フランスのような洋梨をトロンとした甘い余韻まで再現した再現度の高いフレーバー。hookah-reviews.comでは83点で「やや火の調節は厄介だが、オススメ」と評された。序盤は弱めの火加減で維持する必要があるが、中盤からは落ち着き煙の質も良くなる。',
  'trifecta:tobacco persian melon':
    'Blondeラインの、Melon系としてはアッサリした甘さで、ダークリーフを思わせる土っぽい微かな渋みが混じるクラシック寄りの一本。hookah-reviews.comでは68点で「Melon系としては引き締まった香り」と評される一方、万人受けはしにくいとされた。',
  'trifecta:tobacco pineapple':
    'Darkラインの、缶詰のパイナップルとパイン飴の中間のような、Al FakherのPineappleに近い香り。hookah-reviews.comでは50点で「短所ばかりが目立つ」と評された。開封後に数時間空気へ晒さないと気管支に負担のかかる煙になり、手間の割に香りは凡庸。',
  'trifecta:tobacco pineapple guava':
    'Blondeラインの、パインアメっぽい甘めのPineapple系にGuava系の青臭さを2:1ほどで効かせたMix。hookah-reviews.comでは75点で「無難に良く出来ていた」と評された。青臭さが甘さを引き締めMixのバランスも良く、火の調節も難しくない。',
  'trifecta:tobacco pulp friction':
    'Darkラインの、オレンジリキュールを少し垂らした甘くないドライなカクテルのような香り。硬質でキレの良いアルコール的なテイストが特徴だが、中盤でそれが先に薄れバランスが崩れる。hookah-reviews.comでは78点で、キレとドライさに特化した作りと評された。',
  'trifecta:tobacco pumpkin somethin':
    'Blondeラインの、缶詰のカボチャペーストのようなモッタリしたイモっぽい香りに、Cinnamon系主体のスパイスが強めに重なる一本。hookah-reviews.comでは60点で「イマイチだった」と評され、カボチャと分かる香りかは想像力で補完が要るとされた。',
  'trifecta:tobacco raspberry':
    'Darkラインの、少々の青臭さと草木のような爽やかさ、独特の水々しさを持つ軽やかなラズベリー。実物のラズベリーに近い薄味で香りの持ちは短めだが、煙の質はスムーズで強めの火加減でも崩れず扱いやすい。hookah-reviews.comでは78点で「最近のRaspberry系としては異色の出来」と評された。',
  'trifecta:tobacco ruby':
    'Darkラインの、ウリ臭さと青臭さが強いクラシックなMelon系にツンとしたCherry系とCinnamon系が重なり、全体ではリコリスのような香草系っぽさが立つ一本。hookah-reviews.comでは69点で「ややクセはあるが、地味に凝ったMix」と評された。',
  'trifecta:tobacco spiced java':
    'Blondeラインの、Cream系のテイストがある甘めのCoffee系に、ごく微かなSpice系のアクセントを効かせた一本。hookah-reviews.comでは66点で「個人的にCoffee系があまり好きでないので、点数は不当に低い」と断りつつ評された。同系統より薄味でクドさが控えめのライトな仕上がり。',
  'trifecta:tobacco spumoni':
    'Darkラインの、ローストナッツのような香ばしさとバニラ的な甘さを持つクリーム系に、シロップ漬けチェリーのツンとしたアクセントが少し混じるミックス。煙はやや重めでウェット、適当な火加減でも焦げにくい。hookah-reviews.comでは81点で「なかなか上手く形になっている」と評された。',
  'trifecta:tobacco the twist':
    'Darkラインの、キリッとしたシャープな清涼感とミント系のグリーンな香りが強めのスイカミント。高温に強く安定感が良いうえ、煙の量も吸いごたえも十分。hookah-reviews.comでは78点で「万人受けする鉄板の香り」と評された。',
  'trifecta:tobacco tko':
    'Darkラインの、ヘーゼルナッツ入りチョコレート、いわばヌテラを思わせる香りで、余韻の香ばしさが特徴。hookah-reviews.comでは82点で「Chocolate系単体やそれに近い香りが好きであれば、試す価値は大きい」と評された。安定感があって扱いやすく、煙の量と質を両立しやすい。',
  'trifecta:tobacco tnt':
    'Blondeラインの、ワックスっぽいツンとしたMango系と微かなビターさのあるGrapefruit系を1:1で合わせたMix。hookah-reviews.comでは80点で「他社には珍しい感じのスッキリ感が出ているのが良かった」と評された。清涼感はほぼ無く、火の調節でも苦労しない。',
  'trifecta:tobacco true grape':
    'Darkラインの、マスカットを思わせる甘さ控えめなホワイトグレープに、スペアミント系の香りと微かな清涼感を合わせた一本。煙はウェットでボリュームがあり、香りの持ちも長めで扱いやすい。hookah-reviews.comでは77点で「非常にオツなMix」と評された。',
  'trifecta:tobacco twice the ice':
    'Blondeラインの、シャープで冷たい強い清涼感に、お菓子のような丸みのある可愛らしい甘さが混じるミント系。煙量・煙質ともBlondeの平均でソツなく、陶器のファンネル系で作るとよりスッキリ出る。hookah-reviews.comでは84点で「人気があるのも納得の出来」と評された。',
  'trifecta:tobacco twice the ice x':
    'Blondeラインの、ミント系でも最も強い部類のシャープで鮮烈な清涼感に、可愛らしい甘さと後味の少々のビターさが乗る一本。煙質も安定感も平均的で、火の調節に苦労しにくい。hookah-reviews.comでは87点で「シンプルだがちゃんと特徴があり」と評された。',
  'trifecta:tobacco vanilla':
    'Blondeラインの、バニラエッセンスと砂糖入りのホイップクリームのような、マッタリした甘さがやや強めのバニラ。着香が濃いめで香りの持ちは長く、ミックスでも主張を残しやすい。hookah-reviews.comでは77点で「無難に良く出来ている」と評された。',
  'trifecta:tobacco vertigo':
    'Blondeラインの、ウリ臭さのあるやや甘めのスイカに控えめな清涼感と微かなスペアミントが乗る、王道のスイカミント。煙はモワッとして満足感があり、陶器のファンネル系の方が特徴がハッキリ出る。hookah-reviews.comでは75点で「マズくする方が難しい王道のMix」と評された。',
  'trifecta:twice the ice':
    'Blondeラインの、シャープで冷たい強い清涼感に、お菓子のような丸みのある可愛らしい甘さが混じるミント系。煙量・煙質ともBlondeの平均でソツなく、陶器のファンネル系で作るとよりスッキリ出る。hookah-reviews.comでは84点で「人気があるのも納得の出来」と評された。',
  'trifecta:twice the ice x':
    'Blondeラインの、ミント系でも最も強い部類のシャープで鮮烈な清涼感に、可愛らしい甘さと後味の少々のビターさが乗る一本。煙質も安定感も平均的で、火の調節に苦労しにくい。hookah-reviews.comでは87点で「シンプルだがちゃんと特徴があり」と評された。',
  'trifecta:twice the icex':
    'Blondeラインの、ミント系でも最も強い部類のシャープで鮮烈な清涼感に、可愛らしい甘さと後味の少々のビターさが乗る一本。煙質も安定感も平均的で、火の調節に苦労しにくい。hookah-reviews.comでは87点で「シンプルだがちゃんと特徴があり」と評された。',
  'trifecta:vanilla':
    'Blondeラインの、バニラエッセンスと砂糖入りのホイップクリームのような、マッタリした甘さがやや強めのバニラ。着香が濃いめで香りの持ちは長く、ミックスでも主張を残しやすい。hookah-reviews.comでは77点で「無難に良く出来ている」と評された。',
  'trifecta:vertigo':
    'Blondeラインの、ウリ臭さのあるやや甘めのスイカに控えめな清涼感と微かなスペアミントが乗る、王道のスイカミント。煙はモワッとして満足感があり、陶器のファンネル系の方が特徴がハッキリ出る。hookah-reviews.comでは75点で「マズくする方が難しい王道のMix」と評された。',
  // Al Fakher — 日本語レビューブログ hookah-reviews.com (byダビデ) の各フレーバー記事を要約
  // (2026-09 時点)。通常ライン / Golden / Special Edition・Fusion・Dreams Collection が対象。
  // 財務省公告には同一商品が「Al Fakher <名前>」と「AL FAKHER Shisha Molasses <名前>」の
  // 2 通りで登録されているため、両キーが同じ記事を出典として同じ説明を共有する。
  // 「with」の有無や表記ゆれ (Water melon = Watermelon、Cardamom = Cardamon、
  // Virgine Grape = Virgin Grape) も同様に同一商品として扱っている。
  // Two Apples 系 6 キーはファイル冒頭の既存定数を維持 (重複キーは作っていない)。
  // 記事が見つからなかった Caffe Latte / Fresh / Diamond Dust / Dream Scape /
  // Harvest Moon / Lucid Dream(s) / Magic Love は意図的に未記載。
  'al-fakher:apple':
    'リコリスを含まないApple系で、吐く煙が鼻を抜ける薄味加減の甘さが実物のリンゴの果肉を思わせる。hookah-reviews.comでは77点で「確かにリンゴの果肉部分を彷彿とさせる香りで良く出来ている」と評された。火加減を強めると香りが崩れるため、やや弱めの火で吸うのが無難。',
  'al-fakher:apricot':
    'Al FakherのPeachの甘さを控えめにして微かな酸味を足したような香りに、クセの少ないフローラル系あるいはアマレットのようなアクセントが混じる。hookah-reviews.comでは71点で「Peach系やPlum系が好きな人の琴線には触れる」と評された。煙はノドに障らないボディで満足感がある。',
  'al-fakher:banana':
    '紙パックのバナナオレのようなお菓子っぽい香りで、Banana Montanaのような渋味が無くクセなく吸いやすい。hookah-reviews.comでは71点で「Banana系が好きであれば、試す価値は非常に大きい」と評された。煙の質はAl Fakher平均よりずっと良くきめ細かい。',
  'al-fakher:berry':
    'Al FakherのRaspberryとBlueberryを2対1ほどで混ぜた香りで、酸味と渋味のあるラズベリーにマッタリしたブルーベリーの甘さが軽やかさを添える。hookah-reviews.comでは76点で「ややガッシリしたRaspberry系が好きな人向け」と評された。弱めの火加減だとサッパリ出る。',
  'al-fakher:blueberry':
    'ややマッタリした甘さに薄っすらとした酸味が混じる、少し酸っぱいブルーベリーガムのような香り。hookah-reviews.comでは73点で「シーシャのブルーベリー然とした香りとして、過不足無くまとまっている」と評された。強めの火でも焦げにくく扱いやすい。',
  'al-fakher:blueberry mint':
    'Al FakherのBlueberryとMintが半々のミックスで、清涼感によって薄まったサッパリした甘いブルーベリーの香りが最後までクドくない。hookah-reviews.comでは77点で「香りも煙もソツなく良く出来ている」と評された。ノド越しが良く吸いごたえにも満足感がある。',
  'al-fakher:blueberry with mint':
    'Al FakherのBlueberryとMintが半々のミックスで、清涼感によって薄まったサッパリした甘いブルーベリーの香りが最後までクドくない。hookah-reviews.comでは77点で「香りも煙もソツなく良く出来ている」と評された。ノド越しが良く吸いごたえにも満足感がある。',
  'al-fakher:bubble gum':
    'どことなくバナナを思わせるケミカルな甘い香りで、序盤のみ白いすじのような渋味が舌の奥に残る。hookah-reviews.comでは45点と辛口で、「Al Fakherのファンがこういったケミカルな香りを求めているかと言われると、あんまり求めていない」と評された。煙の量と質は平均的。',
  'al-fakher:cappuccino':
    '甘さ控えめでビターさの強い、炭焼珈琲飴のようなコーヒーキャンディの香り。hookah-reviews.comでは60点で「ニオイ残りを除けば目立った欠点などは無く、ソツなくまとまっている」と評された。吸い口やホースへのニオイ残りは激しく、火の調節は容易。',
  'al-fakher:cardamom':
    '針葉樹の樹脂を薄めたような香りとレモンの皮のようなCitrus系の香りが軸で、余韻にショウガらしさが残る甘さ控えめのSpice系。hookah-reviews.comでは77点で「万人受けする香りでは無いので強くオススメはしないが、個人的には好き」と評された。火の調節は容易。',
  'al-fakher:cherry':
    'コクのある甘さと微かな酸味が特徴で、ダークチェリーで作った酸っぱめのジャムのような香り。アメリカ系にありがちなツンとしたケミカルさは非常に控えめ。hookah-reviews.comでは68点で「ツンとしたケミカルな感じの無いCherry系を探しているのであれば、試す価値は大きい」と評された。',
  'al-fakher:cherry mint':
    'Al FakherのCherryとMintを1対1で混ぜた香りで、コクのある甘さと微かな酸味を、グリーンで少し渋いミントがサッパリと引き締める。hookah-reviews.comでは70点で「Cherry系の中では好きな方」と評された。清涼感のおかげでノド越しも良い。',
  'al-fakher:cherry with mint':
    'Al FakherのCherryとMintを1対1で混ぜた香りで、コクのある甘さと微かな酸味を、グリーンで少し渋いミントがサッパリと引き締める。hookah-reviews.comでは70点で「Cherry系の中では好きな方」と評された。清涼感のおかげでノド越しも良い。',
  'al-fakher:chocolate':
    '駄菓子のココアシガレットやハーシーズのキスチョコのような、粉乳っぽさのあるシンプルなチョコレートの香り。hookah-reviews.comでは65点で「ミニマルかつシンプルな香りながらチョコレートらしい香り」と評された。火加減が強いとビターさが出てノドに障る。',
  'al-fakher:chocolate with mint':
    'マイルドな甘さの強い外国のミルクチョコレートのような香りに、スペアミント感の無い純粋な清涼感が乗る。hookah-reviews.comでは71点で「ミニマルだが過不足なくチョコミントらしくまとめてくる」と評された。香りの持ちはやや短いが、どう作っても扱いやすい。',
  'al-fakher:cinnamon':
    'やや薄味めのシナモンの香りに、乾いた厚紙のような土臭さが奥に感じられるのが特徴。hookah-reviews.comでは74点で「まずまずの再現度」と評され、陶器のPhunnel系ボウルで作ると再現度が高まるとされる。煙はウェットでスムーズ、高温にも耐えるので火の調節は容易。',
  'al-fakher:citrus mint':
    'やや強めのミントの清涼感に、オレンジ2対レモン1ほどの配分のシトラスが重なるスッキリした甘い香り。hookah-reviews.comでは80点で「Al Fakherらしい手堅い作りで、無難かつ良く出来ている」と評された。煙にボリュームがあり吸いごたえは良いが、香りの持ちはやや短め。',
  'al-fakher:citrus with mint':
    'やや強めのミントの清涼感に、オレンジ2対レモン1ほどの配分のシトラスが重なるスッキリした甘い香り。hookah-reviews.comでは80点で「Al Fakherらしい手堅い作りで、無難かつ良く出来ている」と評された。煙にボリュームがあり吸いごたえは良いが、香りの持ちはやや短め。',
  'al-fakher:cocktail':
    'プラム系を主体に、リコリス感のないアップルと後味のココナッツがほのかに重なるマッタリしたフルーツミックス。hookah-reviews.comでは73点で「なかなか練られたMix」と評された。煙はややきめ細かくAl Fakherらしい吸いごたえもあり、火の調節も容易。',
  'al-fakher:coconut':
    'マッタリと甘いココナッツが主役で、香りの輪郭が程よくボヤけているためクドさがないのが特徴。hookah-reviews.comでは67点で「強すぎる主張やクドさが無い」と評された。香りの持ちは平均より良く、火の調節も容易。',
  'al-fakher:cola':
    'コーラ味のラムネやガムのような香りだが、炭酸を狙ったのか酸味のようなテイストが強すぎ、コーラらしさの焦点が外れている。hookah-reviews.comでは50点で「香りや煙の質、安定感など、どれをとってもイマイチ」と評された。火が強いと酸味が出すぎるため火加減に気を使う。',
  'al-fakher:energy drink':
    'Al Fakherには珍しいケミカルな甘い香りが主体で、そこに水々しさや酸味を思わせるサッパリしたテイストが微かに混じる。hookah-reviews.comでは55点で「ケミカルさの突き抜け方が足りず、中途半端な感がある」と評された。香りの持ちは長く、扱いやすさは良好。',
  'al-fakher:golden al fakher shisha molasses bahraini':
    'Al FakherのAppleらしい赤リンゴ感と、Double Apple系のリコリスの甘さが中間で同居した香り。リコリスはTwo Appleの1/3〜1/2程度と控えめで軽やか、煙はボリュームがあり香りの持ちも平均より長い。hookah-reviews.comのGoldenライン版レビューでは78点で「Al FakherのTwo AppleとAppleの中間のような香り」と評された。',
  'al-fakher:golden al fakher shisha molasses golden iskandarani':
    '無果汁の青リンゴ味ゼリーを半分に薄めたような、薄味で輪郭のボンヤリしたGreen Apple系。煙のボリュームと吸いごたえは及第点だが香りの持ちは平均より短く、片手間に吸う向き。hookah-reviews.comのGoldenライン版レビューでは68点で「サッパリした何かのフルーツの香り、香りの輪郭がボヤけ気味」と評された。',
  'al-fakher:golden al fakher shisha molasses grape':
    '実物のブドウというよりシーシャのグレープそのもので、強い甘さと吐き終わりの少々の酸味や渋みが特徴。hookah-reviews.comでは74点で「どこの国に行っても必ず見かける定番の1つ」と評された。火が強すぎるとエグみが出て崩れるため、やや弱めの火加減が良い。',
  'al-fakher:golden al fakher shisha molasses strawberry':
    '少々の青味とCream系に似たテイストが特徴のストロベリーで、イチゴミルク飴のような丸い甘さがある。香りの輪郭はややボヤけ気味だが、煙はウェットで吸いやすくAl Fakherらしい満足感がある。hookah-reviews.comでは74点で「再現度は高くないが、これはこれでアリ」と評された。',
  'al-fakher:grape':
    '実物のブドウというよりシーシャのグレープそのもので、強い甘さと吐き終わりの少々の酸味や渋みが特徴。hookah-reviews.comでは74点で「どこの国に行っても必ず見かける定番の1つ」と評された。火が強すぎるとエグみが出て崩れるため、やや弱めの火加減が良い。',
  'al-fakher:grape berry':
    'Al FakherのGrapeが6〜7にブラックベリー系が3〜4ほどの配合で、序盤はグレープが強く、時間とともにベリーの香りが出てくる。hookah-reviews.comでは72点で「Al Fakherらしい手堅い作り」と評された。煙はボリュームがあり、火の調節も容易。',
  'al-fakher:grape fruit':
    'ややまろやかなビターさと酸味が主役で、甘さ控えめのスッキリまとまったグレープフルーツ。hookah-reviews.comでは73点で「シンプルかつストレートな作りで、Al Fakherらしさが良く出ている」と評された。シトラス系らしくノドに障る感じはあるが、香りの持ちと安定感は良い。',
  'al-fakher:grape mint':
    'Al FakherのGrapeとMintを1対1ほどで混ぜた香りで、ミントのグリーンな清涼感が甘さと酸味・渋みを抑えている。hookah-reviews.comでは76点で「別々に買って自分で混ぜた方が、用途が広い」と評された。火が強すぎると崩れるので弱めの火加減が良い。',
  'al-fakher:grape with berry':
    'Al FakherのGrapeが6〜7にブラックベリー系が3〜4ほどの配合で、序盤はグレープが強く、時間とともにベリーの香りが出てくる。hookah-reviews.comでは72点で「Al Fakherらしい手堅い作り」と評された。煙はボリュームがあり、火の調節も容易。',
  'al-fakher:grape with cream':
    'Al FakherのGrapeにファジーで優しいクリームのテイストが重なり、酸味が抑えられて吸いやすい。中盤からクリームが前に出てノド越しもシルキーに変わる。hookah-reviews.comでは76点で「決して不味くはない」ものの、Mint with Creamなどと比べると少しパッとしないと評された。',
  'al-fakher:grape with mint':
    'Al FakherのGrapeとMintを1対1ほどで混ぜた香りで、ミントのグリーンな清涼感が甘さと酸味・渋みを抑えている。hookah-reviews.comでは76点で「別々に買って自分で混ぜた方が、用途が広い」と評された。火が強すぎると崩れるので弱めの火加減が良い。',
  'al-fakher:grapefruit':
    'ややまろやかなビターさと酸味が主役で、甘さ控えめのスッキリまとまったグレープフルーツ。hookah-reviews.comでは73点で「シンプルかつストレートな作りで、Al Fakherらしさが良く出ている」と評された。シトラス系らしくノドに障る感じはあるが、香りの持ちと安定感は良い。',
  'al-fakher:grapefruit with mint':
    'Al FakherのGrapefruitとMintを2対1ほどで混ぜた香りで、ビターさと渋みを残しつつ清涼感で角が取れている。hookah-reviews.comでは76点で「そこそこ再現度が高い。地味に良く出来ている」と評された。香りの持ちは一定で、火の調節も難しくない。',
  'al-fakher:grenadine':
    '酸味のあるラズベリー系にブラックグレープ系を少し加えたような、サッパリしたベリー寄りの香り。hookah-reviews.comでは73点で「割と好みの香り」と評されたが、実物のザクロらしさという点では再現度は高くない。少々の酸味で吸いごたえにボディがある。',
  'al-fakher:guava':
    'グァバらしい青臭さのあるサッパリとしたフルーツの香り。吸い心地は水々しくスムーズながら煙にはAl Fakherらしいボディがあり、火の調節も容易。hookah-reviews.comでは77点で「やや好き嫌いは分かれそうだが、Guava系特有のテイストが無いと他のフルーツ系との差別化が難しい」と評された。',
  'al-fakher:gum':
    '歯磨き粉、もしくはキシリトールガムのような香り。濃いめのスペアミント系に人工的で厚みのある甘さが混じり、微かな清涼感も伴う。hookah-reviews.comでは61点で「万人受けする香りではなくミックスにも使いづらいが、たまに吸うと美味しい」と評された。',
  'al-fakher:gum cinnamon':
    'Al FakherのGumとCinnamonを4対1ほどで合わせた香りで、ほんのりしたシナモンの甘さが歯磨き粉っぽいクセを上手くカバーしている。清涼感はMintの半分ほど。hookah-reviews.comでは61点で「手放しにはオススメしにくいが、ミックスのチョイスと割合は絶妙」と評された。',
  'al-fakher:gum mastic':
    '松ヤニなど針葉樹の樹脂を薄めたような香りが主体で、スッキリしつつも甘さとクセが強く、ミント系の清涼感は無い。火の調節は容易で安定感は良好。hookah-reviews.comでは55点で「万人受けはしないが、クセのあるスッキリした香りが好きなら試す価値は少なくない」と評された。',
  'al-fakher:gum mint':
    'Al FakherのMintとGumを2対1ほどで合わせた香りで、歯磨き粉っぽさが薄れてスペアミント系に近い仕上がり。清涼感はMintの3分の1から半分ほど。hookah-reviews.comでは68点で「Gum単体よりボディとクセが控えめで吸いやすい」と評された。',
  'al-fakher:gum with cinnamon':
    'Al FakherのGumとCinnamonを4対1ほどで合わせた香りで、ほんのりしたシナモンの甘さが歯磨き粉っぽいクセを上手くカバーしている。清涼感はMintの半分ほど。hookah-reviews.comでは61点で「手放しにはオススメしにくいが、ミックスのチョイスと割合は絶妙」と評された。',
  'al-fakher:gum with mint':
    'Al FakherのMintとGumを2対1ほどで合わせた香りで、歯磨き粉っぽさが薄れてスペアミント系に近い仕上がり。清涼感はMintの3分の1から半分ほど。hookah-reviews.comでは68点で「Gum単体よりボディとクセが控えめで吸いやすい」と評された。',
  'al-fakher:honey':
    'マッタリした甘さにジャスミンを思わせるフローラルな香りが少し混じるが、ハチミツとしての再現度は高くなく、弱めの火加減の維持が無難。hookah-reviews.comでは74点で「単体では分かりにくいが、ミックスにすると汎用性は高い」と評され、レモン系やブルーベリー系、クリーム系との相性が良いとされる。',
  'al-fakher:jasmine':
    '薄っすらとした華やぎと少しの甘さがあり、メインは中国茶を思わせる香り。ただし肝心のジャスミンの花の香りは薄く、序盤は煙がドライでノドに障る。hookah-reviews.comでは55点で「クドさは無いので、中国茶っぽい香りをスッキリ楽しみたいなら試してみても良い」と評された。',
  'al-fakher:kiwi':
    '酸味のようなテイストは無く、サッパリした甘さの緑色のキウイを思わせる香り。香りの出来は良いが煙の質はAl Fakherの平均に劣り、序盤はノドに障る。hookah-reviews.comでは65点で「煙の質に目をつぶれるなら、入手性とコストから試しても良い」と評された。',
  'al-fakher:lemon':
    'ビターさは控えめで酸味のようなテイストが強い、ガッシリとしたクラシックなレモンの香り。煙はドライで粗さが目立ち、ノド越しはハード。hookah-reviews.comでは71点で「ややノド越しがハードで吸いごたえが強く、ガッシリしたLemon系が好きな人向け」と評された。',
  'al-fakher:lemon mint':
    'Al FakherのLemonとMintを1対1ほどで合わせた香りで、酸味のあるレモンにやや弱めの清涼感が重なる。その清涼感がノドへのハードな当たりを和らげ、吸いやすい。hookah-reviews.comでは76点で「カドを落としつつ吸いごたえを残したバランスが絶妙」と評された。',
  'al-fakher:lemon with mint':
    'Al FakherのLemonとMintを1対1ほどで合わせた香りで、酸味のあるレモンにやや弱めの清涼感が重なる。その清涼感がノドへのハードな当たりを和らげ、吸いやすい。hookah-reviews.comでは76点で「カドを落としつつ吸いごたえを残したバランスが絶妙」と評された。',
  'al-fakher:licorice':
    '薬っぽさのあるマッタリした甘い香りだが、Licorice系特有のキレ感は控えめで全体に穏やか。香りの輪郭はややボンヤリしており、煙は可もなく不可もないAl Fakherの平均。hookah-reviews.comでは55点で「控えめでクセの少ないLicorice系なら試す価値はある」と評された。',
  'al-fakher:mango':
    'トロピカルフルーツらしいマッタリした甘さと少々の酸味に、余韻でマンゴーの外皮のようなワックスっぽさが出る香り。煙はややウェットで吸いやすいが、火加減は気持ち弱めが無難。hookah-reviews.comでは73点で「Mango系の1つの典型。フィリピンマンゴーと思えば、再現度は割と高い」と評された。',
  'al-fakher:melon':
    '青臭さとウリ臭さが際立つクラシックなメロンの香りで、弱めの火加減を維持するとマスクメロンの中心部のような香りが出る。火の調節はやや難しい。hookah-reviews.comでは80点で「アクの強さはあるが再現度が非常に高く、試す価値は非常に大きい」と評された。',
  'al-fakher:mint':
    'ホンノリした甘さと、後味に少しビターなグリーンさが残るミント。清涼感は強すぎず弱すぎず穏やかで、煙はAl Fakherらしい満足感のある吸いごたえだが、火加減が強すぎると変な酸味が出る。hookah-reviews.comでは95点で「色々なMint系の原型。シンプルながら飽きのこない味わい」と評された。',
  'al-fakher:mint cream':
    'クリームらしいソフトな甘い香りにミントの清涼感を重ねた一本で、清涼感はAl Fakher Mintの1/3〜1/2程度と穏やか。煙はウェットでボリュームがあり、調節も難しくない。hookah-reviews.comでは85点で「Al Fakherから出ているCream系の中で、間違いなく一番のアタリ」と評された。',
  'al-fakher:mint with cream':
    'クリームらしいソフトな甘い香りにミントの清涼感を重ねた一本で、清涼感はAl Fakher Mintの1/3〜1/2程度と穏やか。煙はウェットでボリュームがあり、調節も難しくない。hookah-reviews.comでは85点で「Al Fakherから出ているCream系の中で、間違いなく一番のアタリ」と評された。',
  'al-fakher:mojito':
    '爽やかな甘さのライムの香りに割と強めのミントの清涼感が乗り、スッキリしたライムらしい余韻が鼻を抜ける。煙はボリュームがあり、最初にシッカリ蒸らせばノドに障る感じもほとんど無い。hookah-reviews.comでは85点で「スッキリした香りが好きならば、非常にオススメ」と評された。',
  'al-fakher:orange':
    'よく日を浴びたオレンジのようなシッカリした酸味と、吐き終わりに皮目のようなビターさが残るクラシックなシトラス。陶器のPhunnel系ならシャープに、シリコンボウルとKaloud Lotusなら穏やかにと、ボウル次第で表情が変わる。hookah-reviews.comでは78点で「定番であり、かつ1つの完成形」と評された。',
  'al-fakher:orange cream':
    'オレンジの爽やかな甘い香りに、Cream系のマイルドなノド越しとバニラっぽいソフトな甘さが重なり一体感がある。弱めの火加減の方がクリームらしさが出て、シトラス系としては非常にスムーズな煙。hookah-reviews.comでは78点で「ミニマルではあるが、そのぶん露骨なケミカルさや角が無い」と評された。',
  'al-fakher:orange mint':
    'Al FakherのOrangeとMintを2対1で混ぜたような香りで、酸味の強いクラシックなオレンジに1/3ほどの清涼感が乗る。ミントで薄まる分、シトラス特有のノドへの当たりは控えめ。hookah-reviews.comでは69点で「マズくは無いが、これじゃなきゃダメという理由も無い」と評された。',
  'al-fakher:orange with cream':
    'オレンジの爽やかな甘い香りに、Cream系のマイルドなノド越しとバニラっぽいソフトな甘さが重なり一体感がある。弱めの火加減の方がクリームらしさが出て、シトラス系としては非常にスムーズな煙。hookah-reviews.comでは78点で「ミニマルではあるが、そのぶん露骨なケミカルさや角が無い」と評された。',
  'al-fakher:orange with mint':
    'Al FakherのOrangeとMintを2対1で混ぜたような香りで、酸味の強いクラシックなオレンジに1/3ほどの清涼感が乗る。ミントで薄まる分、シトラス特有のノドへの当たりは控えめ。hookah-reviews.comでは69点で「マズくは無いが、これじゃなきゃダメという理由も無い」と評された。',
  'al-fakher:peach':
    '誰もがピーチと納得するハッキリした香りで、白桃よりも微かな酸味と歯ごたえのある黄桃寄り。抑揚の無いマッタリした甘さでクドさを感じにくく、甘さの割に煙はスムーズで火の調節も容易。hookah-reviews.comでは81点で「シーシャのPeach系として王道の香り。老舗の実力を感じる」と評された。',
  'al-fakher:pineapple':
    '実物のパイナップルとパイン飴の中間ぐらいの香りで、吐き終わりに微かな酸味がノドで感じられる。火が強すぎるとノドに障るため火加減には少し気を使うが、香りの輪郭がハッキリしておりミックスにも使いやすい。hookah-reviews.comでは77点で「目立った欠点など無く平均点以上にまとまっている」と評された。',
  'al-fakher:plum':
    '中東の会社らしいPeach系に近いマッタリした甘さがメインで、吐き終わりに種の近くのような微かな青臭さが差す。酸味はほとんど無く煙はソリッドで吸いごたえが良いが、火加減が強すぎると焦げて酸味が出る。hookah-reviews.comでは78点で「微かな青臭さによる少しのアクセントで、クドく感じにくくてよかった」と評された。',
  'al-fakher:rose':
    'バラの精油のようなマッタリした濃い口の香りが非常にハッキリと出て、吐き終わりにLemon系に似たキレが少し入る。香りの持ちは長めで高温にも比較的強く、扱いやすい。hookah-reviews.comでは69点で「基本的には好きな人向けな香りではあるものの、何かと上手く隙間を埋めてくる出来」と評された。',
  'al-fakher:shisha molasses apple':
    'リコリスを含まないApple系で、吐く煙が鼻を抜ける薄味加減の甘さが実物のリンゴの果肉を思わせる。hookah-reviews.comでは77点で「確かにリンゴの果肉部分を彷彿とさせる香りで良く出来ている」と評された。火加減を強めると香りが崩れるため、やや弱めの火で吸うのが無難。',
  'al-fakher:shisha molasses apricot':
    'Al FakherのPeachの甘さを控えめにして微かな酸味を足したような香りに、クセの少ないフローラル系あるいはアマレットのようなアクセントが混じる。hookah-reviews.comでは71点で「Peach系やPlum系が好きな人の琴線には触れる」と評された。煙はノドに障らないボディで満足感がある。',
  'al-fakher:shisha molasses banana':
    '紙パックのバナナオレのようなお菓子っぽい香りで、Banana Montanaのような渋味が無くクセなく吸いやすい。hookah-reviews.comでは71点で「Banana系が好きであれば、試す価値は非常に大きい」と評された。煙の質はAl Fakher平均よりずっと良くきめ細かい。',
  'al-fakher:shisha molasses berry':
    'Al FakherのRaspberryとBlueberryを2対1ほどで混ぜた香りで、酸味と渋味のあるラズベリーにマッタリしたブルーベリーの甘さが軽やかさを添える。hookah-reviews.comでは76点で「ややガッシリしたRaspberry系が好きな人向け」と評された。弱めの火加減だとサッパリ出る。',
  'al-fakher:shisha molasses bubble gum':
    'どことなくバナナを思わせるケミカルな甘い香りで、序盤のみ白いすじのような渋味が舌の奥に残る。hookah-reviews.comでは45点と辛口で、「Al Fakherのファンがこういったケミカルな香りを求めているかと言われると、あんまり求めていない」と評された。煙の量と質は平均的。',
  'al-fakher:shisha molasses cappuccino':
    '甘さ控えめでビターさの強い、炭焼珈琲飴のようなコーヒーキャンディの香り。hookah-reviews.comでは60点で「ニオイ残りを除けば目立った欠点などは無く、ソツなくまとまっている」と評された。吸い口やホースへのニオイ残りは激しく、火の調節は容易。',
  'al-fakher:shisha molasses cardamom':
    '針葉樹の樹脂を薄めたような香りとレモンの皮のようなCitrus系の香りが軸で、余韻にショウガらしさが残る甘さ控えめのSpice系。hookah-reviews.comでは77点で「万人受けする香りでは無いので強くオススメはしないが、個人的には好き」と評された。火の調節は容易。',
  'al-fakher:shisha molasses cherry':
    'コクのある甘さと微かな酸味が特徴で、ダークチェリーで作った酸っぱめのジャムのような香り。アメリカ系にありがちなツンとしたケミカルさは非常に控えめ。hookah-reviews.comでは68点で「ツンとしたケミカルな感じの無いCherry系を探しているのであれば、試す価値は大きい」と評された。',
  'al-fakher:shisha molasses cherry with mint':
    'Al FakherのCherryとMintを1対1で混ぜた香りで、コクのある甘さと微かな酸味を、グリーンで少し渋いミントがサッパリと引き締める。hookah-reviews.comでは70点で「Cherry系の中では好きな方」と評された。清涼感のおかげでノド越しも良い。',
  'al-fakher:shisha molasses chocolate':
    '駄菓子のココアシガレットやハーシーズのキスチョコのような、粉乳っぽさのあるシンプルなチョコレートの香り。hookah-reviews.comでは65点で「ミニマルかつシンプルな香りながらチョコレートらしい香り」と評された。火加減が強いとビターさが出てノドに障る。',
  'al-fakher:shisha molasses chocolate with mint':
    'マイルドな甘さの強い外国のミルクチョコレートのような香りに、スペアミント感の無い純粋な清涼感が乗る。hookah-reviews.comでは71点で「ミニマルだが過不足なくチョコミントらしくまとめてくる」と評された。香りの持ちはやや短いが、どう作っても扱いやすい。',
  'al-fakher:shisha molasses cinnamon':
    'やや薄味めのシナモンの香りに、乾いた厚紙のような土臭さが奥に感じられるのが特徴。hookah-reviews.comでは74点で「まずまずの再現度」と評され、陶器のPhunnel系ボウルで作ると再現度が高まるとされる。煙はウェットでスムーズ、高温にも耐えるので火の調節は容易。',
  'al-fakher:shisha molasses citrus with mint':
    'やや強めのミントの清涼感に、オレンジ2対レモン1ほどの配分のシトラスが重なるスッキリした甘い香り。hookah-reviews.comでは80点で「Al Fakherらしい手堅い作りで、無難かつ良く出来ている」と評された。煙にボリュームがあり吸いごたえは良いが、香りの持ちはやや短め。',
  'al-fakher:shisha molasses cocktail':
    'プラム系を主体に、リコリス感のないアップルと後味のココナッツがほのかに重なるマッタリしたフルーツミックス。hookah-reviews.comでは73点で「なかなか練られたMix」と評された。煙はややきめ細かくAl Fakherらしい吸いごたえもあり、火の調節も容易。',
  'al-fakher:shisha molasses coconut':
    'マッタリと甘いココナッツが主役で、香りの輪郭が程よくボヤけているためクドさがないのが特徴。hookah-reviews.comでは67点で「強すぎる主張やクドさが無い」と評された。香りの持ちは平均より良く、火の調節も容易。',
  'al-fakher:shisha molasses cola':
    'コーラ味のラムネやガムのような香りだが、炭酸を狙ったのか酸味のようなテイストが強すぎ、コーラらしさの焦点が外れている。hookah-reviews.comでは50点で「香りや煙の質、安定感など、どれをとってもイマイチ」と評された。火が強いと酸味が出すぎるため火加減に気を使う。',
  'al-fakher:shisha molasses energy drink':
    'Al Fakherには珍しいケミカルな甘い香りが主体で、そこに水々しさや酸味を思わせるサッパリしたテイストが微かに混じる。hookah-reviews.comでは55点で「ケミカルさの突き抜け方が足りず、中途半端な感がある」と評された。香りの持ちは長く、扱いやすさは良好。',
  'al-fakher:shisha molasses grape':
    '実物のブドウというよりシーシャのグレープそのもので、強い甘さと吐き終わりの少々の酸味や渋みが特徴。hookah-reviews.comでは74点で「どこの国に行っても必ず見かける定番の1つ」と評された。火が強すぎるとエグみが出て崩れるため、やや弱めの火加減が良い。',
  'al-fakher:shisha molasses grape with berry':
    'Al FakherのGrapeが6〜7にブラックベリー系が3〜4ほどの配合で、序盤はグレープが強く、時間とともにベリーの香りが出てくる。hookah-reviews.comでは72点で「Al Fakherらしい手堅い作り」と評された。煙はボリュームがあり、火の調節も容易。',
  'al-fakher:shisha molasses grape with cream':
    'Al FakherのGrapeにファジーで優しいクリームのテイストが重なり、酸味が抑えられて吸いやすい。中盤からクリームが前に出てノド越しもシルキーに変わる。hookah-reviews.comでは76点で「決して不味くはない」ものの、Mint with Creamなどと比べると少しパッとしないと評された。',
  'al-fakher:shisha molasses grape with mint':
    'Al FakherのGrapeとMintを1対1ほどで混ぜた香りで、ミントのグリーンな清涼感が甘さと酸味・渋みを抑えている。hookah-reviews.comでは76点で「別々に買って自分で混ぜた方が、用途が広い」と評された。火が強すぎると崩れるので弱めの火加減が良い。',
  'al-fakher:shisha molasses grapefruit':
    'ややまろやかなビターさと酸味が主役で、甘さ控えめのスッキリまとまったグレープフルーツ。hookah-reviews.comでは73点で「シンプルかつストレートな作りで、Al Fakherらしさが良く出ている」と評された。シトラス系らしくノドに障る感じはあるが、香りの持ちと安定感は良い。',
  'al-fakher:shisha molasses grapefruit with mint':
    'Al FakherのGrapefruitとMintを2対1ほどで混ぜた香りで、ビターさと渋みを残しつつ清涼感で角が取れている。hookah-reviews.comでは76点で「そこそこ再現度が高い。地味に良く出来ている」と評された。香りの持ちは一定で、火の調節も難しくない。',
  'al-fakher:shisha molasses grenadine':
    '酸味のあるラズベリー系にブラックグレープ系を少し加えたような、サッパリしたベリー寄りの香り。hookah-reviews.comでは73点で「割と好みの香り」と評されたが、実物のザクロらしさという点では再現度は高くない。少々の酸味で吸いごたえにボディがある。',
  'al-fakher:shisha molasses guava':
    'グァバらしい青臭さのあるサッパリとしたフルーツの香り。吸い心地は水々しくスムーズながら煙にはAl Fakherらしいボディがあり、火の調節も容易。hookah-reviews.comでは77点で「やや好き嫌いは分かれそうだが、Guava系特有のテイストが無いと他のフルーツ系との差別化が難しい」と評された。',
  'al-fakher:shisha molasses gum':
    '歯磨き粉、もしくはキシリトールガムのような香り。濃いめのスペアミント系に人工的で厚みのある甘さが混じり、微かな清涼感も伴う。hookah-reviews.comでは61点で「万人受けする香りではなくミックスにも使いづらいが、たまに吸うと美味しい」と評された。',
  'al-fakher:shisha molasses gum with cinnamon':
    'Al FakherのGumとCinnamonを4対1ほどで合わせた香りで、ほんのりしたシナモンの甘さが歯磨き粉っぽいクセを上手くカバーしている。清涼感はMintの半分ほど。hookah-reviews.comでは61点で「手放しにはオススメしにくいが、ミックスのチョイスと割合は絶妙」と評された。',
  'al-fakher:shisha molasses honey':
    'マッタリした甘さにジャスミンを思わせるフローラルな香りが少し混じるが、ハチミツとしての再現度は高くなく、弱めの火加減の維持が無難。hookah-reviews.comでは74点で「単体では分かりにくいが、ミックスにすると汎用性は高い」と評され、レモン系やブルーベリー系、クリーム系との相性が良いとされる。',
  'al-fakher:shisha molasses jasmine':
    '薄っすらとした華やぎと少しの甘さがあり、メインは中国茶を思わせる香り。ただし肝心のジャスミンの花の香りは薄く、序盤は煙がドライでノドに障る。hookah-reviews.comでは55点で「クドさは無いので、中国茶っぽい香りをスッキリ楽しみたいなら試してみても良い」と評された。',
  'al-fakher:shisha molasses kiwi':
    '酸味のようなテイストは無く、サッパリした甘さの緑色のキウイを思わせる香り。香りの出来は良いが煙の質はAl Fakherの平均に劣り、序盤はノドに障る。hookah-reviews.comでは65点で「煙の質に目をつぶれるなら、入手性とコストから試しても良い」と評された。',
  'al-fakher:shisha molasses lemon':
    'ビターさは控えめで酸味のようなテイストが強い、ガッシリとしたクラシックなレモンの香り。煙はドライで粗さが目立ち、ノド越しはハード。hookah-reviews.comでは71点で「ややノド越しがハードで吸いごたえが強く、ガッシリしたLemon系が好きな人向け」と評された。',
  'al-fakher:shisha molasses lemon with mint':
    'Al FakherのLemonとMintを1対1ほどで合わせた香りで、酸味のあるレモンにやや弱めの清涼感が重なる。その清涼感がノドへのハードな当たりを和らげ、吸いやすい。hookah-reviews.comでは76点で「カドを落としつつ吸いごたえを残したバランスが絶妙」と評された。',
  'al-fakher:shisha molasses licorice':
    '薬っぽさのあるマッタリした甘い香りだが、Licorice系特有のキレ感は控えめで全体に穏やか。香りの輪郭はややボンヤリしており、煙は可もなく不可もないAl Fakherの平均。hookah-reviews.comでは55点で「控えめでクセの少ないLicorice系なら試す価値はある」と評された。',
  'al-fakher:shisha molasses mango':
    'トロピカルフルーツらしいマッタリした甘さと少々の酸味に、余韻でマンゴーの外皮のようなワックスっぽさが出る香り。煙はややウェットで吸いやすいが、火加減は気持ち弱めが無難。hookah-reviews.comでは73点で「Mango系の1つの典型。フィリピンマンゴーと思えば、再現度は割と高い」と評された。',
  'al-fakher:shisha molasses melon':
    '青臭さとウリ臭さが際立つクラシックなメロンの香りで、弱めの火加減を維持するとマスクメロンの中心部のような香りが出る。火の調節はやや難しい。hookah-reviews.comでは80点で「アクの強さはあるが再現度が非常に高く、試す価値は非常に大きい」と評された。',
  'al-fakher:shisha molasses mint':
    'ホンノリした甘さと、後味に少しビターなグリーンさが残るミント。清涼感は強すぎず弱すぎず穏やかで、煙はAl Fakherらしい満足感のある吸いごたえだが、火加減が強すぎると変な酸味が出る。hookah-reviews.comでは95点で「色々なMint系の原型。シンプルながら飽きのこない味わい」と評された。',
  'al-fakher:shisha molasses orange':
    'よく日を浴びたオレンジのようなシッカリした酸味と、吐き終わりに皮目のようなビターさが残るクラシックなシトラス。陶器のPhunnel系ならシャープに、シリコンボウルとKaloud Lotusなら穏やかにと、ボウル次第で表情が変わる。hookah-reviews.comでは78点で「定番であり、かつ1つの完成形」と評された。',
  'al-fakher:shisha molasses orange with cream':
    'オレンジの爽やかな甘い香りに、Cream系のマイルドなノド越しとバニラっぽいソフトな甘さが重なり一体感がある。弱めの火加減の方がクリームらしさが出て、シトラス系としては非常にスムーズな煙。hookah-reviews.comでは78点で「ミニマルではあるが、そのぶん露骨なケミカルさや角が無い」と評された。',
  'al-fakher:shisha molasses orange with mint':
    'Al FakherのOrangeとMintを2対1で混ぜたような香りで、酸味の強いクラシックなオレンジに1/3ほどの清涼感が乗る。ミントで薄まる分、シトラス特有のノドへの当たりは控えめ。hookah-reviews.comでは69点で「マズくは無いが、これじゃなきゃダメという理由も無い」と評された。',
  'al-fakher:shisha molasses peach':
    '誰もがピーチと納得するハッキリした香りで、白桃よりも微かな酸味と歯ごたえのある黄桃寄り。抑揚の無いマッタリした甘さでクドさを感じにくく、甘さの割に煙はスムーズで火の調節も容易。hookah-reviews.comでは81点で「シーシャのPeach系として王道の香り。老舗の実力を感じる」と評された。',
  'al-fakher:shisha molasses pineapple':
    '実物のパイナップルとパイン飴の中間ぐらいの香りで、吐き終わりに微かな酸味がノドで感じられる。火が強すぎるとノドに障るため火加減には少し気を使うが、香りの輪郭がハッキリしておりミックスにも使いやすい。hookah-reviews.comでは77点で「目立った欠点など無く平均点以上にまとまっている」と評された。',
  'al-fakher:shisha molasses plum':
    '中東の会社らしいPeach系に近いマッタリした甘さがメインで、吐き終わりに種の近くのような微かな青臭さが差す。酸味はほとんど無く煙はソリッドで吸いごたえが良いが、火加減が強すぎると焦げて酸味が出る。hookah-reviews.comでは78点で「微かな青臭さによる少しのアクセントで、クドく感じにくくてよかった」と評された。',
  'al-fakher:shisha molasses rose':
    'バラの精油のようなマッタリした濃い口の香りが非常にハッキリと出て、吐き終わりにLemon系に似たキレが少し入る。香りの持ちは長めで高温にも比較的強く、扱いやすい。hookah-reviews.comでは69点で「基本的には好きな人向けな香りではあるものの、何かと上手く隙間を埋めてくる出来」と評された。',
  'al-fakher:shisha molasses strawberry':
    '少々の青味とCream系に似たテイストが特徴のストロベリーで、イチゴミルク飴のような丸い甘さがある。香りの輪郭はややボヤけ気味だが、煙はウェットで吸いやすくAl Fakherらしい満足感がある。hookah-reviews.comでは74点で「再現度は高くないが、これはこれでアリ」と評された。',
  'al-fakher:shisha molasses strawberry with cream':
    'イチゴのヘタのような青味が少しあるクラシックなストロベリーに、バニラっぽいソフトなクリームが重なり可愛らしくまとまる。弱めの火加減の方がクリームが出て、なめらかなノド越しの煙。hookah-reviews.comでは70点で「一体感と完成度は高い」と評された。',
  'al-fakher:shisha molasses vanilla':
    '甘いバニラに漠然としたシーシャっぽい香りとマッタリしたクリーミィな甘さが乗り、バニラビーンズよりもお菓子のバニラクリームを思わせる。火加減が強すぎると渋味や酸味が出て崩れやすく、香りの持ちと安定感には不満が残る。hookah-reviews.comでは63点で「イメージのしやすさを求めるならこれを試すと良い」と評された。',
  'al-fakher:shisha molasses water melon':
    '疎でスカスカした感じのサッパリした甘さに、吐くときウリ科らしい青臭さが鼻を抜けるクラシックなWatermelon系。煙量はAl Fakherらしく良いが煙質はやや乾いてノドに障り、序盤は強めの火でしっかり蒸らすのがコツ。hookah-reviews.comでは76点で「クラシックなWatermelon系らしい、スカスカした感じのサッパリした甘さ」と評された。',
  'al-fakher:shisha molasses water melon with mint':
    'スイカにノドがヒンヤリする程度の清涼感が重なり、単体版よりウリらしい青臭さとサッパリ感が立つ定番のスイカミント。煙の量・質ともAl Fakherの平均で安定感も良いが、香りの持ちはやや短い。hookah-reviews.comでは77点で「定番のMixが、Al Fakherらしくクラシックな感じで上手くまとまっている」と評された。',
  'al-fakher:special edition hookah matata':
    '甘さより爽やかさが際立つスッキリしたグリーンアップルに、吐き終わりでパインの香りが少し重なるMix。微かな清涼感もあり煙質は良いが、火が強すぎると酸っぱいニオイが出て崩れるため弱めの火加減が要る。hookah-reviews.comでは79点で「今までに無かったグリーンアップル、美味」と評された。',
  'al-fakher:special edition hot ice':
    'Nakhlaに似たクラシックでミニマルなスイカに強い清涼感が乗り、余韻にカルダモンのような香りが残る攻めたMix。煙はウェットで辛さは無く、中盤からスパイス感が薄れて普通のスイカミントへ変化する。hookah-reviews.comでは77点で「スイカとミントとカルダモンのMix」と評された。',
  'al-fakher:special edition rich creme':
    'Al FakherのCream with Mintと同じ香料を使ったクリーム単体の香りで、クルミやアーモンドに似た微かな香ばしさがある。煙質は良いがストレートでは序盤ノドに障り、焦がすとリカバーが難しい。hookah-reviews.comでは72点で「クルミなどのナッツに似た香ばしさが少しある香り」と評された。',
  'al-fakher:special edition seven wings':
    'ブラックグレープのようなスッキリした爽やかさが主体のブルーミストで、少し強めの清涼感と微かな後味が全体を引き締める。煙質は平均以上で吸い心地が良く、炭が燃え尽きるまでしっかり香る。hookah-reviews.comでは78点で「スッキリしたBlue Mist系、美味」と評された。',
  'al-fakher:special edition sparkle':
    '皮のビターさや酸味が控えめで、微かにラムネのようなお菓子っぽさが漂う軽やかなLemon系。柑橘系としては煙がスムーズで安定感が高く、弱火ではスッキリ、強火では濃いめと火加減で香りを調節できる。hookah-reviews.comでは78点で「軽やかでスッキリしたLemon系」と評された。',
  'al-fakher:special edition sweet pomegranate':
    '他社のPomegranate系より実物のザクロに近い甘酸っぱさで、序盤の数分だけコーラに似た香りが出てから安定する。ボリュームがありながらウェットな煙で吸いごたえがあり、香りの持ちも平均より少し長い。hookah-reviews.comでは76点で「珍しく実物のザクロらしい香り」と評された。',
  'al-fakher:special edition virgine grape':
    'Al FakherのGrapeより酸味と甘さが控えめで、ボディのある今どきのWhite Grape系にまとまった一本。香りが濃いぶん持ちも良く、煙量は平均以上で焦げにくく安定感が高い。hookah-reviews.comでは83点で「新旧のGrape系の特徴が同居しており、非常に完成度が高い」と評された。',
  'al-fakher:special edition watermelon splash':
    'やや丸みのある甘さを程よい薄味でサッパリまとめたスイカに、ヒンヤリした純粋な清涼感が混じる定番のスイカミント。煙質は平均より良くノド越しがスムーズで、火の調節も容易で崩れにくい。hookah-reviews.comでは79点で「定番のスイカミントが高水準でリメイクされている」と評された。',
  'al-fakher:strawberry':
    '少々の青味とCream系に似たテイストが特徴のストロベリーで、イチゴミルク飴のような丸い甘さがある。香りの輪郭はややボヤけ気味だが、煙はウェットで吸いやすくAl Fakherらしい満足感がある。hookah-reviews.comでは74点で「再現度は高くないが、これはこれでアリ」と評された。',
  'al-fakher:strawberry cream':
    'イチゴのヘタのような青味が少しあるクラシックなストロベリーに、バニラっぽいソフトなクリームが重なり可愛らしくまとまる。弱めの火加減の方がクリームが出て、なめらかなノド越しの煙。hookah-reviews.comでは70点で「一体感と完成度は高い」と評された。',
  'al-fakher:strawberry with cream':
    'イチゴのヘタのような青味が少しあるクラシックなストロベリーに、バニラっぽいソフトなクリームが重なり可愛らしくまとまる。弱めの火加減の方がクリームが出て、なめらかなノド越しの煙。hookah-reviews.comでは70点で「一体感と完成度は高い」と評された。',
  'al-fakher:vanilla':
    '甘いバニラに漠然としたシーシャっぽい香りとマッタリしたクリーミィな甘さが乗り、バニラビーンズよりもお菓子のバニラクリームを思わせる。火加減が強すぎると渋味や酸味が出て崩れやすく、香りの持ちと安定感には不満が残る。hookah-reviews.comでは63点で「イメージのしやすさを求めるならこれを試すと良い」と評された。',
  'al-fakher:water melon':
    '疎でスカスカした感じのサッパリした甘さに、吐くときウリ科らしい青臭さが鼻を抜けるクラシックなWatermelon系。煙量はAl Fakherらしく良いが煙質はやや乾いてノドに障り、序盤は強めの火でしっかり蒸らすのがコツ。hookah-reviews.comでは76点で「クラシックなWatermelon系らしい、スカスカした感じのサッパリした甘さ」と評された。',
  'al-fakher:water melon with mint':
    'スイカにノドがヒンヤリする程度の清涼感が重なり、単体版よりウリらしい青臭さとサッパリ感が立つ定番のスイカミント。煙の量・質ともAl Fakherの平均で安定感も良いが、香りの持ちはやや短い。hookah-reviews.comでは77点で「定番のMixが、Al Fakherらしくクラシックな感じで上手くまとまっている」と評された。',
  'al-fakher:watermelon':
    '疎でスカスカした感じのサッパリした甘さに、吐くときウリ科らしい青臭さが鼻を抜けるクラシックなWatermelon系。煙量はAl Fakherらしく良いが煙質はやや乾いてノドに障り、序盤は強めの火でしっかり蒸らすのがコツ。hookah-reviews.comでは76点で「クラシックなWatermelon系らしい、スカスカした感じのサッパリした甘さ」と評された。',
  'al-fakher:watermelon with mint':
    'スイカにノドがヒンヤリする程度の清涼感が重なり、単体版よりウリらしい青臭さとサッパリ感が立つ定番のスイカミント。煙の量・質ともAl Fakherの平均で安定感も良いが、香りの持ちはやや短い。hookah-reviews.comでは77点で「定番のMixが、Al Fakherらしくクラシックな感じで上手くまとまっている」と評された。',
  // LaVoo — 日本語レビューブログ hookah-reviews.com (byダビデ) の各フレーバー記事を要約
  // (2026-09 時点)。財務省公告名の「Tobacco」はライン名ではなく商品名の一部で、
  // 記事側の通常ライン (Lavoo / <名前>) と 1 対 1 で対応する。
  // Heritage Reserve ラインは日本流通が無いため対象外。
  'lavoo:tobacco dark mint':
    'キリッと冷たいシャープな清涼感に、ダークリーフの香りが鼻へ抜けるやや甘めのミント。煙はウェットすぎず滑らかで安定感も良いが、清涼感が薄れるのは少し早い。hookah-reviews.comでは81点で「エグくない程度に土っぽいダークリーフの香りあれば、これを試す価値はある」と評された。',
  'lavoo:tobacco ice breaker':
    '強めのシャープな清涼感に、バナナ3対クローブ1ほどで重なる独特なミックス。バナナ系のエグ味をクローブとダークリーフがフォローする意欲的な作りだが、中盤以降は香りが混然一体となり判別しにくい。hookah-reviews.comでは70点で「他社に無い独特なMixであり少し人を選ぶ」と評された。',
  'lavoo:tobacco mean java':
    'バニラ系の香りが少し入った、やや甘めのコーヒー系。ミルク入りコーヒーキャンディのような香りで、Al Fakherなどの古典的なコーヒー系ほど焦げたビターさは強くなく、持ちは長いが火加減が強すぎると酸味が出る。hookah-reviews.comでは筆者がコーヒー系を苦手とするため60点で「甘めのCoffee系が好きであれば、試す価値はある」と評された。',
  'lavoo:tobacco mint citron':
    'シャープな清涼感と、甘めでソフトなレモンの香り。皮の酸味やビターさを押し出す古典的なレモン系と異なり優しい甘さが主体で、中盤からは丸みが出る。hookah-reviews.comでは76点で「クラシックなLemon系には無い穏やかさと、Lemon系らしい爽やかさが上手く両立されており」と評され、持ちはやや短いが安定感は良い。',
  'lavoo:tobacco russian tea':
    '誰もがアールグレイと納得する再現度で、煙を吐き終えた余韻は完全にベルガモット。甘さ控えめゆえ紅茶らしいキリッとした感じが活き煙の質も優秀だが、中盤終わりで紅茶感がピークアウトし持ちはやや短い。hookah-reviews.comでは85点で「Earl Grey系や紅茶系が好きであれば、間違いなく気に入るだろう」と評された。',
  'lavoo:tobacco southern peach':
    'キレのある今どきのホワイトピーチに、クドさのないジャスミン系のフローラルが重なるミックス。Al Fakher Special Editionの66に近い作りで、ダークリーフの香りが香りの尾を丸くまとめ、甘さの割に煙はスムーズで強めの火加減にも崩れにくい。hookah-reviews.comでは75点で「上手くまとまっている」と評された。',
  'lavoo:tobacco tropicali':
    'ライム2〜3対ココナッツ1ほどの比率のミックスで、シロップ的でない確かなライムの爽やかさが持ち味。控えめなココナッツとダークリーフが香りの角を丸くし、持ちも安定感も良く高熱にも耐える。hookah-reviews.comでは79点で「ダークリーフの香りのおかげでケミカルさが抑えられており、良く出来ている」と評された。',
  'lavoo:tobacco viceroy chai':
    'シナモン主体の甘めのチャイで、ダークリーフ由来のビターなキャラメルに似た香ばしい甘さが乗る。FumariのSpiced Chaiに似るがより奥行きがあり渋好みで、蒸らしすぎや強めの火加減だと気管支に障りやすい。hookah-reviews.comでは75点で「実際は甲乙つけがたい出来」と評された。',
  // DOZAJ — 日本の販売元/卸 (tokyoshisha.com / シーシャ卸.com / NEWEMO SHISHA) の
  // 商品説明を要約 (2026-09 時点)。DOZAJ と DOZAJ BLACK の両ラインを含む。
  // 商品ページの本文が銘柄名の和訳のみの銘柄は、味の情報が無いため未記載。
  'dozaj:acai':
    'アサイーを再現したフルーツ系フレーバー。販売元の説明では、ブルーベリーのような豊かな酸味とココアを思わせる風味が特徴とされる。',
  'dozaj:bergamot tea':
    'ベルガモットの清涼感ある香りに、アールグレイに似た茶葉の豊かな香りを重ねたティー系フレーバー。濃厚さと繊細さを併せ持つ味わいとされる。',
  'dozaj:biscuit':
    '素朴な味わいのビスケット系フレーバー。ミックスに加えると柔らかく甘い仕上がりになり、お菓子系のミックスに向くとされる。',
  'dozaj:black pink flight':
    'グレープフルーツ、ストロベリー、ラズベリーを組み合わせたベリー系のミックスフレーバー。',
  'dozaj:black smoothie':
    'ストロベリー、バナナ、ベリーを合わせた、スムージーをイメージしたミックスフレーバー。',
  'dozaj:black tangerine soda':
    'タンジェリンのソーダ系フレーバー。販売元の説明ではシュウェップスに例えられる味わいとされる。',
  'dozaj:black tea':
    'ストレートティーを思わせる紅茶系フレーバー。ほんのりとした甘さを感じるバランスの良い味わいとされる。',
  'dozaj:blueberry':
    'ブルーベリーガムのような甘さが吸い始めから感じられるフレーバー。ミルク系やヨーグルト系のフレーバーとのミックスにも合うとされる。',
  'dozaj:dead sea':
    'コーラのような味わいにチェリーの豊かな酸味を合わせたミックス。ケミカルな風味は控えめで、クラフトコーラのような表情のある味わいとされる。',
  'dozaj:ice':
    'ミント系とは異なるエッジの効いた清涼感が主体のアイスフレーバー。販売元の説明では、本物の氷を口に頬張ったかのような刺激的な味わいとされる。',
  'dozaj:ice cream lemon':
    '酸味と軽い清涼感をともなうレモンアイス味。レモン菓子のような甘さとサクレを思わせる酸っぱさが組み合わさり、バランスの取れた仕上がりとされる。',
  'dozaj:kashmir':
    '香りの表現がはっきりした万能タイプのフレーバー。販売元の説明では、Tangiersのような重厚感はないものの香りはしっかり出るとされる。',
  'dozaj:kiwi':
    'キウイの青みと甘みを再現したジューシーなフレーバー。マンゴーやライチ、パイナップルと合わせた甘い南国系ミックスに向くとされる。',
  'dozaj:kola':
    '甘さはそこまで強くなく、スパイスの効いたクラフトコーラのような味わい。吐き心地にもスパイス感が残るタイプ。',
  'dozaj:lemon':
    'クラシックなレモンフレーバーとは異なり、レモン本来の酸味を忠実に出したタイプ。味わいはすっきりとしており、煙の質感もスムーズとされる。',
  'dozaj:lime':
    '柑橘感のはっきりした爽やかなライムの香りに、ほんのりした甘みと皮の渋みが乗る。さまざまなミックスに合わせやすいとされる。',
  'dozaj:mango':
    'マンゴージュースを思わせるフレーバー。青さはほとんどなく、甘さが全面に出る。',
  'dozaj:milk':
    'シルキーさと濃厚さを併せ持つミルクの甘さが主体。ナチュラルな甘みとコクのある煙が楽しめるとされる。',
  'dozaj:orange':
    'ジューシーな甘みを感じられる再現度の高いオレンジ。吐き心地には皮のピール感もあり、オレンジらしい香りが残る。',
  'dozaj:passion fruit':
    '吸いやすいフルーツの甘さに、少し癖のある酸味が乗るパッションフルーツ。販売元の説明では本物にかなり近い味で、パッションフルーツジャムのような仕上がりとされる。',
  'dozaj:peach':
    '甘いピーチキャンディーを思わせる味わいが主体のピーチ。桃の硬い部分のような青みがわずかに乗るが、あくまでアクセント程度で、ピーチらしさをまとめる香りとしてバランスが取られている。',
  'dozaj:pineapple':
    '果実感とジューシーさのあるパイナップルで、後味に酸味が残る。販売元の説明では、フルーツミックスやカクテル系など幅広いミックスに合わせやすいとされる。',
  'dozaj:strawberry yogurt':
    '糖度の高いストロベリーに、まろやかなヨーグルトの酸味を合わせた味わい。酸味と甘味のバランスが取られ、ストロベリーの甘味がアクセントとなってスイーツのような印象に仕上がる。',
  // Bang Bang — 日本の小売 (NEWEMO SHISHA) の商品説明を要約 (2026-09 時点)。
  // 財務省公告には「Bang Bang」と「BangBang」の 2 通りの登録があり、同一銘柄は
  // 同じ商品ページを出典として説明を共有する。
  // 本文が銘柄名のカタカナ表記のみの銘柄は未記載。
  'bang-bang:biscuits':
    '有名ビスケットを再現したという焼き菓子系のフレーバー。甘さ、粉っぽさ、ビスケットらしい風味を併せ持つとされる。',
  'bang-bang:blue guava':
    '甘みを備えたブルーグァバのフレーバー。グァバとしては珍しく甘さが乗るタイプで、販売元の説明では万人受けしやすい味わいとされる。',
  'bang-bang:cinnamon gum':
    'シナモン風味のガム系フレーバー。単品でも十分に成立し、ミックスでは単純にシナモンとして使うこともできる。以前から知られた銘柄とされる。',
  'bang-bang:double apple':
    '二種のリンゴを合わせたダブルアップル。えぐみが出にくく甘さがあり、吸いやすい仕上がりとされる。',
  'bang-bang:gum':
    'キシリトールガム系のフレーバーで、爽快感の奥に甘みも感じられる。ミントやアイス以外で清涼感を出したいときの選択肢で、ミックスにも使いやすいとされる。',
  'bang-bang:ice green apple':
    'グリーンアップルにアイスを効かせたフレーバー。火入れの加減次第で甘いグリーンアップルにも、さっぱりとしたグリーンアップルにも振れるとされる。',
  'bang-bang:ice mint':
    '清涼感がありながら、ミント自体の旨味と甘味もしっかり感じられるアイスミント。強めのミントを求める場合の選択肢とされる。',
  'bang-bang:ice plum':
    'プラムの果実味を主体としたフレーバー。名称にアイスと付くが、販売元の説明では清涼感はほとんど無いとされる。',
  'bang-bang:love':
    '中東で定番とされるLove系のミックスフレーバー。あらかじめ複数の味が混ぜ合わされており、単体でも組み合わせずに楽しめる。',
  'bang-bang:mestika gum':
    '木の樹液を乾燥させたマスティック (ミスティカ) を写したガム系フレーバー。販売元の説明では、日本でミントガムを口直しに噛むように、中東ではこのマスティックが普段から噛まれるとされる。',
  'bang-bang:milk':
    '冷たい牛乳を思わせるミルクフレーバーで、甘さはほどよい水準に抑えられている。',
  'bang-bang:mint':
    '清涼感と甘みを両立させたミント。すっきりした冷たさの中に甘さが残る、ミント好き向けの一本とされる。',
  'bang-bang:pomegranate':
    'ザクロの果実味を前面に出したフレーバー。販売元の説明では、小豆を思わせるニュアンスが感じられる温度帯が理想とされる。',
  'bang-bang:red power':
    'エナジードリンク系のフレーバー。販売元の説明では、レッドブルの味わいを再現したものとされる。',
  'bang-bang:vanilla':
    'バニラのフレーバー。販売元の説明では、茶色い濃厚さとシガーのような香ばしさを備え、ハーゲンダッツのバニラアイスに例えられる味わいとされる。',
  'bang-bang:watermelon':
    'スイカのフレーバーで、瓜っぽさは控えめ。甘み主体で吸いやすい仕上がりとされる。',
  'bangbang:blue guava':
    '甘みも感じられる珍しいグァバのフレーバー。ブランドの代名詞とも言える一作とされ、万人受けする味わいと説明される。',
  'bangbang:double apple':
    '正統派のダブルアップル。えぐみが出にくく、甘さがあって吸いやすい仕上がりとされる。',
  'bangbang:gum':
    'キシリトールガムを思わせるガムのフレーバー。爽快感が高く奥に甘みも感じられ、ミントやアイス以外の清涼系としてミックスにも使いやすいとされる。',
  'bangbang:mint':
    '清涼感と甘みを両立させたミント。すっきりした冷たさの中に甘さが残る、ミント好き向けの一本とされる。',
  // Tokyo Shisha — 販売元 tokyoshisha.com の商品説明を要約 (2026-09 時点)。
  // Gold Line は Azure Gold Line と同一で、商品ページにもパッケージ切り替えのみで
  // 着香の内容は変わらない旨が明記されている銘柄がある。
  // 販売コピーの煽り・筆者の体験談は落とし、味の構成・開発経緯・推奨ミックスなど
  // 事実部分のみを要約している。商品ページが味に触れていない銘柄は未記載。
  'tokyo-shisha:gold line apple cider':
    'シナモンやジンジャーのスパイスを効かせたアップルサイダー系のフレーバー。りんごの果実味に温かみのあるスパイス感が重なる構成で、販売元はみずみずしい甘さの豊かさを楽しむ一本と説明している。',
  'tokyo-shisha:gold line barista s choice':
    '独自にローストしたコーヒー豆をブレンドした香りが主体のコーヒー系フレーバー。焙煎香を中心に据えた構成で、販売元は朝に一杯のコーヒーを飲むような味わいと説明している。',
  'tokyo-shisha:gold line bermuda mint':
    'ミントの甘みと清涼感を軸にした、複数のミント系を組み合わせたブレンド。煙当たりは比較的マイルドとされる一方、販売元はライン中で最も強いミントと説明しており、ミント好きに向けた一本となっている。',
  'tokyo-shisha:gold line berrymania':
    'ラズベリーを主体にした濃厚なベリー系フレーバー。輪郭のはっきりした濃いラズベリー感が出るため、ミックスでは3〜5割程度の配合でも味が立つとされる。グレープ、ブルーベリーミント、ローズ系などとの組み合わせが挙げられている。',
  'tokyo-shisha:gold line california blue':
    'ブルーベリーとミントを合わせた爽やかなフルーツミント。ベリーの甘さに涼感が重なるシンプルな構成で、日本ではスミレと呼ばれることもあるとされる。グレープやリモンチェッロ、パッションフルーツ、ライチなどとのミックスが挙げられている。',
  'tokyo-shisha:gold line candy':
    'ガムボールのような駄菓子系キャンディの甘さを再現したフレーバー。パッケージはAZURE Gold LineからTokyo Shisha Gold Lineへ順次切り替わるが、着香の内容に変更はないと販売元は説明している。',
  'tokyo-shisha:gold line carolina peach':
    '複数のピーチ系フレーバーを組み合わせた桃主体のブレンド。単一の桃香ではなく重ねた果実感で厚みを出す構成で、販売元は桃の産地として知られる街にちなんだみずみずしい味わいと説明している。',
  'tokyo-shisha:gold line chai masala':
    'スパイスの効いたチャイを軸に、癖のある中国茶やお香を思わせる香りが乗る独特なフレーバー。甘い菓子系よりもスパイス寄りで、好みが分かれるとされる。カシミアやアールグレー、チョコレートケーキなど茶・パン系とのミックスが挙げられている。',
  'tokyo-shisha:gold line chocolate cake':
    'ブラウニーを思わせる焼き菓子系のチョコレートケーキフレーバー。カカオの甘さが前に出るタイプで、販売元はココナッツを3割ほど足すとチョコ感が強まると紹介している。バニラやビスケット、シナモンクッキー、ベリー系とのミックスも挙げられている。',
  'tokyo-shisha:gold line cocomania':
    'ベリーミックスにココナッツの香りを効かせたトロピカル寄りのブレンド。ベリーの甘酸っぱさが軸となり、そこにココナッツが重なる構成。AZURE Gold LineパッケージからTokyo Shisha Gold Lineパッケージへ変更されたが、着香の内容は変わらないとされる。',
  'tokyo-shisha:gold line cool cucumber':
    'みずみずしいキューカンバーの風味に、強い清涼感が重なる一本。ほのかにメロンの皮のようなニュアンスが加わり、味全体に奥行きを与えるとされる。軽やかなウリの香りとゼスティな冷涼感の対比が輪郭になっている。',
  'tokyo-shisha:gold line copacabana':
    'フレッシュなウォーターメロンにミントを合わせた、スイカミント系のフレーバー。ブラジル・リオデジャネイロのビーチリゾート名を冠する。販売元は、日本では目立たないものの海外では各社が手掛ける人気のミックスだと説明している。',
  'tokyo-shisha:gold line cosmos':
    'みずみずしいグレープフルーツに、フレッシュなラズベリーを重ねた柑橘とベリーの二層構成。販売元は、爽やかなグレープフルーツとナチュラルなラズベリーのブレンドだと説明している。',
  'tokyo-shisha:gold line cucumelon':
    'キュウリとスイカを掛け合わせたような、青さと甘さが同居するウリ系の風味。メキシコでよく知られる小さなウリ、キューカメロン(マイクロキューリ)がモデルとされる。販売元はクールキューカンバーからミントを抜いてスイカの甘みを足した味わいと説明しており、青い香りが得意な人向けの変わり種。',
  'tokyo-shisha:gold line d cherry':
    '赤黒く色づいたダークチェリーの、ジャムのように濃厚な甘さが軸のフレーバー。チェリーパイに乗る濃いチェリージャムのような味わいとされる。販売元はTangiersのダークチェリーを参考に開発したと説明している。',
  'tokyo-shisha:gold line down under':
    'キウイ5・ブルーベリー3・アイス2の比率で組まれた、キウイブルーベリーアイス。Azureのオーストラリア法人が開発した現地限定フレーバーで、交渉を経て日本でも取り扱われるようになったという。オーストラリアで定番のキウイ×ブルーベリー×ミントのミックスを、最初から一つにまとめた構成とされる。',
  'tokyo-shisha:gold line dubai apple':
    'Azure版のダブルアップルで、リコリスとアニスを効かせた一般的なダブルアップルより、フルーティで吸いやすい方向に振られている。既存の定番に似せるのではなくオリジナルのダブルアップルを作ることがテーマだとされる。エスキモーコーラやウィンターレモン、カルダモンなどとのミックスが推奨されている。',
  'tokyo-shisha:gold line grapefruit':
    'グレープフルーツ単体で組まれた柑橘フレーバー。販売元は、既存のグレープフルーツ系に決定版が少ないという問題意識から、作りやすさと味持ちの良さをテーマにAzureで開発したと説明している。',
  'tokyo-shisha:gold line green tea':
    '抹茶フラペチーノをイメージして作られたグリーンティーフレーバーで、日本限定として展開される。黒糖やバニラビーン、チョコレートケーキ、カフェモカ、ミルク、バニラなどとのミックスが推奨されている。',
  'tokyo-shisha:gold line grow a pear':
    '木から落ちたての実をそのままかじるような、果汁感のあるみずみずしい洋梨の風味を掲げたフレーバー。販売元の説明も、熟した洋梨そのものの甘さと瑞々しさという一点に絞られている。',
  'tokyo-shisha:gold line guavi':
    'グアバの濃厚な甘みをベースに、キウイの鋭い酸味とライムの苦味を伴う酸味が時間差で重なる構成。吸い始めはトロピカルに甘く、吐き終わりはドライでビターへ移行するとされる。開発ではTart Edgeと呼ぶ酸味のキレを軸に未熟な果実のような青さを残したとされ、パン系とのミックスベースにも向く。',
  'tokyo-shisha:gold line ice pear':
    '甘みの強い西洋梨を思わせるジューシーな洋梨の香りが主体で、そこにアイスの清涼感を重ねた構成。販売元は、アイスを合わせることで吸いやすく飽きが来にくいよう工夫したと説明している。AZUREがフルーツ系に力を入れて作るラインの一つとされる。',
  'tokyo-shisha:gold line jasmine':
    '淹れたてのジャスミン茶の湯気を思わせる香りで、茶葉の渋みがベースにあり、吐いたあとに上品なホワイトフローラルが鼻に抜ける。甘さは控えめで、花の香りの再現ではなくお茶を飲む体験の再現を狙ったと販売元は説明している。レモンや洋梨と合わせるミックスが薦められている。',
  'tokyo-shisha:gold line jungle juice':
    'ねっとりとした完熟マンゴーの甘みと、パイナップルの弾けるようなジューシーさが前に出るトロピカル系。AZUREが得意とするガムミントが後味を引き締め、甘いわりに吸い疲れしにくいバランスとされる。販売元はやや強めの火力で炊いてマンゴーの甘さを引き出す使い方を薦めている。',
  'tokyo-shisha:gold line kokutou':
    '黒糖の甘さを主軸にした日本限定フレーバーの第二弾で、2022年にAZUREの工場で同社代表・調合師とともに作られたと販売元は説明している (第一弾はグリーンティー)。ミックスでは黒糖を70〜80%と多めに入れ、グリーンティーやバニラビーン、ミルク、アールグレーなどと合わせる使い方が薦められている。',
  'tokyo-shisha:gold line lemon muffin':
    'お菓子的なレモンの香りだけでなく、マフィンの小麦粉感まで出るレモンケーキ系のフレーバー。販売元はバニラやミルクを10%、アラスカンアイスを25%足すと再現度が上がるとしている。チョコレートケーキやココナッツ、キャラメルなどとのミックスも紹介されている。',
  'tokyo-shisha:gold line lemongrass':
    'フレッシュなシトラスに、レモングラス本来のナチュラルな風味を合わせたハーブ寄りの柑橘系フレーバー。販売元は、ゆったりとリラックスして楽しめる煙になると説明している。',
  'tokyo-shisha:gold line lime':
    'ジューシーな完熟ライムを思わせる、爽やかで軽い甘さのあるシトラス系フレーバー。酸味と苦味のバランスが取れており、単品でもミックスでも使い勝手がよいと販売元は説明している。',
  'tokyo-shisha:gold line lime cola':
    'コーラにライムを合わせた柑橘入りのコーラ系フレーバーで、店舗でよく注文されていた2つのミックスを1フレーバーにまとめた製品。販売元は単に混ぜたのではなく比率を詰めてバランスを取ったと説明しており、2023年にAZUREの工場での試吸を経て販売が決まったとされる。',
  'tokyo-shisha:gold line limoncello':
    'イタリアの伝統的なレモンリキュール、リモンチェッロをモチーフにした、はっきりした酸味の出るレモン系フレーバー。酸味好き向けとされ、販売元はバミューダミントと合わせるレモンミントを薦めている。メキシコーラやオレンジ、アールグレー、ダブルアップルなど幅広いミックスも紹介されている。',
  'tokyo-shisha:gold line lychee':
    'ソルティーライチを思わせる味と紹介されるライチ系フレーバーで、Tokyo Shishaでは創業の2019年から定番人気の一本とされる。製造元AZUREが世界的に知られるきっかけになった製品だと説明されている。パイナップルやバミューダミント、ベリー系、グレープフルーツなどとのミックスが薦められている。',
  'tokyo-shisha:gold line mango cheesecake':
    '角切りマンゴーをのせたチーズケーキをイメージしたデザート系フレーバー。チーズケーキの風味豊かな甘さに、マンゴーのフルーティーさを重ねた構成だと販売元は説明している。',
  'tokyo-shisha:gold line melonmania':
    '縁日のかき氷を思わせるメロンシロップの甘い香りが前面に出るメロンフレーバー。複数のメロン系香料をブレンドして甘さのある煙に仕上げたと販売元は説明しており、一般的なメロンとは少し異なる風味を狙ったものとされる。',
  'tokyo-shisha:gold line mexicola':
    'メキシコの瓶入りコーラから着想したとされるコーラ系フレーバー。甘味を感じさせつつも後味はすっきりと爽やかで、重くなりすぎないコーラとして構成されている。既存のコーラとは別解釈の一本という位置づけで紹介されている。',
  'tokyo-shisha:gold line napa grape':
    '白ぶどうを軸にした爽やかなグレープフレーバー。ワインを思わせる上品で豊かな香りが乗り、熟したぶどうの甘さも感じられると販売元は説明している。カリフォルニアのぶどう産地で造られるワインをイメージした一本とされる。',
  'tokyo-shisha:gold line new grape mint':
    '爽やかな甘さのグレープに、強すぎないミントを合わせたフレーバー。清涼感はみずみずしいフレッシュさを添える程度に抑えられ、吸いやすさを重視した構成とされる。白ワイン風味の同社Napa Grapeとは対になるグレープ系。',
  'tokyo-shisha:gold line orange crush':
    '透明感のあるみずみずしいオレンジが主体で、同社のライチに近い軽やかな出方をするフレーバー。オレンジソーダ系の味を手本に、シンプルなフルーツの決定版として2023年にAZUREの工場で作られたとされる。ダークリーフのため葉の強さに慣れた人向け。',
  'tokyo-shisha:gold line papaya':
    '甘くユニークな南国フルーツ、パパイヤの香りを主体にしたトロピカル系フレーバー。味の系統としてはマンゴーやマンゴスチン、パッションフルーツなど同社の南国フルーツ系に近く、それらを好む人に向くと販売元は説明している。',
  'tokyo-shisha:gold line passion fruit':
    '甘さとさっぱりした酸味が同居する、常夏系のパッションフルーツフレーバー。単体でも成立する一方、マンゴーやグァバ、パインなど他のトロピカル系と合わせても馴染みやすく、ミックス用途にも使いやすいと販売元は説明している。',
  'tokyo-shisha:gold line pep cream':
    'ペパーミントを土台に、優しいバニラの甘さが顔を出すクリーム系のミントフレーバー。キャンディケインをミルクシェイクに溶かしたような滑らかな甘さとされ、ミックスの土台にも向く構成だと説明されている。',
  'tokyo-shisha:gold line pina colada':
    'パイナップルとココナッツミルクを合わせたカクテル、ピニャコラーダをイメージしたトロピカル系フレーバー。販売元はミックス先としてアラスカンアイスを挙げており、2020年の売上上位に入る定番の一つとして扱われている。',
  'tokyo-shisha:gold line pineapple express':
    '透明感のあるみずみずしいパイナップルが主体のフレーバー。AZUREブラックラインのパイナップルを手本に、シンプルなフルーツの決定版として2023年にAZUREの工場で作られたとされる。生のパインに近い刺激のある香りが出るという。',
  'tokyo-shisha:gold line pinky':
    'ピンクグレープフルーツとストロベリーを軸に、ラズベリーを少し効かせたベリーと柑橘のミックス系フレーバー。MustHave社の「ピンクマン」を気に入ったAZURE代表が、同系統を目指して作ったものだと販売元は説明している。',
  'tokyo-shisha:gold line pomegranate':
    '果実感を重視したザクロのフレーバーで、シロップ的な甘さではなく果実そのものの味を狙ったと販売元は説明している。口当たりは滑らかでフルーティーな方向とされる。',
  'tokyo-shisha:gold line queen of fruits':
    'マンゴスチンをテーマにした、トロピカルフルーツの甘さと優しい透明感を併せ持つフレーバー。販売元はHookahHookah社のMangosteenを現代に再現したものと説明し、AZUREのライチ、ロイヤルマンゴー、トロピカルパラダイス、パッションフルーツを好む人に向くとしている。',
  'tokyo-shisha:gold line raspberry vanilla':
    '濃厚なラズベリーにバニラビーンズの甘い香りが重なるベリー系フレーバー。販売元はAZUREのロイヤルラズベリー70%にバニラビーン30%を合わせたようなバランスのミックスだと説明している。',
  'tokyo-shisha:gold line rio mint':
    '突き抜けるような爽快感と、辛みの立つミントが主体のミント単体フレーバー。販売元は甘さを伴う強めのペパーミントと説明しており、清涼感を求める場面や他フレーバーの底上げに向く方向性とされる。',
  'tokyo-shisha:gold line root beer':
    'ウィンターグリーンの清涼感と甘いバニラのニュアンスを併せ持つ、アメリカンソーダを再現したルートビアフレーバー。販売元は再現度の高さを特徴として挙げている。',
  'tokyo-shisha:gold line royal mango':
    '木から採れたてのような完熟マンゴーの甘さを素直に出したマンゴーフレーバー。販売元は熟した果実の甘さをそのまま表現した味と説明している。',
  'tokyo-shisha:gold line royal queen':
    '紅茶に柑橘を合わせた、ナチュラルな味わいのティー系フレーバー。販売元は英国の紅茶を思わせる自然な仕上がりだと説明している。',
  'tokyo-shisha:gold line royal raspberry':
    'ナチュラルなラズベリーの甘酸っぱさを前面に出したベリー系フレーバー。販売元は上品さと主張を併せ持つ味わいだと説明している。',
  'tokyo-shisha:gold line solana beach':
    'かき氷のメロンシロップを思わせる甘いメロン系の味が主体のミックスフレーバー。販売元は同社のHokkaido MelonやMelonmaniaに近い方向で、TangiersのForeplay on the Peach (メロン系×ピーチ系) をイメージして作られたと説明している。',
  'tokyo-shisha:gold line sour':
    'パインやグレープフルーツ、レモンを思わせる柑橘系のさっぱりとした酸味が主体のフレーバー。販売元はエジプシャンボウルで組むと酸味がより出るとし、メインのフルーツフレーバーに30〜40%足すミックスを薦めている。',
  'tokyo-shisha:gold line spiced berry':
    '熟したベリーの自然な甘さに、シナモンやアニスに近いスパイスのアクセントを効かせたフレーバー。販売元はスパイスが苦手な人でも吸いやすいまろやかなテイストだと説明している。',
  'tokyo-shisha:gold line strawberry guava':
    'ストロベリーが主体で、グァバの風味はほとんど感じられないと販売元は説明している。そのぶんクセの少ないシンプルなイチゴとして使いやすく、パッションフルーツやライチ、ブルーベリー、バニラ、ミント系クリームなどとのミックスが推奨されている。',
  'tokyo-shisha:gold line strawberry passion':
    'ストロベリーにパッションフルーツを合わせた、スッキリとしたフルーツミックス。イチゴの果実感とパッションフルーツの爽やかさのバランスが取られた構成とされ、同社のストロベリー系ブレンドのひとつとして位置づけられている。',
  'tokyo-shisha:gold line strong lychee':
    '濃厚なライチを前面に出したフレーバーで、AZUREの定番ライチをより香り豊かに濃く仕上げた2024年版と説明されている。盛る量やボウルによって味が薄く感じられるという声を受けた改良で、条件を選ばず濃さが出るよう作られたとされる。',
  'tokyo-shisha:gold line twisted teabag':
    'しっかりした紅茶のコクに、明るい柑橘の香りを重ねたスイートレモンティー系のフレーバー。甘すぎない上品な仕上がりとされ、紅茶好きに向けて紅茶とシトラスのバランスを取ったブレンドだと説明されている。',
  'tokyo-shisha:gold line viva la horchata':
    'ライスの風味にシナモンを組み合わせた、メキシコの飲み物オルチャータをイメージしたフレーバー。米の穏やかな味わいにシナモンのスパイス感が重なる構成で、販売元は本場のオルチャータを飲んでいるような味わいと説明している。',
  'tokyo-shisha:gold line wasabi':
    'ポテトチップスのワサビ味に近い、穏やかなワサビ風味のフレーバー。鼻に抜ける強い辛さは出ていないと販売元自身が説明しており、日本限定フレーバーの第三弾として試験的・限定的に発売された。ミントやケインミント、カルダモン、グレナディンとのミックスが推奨されている。',
  'tokyo-shisha:gold line watermelon':
    '甘くさっぱりとしたスイカのフレーバー。スイカバーを思わせる瑞々しい甘さが軸で、重さの少ないジューシーな果実感が続く。販売元は夏の終わりの集まりに合わせやすいフレーバーとして紹介している。',
  'tokyo-shisha:gold line white gummi bear':
    'パイナップルをメインに据えたフルーツミックスグミ系のフレーバー。トロピカルなニュアンスを効かせた甘いフルーツの香りが中心で、ホワイトグミベアを思わせる味わいだと説明されている。',
  'tokyo-shisha:gold line winter berries':
    '甘く穏やかなベリーの風味に、優しい清涼感を重ねたフレーバー。冷涼感は強すぎず、ベリーの甘さとのバランスを取った構成とされ、販売元は冬の冷たい風のようなクーリングにベリーが乗ると説明している。',
  'tokyo-shisha:gold line winter rose':
    'ミントの冷涼感に、ローズの個性的なフローラルノートを合わせたフレーバー。清涼感が土台にあり、そこに花の香りが重なる構成で、販売元は華やかな場面に向くブレンドと説明している。',
  // Debaj — 日本の販売元/卸 (tokyoshisha.com / シーシャ卸.com) の商品説明を要約 (2026-09 時点)。
  // 財務省公告には同一銘柄が「<名前>」と「<名前> Flavor」の 2 通りで登録されている
  // ものがあり、その場合は同じ商品ページを出典として同じ説明を共有する。
  // 在庫案内・アウトレット注記・販促文言は落とし、味の構成のみを要約している。
  'debaj:banana cake':
    'バナナの豊かな甘みに、バターを使ったケーキ生地のような優しい味わいが重なるスイーツ系フレーバー。追いバナナや好みのフルーツを足して、目指すスイーツの方向に寄せる使い方が向く。',
  'debaj:blueberry':
    'ブルーベリーガムを思わせる、王道のブルーベリー単体フレーバー。吸い始めにさっぱりとした酸味が立ち、それがすぐ引いてしつこくない甘さが残る。販売元の説明ではAl Fakherのブルーベリーより爽やかで作りやすく、他のフルーツとのミックスにも合うとされる。',
  'debaj:bounty flavor':
    'チョコレートとココナッツを合わせた甘いミックスフレーバー。販売元の説明では味は重めで、吸ったときの喉へのキックが強く、ダークリーフの重さを好む人向けとされる。熱管理に不安があればファンネルボウル、慣れていればエジプシャンボウルが薦められている。',
  'debaj:brazilliana flavor':
    '柑橘系の清涼感に、ウリ系のさっぱりとした酸味を重ねたミックスフレーバー。いつものさっぱり系ミックスに変化を付けたいときに向く。',
  'debaj:cappuccino':
    '吸ったときの重さは抑えめで、自然な質感の濃厚なカプチーノ香を楽しめるフレーバー。',
  'debaj:cardamon':
    'カレーやコーヒー、紅茶にも使われるカルダモンの、癖の強い香辛料香が前面に出るスパイス系フレーバー。ティー系やコーヒー系に混ぜて香りに奥行きを足したり、柑橘系フルーツのアクセントに使う用途が挙げられている。販売元の説明ではミックス時に香りが際立ちやすいとされる。',
  'debaj:cardamon coffee':
    'ほのかに香るカルダモンに、ビターなコーヒーを合わせたフレーバー。そのままでも成立する組み合わせで、好みのフレーバーを重ねるミックスのベースにも向く。',
  'debaj:cardamon milk':
    'カルダモンのスパイス感に、シルキーでマイルドなミルクを合わせたフレーバー。お菓子系フレーバーにアクセントを加える使い方も薦められている。',
  'debaj:cherry':
    '甘酸っぱさの後に、杏仁豆腐のような滑らかさが口に残るチェリー。販売元の説明では単体よりも他のフルーツとのミックスに向くとされる。',
  'debaj:chocolate':
    '生のチョコレートを食べているような再現度のチョコレートフレーバー。芳醇で甘い香りが立つ。',
  'debaj:cinnamon':
    '主張が強すぎず、飽きのこないスパイス香を楽しめるシナモン。飲食物にも広く使われる香りのため、ミックスの相手は好みに合わせて選びやすい。',
  'debaj:citrus':
    '落ち着いた柑橘香を持つ、バランスの取れた柑橘系ミックス。主張が強すぎないため、他の柑橘フレーバーに重ねて全体をまとめる役として使いやすいとされる。',
  'debaj:coffee milk':
    '深煎りで淹れたコーヒーのような香りに、ミルクを合わせた濃厚なコーヒー系フレーバー。ビターさとミルキーな甘さが同居した味わいを楽しめる。',
  'debaj:cola flavor':
    '甘さのしっかりしたコーラの味わいが楽しめるフレーバー。販売元の説明では、清涼感やフルーツ、スパイスを足してクラフトコーラ風に組み立てる使い方が向くとされる。',
  'debaj:guava':
    'ウリのような瓜系の風味が強めに出るグァバ。酸味とジューシーさもあり、甘い系・さっぱり系どちらの組み合わせにも合わせやすいとされる。',
  'debaj:guava flavor':
    'ウリのような瓜系の風味が強めに出るグァバ。酸味とジューシーさもあり、甘い系・さっぱり系どちらの組み合わせにも合わせやすいとされる。',
  'debaj:ice black grape flavor':
    '飲みごたえのある濃厚なグレープジュースを思わせる味わいのグレープフレーバー。ミントの清涼感を合わせて吸いやすく仕上げられている。',
  'debaj:ice spicy cola':
    'コーラにスパイスと清涼感を加えた、クラフトコーラのような味わい。構成はシンプルで、さまざまなフレーバーと組み合わせやすいとされる。',
  'debaj:ice spicy cola flavor':
    'コーラにスパイスと清涼感を加えた、クラフトコーラのような味わい。構成はシンプルで、さまざまなフレーバーと組み合わせやすいとされる。',
  'debaj:kiwi':
    '酸味の中に甘さがしっかりと詰まったキウイ。甘い系にもさっぱり系にも合わせられる万能さがあるとされる。',
  'debaj:lemon':
    'ちょうど良い甘さと酸味が同居するレモン。香りも良く、さまざまなフレーバーへのミックス用途に使いやすいとされる。',
  'debaj:melon':
    'メロンの一番甘い部分を思わせる、日本人好みの甘さに寄せたメロンフレーバー。熱が入ると少し酸味も出るとされ、他のメロンやフルーツ系と重ねて甘さを足す使い方にも向く。',
  'debaj:milk':
    '濃厚なミルクの甘みが前に出るミルクフレーバー。販売元の説明ではクセがなく味も立ちやすいとされる。',
  'debaj:milk flavor':
    '濃厚なミルクの甘みが前に出るミルクフレーバー。販売元の説明ではクセがなく味も立ちやすいとされる。',
  'debaj:mint flavor':
    '同ブランドのストロングミントより穏やかな清涼感のミント。販売元の説明ではAl Fakherのミントよりスペアミント感が加わった味とされ、幅広いフレーバーと合わせやすい万能タイプ。',
  'debaj:orange':
    '日本の蜜柑のような、優しい風味のオレンジフレーバー。販売元の説明ではファンネルボウルとの相性が良いとされる。',
  'debaj:peach cream':
    '熟れた桃にふわふわの生クリームを添えたデザートのような、上品な甘みのピーチクリームフレーバー。',
  'debaj:power passion':
    '青臭さがほとんどない、フレッシュなパッションフルーツ。酸味と甘いフルーツ感のバランスが取れており、さっぱりしたフルーツ系を好む人向けとされる。',
  'debaj:raspberry flavor':
    '甘くて濃厚なラズベリーフレーバー。はっきりした甘味と酸味があって味の輪郭が明確で、ミックスでの汎用性も高いとされる。',
  'debaj:sea mint':
    '透明感のあるミントフレーバー。優しい歯磨き粉のような印象で、ミント本来の甘みも感じられる。',
  'debaj:sea mint flavor':
    '透明感のあるミントフレーバー。優しい歯磨き粉のような印象で、ミント本来の甘みも感じられる。',
  'debaj:strawberry':
    '甘さは程よく、ストロベリーらしい酸味もほんのり感じられるフレーバー。販売元の説明ではお菓子系フレーバーとのミックスとの相性が良いとされる。',
  'debaj:strawberry cake':
    '熟したストロベリーに、クリームの甘さとケーキ生地の風味を重ねたスイーツ系フレーバー。ストロベリーの酸味が加わることで甘さが単調になりにくく、飽きの来ない味わいに仕上がっているとされる。',
  'debaj:strong mint':
    '食用ミントを思わせるドライな風味を持つストロングミント。販売元の説明では、同じ強ミント系でも他銘柄とは異なる方向性の味わいとされる。',
  'debaj:two apple mint flavor':
    'クラシックなリコリスとアニスの味わいが軸のダブルアップルミント。気圧の変化や急激な温度変化により、多少の液漏れが生じる場合があるとされる。',
  'debaj:zafran pan flavor':
    'サフランとインドの噛みタバコをミックスさせたような、フローラル寄りのパンラズナ系フレーバー。販売元の説明では、すっきりと吸いやすい味わいとされる。',
  // JiBiAR — 日本の卸 (シーシャ卸.com) の商品説明を要約 (2026-09 時点)。
  // 販促文言は落とし、味の構成とミックス適性のみを要約している。
  // 商品ページが味に触れていない銘柄は未記載。
  'jibiar:almond tofu':
    '杏仁豆腐を再現したスイーツ系のフレーバー。販売元の説明では再現度の高い味わいとされ、お菓子・スイーツ系が好みの人に向くとされる。',
  'jibiar:baked peach':
    '名前の通り甘さが凝縮したジューシーなピーチ。単体でも成立するが、他のフルーツとミックスするとまとまりが出るとされる。',
  'jibiar:banana':
    '甘さとジューシーさを備えたバナナで、販売元の説明では再現度が高いとされる。フルーツと合わせてトロピカルにする使い方も、お菓子系フレーバーに重ねる使い方も向く。',
  'jibiar:biscuit':
    'お菓子系にありがちな甘さの強い方向ではなく、落ち着いた上品なビスケットの味わい。',
  'jibiar:black grape':
    'グレープのジューシーな甘さがわかりやすく出るフレーバー。甘い方向にもさっぱりした方向にも合わせられ、ミックスの汎用性が高い。',
  'jibiar:blue mist':
    'ブルーベリーミント系のミックスで、ブルーベリーは柔らかめの出方。ブルーベリーを重ねたり、他のフルーツと合わせる使い方が向く。',
  'jibiar:blue orange':
    'ブルーベリーとオレンジのミックスフレーバー。吸い始めはアイス感があるが、すぐに落ち着くため味の変化も楽しめる。',
  'jibiar:blueberry':
    '熟す前のブルーベリーを思わせる、さっぱりとした味わい。',
  'jibiar:chai lemon':
    '茶葉感が前に出るティー系のフレーバー。チャイというよりは、レモンティーに近い方向の味わい。',
  'jibiar:choco ice':
    'アイス感の主張は強くなく、チョコバニラの味わいが中心。チョコのビター感は控えめで、甘さが立つのが特徴。',
  'jibiar:cigar':
    '甘い葉巻を思わせるフレーバー。少量加えるだけで落ち着いた味わいになり、販売元はシーシャのボトルにダークラムを入れる使い方も勧めている。',
  'jibiar:cinnamon gum':
    'シナモンの香りにガムのような爽やかさを合わせたフレーバー。販売元の説明では、他のJiBiARフレーバーに少量加えるだけでも雰囲気を出せるとされる。',
  'jibiar:dejavu':
    'スイカ、メロン、バニラ、ミントを組み合わせた甘くすっきりとした構成。単体でも吸い進めるうちに味の変化が感じられるとされる。',
  'jibiar:golden rose':
    '柔らかなローズが主体で、レモンのような爽やかさもわずかに感じられる。販売元の説明では他社のローズより穏やかな出方で、ローズ系を初めて試す人にも向くとされる。',
  'jibiar:happy mango':
    'ほんのりとしたアイス感を伴うマンゴーのフレーバー。販売元の説明では日本人の好みに合う味わいに仕上げられているとされる。',
  'jibiar:honey':
    '蜂蜜そのものを思わせる甘い味わいのフレーバー。味の持ちがよく、少量を加えるだけでも楽しめるとされる。',
  'jibiar:ice':
    '甘さを伴う柔らかな清涼感が特徴のフレーバー。販売元の説明では他社のアイスに比べて当たりが穏やかとされる。',
  'jibiar:ice bonbon':
    '複数の味を組み合わせたミックス系で、パイナップルなどの甘さとパッションフルーツの酸味が感じられる。ほんのりとしたアイス感も加わる。',
  'jibiar:ice cola':
    'コーラにアイスを合わせ、両者のバランスをとったフレーバー。単体でもミックスでも使いやすいとされる。',
  'jibiar:ice green apple':
    '爽やかなグリーンアップルに適度な清涼感を合わせたフレーバー。販売元の説明では単体でも成立する構成とされる。',
  'jibiar:lemon':
    'ほんのりとした甘さとティー感を伴う穏やかなレモン。ミックスに使うと爽やかさが出て、ティー系と合わせてフルーツティー風に、他のフルーツと合わせてバランス調整にも使えるとされる。',
  'jibiar:lemon cake':
    'アイスも配合されるが清涼感は吸い始めが中心で、その後はレモンケーキの風味が持続する。しつこさを抑えた甘さの構成。',
  'jibiar:milk':
    '柔らかい味わいのミルクテイスト。単体で吸うよりも、他のフレーバーへアクセントとして少量加えるミックス向きとされる。',
  'jibiar:mint':
    '程よいミント感で、軽くさっぱりさせたいときに向くフレーバー。清涼感は強すぎず、爽やかなフルーツ系と合わせる使い方が挙げられている。',
  'jibiar:mint gold':
    'JiBiARのゴールドシリーズのミント。キリッとした清涼感が前に出る、爽やかな味わいとされる。',
  'jibiar:pistachio breeze':
    '安定したピスタチオの風味が長く続くフレーバー。豆らしい香ばしさがあり、甘さはくどくない方向にまとめられている。',
  'jibiar:power drink':
    'エナジードリンクを模したフレーバー。販売元の説明では有名エナジードリンクへの再現度が高いとされ、リフレッシュしたいときに向く。',
  'jibiar:strawberry':
    '甘めのストロベリーで、販売元の説明では再現度が高いとされる。フルーツ系のミックスはもちろん、お菓子系のミックスにも使える。',
  'jibiar:taiga':
    '針葉樹を思わせる森林系のフレーバー。さっぱりとした味わいで、気分をリフレッシュしたいときに向くとされる。',
  'jibiar:tiramisu':
    '吸い始めに少しレモン感があり、落ち着いてくると優しいティラミスの味わいへ変わる。',
  'jibiar:white chocolate':
    '序盤に軽いアイス感があり、それがすぐ引いた後はホワイトチョコの味わいが続く。販売元の説明では再現度が高いとされる。',
  'jibiar:yoghurt':
    '酸味と甘さのバランスがとれたヨーグルト系フレーバー。ベリー系を合わせてアサイーボウル風にするなど、好みのフルーツでアレンジする使い方が挙げられている。',
  // Social Smoke — 日本の販売元/卸 (シーシャ卸.com / NEWEMO SHISHA) の商品説明を要約 (2026-09 時点)。
  // 財務省公告には同一銘柄が「<名前>」と「<名前> 50g Tin Social Smoke Tobacco」の
  // 2 通りで登録されているため、両キーが同じ商品ページを出典として説明を共有する。
  'social-smoke:cali peach':
    'なめらかで爽やかな、ピーチキャンディのような味わい。',
  'social-smoke:chai latte':
    'シナモンが深く香るチャイラテのフレーバー。クローブやカルダモンといったチャイ特有のスパイスの奥行きに、ベースの紅茶風味が重なる構成。',
  'social-smoke:cigar':
    '天然たばこ葉のなめらかで深みのある香ばしさを表現したフレーバー。販売元の説明では、本格的なタバコ・葉巻の風味を好む人向けとされる。',
  'social-smoke:cigar 50g tin social smoke tobacco':
    '天然たばこ葉のなめらかで深みのある香ばしい味わいのフレーバー。販売元の説明では、本格的な葉巻・タバコ系の風味を求める向きに合う構成とされる。',
  'social-smoke:cinnamint':
    '爽やかなミントとホットシナモンを合わせたフレーバー。清涼感とスパイスの温かみが同居し、単品でもミックスの一角としても使いやすい構成。',
  'social-smoke:cinnamon roll':
    'シナモンロールの甘さと香りに加え、パン生地の小麦感まで感じられる味わい。',
  'social-smoke:citrus chill':
    '柑橘類のフレッシュな香りが立つ、すっきりとした味わい。メンソール感がしっかり効いており、清涼香の強い仕上がりとされる。',
  'social-smoke:dulce de leche':
    'ラテンアメリカの伝統的な糖菓ドゥルセ・デ・レチェを写した、キャラメル主体のフレーバー。ミルクの繊細な風味に砂糖菓子のような優しい甘さが重なり、甘くクリーミーな仕上がりとされる。',
  'social-smoke:french vanilla':
    '繊細でリッチなバニラの味わい。販売元の説明では上品な甘さで幅広い層に好まれるフレーバーとされる。',
  'social-smoke:ginger tea':
    '生姜のスパイシーな風味と紅茶の香りを合わせたフレーバー。ジンジャーの刺激と紅茶の風味が噛み合う構成とされる。',
  'social-smoke:golden delicious apple':
    '完熟したリンゴのジューシーでフルーティーな味わい。ピューレ入りのアップルジュースに例えられる濃厚さで、甘さと爽やかさをあわせ持つ。',
  'social-smoke:golden delicious apple 50g tin social smoke tobacco':
    '果樹園で完熟したゴールデンデリシャスを思わせる、ジューシーで濃厚なりんごの味わい。販売元の説明ではピューレ入りのアップルジュースのような密度があり、甘さとさわやかさを併せ持つとされる。',
  'social-smoke:hong kong milk tea':
    '滑らかな紅茶にミルクと砂糖を合わせたミルクティー風味のフレーバー。コンデンスミルクを思わせる香り高く濃厚な甘さで、香港式ミルクティーの雰囲気に寄せた構成とされる。',
  'social-smoke:hong kong milk tea 50g tin social smoke tobacco':
    '滑らかな紅茶にミルクと砂糖を合わせたミルクティー風味のフレーバー。コンデンスミルクを思わせる香り高く濃厚な甘さで、香港式ミルクティーの雰囲気に寄せた構成とされる。',
  'social-smoke:horchata cajeta':
    'メキシコのライスミルクとココナッツを混ぜた飲み物「オルチャータ」をベースにしたフレーバー。そこへキャラメルとシナモンをブレンドした、まろやかで甘みのある味わい。',
  'social-smoke:japanese yuzu':
    '日本の柚子を思わせる、華やかな柑橘のフレーバー。清涼感のある苦味と、柑橘系の中でも独特なシトラス香が特徴。',
  'social-smoke:japanese yuzu 50g tin social smoke tobacco':
    '日本の柚子を用いた柑橘系フレーバーで、清涼感のある苦味が特徴。柑橘のなかでも独創的とされるシトラス香が立ち、華やかな香りに寄せた構成とされる。',
  'social-smoke:lemon':
    '甘さと酸味が際立つレモンフレーバー。豊かなシトラス香を伴うレモンの酸味が主体で、販売元の説明ではケミカル剤を使用していないオーガニックなレモンを使っているとされる。',
  'social-smoke:lemon drop':
    '甘いレモンドロップのキャンディを思わせる味わい。柑橘系の甘酸っぱさが中心のフレーバー。',
  'social-smoke:lemon drop 50g tin social smoke tobacco':
    '甘いレモンドロップのような味わいの柑橘系フレーバー。',
  'social-smoke:lemon pie':
    'レモンの酸味と甘いクリームを組み合わせたお菓子系のミックスフレーバー。酸味と乳のコクが噛み合う構成。',
  'social-smoke:lemon pie 50g tin social smoke tobacco':
    'レモンの酸味と甘いクリームを組み合わせたお菓子系のミックスフレーバー。柑橘の酸味とクリームの甘さが噛み合う構成とされる。',
  'social-smoke:pear chill':
    'ジューシーで華やかなラ・フランス(洋梨)にミントの清涼感を合わせたミックスフレーバー。甘い洋梨の風味と滑らかなミントがバランスよく重なる構成とされる。',
  'social-smoke:pear chill 50g tin social smoke tobacco':
    'ジューシーで華やかなラ・フランス(洋梨)にミントの清涼感を合わせたミックスフレーバー。甘い洋梨の風味と滑らかなミントがバランスよく重なる構成とされる。',
  'social-smoke:pistachio breeze':
    '濃厚なピスタチオにバニラを重ねた、バニラビーンズ入りピスタチオアイスクリームのような味わい。別の販売元の説明ではバターと香ばしいサフランを加えたブレンドともされる。',
  'social-smoke:pistachio breeze 50g tin social smoke tobacco':
    '濃厚なピスタチオと甘いバニラが重なる、ピスタチオアイスクリームのような味わい。販売元の説明ではバニラビーンズ入りのアイスをイメージした構成で、バターのコクと香ばしいサフランを加えたブレンドとされる。',
  'social-smoke:watermelon chill':
    'スイカとミントの組み合わせ。スイカのみずみずしさに、ミントの爽快感が乗る構成。',
  'social-smoke:wild berry':
    '酸味豊かなワイルドストロベリーに清涼感のあるミントを合わせたベリー系ミックス。フルーツの青さは少なくすっきりとした味わいで、程よい酸味がアクセントになる。',
  // REVOSHI — 販売元 tokyoshisha.com の商品説明を要約 (2026-09 時点)。
  // 財務省公告名の「TOBACCO」「Flavored」は商品名の一部で、ライン名ではない。
  // 全銘柄共通の取扱注記 (液漏れ等) は説明に含めていない。
  // 商品ページが味に触れていない銘柄は未記載。
  'revoshi:tobacco biscuit flavored':
    'ビスケットを思わせるお菓子系のフレーバーで、小麦の香ばしさがしっかり出るとされる。販売元の説明では、甘い系のミックスに組み込みやすい定番として位置づけられている。',
  'revoshi:tobacco black grape flavored':
    '芳醇で濃厚なグレープの風味が軸のフレーバー。販売元の説明では、グレープ感の濃さがそのまま満足感につながる一本とされる。',
  'revoshi:tobacco double apple strong flavored':
    'リコリスの甘さを軸にしたダブルアップル。販売元の説明では、その甘さを簡単に引き出せる作りやすいフレーバーとされる。',
  'revoshi:tobacco eskimo lemon flavored':
    'お菓子のようなレモン感に、清涼感のあるミントを合わせたフレーバー。販売元の説明では、ミックスでの汎用性が非常に高いとされる。',
  'revoshi:tobacco eskimo pineapple flavored':
    'パイナップルの風味を軸にしたフレーバー。販売元の説明では、パイナップル系の中ではスッキリとした吸い口で、重さを感じにくい仕上がりとされる。',
  'revoshi:tobacco eskimo watermelon flavored':
    'よくあるシーシャのスイカ味に、ひんやりとしたアイス感を重ねたフレーバー。販売元はスイカバーの緑色の部分の味と表現している。ウォーターメロン系で出やすい煙の尖りや重さが出にくく、吸いやすいとされる。',
  'revoshi:tobacco float like butterfly flavored':
    'チョコレートを混ぜたような濃厚な甘味が出るフレーバー。3g程度の使用でも十分に楽しめるとされる。ダークリーフのため、人によってはニコチンやタールを重く感じることがある。',
  'revoshi:tobacco grape flavored':
    'グレープの定番として作られたフレーバー。販売元の説明では熱耐性が高めで、使い勝手のよさが特徴とされる。',
  'revoshi:tobacco kak dela trshkv flavored':
    'アールグレイのベルガモットにミントを合わせた紅茶系のフレーバー。ベルガモットの風味が強く、ミントとのバランスも取れているとされる。販売元の説明では味の持ちがよく煙量も出やすいため、ティーミックスのベースとして汎用性が高い。',
  'revoshi:tobacco kiwi flavored':
    'キウイの風味を軸にしたフレーバー。販売元の説明では、やや丸みのある吸い口で作りやすく使いやすいとされる。',
  'revoshi:tobacco mastic flavored':
    '黒胡椒を思わせるスパイシーさが前に出るマスティック (コショウボクの樹液) 系フレーバー。ミントが合わせてあり吸いやすくまとめられている一方、香りが濃くホースやパイプに残りやすい。販売元の説明では全体の2〜3割程度の配合でも十分に味が出るとされる。',
  'revoshi:tobacco orange flavored':
    'クラシックなオレンジの果実味に、穏やかでさっぱりとした後味が重なるフレーバー。販売元の説明では単体でもミックスでも使い勝手がよいとされる。',
  'revoshi:tobacco pancho villa flavored':
    '吸い進めるごとに複数のフルーツの味が入れ替わりで顔を出すミックスフルーツ系フレーバー。単一の果実味ではなく複層的な味の出方が特徴とされる。',
  'revoshi:tobacco strawberry flavored':
    'ショートケーキに乗ったイチゴを思わせる、ふんわりとしたバニラ感を伴うストロベリー。えぐみや重さは抑えられているとされる。',
  'revoshi:tobacco sweet pineapple flavored':
    '甘みのはっきりしたパイナップル系フレーバー。販売元の説明では、廃盤となったエスキモーパインに代わるパインとして位置づけられ、50g箱で手に入る点も利点とされる。AzureのAlaskan Iceを合わせると同系統のミックスになるという。',
  'revoshi:tobacco the shuffle flavored':
    'バニラのずしりと重い甘さが喉と肺にはっきり届くフレーバー。3g程度をミックスに加えるだけでバニラのアクセントが出るとされる。ダークリーフのため、人によってはニコチンやタールを重く感じる場合があると案内されている。',
  'revoshi:tobacco viva latam flavored':
    'グミベアの味わいを再現したグミ系フレーバー。販売元の説明では、グミの再現としては完成版とされる。',
  // Hookafina — 販売元 tokyoshisha.com の商品説明を要約 (2026-09 時点)。
  // 他社銘柄との比較は商品ページに書かれている範囲のみ引用している。
  'hookafina:blueberry lemonade':
    'ブルーベリーを主体に、レモネード風味を重ねて爽やかに仕上げたフレーバー。2015年頃に展開されていたレモネード&カクテルシリーズの復活品で、販売元の説明では独特なミックスが多く類似品の少ないシリーズとされる。',
  'hookafina:cucumber lemonade':
    'キュウリの風味をレモネードに合わせたウリ系フレーバー。販売元の説明ではHazeのCucumberitaに近い味筋で、AzureのCool Cucumberが好きな人にも響くとされる。アメリカで広がったキュウリ×ライム系の流れを汲む一本。',
  'hookafina:deja blu':
    '名前は独特だが、中身は各社が出している定番のブルーベリーミント。販売元の説明ではブルーベリーに少しケミカルな香りが乗り、芳香剤のようなフローラル寄りの仕上がりとされる。ローズやジャスミン、パン系とミックスすると本領を発揮する。',
  'hookafina:double melon blast':
    'ダブルメロンの名の通り甘いメロンを主役に、ウリ系の風味と強めのミントを重ねたフレーバー。販売元の説明では味もミントもはっきり出るタイプとされ、清涼感を求める場面にも向く。ウリ系フレーバーが好きな人に向いた構成。',
  'hookafina:dragon fruit':
    '珍しいドラゴンフルーツ単体のフレーバーで、Hookafinaの中でも特に個性的な位置づけ。透明感のあるさっぱりとしたフルーツ味で、甘さを強く押し出さない。フルーツ系のミックスに少量加える隠し味的な使い方に向くとされる。',
  'hookafina:grapefruit mint':
    'グレープフルーツにミントを合わせたシンプルな構成のフレーバー。同ブランドのPink Grapefruitと比べるとミントの分だけ甘みが抑えられ、より爽やかでさっぱりした仕上がり。Hookafinaが日本で知られるきっかけになったグレープフルーツ系の一つ。',
  'hookafina:limeade':
    'ライムを主役にしたフレーバーで、洗剤や芳香剤を思わせる方向のライムの香りが立つ。販売元の説明ではStarBuzz VintageのFresh Limeに酷似し、香料も同系統と見られるとされる。シーシャのライム系に共通する香り方の一本。',
  'hookafina:melon pop':
    'メロンとスイカを合わせた、アメリカのキャンディポップを思わせる甘い味わい。味付けはアメリカ的な方向性で、販売元の説明ではHookafinaの中でもウリ系フレーバーが好きな人に特に勧められる一本とされる。',
  'hookafina:mint knockout':
    'ベーシックでクラシックな造りのミント。販売元の説明では古いNakhlaのミントに似た方向性で、清涼感はAl Fakherのミントと同程度とされる。ベースのタバコ葉の味や火の回り方、清涼感の持ちが分かりやすく、ブランドの傾向を確かめるのに向く。',
  'hookafina:orange mint':
    'オレンジにミントを合わせたシンプルなフレーバー。オレンジはマルカワの風船ガムを思わせる素直な甘さで、Hookafinaらしく甘い系以外は透明感のある味付け。Ugly HookahやNu Hookahのフルーツフレーバーのさっぱりした味わいが好みなら合うとされる。',
  'hookafina:peppermint':
    '湿布に例えられるほど薬品的な香りと強い清涼感を持つ、方向性の尖ったペパーミント。万人向けではないが、ルートビアが好きな人には合うとされる。TangiersのBlitzsturmやWintergreen、StarBuzzのWinter Freshが好みなら候補になる。',
  'hookafina:pink grapefruit':
    'ピンクグレープフルーツの甘さと爽やかさを併せ持つ柑橘系フレーバー。販売元の説明では、他社のグレープフルーツやアイスグレープフルーツとはまた別種の味わいとされる。2012〜2015年頃に国内の多くの店舗で扱われた銘柄が再登場したもの。',
  'hookafina:spicy peach':
    '少しの甘さと爽やかさを持つピーチに、ごくわずかな引き締まり感が重なる一本。販売元の説明ではパッケージの唐辛子ほどの辛さは感じられず、キリッとした印象にとどまるとされる。抜けの爽やかさがあり吸いやすくまとまっている。',
  'hookafina:strawberry margarita':
    'ライムとテキーラを思わせる香りのマルガリータ系の土台に、ほのかでしつこさのないイチゴを重ねた一本。販売元の説明では、この爽やかなアルコール感のある抜けがレモネード&カクテルシリーズ共通のベースになっているとされる。',
  'hookafina:tutti fruiti':
    '特定の果実に寄らないフルーツミックス味。販売元の説明では国内では見かけにくいタイプで、フルーツ系全般が好みなら単品でも扱いやすいとされる。ミックスでフルーツの甘味を足す役としても使える。',
  'hookafina:vanilla shake':
    'バニラが香る、ルートビアを思わせる一本。同社のペパーミント系にある癖の強い清涼感へバニラ風味を足した構成で、販売元の説明ではファンネルボウルで吸う方がバランスが取りやすいとされる。コーラ系と合わせてコークフロート風のミックスにも。',
  'hookafina:watermelon mint':
    'スイカにミントの清涼感を合わせた、癖がなく吸いやすいフレーバー。販売元の説明では気軽に作れて気軽に吸える部類とされ、熱管理に神経を使わずに扱えるタイプ。',
  // AL AMASI — 日本の小売 (NEWEMO SHISHA) の商品説明を要約 (2026-09 時点)。
  // 販促文言・容器や在庫の案内は落とし、味の構成と使用上の注意のみを要約している。
  'al-amasi:chili sauce':
    '販売元の説明では辛さに特化したフレーバーで、辛味を足すだけでなく炭酸感やあたたかさの表現にも使えるとされる。刺激が強いため単品吸いは推奨されず、ミックスで2g程度が目安とされている。',
  'al-amasi:chocolate':
    'カカオがしっかりと主張するチョコレート。甘さとほろ苦さが同居する味わいで、高級チョコレートのような風味とされる。',
  'al-amasi:cola':
    '甘みとスパイス感のバランスが取れた、クラフトコーラ系のコーラフレーバー。清涼感は強めに出るとされる。',
  'al-amasi:curry spice':
    'カレースパイスの香りをそのまま写したフレーバー。',
  'al-amasi:energy bull':
    '販売元の説明では、市販のエナジードリンクの味を再現したフレーバーとされる。',
  'al-amasi:golden kiwi':
    'ゴールド系キウイをモチーフにした、芳醇な香りと甘さのあるフレーバー。グリーンキウイ系ではないぶん作りやすく吸いやすいとされる。',
  'al-amasi:golden orange':
    '程よい酸味と甘さを併せ持つオレンジ。酸味と甘さのバランスが取れた味わいにまとまっている。',
  'al-amasi:grape':
    'しっかりとした甘さと芳醇な深みを持つ、シーシャらしい定番のグレープ。クセが少なく作りやすい味とされる。',
  'al-amasi:grapefruit':
    '酸味が強すぎず、グレープフルーツジュースのような味わいのフレーバー。尖ったところがなく万人受けする方向にまとめられている。',
  'al-amasi:paprika':
    '単品ではそのままパプリカを感じる野菜系フレーバー。さまざまなミックスに合わせやすいとされる。',
  'al-amasi:rose':
    '甘みを伴い、上品ながらしっかりと主張するローズ。芳香剤のような人工的な感じが出にくい香り立ちとされる。',
  'al-amasi:vanilla':
    '人工的な印象を抑えた、バニラ本来の柔らかな甘みが軸のフレーバー。癖が少なく、ミックスの土台として使いやすいとされる。',
  'al-amasi:walnut':
    'ナッツ系では珍しいくるみを据えたフレーバーで、強い香ばしさが特徴。味が濃く出るため作りやすく、ポップコーンや焼き菓子系の再現ミックスに向くとされる。',
  'al-amasi:xylitol gum':
    'キシリトールガムを思わせる、甘味と清涼感、ミント香を併せ持つフレーバー。販売元の説明ではこの3要素のバランスが取れており、単品でも飽きにくいとされる。',
  // KISMET (Kismet Noir) — smokedex.info の商品ページ (メーカー説明文 + 味の構成/方向性/ベース葉/
  // ニコチン強度) と htreviews.org の銘柄ページ (メーカー公式の一行説明 + 強さ + 評価) を要約 (2026-09 時点)。
  // 販促文言は落とし、味の構成と原料のみを採っている。
  // 公式が中程度〜強めとする強さに対し、htreviews のユーザー評価は中程度〜軽めに寄る。
  // ベース葉はバーレー/バージニア/オリエンタル/ダークエアキュアードの 4 種ブレンド (htreviews のブランド共通記載)。
  // 公告名とサイト側の綴りゆれ (Forrest/Forest, Jasmine/Jasmin, Violet/Violett) と
  // Black 接頭辞の有無 (Elixir) は対応表で吸収。htreviews のレビュー件数は 0〜3 件と少ないため点数は引用していない。
  'kismet:black apple':
    'ダブルアップルを土台にアニスを効かせた王道系。フルーティな甘さに酸味とスパイス感が重なり、ベースはダークブレンド、ニコチンは5段階中3でたばこ感は4と表記される。強さはメーカー公式が中程度〜強めとする一方、htreviews.orgではユーザー評価が中程度〜軽めに寄っている。',
  'kismet:black bisquit':
    'シナモン風味のクッキーであるスペキュロスを軸に、カルダモン・スターアニス・クローブ・オールスパイスを重ねた菓子系。公式の呼び方も「スパイスの効いたビスケット」で、甘さとクリーミーさにナッツのニュアンスと清涼感が絡む。公式は中程度〜強めの強さと案内するが、htreviews.orgではユーザー評価が中程度〜軽めに集まる。',
  'kismet:black cane':
    'ペパーミントキャンディを思わせる冷涼感と甘さを組み合わせた一本。ミントの冷たさに軽い砂糖菓子の甘みが寄り添う構成で、方向性は清涼感と夏向きの爽やかさ。ダークブレンドのベースながら、香りはミント主体でまとめられている。',
  'kismet:black flowers':
    'オリエントの香りをテーマにしたフローラル系で、花の香りに香辛料のニュアンスが重なる。公式説明ではカシミールのスパイスを合わせた花束と表現されており、果実的な甘さではなく香りの立ち方で構成されるタイプ。原産国はドイツ、ベースたばこはダークブレンドでニコチンは5段階中3。',
  'kismet:black forrest':
    '香木を主題にした落ち着いた一本だが、味の記述は資料によって分かれる。製品情報ではローズウッドとサンダルウッド(白檀)の組み合わせとされ、htreviews.orgでは公式説明としてサンダルウッド・ローズ・花のつぼみが挙げられており、木のローズウッドか花のローズかは断定できない。白檀の木質的でクリーミーな深みが軸にある点は共通する。',
  'kismet:black ginger':
    'ジンジャーレモネードを写したドリンク系。生姜のぴりっとした辛みに、弾けるような柑橘の酸味と軽い甘さが合わさる構成で、方向性はドリンク寄りとスパイス感。ベースはダークブレンドで、ニコチンは5段階中3とされる。',
  'kismet:black hazelnut':
    'ローストしたヘーゼルナッツの香ばしさを軸に、ビスケットの甘さとブルボンバニラをわずかに効かせたナッツ系。公式説明も「ナッツのクッキー」で、バターのような丸みを帯びた甘さが加わる。公式は強さを中程度〜強めと案内するものの、htreviews.orgではユーザーの評価が中程度〜軽めへ振れている。',
  'kismet:black hibiscus':
    'ハイビスカスの花を主役に据えたフローラル系。フルーティで酸味を伴う花の香りが中心で、公式説明にはスパイスミックスと土っぽいニュアンスも挙げられている。htreviews.orgでは3件と少数ながら、全員が「また吸いたい」と回答している。',
  'kismet:black jasmine':
    'ジャスミン一本で組み立てたフローラル系。花の香りに控えめな甘さが伴い、香りの要素を絞ったぶん輪郭がはっきり出る構成とされる。方向性もフローラルのみに振られており、ベースはダークリーフ、ニコチンの強さは5段階中3。',
  'kismet:black lavender':
    'ラベンダーのフローラルでやや苦味を帯びた香りに、ラズベリーの甘酸っぱさを合わせた組み合わせ。ベリーとフローラルの二方向で、花の香りが主体ながら果実の酸味が味の輪郭をつくる。原産国はドイツ、ベースはダークブレンド。',
  'kismet:black lemonade':
    'オレンジとレモンを使ったシトラスレモネード系。フルーティかつドリンク寄りの方向性で、柑橘の酸味と甘さが前面に出る構成になっている。ベースたばこはダークブレンドで、たばこ感の強さは5段階中4と記載されている。',
  'kismet:black majesty':
    '森のベリーとぶどうを組み合わせたフルーツ系。吸い始めに甘いベリーの果実味が立ち、遅れてグレープのジューシーさと軽い爽やかさが続く構成とされる。二つの果実の輪郭は最後まで分かれたまま重なる。方向性はフルーティとベリー、ベースはダークリーフ。',
  'kismet:black paan':
    'インドのパーンを下敷きにしたスパイスミックス。香辛料とハーブが甘み・苦み・清涼感を伴って重なり合い、方向性は清涼感とスパイス感の二つに絞られる。ブランドのたばこはバーレー・バージニア・オリエンタル・ダークエアキュアードをブレンドしたもので、ニコチンは5段階中3。',
  'kismet:black perfume':
    '香水をモチーフにしたフローラル系で、花の香りの深みに控えめな甘さとわずかなスパイスのニュアンスが寄り添う。方向性はフローラルのみに絞られており、ダークリーフのベースと合わせて香り重視の性格が強い。htreviews.orgでは銘柄固有の説明は見当たらない。',
  'kismet:black rose':
    '黒薔薇をモチーフにしたローズ系。濃厚な花の香りに軽いスパイス感が添えられ、オリエンタルな雰囲気を帯びる。方向性はフローラル単独で、甘さよりも香りそのものを味わうタイプ。htreviews.orgでは3件のレビューのうち、再喫の可否に答えた2人がいずれも「また吸いたい」としている。',
  'kismet:black sandalwood':
    'サンダルウッド(白檀)単体で構成した香木系。温かみのある木の香りに、ほのかな甘さと穏やかなスパイス感が伴う。方向性はスパイス寄りのみで、フルーツ系とは対照的な落ち着いた性格。ベースはダークブレンドのドイツ製。',
  'kismet:black tea':
    '淹れたての紅茶を想わせるティー系。渋みを含んだ深みのある味わいに、スパイシーさと軽い清涼感が重なる。ティー・ドリンク・酸味寄りの三方向で組まれており、ダークリーフのベースと相まって落ち着いた印象にまとまる。',
  'kismet:black vanilla':
    '公式が「フレンチバニラ」と案内するバニラ系。公表されている味の情報はこの一点のみで、方向性もそこに絞られる。強さについては公式が中程度〜強めとするのに対し、htreviews.orgではユーザー評価が中程度〜軽めに寄り、見立てに差がある。',
  'kismet:black violet':
    'スミレのキャンディをイメージした一本。花の甘い香りに砂糖菓子のような柔らかい甘さが重なり、フローラルの要素は突出しすぎない範囲に整えられているとされる。強さは公式が中程度〜強めと示すのに対し、htreviews.orgではユーザー評価が中程度〜軽め寄りとなっている。',
  'kismet:coffee cardamom':
    '深煎りコーヒーにカルダモンを効かせ、バニラをわずかに忍ばせた一本。ローストの香ばしさと香辛料の清涼感が同居し、方向性にはクリーミーさやナッツ感、酸味寄りの要素も並ぶ。htreviews.orgでは2件と件数は少ないものの、どちらも「また吸いたい」と答えている。',
  'kismet:elixir':
    'スズランとジャスミンを主役にした香水系の香り立ち。可憐な花の香りに乳香の煙たさが重なり、公式説明ではカルダモンとトンカビーンズのニュアンスも挙げられている。フローラルでありながら独特さとスパイス感を併せ持つ、ドイツ製のダークリーフ。',
  'kismet:elysium':
    '木の香りと花の香りを組み合わせた構成。吸い始めは柔らかくやや乾いた木質のニュアンスで、そこにフローラルな軽さが加わり、背景に控えめな清涼感が通るとされる。方向性はスパイス感とフローラル、ベースはダークブレンド。',
  'kismet:lemon rose':
    'ベルガモットの柑橘感に、ローズとジャスミンを重ねたフローラル系。公式説明ではほろ苦さと酸味が前に出るベルガモットに、繊細な甘さのジャスミンと生のローズを合わせたものとされる。方向性はフローラル一本に絞られ、ベースたばこはダークブレンドのドイツ製。',
  'kismet:orienttee al kashmir edition':
    'チャイに近いスパイスティー系。オリエンタルな茶葉の香りに、土のような温かみとハーブの清涼感、ほのかな甘さが混じり合う。ティー・酸味寄り・スパイス感の三方向で組み立てられており、ベースはダークリーフとなっている。',
  'kismet:peach blossom':
    '桃の果汁感と薔薇の甘い香りを合わせた一本。花の香りが先に立ち、そこへ穏やかな果実の甘さが続く構成で、方向性はフルーティとフローラル。強く主張するタイプではなく、輪郭は柔らかめとされる。ベースはダークブレンド。',
  'kismet:veritas':
    'お香の香りを主題にした変化球。樹脂のような煙たさとスパイス感が中心にあり、公式説明では乳香に加えてサンダルウッドも挙げられる。方向性には独自性・フルーティ・スパイス感が並び、たばこはバーレー・バージニア・オリエンタル・ダークエアキュアードのブレンド。',
  // Romman — smokedex.info の製品データ (味の構成・方向性・ベース葉・原産国) を要約 (2026-09 時点)。
  // 同サイトには Golden と Black の 2 ライン分の登録があるため、
  // 両ラインに同名銘柄があるものは対応が確定できず未記載。
  'romman:50g almond':
    'アーモンド由来のナッツ系フレーバー。ベースにはバージニア葉が使われ、原産はヨルダン。製品データではナッツ方向に分類される50gサイズである。',
  'romman:50g apple cinnamon':
    'アップルとシナモンの二本立てによる構成。果実感にスパイス感が乗る方向とされており、ヨルダン産のバージニア葉ベースで作られている50gサイズ。',
  'romman:50g banana split':
    'チョコレートとバナナを合わせた組み合わせの50gサイズ。酸味寄りかつクリーミーな方向に分類され、バージニア葉ベースのヨルダン産となっている。',
  'romman:50g blackberry':
    'ブラックベリーを単独で使ったベリー系のフレーバー。フルーティ方向とされ、ベースはバージニア葉、生産国はヨルダンと記載されている50gサイズ。',
  'romman:50g cappuccino':
    'コーヒーとバニラを合わせた、カプチーノ由来の名を持つ構成。方向性はクリーミーに分類される。ヨルダン産で、バージニア葉をベースとする50gサイズ。',
  'romman:50g cherry':
    'チェリーのみで組まれたシンプルな味。製品データ上はフルーティ方向に分類されており、バージニア葉をベースとするヨルダン産の50gサイズである。',
  'romman:50g chocolate':
    'チョコレート単体の構成による50gサイズ。甘さとクリーミーさに加えて冷涼な方向性も併記されており、ヨルダン産で、ベースはバージニア葉である。',
  'romman:50g cola':
    'コーラをモチーフにしたドリンク系のフレーバー。甘め寄りの方向とされ、バージニア葉をベースにヨルダンで生産されている50gサイズの一本である。',
  'romman:50g double apple':
    'ダブルアップルにアニスを重ねた構成の50gサイズ。酸味寄りでスパイス感のある方向とされ、ヨルダン産のバージニア葉ベースで作られている一本である。',
  'romman:50g grape':
    'グレープ単体で組まれたフレーバー。方向性はフルーティに分類されており、ベースはバージニア葉、原産国はヨルダンと記載されている50gサイズの一本。',
  'romman:50g guava':
    'グアバを使った南国系の味わい。フルーティさと酸味寄りの性格を併せ持つと分類されており、バージニア葉ベースでヨルダン製の50gサイズである。',
  'romman:50g laffy taffy':
    'キャラメル・バナナ・バニラの三種を重ねた構成。甘めでクリーミーな方向とされており、原産はヨルダン、ベースにはバージニア葉が用いられている。',
  'romman:50g lemon':
    'レモンを前面に出した柑橘系。方向性はフルーティに分類されており、バージニア葉をベースとしてヨルダンで生産されている50gサイズの一本である。',
  'romman:50g lime':
    'ライム単体で構成された柑橘系のフレーバー。製品データではフルーティ方向とされ、生産国はヨルダン、ベースにはバージニア葉が使われている50gサイズ。',
  'romman:50g mango':
    'マンゴーを軸にしたトロピカルフルーツ系。フルーティな方向に分類されており、ベースはバージニア葉、生産国はヨルダンと記載されている50gサイズ。',
  'romman:50g mint':
    'ミントのみのシンプルな構成で、方向性は清涼感とされている。ヨルダンで作られ、ベースにはバージニア葉が使われている50gサイズのフレーバー。',
  'romman:50g nectarine':
    'ネクタリンの名を冠するが、味の登録はピーチとなっている一本。方向性はフルーティとされ、バージニア葉ベースのヨルダン産の50gサイズである。',
  'romman:50g orange':
    'オレンジ単体で組まれた柑橘系フレーバー。製品データ上の方向性はフルーティに分類され、ヨルダンで生産され、ベースはバージニア葉となっている。',
  'romman:50g peach':
    'ピーチを主役にした構成のフレーバー。方向性はフルーティとされ、バージニア葉をベースとしてヨルダンで生産されている50gサイズの一本である。',
  'romman:50g pomegranate':
    'ザクロを単独で使ったフレーバー。方向性はフルーティに分類されており、原産国はヨルダン、ベースにはバージニア葉が用いられている50gサイズ。',
  'romman:50g rose':
    'ローズを用いたフローラル系。花の方向性に分類されるタイプで、バージニア葉ベース、ヨルダン産として登録されている50gサイズのフレーバー。',
  'romman:50g strawberry':
    'ストロベリー単体で組まれたベリー系。製品データ上の方向性はフルーティとされ、ヨルダンで生産され、ベースにはバージニア葉が使われている50gサイズ。',
  'romman:50g sweet melon':
    'ハニーデューメロンを使った構成のフレーバー。甘めでフルーティな方向に分類され、ベースはバージニア葉、原産はヨルダンとされる50gサイズ。',
  'romman:50g watermelon':
    'スイカを単独で立てたフレーバーで、製品データではフルーティ方向に分類される。ヨルダン産で、ベースにはバージニア葉が使われている50gサイズ。',
  'romman:almond':
    'アーモンドの風味を中心に据えたナッツ系のフレーバー。ベースはバージニア葉、原産国はヨルダンで、製品データ上の方向性もナッツ系に分類されている。',
  'romman:almond romman 125 gram tin':
    'アーモンドを軸にしたナッツ系のフレーバー。バージニア葉をベースとするヨルダン産で、製品データ上もナッツ方向に分類されている125g缶入りの一本。',
  'romman:apple':
    'アップル単体で構成された、シンプルな果実系のフレーバー。方向性はフルーティに分類されており、ヨルダン産でバージニア葉をベースとしている。',
  'romman:apple cinnamon romman 125 gram tin':
    'リンゴにシナモンを重ねた構成のフレーバー。フルーティさにスパイス感が加わる方向性とされ、ベースはバージニア葉、生産国はヨルダンと記載されている125g缶。',
  'romman:banana':
    'バナナを軸に組まれたフレーバー。フルーティさとクリーミーさが並ぶ方向に分類されており、ベースはバージニア葉、生産国はヨルダンと記載されている。',
  'romman:banana romman 50 gram box':
    'バナナ単体で組まれた味。フルーティかつクリーミーな方向に分類されており、ヨルダン産でバージニア葉をベースとする、50g箱入りのフレーバーである。',
  'romman:banana split':
    'チョコレートとバナナを重ねた、デザート由来の名を持つ構成。酸味寄りかつクリーミーな方向とされており、ヨルダン産でバージニア葉をベースとしている。',
  'romman:bay breeze':
    'パイナップル・ココナッツ・クランベリーを組み合わせたミックス。甘めでフルーティな方向に分類され、ベースはバージニア葉、原産はヨルダンとされている。',
  'romman:berry breeze':
    'ブルーベリーとストロベリーを合わせた二種のベリー構成。方向性はフルーティとされており、ヨルダン産で、ベースにはバージニア葉が使われている。',
  'romman:berry breeze romman 50 gram box':
    'ブルーベリーとストロベリーを合わせたベリー系のミックス。方向性はフルーティとされ、バージニア葉を土台にしたヨルダン産の50g箱入りとなっている。',
  'romman:berry crush':
    'ブルーベリー、ストロベリー、カラントにアイス要素を合わせた構成。フルーティかつクリーミーな方向とされ、バージニア葉ベースのヨルダン産となっている。',
  'romman:blackberry':
    'ブラックベリーを主体にしたベリー系のフレーバー。製品データ上の方向性はフルーティとされ、ヨルダンで生産され、ベースにはバージニア葉が使われている。',
  'romman:blueberry':
    'ブルーベリー単体で組まれた味わい。フルーティ方向に分類されており、バージニア葉をベースとするヨルダン産のフレーバーとして登録されている。',
  'romman:blueberry romman 50 gram box':
    'ブルーベリーを単独で立てた構成の50g箱入り。製品データではフルーティ方向に分類されており、ベースはバージニア葉、原産国はヨルダンとなっている。',
  'romman:cappuccino':
    'コーヒーとバニラによる、カプチーノを思わせる名を持つ構成。方向性はクリーミーに分類されており、ヨルダン産で、ベースはバージニア葉である。',
  'romman:cherry':
    'チェリーを軸にした果実系のフレーバー。方向性はフルーティとされ、ベースにはバージニア葉、生産地はヨルダンと製品データに記載されている一本である。',
  'romman:chocolate':
    'チョコレートを単独で使った構成のフレーバー。甘めでクリーミーな性格に加え、冷涼な方向性も併記されている。ヨルダン産でバージニア葉をベースとする。',
  'romman:chocolate mint':
    'ミントとチョコレートの二本立てによる構成。甘さ、清涼感、クリーミーさが並ぶ方向に分類されており、バージニア葉ベースのヨルダン産とされている。',
  'romman:chocolate mint romman 50 gram box':
    'ミントとチョコレートを組み合わせた50g箱入りの一本。甘さと清涼感、クリーミーさが並ぶ方向性とされる。バージニア葉をベースにしたヨルダン産である。',
  'romman:chocolate strawberry':
    'チョコレートにストロベリーを合わせた組み合わせ。フルーティで酸味寄りの方向とされており、ヨルダン産で、ベースはバージニア葉となっている。',
  'romman:chocolate strawberry romman 50 gram box':
    'チョコレートとストロベリーの組み合わせによる50g箱入り。フルーティで酸味寄りの方向に分類されている。原産はヨルダン、ベースにはバージニア葉が使われる。',
  'romman:cocktail':
    'アルコールとフルーツミックスを合わせたカクテル的な構成。フルーティ・ドリンク系で酸味寄りの方向に分類され、ヨルダン産のバージニア葉ベース。',
  'romman:coconut':
    'ココナッツを中心に組まれた味。クリーミーさとナッツ系の方向性が併記されており、ヨルダンで作られ、ベースにはバージニア葉が使われている。',
  'romman:coconut romman 50 gram box':
    'ココナッツを主役に据えた味で、50g箱入りのサイズ。クリーミーさとナッツ系の方向性を併せ持つと分類され、ヨルダン産でバージニア葉をベースとしている。',
  'romman:good times':
    'ミントにオレンジとレモンを重ねた構成のフレーバー。清涼感とフルーティさが並ぶ方向とされ、バージニア葉をベースとするヨルダン産である。',
  'romman:grape':
    'グレープを主役に据えたフレーバー。方向性はフルーティに分類され、原産国はヨルダン、ベースにはバージニア葉が用いられていると記載されている。',
  'romman:guava romman 125 gram tin':
    'グアバを軸にしたトロピカル系の構成。フルーティさに酸味寄りの性格が加わるとされ、ベースはバージニア葉、生産国はヨルダンと記載された125g缶である。',
  'romman:lemon mint':
    'ミントとレモンを合わせた組み合わせのフレーバー。清涼感とフルーティさの両方向に分類されており、ヨルダン産で、ベースはバージニア葉である。',
  'romman:lemon romman 125 gram tin':
    'レモンを単体で使ったシトラス系のフレーバー。方向性はフルーティに分類され、原産はヨルダン、ベースにはバージニア葉が用いられている125g缶入り。',
  'romman:licorice':
    'リコリス（甘草）を用いた構成で、酸味寄りかつスパイス感のある方向に分類されている。ベースにはバージニア葉が使われ、生産国はヨルダンとなっている。',
  'romman:mango':
    'マンゴー単体で組まれたトロピカルフルーツ系のフレーバー。製品データ上の方向性はフルーティで、生産国はヨルダン、ベースにはバージニア葉が使われている。',
  'romman:mango romman 125 gram tin':
    'マンゴーだけで構成されたトロピカルフルーツ系の125g缶。製品データ上の方向性はフルーティで、ヨルダンで作られ、バージニア葉をベースとしている。',
  'romman:melon berry':
    'ハニーデューメロンにベリー類を合わせたミックス。方向性はフルーティに分類されており、バージニア葉をベースとするヨルダン産となっている。',
  'romman:mint romman 125 gram tin':
    'ミント単体の構成で、方向性は清涼感に分類されている。バージニア葉をベースとしたヨルダン産で、125g缶のサイズで展開されているフレーバーである。',
  'romman:nectarine':
    'ネクタリンを名に持つが、味の登録上はピーチとして扱われている。方向性はフルーティとされ、ヨルダンで生産され、ベースはバージニア葉である。',
  'romman:pina colada':
    'パイナップル、ココナッツ、アルコールを合わせたカクテル由来の構成。フルーティ・ドリンク系でクリーミーな方向とされ、ヨルダン産のバージニア葉ベース。',
  'romman:raspberry':
    'ラズベリーを単独で使ったベリー系のフレーバー。方向性はフルーティに分類されており、ベースにはバージニア葉、原産国はヨルダンと記載されている。',
  'romman:sour kiss':
    'チェリー・オレンジ・ストロベリーを重ねた三種構成。甘めでフルーティな方向とされており、バージニア葉ベースで、ヨルダン産となっている一本。',
  'romman:spearmint':
    'ミントとチューインガムを組み合わせた構成のフレーバー。方向性は清涼感に分類されており、ヨルダン産で、ベースにはバージニア葉が使われている。',
  'romman:watermelon':
    'ウォーターメロンを単体で立てた味。方向性はフルーティに分類されており、バージニア葉をベースとしてヨルダンで生産されているフレーバーである。',
  // Layalina — smokedex.info の製品データ (味の構成・方向性・ベース葉・原産国) を要約 (2026-09 時点)。
  // Golden Layalina / Ya Layl / 無印 Layalina の 3 ライン混在のため、
  // smokedex 側のライン別ページ (-golden-layalina / ya-layl-* / -layalina) と 1 対 1 で対応させている。
  'layalina:golden layalina molasses blueberry':
    'ブルーベリーだけで構成されたフルーティ方向のフレーバー。Golden Layalina ラインに属し、ベースはバージニア葉、産地はUAEとデータに記載がある。',
  'layalina:golden layalina molasses blueberry grape':
    'グレープとブルーベリーを重ねた果実系の一本。方向性はフルーティとされ、Golden Layalina ラインのバージニア葉ベース、UAE製と記録されている。',
  'layalina:golden layalina molasses candy apple':
    '味の内訳データは登録されていないが、方向性はキャンディ系に分類されている。Golden Layalina ラインのアップル系で、バージニア葉ベースのUAE産とされる。',
  'layalina:golden layalina molasses cherry amaretto':
    'チェリーとアーモンドを組み合わせた一本。フルーティ寄りにナッツ感が加わる方向とされ、Golden Layalina ラインのバージニア葉ベース、産地はUAE。',
  'layalina:golden layalina molasses double apple':
    'ダブルアップルにアニスが乗る構成。酸味寄りでスパイス感のある方向に分類され、Golden Layalina ラインのバージニア葉ベース・UAE産と記載がある。',
  'layalina:golden layalina molasses mango tango':
    'パッションフルーツとマンゴーを合わせた組み合わせ。甘めのフルーティ系という位置づけで、Golden Layalina ラインのバージニア葉ベース、UAE製とされる。',
  'layalina:golden layalina molasses melon':
    'ハニーデューメロン単体のフルーティ系。Golden Layalina ラインの一本として、バージニア葉をベースにUAEで製造されているとデータにある。',
  'layalina:golden layalina molasses spearmint':
    'ミント主体で、方向性は清涼感に振られている。Golden Layalina ラインのスペアミントで、ベースはバージニア葉、産地はUAEと登録されている。',
  'layalina:molasses apricot':
    'アプリコット単体で構成されたフルーティ系。Layalina Molasses の一本として、バージニア葉ベース・UAE産と製品データに記載がある。',
  'layalina:molasses banana':
    'バナナ主体で、方向性はクリーミー系に分類されている。Layalina Molasses のラインナップに含まれ、ベースはバージニア葉、産地はUAEとされる。',
  'layalina:molasses blackberry':
    'ブラックベリー単体という登録内容で、フルーティ方向とされる。Layalina Molasses の一本にあたり、バージニア葉ベースのUAE製と記載されている。',
  'layalina:molasses bubble gum':
    '商品名どおりのチューインガム系。甘さとキャンディ寄りの方向が挙げられ、Layalina Molasses のバージニア葉ベースでUAE産と記録されている。',
  'layalina:molasses cherry':
    'チェリーのみで構成されたフルーティ系という登録。Layalina Molasses に含まれる一本で、バージニア葉ベース、製造国はUAEとされている。',
  'layalina:molasses cola':
    'コーラ系の味づくりで、甘さとドリンク方向が挙げられている。Layalina Molasses のバージニア葉ベースにあたり、産地はUAEと記載がある。',
  'layalina:molasses double apple':
    'ダブルアップルにアニスを添えた構成。酸味とスパイス感の方向に分類され、Layalina Molasses のバージニア葉ベースでUAE産とデータにある。',
  'layalina:molasses grape lemon':
    'グレープとレモンを組み合わせたフルーティ系。Layalina Molasses の一本で、ベースはバージニア葉、UAEで製造されていると記録されている。',
  'layalina:molasses guava':
    'グアバ単体の構成で、フルーティさに酸味寄りの方向が加わるとされる。Layalina Molasses に属し、バージニア葉ベースのUAE産と記載がある。',
  'layalina:molasses guava lemon':
    'グアバにレモンを合わせた一本。フルーティかつ酸味寄りの方向に分類され、Layalina Molasses のバージニア葉ベース、UAE製と記載がある。',
  'layalina:molasses guava orange':
    'グアバとオレンジを重ねた構成。方向性はフルーティと酸味寄りの二つが挙がり、Layalina Molasses のバージニア葉ベースでUAE産とされている。',
  'layalina:molasses gum':
    'チューインガムを軸にした味で、方向性は甘めとだけ登録されている。Layalina Molasses のラインナップに含まれ、バージニア葉ベースのUAE製。',
  'layalina:molasses kiwi':
    'キウイ単体のフルーティ系。Layalina Molasses の一本にあたり、ベースはバージニア葉、産地はUAEと製品データに記されている。',
  'layalina:molasses kiwi strawberry':
    'キウイとストロベリーを合わせた果実系の構成。フルーティ方向とされ、Layalina Molasses のバージニア葉ベース、UAE産と登録されている。',
  'layalina:molasses lemon mint':
    'レモンにミントを重ねた組み合わせ。清涼感とフルーティさが並ぶ方向に分類され、Layalina Molasses のバージニア葉ベースでUAE製とされる。',
  'layalina:molasses mango':
    'マンゴー単体で構成されたフルーティ系という内容。Layalina Molasses に含まれ、バージニア葉をベースにUAEで作られているとされる。',
  'layalina:molasses melon':
    'ハニーデューメロンのみを使ったフルーティ系。Layalina Molasses の一本で、ベースはバージニア葉、製造国はUAEと記載がある。',
  'layalina:molasses orange':
    'オレンジ単体という登録で、方向性はフルーティに振られている。Layalina Molasses のバージニア葉ベースにあたり、産地はUAEと記録されている。',
  'layalina:molasses orange mint':
    'オレンジとミントを組んだ構成。清涼感寄りのフルーティ方向とされ、Layalina Molasses のバージニア葉ベース、UAE産と製品データにある。',
  'layalina:molasses passion fruit':
    'パッションフルーツを主役にした一本。甘めのフルーティ方向に分類され、Layalina Molasses のバージニア葉ベースでUAE製とされている。',
  'layalina:molasses passion melon':
    'パッションフルーツとハニーデューメロンを合わせた構成。甘さとフルーティさが方向として挙がり、Layalina Molasses のバージニア葉ベース、UAE産。',
  'layalina:molasses power booster':
    'エナジードリンク系として登録された味で、方向性は甘め。Layalina Molasses のラインナップに含まれ、バージニア葉ベースのUAE製とされる。',
  'layalina:molasses strawberry':
    'ストロベリー単体のフルーティ系。Layalina Molasses の一本にあたり、ベースはバージニア葉、UAEで製造されていると記載がある。',
  'layalina:molasses vanilla':
    'バニラのみの構成で、方向性はクリーミー系に分類されている。Layalina Molasses のバージニア葉ベースで、産地はUAEと記録されている。',
  'layalina:ya layl blueberry special':
    'ミントとブルーベリーにメンソールを重ねた構成。清涼感とベリー感が並ぶ方向とされ、Ya Layl ラインのバージニア葉ベースでUAE産と記載がある。',
  'layalina:ya layl bubble gum':
    'チューインガムを写した味づくりで、甘めのキャンディ系に分類される。Ya Layl ラインの一本にあたり、バージニア葉ベースのUAE製とデータにある。',
  'layalina:ya layl cherry':
    'チェリー単体のシンプルな構成。フルーティ方向とされ、Ya Layl ラインのバージニア葉ベースで、UAEで作られていると製品データに記されている。',
  'layalina:ya layl coconut':
    'ココナッツを主役に据えた一本。方向性はナッツ系に分類されており、Ya Layl ラインに属するバージニア葉ベースで、産地はUAEと記録されている。',
  'layalina:ya layl cola':
    'コーラを写した味の構成で、甘めのドリンク系という分類。Ya Layl ラインのバージニア葉ベースにあたり、UAE産と製品データに記載がある。',
  'layalina:ya layl cream':
    '味の登録はアイス系のみで、方向性はクリーミーに振られている。Ya Layl ラインのクリーム系フレーバーとして、バージニア葉ベース・UAE産とされる。',
  'layalina:ya layl double apple':
    'アニスを伴うダブルアップルという構成。酸味とスパイス感の寄る方向に分類され、Ya Layl ラインのバージニア葉ベース、UAE製と記載されている。',
  'layalina:ya layl eskandarani':
    'エスカンダラニの名を持つ一本で、味はりんご単体と登録されている。方向性はフルーティとされ、Ya Layl ラインのバージニア葉ベース、産地はUAE。',
  'layalina:ya layl grape mint':
    'グレープにミントを合わせた構成。清涼感とフルーティさが並ぶ方向とされ、Ya Layl ラインの一本でバージニア葉ベース、UAE産と記録がある。',
  'layalina:ya layl gum':
    'チューインガムを軸にした味で、甘さと清涼感の両方向に分類されている。Ya Layl ラインに属し、ベースはバージニア葉、製造はUAEとされる。',
  'layalina:ya layl lemon':
    'レモン単体で構成され、方向性はフルーティ系とされている。Ya Layl ラインのバージニア葉ベースで、UAEで製造されていると製品データに記載がある。',
  'layalina:ya layl lemon mint':
    'レモンとミントの二本立てという内容。清涼感寄りのフルーティ方向に分類され、Ya Layl ラインのバージニア葉ベース、産地はUAEと登録されている。',
  'layalina:ya layl mango':
    'マンゴーのみを使ったフルーティ系という登録内容になっている。Ya Layl ラインの一本で、バージニア葉をベースにUAEで作られているとされる。',
  'layalina:ya layl mango cream':
    'マンゴーにアイス系を合わせた構成。フルーティさとクリーミーさが並ぶ方向とされ、Ya Layl ラインのバージニア葉ベース、UAE産と記載がある。',
  'layalina:ya layl mastic gum':
    'マスティックガムを冠した一本で、味の登録はチューインガム。方向性はスパイス感寄りに分類され、Ya Layl ラインのバージニア葉ベース、UAE産とされる。',
  'layalina:ya layl melon':
    'ハニーデューメロン単体という登録で、方向性のデータは付与されていない。Ya Layl ラインのバージニア葉ベースにあたり、産地はUAEとされている。',
  'layalina:ya layl mint':
    'ミント単体で清涼感方向のフレーバー。Ya Layl ラインの基本的な一本で、ベースはバージニア葉、UAEで製造されていると製品データにある。',
  'layalina:ya layl mint cream':
    'ミントにアイス系を重ねた構成。清涼感とクリーミーさが同居する方向に分類され、Ya Layl ラインのバージニア葉ベース、UAE産と記録されている。',
  'layalina:ya layl orange cream':
    'オレンジとアイス系を組んだ味づくり。フルーティかつクリーミーな方向とされ、Ya Layl ラインに属するバージニア葉ベースのUAE製と記載がある。',
  'layalina:ya layl peach cream':
    'ピーチにアイス系を合わせた一本。方向性はフルーティとクリーミーの両方が挙がっており、Ya Layl ラインのバージニア葉ベース、UAE産とされる。',
  'layalina:ya layl strawberry':
    'ストロベリー単体の構成で、方向性はベリー系と登録されている。Ya Layl ラインの一本にあたり、バージニア葉ベースで産地はUAEと記載がある。',
  'layalina:ya layl strawberry cream':
    'ストロベリーにアイス系を重ねた構成。ベリー感とクリーミーさが並ぶ方向とされ、Ya Layl ラインのバージニア葉ベースでUAE製と記録されている。',
  'layalina:ya layl vanilla':
    'バニラのみを使ったクリーミー方向のフレーバー。Ya Layl ラインに属し、ベースはバージニア葉、UAEで製造されているとデータに記されている。',
  'layalina:ya layl watermelon':
    'スイカ単体という構成で、フルーティ系に分類されている。Ya Layl ラインのバージニア葉ベースであり、産地はUAEと製品データに記録がある。',
  // AL-SULTAN — smokedex.info の製品データ (味の構成・方向性・ベース葉) を要約 (2026-09 時点)。
  // 公式サイト al-sultan.com は robots.txt で全面クロール禁止のため参照していない。
  'al-sultan:5 apples':
    'アップルとダブルアップルにアニスを重ねた構成が製品データに記載されている。方向性は酸味寄りとスパイス感の二軸で、ベースにはバージニア葉が用いられるとされる。',
  'al-sultan:black grape':
    '味の構成はグレープ単体として登録されている一本。方向性の区分は製品データ上には示されておらず、ベースにはバージニア葉が使われるとされている。',
  'al-sultan:blackberry':
    'ブラックベリーを主体としたフレーバーで、方向性はベリー系に分類されている。ベース葉はバージニア葉と記載されており、商品名どおり単一の果実で構成される。',
  'al-sultan:blueberry':
    'ブルーベリー単体の味わいとして登録された一本。方向性はベリー系に区分され、使用されるベース葉はバージニア葉とされている。商品名がそのまま内容を示す。',
  'al-sultan:cappuccino':
    '製品データ上の味の構成はコーヒーで、方向性はクリーミーに区分されている。商品名のとおりカプチーノを想定したコーヒー系の一本で、ベースはバージニア葉とされる。',
  'al-sultan:cherry':
    '味の構成はチェリーのみと登録されており、方向性はフルーティに区分されている。ベースにはバージニア葉が用いられるとされ、商品名どおり単一果実の内容となっている。',
  'al-sultan:cherry berry':
    'チェリーに各種ベリーを合わせた組み合わせとして記載されている。方向性はフルーティとベリー系の二つが挙げられ、ベース葉にはバージニア葉が使われるとされる。',
  'al-sultan:cinnamon':
    'シナモンを主軸に据えた構成で、方向性はスパイス感に分類されている。製品データではベースにバージニア葉が用いられるとされ、香辛料名を冠した単一フレーバーにあたる。',
  'al-sultan:cinnamon gum':
    'チューインガムとシナモンを組み合わせた内容として登録されている。方向性には清涼感とスパイス感の二つが挙げられ、ベース葉はバージニア葉と記載されている。',
  'al-sultan:coconut':
    'ココナッツ単体の構成で、方向性はナッツ系に区分されている。製品データ上のベース葉はバージニア葉であり、商品名がそのまま味の内容を示すかたちとなっている。',
  'al-sultan:energy drink':
    'エナジードリンクを模した味の構成とされ、方向性は甘めに分類されている。ベースにはバージニア葉が使われると記載されており、果実名を冠さないドリンク系の一本。',
  'al-sultan:fruit':
    '複数の果実を合わせたフルーツミックスとして登録されている一本。方向性はフルーティ、ベース葉はバージニア葉とされ、特定の果実名を冠さない構成となっている。',
  'al-sultan:grape lemon':
    'グレープとレモンを掛け合わせた構成が製品データに示されている。方向性はフルーティのみが挙げられ、ベースにはバージニア葉が用いられるとされている。',
  'al-sultan:grape mint':
    'ミントとグレープを組み合わせた内容として記載されている。方向性は清涼感とフルーティの二つで、ベース葉にはバージニア葉が使われるとされている。',
  'al-sultan:ice apple':
    'アップルにミントとメンソールを重ねた構成として登録されており、商品名のIceはこのメンソールに対応する。方向性は清涼感とフルーティで、ベースはバージニア葉とされる。',
  'al-sultan:ice cantaloupe':
    'ミントとハニーデューメロン、メンソールを合わせた構成と記載されている。方向性は清涼感とフルーティに分類され、ベース葉にはバージニア葉が使われるとされる。',
  'al-sultan:ice cherry':
    'チェリーにミントとメンソールを加えた構成として登録されている。方向性は清涼感とフルーティの二軸で、ベースにはバージニア葉が用いられるとされている。',
  'al-sultan:ice double apple':
    'ダブルアップルとアニスに、ミントとメンソールを重ねた構成とされる。方向性は清涼感・酸味寄り・スパイス感の三つが挙げられ、ベース葉はバージニア葉と記載されている。',
  'al-sultan:ice kaki':
    '味の内訳は製品データに登録されておらず、方向性として清涼感とフルーティが示されているのみ。商品名のIceが示すとおりの冷涼系にあたり、ベースはバージニア葉とされる。',
  'al-sultan:ice lemon':
    'レモンとメンソールという二つの要素で構成されると記載されている。方向性は清涼感とフルーティに区分され、ベース葉にはバージニア葉が使われるとされている。',
  'al-sultan:ice lemon mint':
    'ミント・レモン・メンソールの三要素を合わせた内容として登録されている。方向性は清涼感とフルーティに区分され、ベースにはバージニア葉が使われるとされる。',
  'al-sultan:ice orange':
    'オレンジにミントとメンソールを合わせた構成が製品データに記されている。方向性は清涼感とフルーティの二つで、ベース葉はバージニア葉とされている。',
  'al-sultan:lemon':
    'レモン単体の味の構成として登録されており、方向性はフルーティに分類される。ベースにはバージニア葉が使われるとされ、柑橘の名をそのまま冠した一本といえる。',
  'al-sultan:lemon mint':
    'ミントとレモンの二種を組み合わせた構成とされている。方向性には清涼感とフルーティが挙げられ、ベースにはバージニア葉が用いられると記載されている。',
  'al-sultan:mango':
    'マンゴー単体で構成されるフレーバーとして登録されている。方向性はフルーティ、ベース葉はバージニア葉とされ、商品名がそのまま味の内容を表すかたちとなっている。',
  'al-sultan:mint':
    'ミントのみで構成された一本として製品データに記載されている。方向性は清涼感に分類され、ベースにはバージニア葉が用いられるとされる、シンプルな内容の銘柄。',
  'al-sultan:mint gum':
    'ミントとチューインガムを合わせた内容として登録されている。方向性としては清涼感だけが挙げられており、ベース葉にはバージニア葉が使われるとされている。',
  'al-sultan:passion':
    'パッションフルーツを単体で用いた構成と記載されている。方向性はフルーティに区分され、ベースにはバージニア葉が使われるとされる、果実名そのままの一本。',
  'al-sultan:pineapple':
    'パイナップルを単一の要素として構成したフレーバーと記載されている。方向性の区分はフルーティで、ベースに用いられるのはバージニア葉とされている。',
  'al-sultan:strawberry':
    'ストロベリー単体の構成として製品データに登録されている。方向性はベリー系に分類され、ベース葉にはバージニア葉が使われるとされる、商品名どおりの内容。',
  'al-sultan:two apples':
    'ダブルアップルにアニスを合わせた構成として記載されている。方向性は酸味寄りとスパイス感の二軸で、ベースにはバージニア葉が用いられるとされている。',
  'al-sultan:waldmeister':
    '味の構成はウッドラフ（ヴァルトマイスター）と登録されている一本。方向性はフルーティに分類され、ベースにはバージニア葉が使われると記載されている。',
  'al-sultan:watermelon':
    'スイカ（ウォーターメロン）を単体で用いた構成として製品データに記載がある。方向性はフルーティに区分され、ベースにはバージニア葉が使われるとされている。',
  // Al Tawareg — smokedex.info の製品データ (味の構成・方向性・ベース葉) を要約 (2026-09 時点)。
  'al-tawareg:50g all american whiskey':
    '製品データではアルコール系の味に分類され、方向性はドリンク寄りかつ酸味寄りとされている。ベースたばこはバージニア葉、生産国はヨルダンと記載されている。',
  'al-tawareg:50g citrus lemon':
    'ライムとレモンを組み合わせた構成として登録されており、方向性はフルーティに区分される。ヨルダンで作られ、バージニア葉をベースにした銘柄とされる。',
  'al-tawareg:50g double apple':
    '商品名のとおりダブルアップル系で、味の構成はアップルとアニスとされている。方向性はフルーティかつ酸味寄り、ベースはバージニア葉で、ヨルダンで生産される50gの製品。',
  'al-tawareg:50g guava kuava':
    'グァバ単体の味として製品データに記載され、方向性はフルーティに区分されている。ベースはバージニア葉、原産国はヨルダンで、50gのパッケージで扱われる銘柄。',
  'al-tawareg:50g sweet honey':
    'ハチミツの味で登録され、甘め方向のカテゴリに置かれている一本。ベースたばこにはバージニア葉が使われ、生産国はヨルダン、内容量は50gと記載されている。',
  'al-tawareg:banana split al tawareg 50 gram box':
    'チョコレート・バナナ・バニラの三つを組み合わせた構成とされ、方向性は甘め。ヨルダンのメーカーによる、バージニア葉ベースの50gボックス製品と記載されている。',
  'al-tawareg:cappuccino al tawareg 50 gram box':
    'カプチーノを冠するものの、味データ上の登録はコーヒーで、方向性は甘め寄りとされている。バージニア葉をベースとし、ヨルダンで生産される50gの製品。',
  'al-tawareg:cherry blossom al tawareg 50 gram box':
    '味の登録はチェリーで、方向性はフルーティに区分されている。ベースはバージニア葉、産地はヨルダンと記され、50g入りとして扱われている銘柄。',
  'al-tawareg:citrus mint al tawareg 50 gram box':
    'ミントとレモンの組み合わせとして記載され、清涼感とフルーティの二方向に分類される。ヨルダン製で、ベースたばこにはバージニア葉が使われるとされる。',
  'al-tawareg:dark chocolate al tawareg 50 gram box':
    'チョコレートの味で登録されており、甘めと酸味寄りの両方向が示されている。バージニア葉をベースとするヨルダン産の製品で、50gのパッケージとされる。',
  'al-tawareg:fresh kiwi al tawareg 50 gram box':
    'キウイにメンソールを合わせた構成と記載され、清涼感のあるフルーティ系に分類されている。生産国はヨルダン、ベースはバージニア葉で、50g入りの銘柄。',
  'al-tawareg:juicy plum al tawareg 50 gram box':
    'プラムの味として製品データに登録され、フルーティ方向に区分される。ヨルダンで作られるバージニア葉ベースの銘柄で、50gのボックスで展開されている。',
  'al-tawareg:mixed grape al tawareg 50 gram box':
    '商品名どおりぶどう系で、製品データ上はグレープに分類され、方向性はフルーティとされている。ベースたばこはバージニア葉、原産国はヨルダンと記載。',
  'al-tawareg:orange cream al tawareg 50 gram box':
    'オレンジとバニラを合わせた構成として登録され、フルーティかつクリーミーな方向に分類されている。ヨルダン産でベースはバージニア葉、50g入りとされる。',
  'al-tawareg:sweet melon al tawareg 50 gram box':
    'ハネデューメロンとスイカを組み合わせた味とされ、甘めのフルーティ系に位置づけられている。バージニア葉ベースで製造はヨルダン、50gのボックス入り。',
  'al-tawareg:triple apple al tawareg 50 gram box':
    'トリプルアップルの名を持つが、味の登録はアップル単体で、フルーティに分類されている。ヨルダンのメーカー製で、ベースはバージニア葉、50g入りと記載。',
  'al-tawareg:wild apricot al tawareg 50 gram box':
    'アプリコットにベリーを組み合わせた構成として記載され、フルーティ方向に区分される。バージニア葉を使ったヨルダン産の製品で、50gのボックス展開。',
  'al-tawareg:wild watermelon al tawareg 50 gram box':
    'スイカとベリーを合わせた味で登録され、フルーティおよびベリー系の方向に分類されている。原産はヨルダン、ベースたばこはバージニア葉で、50g入り。',
  // ALFAKHAMAH — smokedex.info の製品データ (味の構成・方向性・ベース葉) を要約 (2026-09 時点)。
  'alfakhamah:blueberry':
    'ブルーベリーの味として製品データに登録され、方向性はベリー系に分類されている。ほかの素材の記載はなく、商品名どおり単一のベリーで組み立てられた構成とされる。',
  'alfakhamah:cherry':
    'チェリー単体の構成として記載されており、方向性はフルーティに区分される銘柄。味データ上はほかの素材を伴わず、商品名そのままのシンプルな組み立てとされている。',
  'alfakhamah:freeze passion fruit mango':
    'マンゴーとパッションフルーツにメンソールを合わせた構成と記載され、清涼感のあるフルーティ系に分類される。商品名の Freeze はこのメンソールを含む組み立てに対応する。',
  'alfakhamah:grape':
    '味の登録はグレープのみで、方向性はフルーティに位置づけられている。ほかの果実やミントの記載はなく、ぶどう系の単一フルーツとして整理されている銘柄。',
  'alfakhamah:guava':
    'グァバの味として分類され、フルーティに加えて酸味寄りの方向も併記されている。製品データ上はほかの素材を伴わず、グァバ単体で構成された一本とされる。',
  'alfakhamah:ice mint':
    'ミントとメンソールの二つで構成され、方向性は清涼感に区分されている。商品名の Ice は、このメンソールを含む冷涼側の組み立てに対応するものとされる。',
  'alfakhamah:melon':
    'ハネデューメロンの味として登録され、方向性はフルーティに分類されている。ほかの果実の記載はなく、メロン単体で組み立てられた構成と読み取れる銘柄。',
  'alfakhamah:mint':
    '商品名どおりミント単体の構成で、方向性は清涼感のカテゴリに置かれている。メンソールの記載はなく、製品データ上はミントのみで組み立てられた味とされる。',
  'alfakhamah:mojito':
    'アルコール・ミント・レモンを組み合わせた構成として記載されている。清涼感、フルーティ、ドリンク寄り、酸味寄りと、複数の方向にまたがって分類される一本。',
  'alfakhamah:orange':
    '商品名どおりオレンジの味で登録され、方向性はフルーティに区分されている。ほかの素材の記載はなく、柑橘単体で組み立てられた構成とされる銘柄。',
  'alfakhamah:passion fruit ice tea':
    'アイスティーとパッションフルーツを合わせた構成とされる。ティー系・清涼感・フルーティ・ドリンク寄りに分類され、名前どおり紅茶を軸にした一本と読み取れる。',
  'alfakhamah:peach':
    'ピーチ単体の味として製品データに載り、方向性はフルーティに分類されている。桃以外の素材は記載されておらず、商品名そのままの構成として整理されている。',
  'alfakhamah:peach ice tea':
    'ピーチとアイスティーの組み合わせで登録され、ティー、清涼感、フルーティ、ドリンク寄りと幅広く区分されている。商品名どおり、桃の紅茶を想定した構成。',
  'alfakhamah:pineapple':
    'パイナップルの味として記載され、方向性はフルーティに区分されている。ほかの果実やミントの記載はなく、単一のトロピカルフルーツで構成された銘柄とされる。',
  'alfakhamah:strawberry':
    'ストロベリーのみで構成され、方向性はフルーティに置かれている。製品データ上はほかの素材との組み合わせが示されておらず、いちご単体の味として登録されている。',
  'alfakhamah:two apple':
    'ダブルアップルにアニスを加えた構成として登録され、酸味寄りかつスパイス感のある方向に分類される。商品名の Two Apple はこのダブルアップル系を指すとされる。',
  // Khalil Maamoon — smokedex.info の製品データ (味の構成・方向性・ベース葉) を要約 (2026-09 時点)。
  // 同サイトの原産国欄は登録上の値で製造国の裏付けにならないため記載していない。
  'khalil-maamoon-tobacco:blueberry mint':
    '味の軸として挙がっているのはブルーベリーで、方向性は甘めのフルーティ系という位置づけ。商品名が示すとおりミントを組み合わせた一本であり、ベースにはバージニア葉が使われる。',
  'khalil-maamoon-tobacco:cactus lime':
    'カクタス（サボテン）とライムという二つの素材で味が組み立てられている。甘さとフルーティさに酸味寄りの性格が重なる方向とされ、葉はバージニア種が用いられている。',
  'khalil-maamoon-tobacco:fancy grape':
    '味の要素としてはグレープ単体が挙げられているフレーバー。方向性はフルーティさとクリーミーさの二本立てに分類され、ベースにはバージニア葉が使われている。',
  'khalil-maamoon-tobacco:grape malakee':
    'グレープだけを軸に据えたシンプルな味の構成。製品データ上は甘めのフルーティ系という分類で、ベースの葉にはバージニア種が使われている一本といえる。',
  'khalil-maamoon-tobacco:grape mint':
    'ミントとグレープを合わせた組み立てになっているフレーバー。甘さとフルーティさに清涼感が重なる方向へ分類され、バージニア葉をベースとする構成だ。',
  'khalil-maamoon-tobacco:ice apple':
    'アップルにメントールを重ねた二要素で味が作られているとされる。方向性は甘め・清涼感・フルーティの三つにまとめられ、ベースの葉はバージニア種。',
  'khalil-maamoon-tobacco:ice blackberry':
    'ブラックベリーとメントールの組み合わせが味の骨格をなしている。甘さと清涼感を伴うフルーティ系という方向づけがなされており、葉はバージニア種が使われる。',
  'khalil-maamoon-tobacco:ice cream blueberry vanilla':
    'アイス、ブルーベリー、バニラという三つの要素で味が構成されるフレーバー。甘さとクリーミーさに清涼感が加わる方向に分類され、ベースはバージニア葉とされている。',
  'khalil-maamoon-tobacco:melon mint':
    'ミントとハニーデューメロンを合わせた味の構成をとる。甘め・清涼感・フルーティという方向性が示されており、ベースの葉にはバージニア種が使われる。',
  'khalil-maamoon-tobacco:mint':
    '味の要素はミント単体のみという、きわめてシンプルな構成のフレーバー。方向性も清涼感を中心にまとめられており、ベースにはバージニア葉が用いられているとされる。',
  'khalil-maamoon-tobacco:peach aroma':
    'ピーチひとつで味が組み立てられている銘柄。製品データで挙がっている方向性はフルーティ系のみで、ベースの葉にはバージニア種が使われるという内容になっている。',
  'khalil-maamoon-tobacco:raspberry':
    'ラズベリーを単体で味の中心に据えた構成。甘さとフルーティさに酸味寄りの要素が加わる方向へ分類され、ベースにはバージニア葉が使われているという。',
  'khalil-maamoon-tobacco:two apple':
    'ダブルアップルにアニスを合わせた組み立てが味の中身とされる一本。方向性としては酸味寄りとスパイス感の二つが挙がっており、ベースの葉はバージニア種。',
  'khalil-maamoon-tobacco:watermelon mint':
    'ミントとウォーターメロンという二素材で味が構成されているフレーバー。甘め・清涼感・フルーティという方向に位置づけられ、ベースにはバージニア葉が使われる。',
  // Al Waha — smokedex.info の製品データ (味の構成・方向性・ベース葉・原産国) を要約 (2026-09 時点)。
  // 略称名 (LMO / CAKT 等) は smokedex 側で展開された味のみを採用し、名前からの推測はしていない。
  'al-waha:69':
    'コーラとオレンジを組み合わせた味の構成として記録されている。甘めのフルーティさとドリンク系という方向性で分類され、バージニア葉をベースにヨルダンで作られているとされる。',
  'al-waha:blueberry':
    '味の登録はブルーベリー単体で、方向性もベリー系のみが挙げられているフレーバー。ベースにはバージニア葉が使われ、製品データ上の生産国はヨルダンとなっている。',
  'al-waha:cola':
    'コーラを味の軸に据えた構成で、甘めのドリンク系という方向に分類されている。使用される葉はバージニア種、製造地はヨルダンとデータには記載されている。',
  'al-waha:crazy apple':
    '味の要素としてはアップルのみが登録されており、方向性もフルーティ系に絞られている。ベースはバージニア葉で、ヨルダン製造のラインに属する一本とされる。',
  'al-waha:hawaii beach':
    'パイナップル、ココナッツ、クリームという三つの要素で味が組み立てられている。甘さとフルーティさにクリーミーな方向が加わると分類され、葉はバージニア種、生産はヨルダン。',
  'al-waha:jlt':
    '味の構成はカクタス（サボテン）とレモンの組み合わせとして記録されている。甘めのフルーティさに酸味寄りの方向性が重なるとされ、バージニア葉をベースとするヨルダン産の製品。',
  'al-waha:lazourdi':
    'チューインガムとシナモンを合わせた味の組み立てになっている。方向性は甘さとスパイス感という分類で、ベースの葉はバージニア種、製造国はヨルダンと登録されている。',
  'al-waha:memories':
    'ミント、ピーチ、アイスティーの三要素から構成されるフレーバーとされる。ティー系およびドリンク系として扱われ、清涼感とフルーティさを伴う方向に分類されている。',
  'al-waha:nw rain':
    'ハニーにライムとレモンを合わせた構成が味の骨格になっている。分類は甘めのフルーティ系で、バージニア葉をベースとし、生産国はヨルダンと記録されている一本。',
  'al-waha:orange cream':
    'オレンジとクリームという二つの要素で味が構成されているフレーバー。甘さとフルーティさにクリーミーな方向性が加わるとされ、葉はバージニア種、製造地はヨルダン。',
  'al-waha:pan rasna':
    '味の登録内容はスパイスのみで、方向性もスパイス感に分類されている。ベースにはバージニア葉が用いられており、製品データ上はヨルダンで作られているとされる。',
  'al-waha:peach':
    'ピーチ単体を味の軸とした構成として記録されているフレーバー。方向性はフルーティ系のみが挙げられ、バージニア葉をベースにヨルダンで製造されているとされる。',
  // Zumerret — smokedex.info の製品データ (味の構成・方向性) を要約 (2026-09 時点)。Blue Edition ライン。
  'zumerret:blue edition ambrosia':
    'ハネデューメロンをフレーバーに据えた、Blue Edition の一銘柄。製品データ上の方向性はフルーティに分類され、原産国は米国とされる。',
  'zumerret:blue edition code 007':
    '米国を原産とする Zumerret の Code 007 は、複数の果実を合わせたフルーツミックスとして登録されている。製品データ上の方向性の分類はフルーティ一系統。',
  'zumerret:blue edition fakfakhina':
    'アップル、グレープ、ペア、ストロベリーにフルーツミックスを重ねた構成として登録されている。フルーティかつベリー寄りの方向性とされ、米国産の製品にあたる。',
  'zumerret:blue edition grape':
    'フレーバーはグレープ単体として登録されており、方向性もフルーティに分類されている。ぶどうの味わいを軸にした、米国産 Zumerret の一銘柄。',
  'zumerret:blue edition green lemon':
    '商品名は Green Lemon だが、製品データ上のフレーバー表記はライムとなっている。方向性はフルーティに分類され、原産は米国とされる。',
  'zumerret:blue edition misty blend':
    'キウイ、オレンジ、ストロベリーを組み合わせた構成と記載されている銘柄。フルーティでベリー寄りの方向性に分類され、製造国は米国と記録されている。',
  'zumerret:hookah tobacco blue edition ambrosia':
    '米国を原産地とする Zumerret の Ambrosia で、味の構成はハネデューメロンと記録されている。方向性についてはフルーティのみが挙げられている。',
  'zumerret:hookah tobacco blue edition fakfakhina':
    'Fakfakhina は、りんご・ぶどう・洋なし・いちごとフルーツミックスからなると記される銘柄。製品データではフルーティおよびベリー方向、生産国は米国。',
  'zumerret:hookah tobacco blue edition grape':
    '米国で製造される Zumerret のグレープ味。データベース上のフレーバー表記はぶどう単一で、方向性についてもフルーティのみが挙げられている。',
  'zumerret:hookah tobacco blue edition green lemon':
    'ライム風味として記載されている、米国産の一銘柄。Green Lemon という名称ながら、製品データ上の味の分類はライム、方向性はフルーティとなっている。',
  'zumerret:hookah tobacco blue edition misty blend':
    'Misty Blend のフレーバー表記はキウイ・オレンジ・いちごの三種とされる。米国産で、方向性はフルーティとベリーの二系統に分類されている。',
  // AFZAL — smokedex.info の製品データ (味の構成・方向性・ベース葉) を要約 (2026-09 時点)。
  'afzal:hookah molasses berry blast':
    'キウイ、ブラックベリー、ミント、ブルーベリーにベリー類を重ねた構成として登録されている。清涼感とフルーティ・ベリー方向が併記され、バージニア葉ベースのインド産。',
  'afzal:hookah molasses gingerelle':
    'ジンジャーとライムの組み合わせとして記録されている銘柄。方向性はフルーティかつ酸味寄りに分類され、バージニア葉を用いたインド製と記載されている。',
  'afzal:hookah molasses gum mastic':
    'フレーバーはチューインガム、すなわちガム系として登録されている。甘めとスパイス感の両方向に分類され、インドで作られるバージニア葉ベースの製品にあたる。',
  'afzal:hookah molasses honey':
    'フレーバー登録はハチミツのみで、製品データ上の方向性も甘め一系統にまとめられている。バージニア葉をベースとする、インド生産の molasses シリーズの一つ。',
  'afzal:hookah molasses lemon tea':
    'レモンの味わいを軸に、紅茶系・甘め・夏向き・フルーティといった複数の方向性が併記されている。製造国はインドで、ベースにはバージニア葉が使われるとされる。',
  'afzal:hookah molasses lychee':
    'ライチの風味として登録されており、製品データ上の方向性の分類は甘めのみ。原産国はインドで、土台となるたばこ葉はバージニア葉と記録されている。',
  'afzal:hookah molasses pan masala supreme':
    '商品名のとおりパーンマサラを冠した銘柄で、フレーバーの登録はスパイス。方向性は酸味寄りとスパイス感に分類され、バージニア葉を使うインド産とされる。',
  'afzal:hookah molasses pan raas':
    'フレーバー表記はスパイス、方向性についてもスパイス感のみと記されるパーン系の一本。インドで製造される製品で、ベースにはバージニア葉が用いられている。',
  // Nakhla — smokedex.info の製品データ (味の構成・方向性・ベース葉) を要約 (2026-09 時点)。
  // El Nakhla ライン以外 (Classic / El Basha / Mizo) は smokedex 側との対応が確定できず未記載。
  'nakhla:el nakhla banana':
    'バナナの味わいで構成される El Nakhla ラインの一銘柄。方向性はフルーティとクリーミーの二系統に分類され、バージニア葉を用いたエジプト産と記載される。',
  'nakhla:el nakhla coconut':
    'フレーバー表記はココナッツ単体で、方向性については甘めのみが挙げられている。エジプトで作られる、バージニア葉をベースとした製品と記録されている。',
  'nakhla:el nakhla mandarin':
    'マンダリンの味わいを軸にした銘柄として登録されている。製品データ上の方向性の分類はフルーティのみで、バージニア葉を土台とするエジプト産にあたる。',
  'nakhla:el nakhla vanilla':
    'バニラの風味として記録され、甘めとクリーミーという二つの方向性が併記されている。製造国はエジプト、ベースにはバージニア葉が使われるとされる。',
  // DEUS — htreviews.org のメインライン各ページ (公式説明・評価分布・リピート意向・レビュー) と
  // 日本の輸入元 sakurashisha.jp の商品説明を要約 (2026-09 時点)。Black Currant は各ソース未掲載のため未記載。
  // 財務省公告の旧表記 Gynness = Guinness、Pink Grapefruit = Rose Grapefruit (htreviews の露語名 «Розовый грейпфрут») は同一銘柄として説明を共有。
  'deus:base':
    'DEUSメインラインのノンアロマ・ベース。香料を加えず煮込みバーレイの落ち着いた自然なタバコ感に、ほのかなチョコと軽い渋み、草っぽい酸味が乗る。htreviewsでは評価5件と少数ながらリピート意向100%で、ミックスに足して強度を上げたり過剰な香料を薄める道具として好評、耐熱性も高い。',
  'deus:black berry':
    'ブラックベリーの濃厚な果実感を軸に、艶のある甘みと上品な酸味が長く余韻に残るベリー系フレーバー。',
  'deus:black ji':
    'クリーミーなアイスクリームにイラン産サフランを合わせた個性派デザート。htreviewsでは好みが真っ二つに割れ (評価68件・4点43%/5点26%、リピート意向70%)、低火力ではアイスが、高火力ではサフランが前に出るとされる。ヨーグルトやバニラ、ベリー系と好相性だが、ミックスでは他を塗り潰しやすいので少量から。',
  'deus:blackberry wine':
    'ブラックベリーワインの繊細な香りにベリーのブーケと軽いアルコール感、が公式説明。htreviewsでは酷評寄りで (評価63件・3点以下62%、リピート意向46%)、ワイン感はほぼなくブラックベリーが石鹸っぽいという指摘が多い。ソロより酸味のあるベリーやトロピカル系とのミックス向きで、火力を上げると石鹸感が強まる。',
  'deus:blueberry yogurt':
    'ヨーグルトのクリーミーさとブルーベリーの甘さを合わせた穏やかなデザート系。htreviewsでは4点が59%と安定 (評価48件、リピート意向67%) で、ブルーベリーは石鹸感がなく自然との声が多い一方、ヨーグルト感は薄くクリーミーなブルーベリーに近いとの指摘が目立つ。ミックスでは埋もれやすく30〜50%以上が推奨。',
  'deus:catmint':
    '甘いミントにパフュームの深みを重ねたDEUSの看板ミント。htreviewsでは評価123件で4点以上97%・リピート意向97%と圧倒的な支持で、清涼剤の冷たさはほぼなくスペアミントガムのような甘い爽やかさと軽い香水の余韻が特徴。梨・キウイ・青リンゴなどグリーン系とのミックスに特に好評で、ソロで吸えるミントとしても挙がる。',
  'deus:champagne':
    '甘く濃厚なアスティ系スパークリングワインに軽い酸味と発泡感、が公式説明。htreviewsでは辛口の安いスパークリングに近く発泡感はほぼ感じないという声が大半 (評価51件・4点以上56%、リピート意向72%)。ソロでは単調でミックスのアルコール系ベースとして活躍し、イチゴ・パイナップル・洋梨との組み合わせが勧められる。',
  'deus:cherry jelly':
    'ジューシーなチェリーゼリーをうたうベリー系。htreviewsでは3点が60%と低調で (評価30件、リピート意向48%)、石鹸感や種の苦味がなく吸いやすい反面、チェリーが水っぽく弱くゼリー感も薄いという指摘が多い。控えめな味を好む人向けで、過熱すると渋みやアーモンド様の苦味が出る。',
  'deus:cola':
    '甘くほどよくスパイシーな定番コーラを狙ったドリンク系。htreviewsでは酷評が優勢で (評価57件・3点以下68%、リピート意向24%)、気の抜けたコーラやコーラグミのような味でタバコベースの草っぽさが出やすいとの声が多い。ソロには不向きでミックスのベース用途に限るという意見が大半。',
  'deus:cooler':
    '冷感 (クーリング) 専用のミックス用フレーバー。htreviewsでは評価24件・5点54%、リピート意向90%と高評価で、余計な雑味がなく冷たさが最後まで持続する点が支持されている。効きが強いので数枚〜全体の3〜5%程度に留めるのが定石で、入れすぎると吸えなくなるという警告が複数ある。',
  'deus:elderberry':
    'エルダーフラワーの甘酸っぱい香りに渋みのあるベリー感を乗せた一本。htreviewsでは評価22件・4点以上55%、リピート意向72%で、ライチや紅茶を思わせる花の香りを伴う甘酸っぱいベリーとして概ね好評だが鮮やかさは控えめ。一部ロットで強い喉への刺激を報告する声が複数あり、蜂蜜や茶系とのミックスが勧められている。',
  'deus:elderberry wine':
    'エルダーベリーの奥行きのあるベリー感に、ワイン風のドライなニュアンスを重ねた構成。軽さよりも、静かに広がる重厚さが特徴です。',
  'deus:flower perfume':
    '花束のように華やかなフローラルアロマに、軽やかな甘みを添えた香水系フレーバー。甘みは軽く、花の香調が主体の構成です。',
  'deus:green apple':
    'シャープな酸味とみずみずしさを持つ青リンゴ。htreviewsでは評価31件・3点42%、リピート意向40%と伸び悩み、酸味はあるものの果汁感が薄く、アニスや石鹸のような後味を指摘する声が目立ちます。過熱すると味が抜けやすく、ソロより酸味担当としてミックス向きとされます。',
  'deus:guinness': DEUS_GUINNESS,
  'deus:gynness': DEUS_GUINNESS,
  'deus:jasmine pear':
    'シャキッとした中国梨にジャスミンの余韻、が公式説明。htreviewsでは4点52%が中心 (評価53件、リピート意向64%) だが、実際はジャスミンが主役で梨はほぼ感じないという声が大多数。ジャスミンは茶葉のような自然な香りで好評な一方、高火力では渋みや苦味が出るため炭は控えめに。紅茶系やベリーとのミックスに向く。',
  'deus:kiwi':
    '熟したキウイの果肉をうたうフルーツ系。htreviewsでは評価が割れ (評価41件・4点45%だが1〜2点も19%、リピート意向64%)、甘いジャム状のキウイと評する声と、皮のような草っぽさや未熟な渋みばかりでキウイに感じないという声が並ぶ。ソロでは単調になりやすく、酸味のあるフルーツやドリンク系とのミックス向き。',
  'deus:love is':
    'ガム「Love is」を再現した一本で、吸い込みはジューシーな苺、吐き出しは優しいバナナの余韻。htreviewsでは評価が真っ二つ (82件・リピート意向49%) で、ガムの再現度を評価する声と、化学的な甘さや20分前後で香りが抜けるという不満が並ぶ。',
  'deus:mango pineapple':
    '完熟マンゴーの濃厚な甘みに、パイナップルの爽やかな酸味を添えたトロピカル系。htreviewsでは評価36件で3点が47%、リピート意向58%と中庸で、実際は酸味のあるパイナップルが主役でマンゴーは控えめという声が大半。青臭さのない素直な甘さは好評ですが、ソロだと単調になりやすくミックス向きとされます。',
  'deus:marmelade':
    '甘酸っぱいマーマレードをグミベア風のキャンディ感で仕上げ、ベリーのニュアンスが重なるテイスト。htreviewsでは評価37件のうち1〜2点が49%、リピート意向33%と酷評優勢で、ソロでは酸味も甘みも薄く輪郭がないという声が多数。一方でミックスのベースにすると甘酸っぱさが活きるという擁護もあります。',
  'deus:melon':
    '公式は「熟した果汁たっぷりのメロン」だが、htreviewsでは青くて甘みの薄い乾いたメロンという評価が支配的 (14件・リピート意向0%)。ジューシーさが無くタバコ葉の風味が前に出るとの不満が多く、使うならミックスの脇役向きという声に留まる。',
  'deus:orange blossom':
    'オレンジそのものではなく、オレンジの花と皮を合わせた香水的なフローラル。htreviewsでは好みが真っ二つ (51件・1点20%/4点37%、リピート意向57%) で、石鹸や芳香剤と切り捨てる声と、少量で柑橘系やベリー系ミックスに花の輪郭を足す道具として評価する声が並ぶ。',
  'deus:orange tic tac':
    'オレンジ味のTic Tacを狙った、キャンディ調の甘いオレンジにミント様の軽い清涼感が乗る。htreviewsでは再現度が高いと好意的 (18件・4点67%、リピート意向91%) で、ファンタ寄りとの声や粉っぽさ・酸味不足の指摘はあるがソロで気軽に楽しめる一本。',
  'deus:passion fruit':
    '甘酸っぱいトロピカルなパッションフルーツで、化学臭が少なく自然寄りの再現。htreviewsではソロだと果汁感や酸味が物足りないが、トロピカル系ミックスに酸味を足す道具として非常に優秀という評価で一致している (34件・4点59%、リピート意向70%)。',
  'deus:peonies':
    '芍薬の花をテーマにした、柔らかく甘さ控えめの白い花のフローラルにパウダーと軽い草の質感。htreviewsでは高評価 (63件・4点以上79%、リピート意向83%) で、ベリー系ミックスに花の輪郭を足す用途で特に支持される。ソロは好みが分かれ、Deusの葉は過熱しやすいので火力は控えめに。',
  'deus:pine':
    'モミの木の樹脂と木質を再現した、針葉というより松脂そのものの濃厚な香り。htreviewsではサウナやセージ、パンラス系スパイスの連想が多く (37件・リピート意向82%)、ソロは重すぎるので柑橘やハーブ系ミックスに10〜20%程度で使う道具として評価が固まっている。',
  'deus:pink grapefruit': DEUS_PINK_GRAPEFRUIT,
  'deus:pink skittles':
    '同ブランドのSkittlesより酸味を抑え甘さを足した、ベリーとフルーツのキャンディ。htreviewsでは酸っぱさが苦手な人向けの穏やかな派生と受け止められる一方 (34件・4点65%、リピート意向75%)、キャンディ感が弱くぼやけた印象でオリジナルのほうが良いという声が目立つ。',
  'deus:pomegranate mors':
    '渋みと甘酸っぱさを持つザクロのモルス (果実飲料) を再現した、種や皮の要素の無い飲料寄りのザクロ。htreviewsでは穏やかで薄く水っぽいとの指摘が多く評価は中庸 (42件・4点40%、リピート意向63%)、ソロより赤系ミックスの土台向き。Deusの葉は過熱しやすい点にも注意。',
  'deus:raspberry':
    '熟したラズベリーの甘酸っぱさを狙ったナチュラル系だが、実際は砂糖漬けやジャムのような甘さ主体で酸味は控えめ。htreviewsでは安定した中〜高評価 (44件・4点以上56%、リピート意向73%) で、Peoniesなど花系との相性が良い。火力を上げると化学的な甘さが出るので控えめが向く。',
  'deus:red':
    'バラとコスメのパウダーを核にした「ヴィンテージ香水」のフレーバー。htreviewsでは高評価 (111件・4点以上85%、リピート意向82%) で、ソロは重いが10〜30%をミックスに加えるとパウダリーな奥行きが出る道具として絶賛される。一方で蝋のようで受け付けないという酷評も少数ある。',
  'deus:rose grapefruit': DEUS_PINK_GRAPEFRUIT,
  'deus:skittles':
    '定番キャンディの甘酸っぱさを狙うが、実際はライム/レモン系の強烈な酸味が主役でベリー感は薄い。htreviewsでは支持が多く (167件・4点以上70%、リピート意向78%) 緑のSkittlesの再現と評されるが、ソロでは酸っぱすぎて疲れるという声が多く、フルーツ系ミックスの酸味ブースターとしての使い方が定着している。',
  'deus:sour berries':
    '酸味を効かせたミックスベリー。htreviewsでは他社の酸系ほど刺激的でなく吸いやすいと好評な一方、ベリーの種類は判別しづらいという声が多い (リピート意向81%)。ソロでは酸が強すぎるとして、20〜30%の酸味ブースターとしてミックスに使う人が主流。過熱すると喉を刺す。',
  'deus:sour pineapple':
    'はっきりした酸味を前面に出したパイナップル。htreviewsでは評価が割れ (評価26件・4点54%・3点以下46%)、酸が酢っぽく化学的で果実が霞むという指摘が目立つ。ソロは賛否あり、20〜30%までのミックス用として使う人が多く、喉への刺激も報告されている。',
  'deus:strawberry':
    '完熟いちごのジューシーな甘みを、丸みのある上品な香りで表現したストロベリー。htreviewsでは評価55件・4点55%、リピート意向86%と高評価で、フレッシュな果実というよりジャムに近く、吸い進めるほど甘さが増すのが共通の感想。ソロでもミックスでも使いやすい一方、過熱すると甘さが重くなるため熱は控えめが推奨。',
  'deus:tropic soda':
    'パイナップルにパッションフルーツを重ねたトロピカルソーダ。htreviewsでは評価が低めで (評価30件・3点以下60%・リピート意向43%)、炭酸感がなく普通のトロピカルミックスだという不満が大半。パッションフルーツが前に出て、味が薄く平坦という声も多い。',
  'deus:ultima':
    'クルミとジンジャーという珍しい組み合わせ。htreviewsでは辛くない穏やかなジンジャーが主役でクルミは後ろに控えめ、という感想が大勢 (評価49件・4点61%・リピート意向78%)。毎日吸う味ではないがユニークと好評で、同社Yuzuとの50/50やレモン系とのミックスが定番。',
  'deus:vanilla berries':
    'イチゴとラズベリーにバニラパウダーをまぶした、甘く柔らかなデザート系。htreviewsでは評価が中庸で (評価62件・4点42%・3点37%・リピート意向53%)、ベリーの種類が判別できずバニラは粉砂糖のようだという声が多い。ソロでは飽きやすく、甘みやバニラを足すミックス用とされる。',
  'deus:viola':
    'ふんわり甘いマシュマロの質感に、ヴィオラ（スミレ）のフローラルを重ねた上品な香り。マシュマロの甘さと花の香りがやさしく溶け合う構成です。',
  'deus:violet zephyr':
    'ふわりとしたゼフィール (ロシアのマシュマロ菓子) にスミレの花香を添えたデザート系。htreviewsでは粉砂糖のようなパウダリーで控えめな甘さが特徴とされ、評価は割れる (評価92件・4点以上54%・3点以下46%)。花香を感じないという声や20〜30分で香りが落ちる指摘があり、弱めの熱が推奨。',
  'deus:watermelon halls':
    'スイカ味ののど飴 Halls を再現した、清涼感の強いキャンディ系スイカ。htreviewsでは清涼感が強すぎてスイカが背景に隠れるという指摘が最多で、スイカ自体もガムのように人工的という声が多い (評価38件・4点45%・3点37%)。ソロより夏向けミックスのクーラー役として使う人が目立つ。',
  'deus:wood':
    '針葉樹（パイン）の爽やかな香りを軸にした、森のようにクリアなウッディノート。ウッディな余韻が長く続くのが特徴です。',
  'deus:yuzu':
    'マンダリンと中国レモンの交配種ユズを再現した、酸味の効いたシトラス。htreviewsではDEUSの看板と言える高評価で (評価125件・4点62%・5点30%・リピート意向98%)、皮の苦みや酢っぽさのないジューシーな酸味が絶賛される。ミックスの酸味担当として重宝され、同社Ultimaとの50/50が人気。',
  // SERBETLI — htreviews.org のメインライン各ページ (公式説明・評価分布・リピート意向・レビュー) を要約 (2026-10 時点)。
  // htreviews 未掲載の銘柄は欧州の取扱店 worldhookahmarket.com の味の構成 (Honey-Based Blonde Leaf • <構成>) のみを 1 文で記載。
  // 公告表記との対応: LEMON MINT = htreviews「Lemon with mint」、CARDAMON = Cardamom、PASSIONFRUIT = Passion Fruit、
  // MELON FUSION GUM = 海外名「Gum Fusion Melon」。DARK SWEET ICE CACTUS (MINT) / SIX-SEVEN / LOVE 66 / GOLDEN GRAPE /
  // ICE GUAVA CACTUS / ICE LYCHEE BLUEBERRY / LEMON MUFFIN / STRAWBERRY CAKE / TURKISH COFFEE MILK / YOGHURT /
  // CARDAMON / GUAVA / PASSIONFRUIT / ROSE は各ソースに説明・レビューが無いため未記載。
  'serbetli:baked fruit':
    '焼きりんごと洋梨にスパイスを効かせたベイクドフルーツ系の甘口。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:banana':
    'ストレートなバナナのシングルフレーバー。htreviewsではレビュー1件のみで「バナナはバナナだが、Afzalのほうが良い」(3点) と控えめな評価にとどまる。',
  'serbetli:banana milkshake':
    'バナナにミルクシェイクのクリーミーさを合わせたデザート系。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:biscuit':
    'シナモンと柑橘のニュアンスを添えたサクサクのビスケット風味という公式説明で、ベリー系とのミックスや紅茶との相性を推す。htreviewsでは「パイ生地のような風味でガストロ系ミックスのベースに向く」という高評価と「煙だけで香りがほぼ無い」という酷評に割れ、公式のシナモン・柑橘はほとんど感じないとの指摘がある。',
  'serbetli:blueberry':
    '控えめで柔らかいブルーベリー。htreviewsでは「生のベリーというよりブルーベリー紅茶に近い甘さで、鮮やかさに欠ける」という中庸評価が中心 (評価5件・3点60%)。濃い味のミックスのベース向きとされる。',
  'serbetli:bubble fruit':
    'フルーツガムにミックスフルーツを合わせた公式説明どおり、「誰もが知る子供向けフルーツガム」の味。htreviewsでは特定の果物を指さないケミカルなフルーツ感で人を選ぶとされ、Serbetli や Adalya とのミックスなら悪くないという声がある。',
  'serbetli:cappuccino':
    'Serbetli のコーヒー系を代表するカプチーノ。htreviewsでは「単体でもデザート系ミックスでも心地よい」と評される一方、しっかり熱を入れると喉に当たり香料が焦げるとの指摘があり、熱管理は控えめが推奨される。',
  'serbetli:cherry':
    'チェリーの種のニュアンスが前に出るチェリー。htreviewsでは「単体だと種の風味ばかりでソロには向かないが、ベリー系や柑橘とのミックスではカクテルのように映える」という評価で一致し、Adalya のチェリーのほうが上という意見が複数ある。',
  'serbetli:coconut':
    'ココナッツのシングル。htreviewsでは「単体では厳しいがミックスではよく働く。ただし他の要素を押しのけやすいので配分に注意」とミックス素材としての評価が中心で、「土の味」という酷評もある (評価3件)。',
  'serbetli:cola':
    'コーラ味グミとペプシの中間のような軽めのコーラ。htreviewsでは「空虚だが不快ではなく、価格を考えれば良い」という評が多く、味の持続は長め。ベースとしてミックスに使われることが多いが、濃い現代的な競合には劣るとされる (評価7件・リピート意向33%)。',
  'serbetli:earl grey':
    'ベルガモットを効かせた紅茶アールグレイの再現。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:fresh mist':
    '公式の構成説明は無いフルーツ系。htreviewsのレビューは1件のみで、「初回は Adalya の Love 66 のようで抜群だったが、その後のロットは缶の香りがまるで違い平凡になった」と品質のばらつきを指摘している。',
  'serbetli:fresh pineapple':
    'フレッシュなパイナップルのシングルフレーバー。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:grape':
    'ブドウのシングル。htreviewsでは「ブドウのパロディ」「ケミカルで、純粋に吸うとブドウを吸う気を失う」と低評価が多数で、評価6件の半数が1〜2点。使うならミックス向きで、単体使用は非推奨とされる。',
  'serbetli:grenadine':
    'ザクロ (グレナデン) のシングル。htreviewsでは「煙は良いがザクロを吸っていると分かりにくい」という2点評価が1件あるのみで、評価は定まっていない。',
  'serbetli:ice':
    'フルーツの香り付けをしない、純粋なクーリングだけのアイス。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:ice acai raspberry':
    'ラズベリーとアサイーにメントールの冷感を乗せたベリー系アイス。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:ice bodrum tangerine':
    'ボドルム産ミカンに穏やかな冷感を乗せたアイス系。htreviewsでは「安くて手軽、氷がミカンを邪魔しない良いバランス」と4点評価が半数を占める一方、「芳香剤・石鹸のよう」という酷評もありロットによる品質差が指摘される (評価12件)。煙量は多いが過熱に弱い。',
  'serbetli:ice citrus mango':
    'マンゴーに柑橘とアイスを合わせたトロピカル系。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:ice cola melon':
    'アイスコーラにメロンを合わせ、炭酸飲料の酸味と軽いメントールの冷感が乗るという公式説明。まず単体で吸い、好みでキャンディ系やベリー系を足すことを推す。htreviewsでは「不味い組み合わせ」という1点評価が1件あるのみ。',
  'serbetli:ice orange':
    'オレンジにメントールの冷感を乗せたアイス系。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:ice pear':
    '洋梨にアイスを効かせた一本。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:ice strawberry melon':
    'いちごとメロンにアイスを効かせた甘口。htreviewsではいちご+ミントが主体でメロンは背景という声が多く、「分かりやすく缶から出してそのまま吸える初心者向き」という中庸評価が中心 (評価7件・4点57%)。',
  'serbetli:ice watermelon':
    '冷感のあるスイカ。htreviewsでは「美味しく煙量があり味も長持ちするが、非常に軽い」という4点評価が1件。',
  'serbetli:istanbul nights':
    '公式にはマルチフルーツ。htreviewsでは「甘くフルーティでクリーミーだが何の味か判別できない」という評が大勢で、評価18件中3点が56%、リピート意向25%。ベリーヨーグルト風の狙いを感じるという声があり、ソロよりミックスのベース向きとされる。',
  'serbetli:jasmine':
    '柔らかく草っぽいジャスミンで、後味にバニラ様の甘さ。htreviewsのレビュー (4.6点) では花系・お茶系ミックスのベースに向くが、混ぜるとジャスミンの鮮やかさは消えて穏やかな草花のノートだけが残るとされる。',
  'serbetli:kiwi':
    '草っぽいキウイ。htreviewsでは「ケミカルで何でもない味」(1.5点) と「吐き出し時の酸味が心地よくソロでも悪くない」(3.9点) に評価が二分している (評価2件)。',
  'serbetli:lemon':
    '酸味の弱い平凡なレモン。htreviewsでは「全く酸っぱくなく、同価格帯にもっと良い選択肢がある」という2点評価のみ (評価2件)。',
  'serbetli:lemon mint':
    'レモンとミントの定番の組み合わせ (htreviews では Lemon with mint)。htreviewsの唯一のレビューは旧製品 Ice Lemon の回想としてページを代用したもので、本製品の評価はまだ定まっていない。',
  'serbetli:lime tea':
    'ライムを効かせた紅茶系。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:marbella':
    'チェリー・カラメル・チョコレートを合わせたデザート系。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:melon':
    'メロンのシングル。htreviewsでは「香りはあるがメロンの味がしない」「ソロでもミックスでもメロンを感じない」と評価2件とも最低点で、リピート意向0%。',
  'serbetli:melon fusion gum':
    'バブルガムにメロンを合わせたガム系 (海外では Gum Fusion Melon 名義)。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:melon milk':
    'バニラ入りのクリーミーなメロンカクテルという公式説明で、吸い込みで柔らかなミルク感、吐き出しで爽やかなメロンの甘さ。htreviewsには2024年10月に追加されたばかりで評価・レビューはまだ無い。',
  'serbetli:milk':
    '「クリーミーバニラミルク」という公式説明。htreviewsの唯一のレビュー (5点) は、ミックスに入れると吸い込みで濃厚なクリーミーさと少しのバニラが出て、ミルクの比率を減らせばバニラは簡単に消せると評し、「自分にとって基準となるミルク」としている。',
  'serbetli:milk honey':
    'ミルクに蜂蜜を合わせたクリーミー系。htreviewsでは「甘さは蜂蜜というよりバニラ的で、蜂蜜の味としては感じられない」と2件とも一致し、穏やかに吸える。ソロでは物足りず、ラズベリーとのミックスで良かったとの報告がある。',
  'serbetli:mint':
    '甘めの軽いミント。htreviewsでは「ミントティーのような甘さで何にでも合う」「煙量が多く焦げにくい」と5点評価が60%を占め、一方で「ミントにしては甘すぎる」という声もある (評価5件)。',
  'serbetli:soft mint':
    '刺激を抑えたマイルドなミント。ハチミツベースのトルコ産ブロンドリーフ。',
  'serbetli:turkish baklava':
    'トルコ菓子バクラヴァの再現。htreviewsの唯一のレビュー (4.8点) は、バター感のある生地の層とカラメルがはっきり読み取れ、後味にナッツが出る「ガストロ寄りの見事な一本」と評する。',
  'serbetli:vanilla':
    '主張の強いバニラ。htreviewsの唯一のレビュー (2点) は、他社のバニラのようにミックスのトッピングには使いにくく、ソロでははっきりした焦げの後味が出て楽しめないと評する。',
  // Tombacco — htreviews.org の Whiteline / Blackline 各ページ (公式説明・レビュー) と、インドネシアの正規販売店
  // myshisha.id の商品説明を要約 (2026-10 時点)。Whiteline は軽めのライン (公式強度 中軽め)、Blackline は強めの
  // ライン (公式強度 ミディアム)。Blackline はインドネシアではワヤンの登場人物名で売られており、パッケージに併記された
  // フレーバー名 (例: Dewi Sinta = CITRUS MIX) と htreviews の副題で公告名と対応付けた。対応が取れない
  // KOLA CANDY / STRAWBERRY DREAM / RASPBERRY / AFRICAN QUEEN、販売ページの無い PUNK MAN / ALOHA NANI! は未記載。
  'tombacco:blackline citrus mix':
    '柑橘ミックス (インドネシア名 Dewi Sinta)。Blackline は Tombacco の強めのラインで公式強度はミディアム。htreviewsに評価・レビューはまだ無い。',
  'tombacco:blackline fruit cocktail':
    'フルーツとココナッツミルクからなるインドネシア風のフルーツカクテル (インドネシア名 Aswatama)。強めの Blackline で公式強度はミディアム。',
  'tombacco:blackline ice':
    '香り付けをしない清涼感だけのアイス (インドネシア名 Hanoman)。強めの Blackline で公式強度はミディアム。',
  'tombacco:blackline lemon pie':
    'レモンパイの再現 (インドネシア名 Dawala)。強めの Blackline で公式強度はミディアム。',
  'tombacco:blackline peach iced tea':
    'ピーチアイスティー。桃と紅茶に清涼感を合わせた構成 (インドネシア名 Nakula & Sadewa)。強めの Blackline で公式強度はミディアム。',
  'tombacco:blackline spicy lime':
    'スパイスを効かせたライム (インドネシア名 Bima)。強めの Blackline で公式強度はミディアム。',
  'tombacco:blackline strawberry lychee':
    'いちごとライチのミックス (インドネシア名 Dewi Kunti)。強めの Blackline で公式強度はミディアム。',
  'tombacco:blackline tropical juice':
    'トロピカルフルーツのミックスジュース (インドネシア名 Gatot Kaca)。強めの Blackline で公式強度はミディアム。',
  'tombacco:whiteline 69':
    'ブドウにミントを合わせた「69 Grape Mint」(公告表記は数字のみ)。htreviewsのレビュー (4点) は「心地よいブドウと清涼感で単体でもミックスでもよく吸う」とする一方、「このブランド全体に共通して香りがかなり早く飛ぶ」と指摘する。',
  'tombacco:whiteline 86':
    'エナジードリンク味の「86 Energy Drink」(公告表記は数字のみ)。甘さに酸味とほろ苦さが乗る構成で、軽めの Whiteline (公式強度 中軽め)。',
  'tombacco:whiteline after eight':
    'チョコレートとミントを合わせたアフターエイト風。濃厚でなめらかなチョコに、冷涼なミントの爽快感を重ねた構成。',
  'tombacco:whiteline apple':
    'リンゴのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline banana':
    'バナナのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline blackcurrant':
    'ブラックカラント (カシス) のシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline blueberry':
    'ブルーベリーのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline blueberry muffin':
    'ブルーベリーマフィンの再現。柔らかく甘いマフィン生地にブルーベリーの軽い酸味を合わせたデザート系。',
  'tombacco:whiteline bubble gum':
    '甘いバブルガムのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline caramel':
    'カラメルのシングルフレーバー。砂糖を焦がした濃厚な甘さが主体のデザート系で、軽めの Whiteline (公式強度 中軽め)。',
  'tombacco:whiteline cholo':
    'テキーラ・サボテン・ライムの組み合わせ。テキーラのボールドな味にサボテンのほのかな甘さとライムの酸味を重ねたカクテル系。',
  'tombacco:whiteline cinnamon roll':
    'シナモンロールの再現。濃厚でベルベットのようなシナモンと、甘くバターの効いたノートを合わせたデザート系。',
  'tombacco:whiteline double apple':
    'ダブルアップル。軽めの Whiteline (公式強度 中軽め) のリンゴ系で、インドネシアの販売店はブランドの定番の一つとして挙げている。',
  'tombacco:whiteline frosty green':
    'キウイに清涼感を効かせた一本 (ロシア語名は「凍った緑」)。軽めの Whiteline で公式強度は中軽め。',
  'tombacco:whiteline geisha':
    'ジャスミンといちごのフローラル系 (インドネシアでは Geisha Sakura 名義)。htreviewsの唯一のレビュー (3点) は「ジャスミンがトイレの芳香剤にとても似ている」と否定的。',
  'tombacco:whiteline go jack go':
    'ジャックフルーツに清涼感を合わせたトロピカル系。軽めの Whiteline で公式強度は中軽め。',
  'tombacco:whiteline grapefruit':
    'グレープフルーツのシングルフレーバー (インドネシアでは Grapefruit Sumbawa 名義)。Whiteline は Tombacco の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline guava':
    'グアバのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline lychee':
    'ライチのシングルフレーバー (インドネシアでは Lychee Temanggung 名義)。Whiteline は Tombacco の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline mango':
    'マンゴーのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline melon':
    'メロンのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline mi amor':
    'パッケージ記載はパッションフルーツ・ハニーデューメロン・スイカ・ミント。甘さと酸味に清涼感を合わせたフルーツミックスで、軽めの Whiteline (公式強度 中軽め)。',
  'tombacco:whiteline mint':
    'ミントのシングルフレーバー (インドネシアでは Mint Puncak 名義)。Whiteline は Tombacco の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline oolong tea':
    'ミルクウーロン茶のフレーバー (インドネシアでは A DJ Oolong Tea 名義)。軽めの Whiteline で公式強度は中軽め。',
  'tombacco:whiteline orange':
    'オレンジのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline passion fruit':
    'パッションフルーツのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline peach':
    '桃のシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline pineapple':
    'パイナップルのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline red sparrow':
    'メロン・マンゴー・ベリーのミックス (ロシア語名「赤い雀」)。インドネシアの販売店は Adalya の Lady Killer に似た甘酸っぱく爽やかな味と案内している。',
  'tombacco:whiteline sakura lemon':
    '桜の繊細な甘さにレモンの爽やかな酸味を合わせた、春をイメージしたフローラル×シトラス系。',
  'tombacco:whiteline sheikh money':
    'なめらかなモラセスに控えめなスパイスを効かせ、アラビアンな贅沢さを演出したという販売店の説明。果実名を冠さないブレンド系。',
  'tombacco:whiteline soul of java':
    'スモーキーなクローブ (丁子) と濃いコーヒーに控えめなハーブを合わせ、インドネシアの風土を表現したというブレンド。',
  'tombacco:whiteline strawberry':
    'いちごのシングルフレーバー。Whiteline は Tombacco (インドネシア) の軽めのラインで、公式強度は中軽め。',
  'tombacco:whiteline watermelon':
    '軽くて心地よいスイカ。htreviewsのレビュー (4点) は「ライン全体と同じく香りが早く飛ぶ」としつつ、Love 66 や Cane Mint とのミックスでほぼ毎日吸っているとする。',
  // MEZZA — インドネシアの正規販売店 myshisha.id の商品説明を要約 (2026-10 時点)。Moo Juice は販売ページが無く未記載。
  'mezza:bananza':
    'バナナキャンディを思わせるノスタルジックな甘さに、なめらかなクリーミーさと遊び心のある後味を添えたデザート系。',
  'mezza:blue mist':
    'ブルーベリーとココナッツウォーターにバニラをひとさじ。軽く甘く、冷涼な後味に仕上げたブレンド。',
  'mezza:bourbon soda':
    'コーラにジャック・ダニエルのウイスキーを効かせたような、酔わせるひねりのあるコーラ系。',
  'mezza:cucumgrape':
    '冷涼なキュウリにブドウを合わせた変わり種。販売店はさっぱりした爽快感を売りにしている。',
  'mezza:jeruk juara':
    '搾りたてのオレンジジュースのような、甘く柑橘感のあるフレッシュオレンジ (Jeruk はインドネシア語でオレンジ)。',
  'mezza:rasporn':
    '冷たいラズベリー。ジューシーで軽い甘さとほどよい酸味に、爽やかな冷感を重ねたベリー系。',
  'mezza:summer jam':
    'いちごジャムのような濃厚で甘いフルーツ感に、穏やかな酸味を添えた一本。',
  'mezza:tropic dream':
    'ジューシーなオレンジ・マンゴー・マラクジャ (パッションフルーツ) に、ほのかなミルクのニュアンスを添えたトロピカル系。',
  'mezza:xmas tree':
    '松林のような澄んだ香りにほのかな甘さを添えた変わり種。クリスマスツリーをイメージしたフレーバー。',
  // DOGMA シガーモノソート (2026-10 追加分) — htreviews.org の各ページとレビュー、公式サイト dogma-tobacco.ru の
  // カタログ (産地・収穫年・熟成・強度・テイスティングノート) を要約。公告の英語名はロシア語名の翻字:
  // CT BROADLEAF = Коннектикут Бродлиф (既存の K-T BROADLEAF と同一品種)、CARMEN CUBITA = Кубита Кармен、
  // HABANO V-A = Хабано Вуэльта Абахо、VILLANUEVA HS = Виллануэва Хабано Сидс、PA BROADLEAF SEKO/LIGERO =
  // Пенсильвания Бродлиф (Секо)/(Лихеро)。CRIOLLO 98 は公式に Лихеро と Секо の 2 種があり、公告名に区別が無いため
  // 無印の htreviews ページ (Лихеро) に基づいて記載している。
  'dogma:carmen cubita':
    'ドミニカ産ハバノとコロンビア在来種クビータの選抜品種 (2019年収穫・5年熟成、強度3/5) のノンアロマ。ノートは生ナッツ・バストゥルマ (干し肉)・チリ。htreviewsでは立ち上がりのチリのピリつきと燻製肉のような「肉っぽさ」、終盤のナッツが宣言どおりに再現されると高評価 (評価39件・5点49%・リピート意向97%)。火力は控えめが推奨。',
  'dogma:criollo 98':
    'ニカラグア産クリオージョ98 (2020年収穫・4年熟成) のノンアロマ。公式には強度5/5のリヘロ層と2/5のセコ層があり、公告名では区別されない。htreviewsの無印 (リヘロ) ページではライン中最も強いという認識で一致し、ダークチョコとジンジャーのピリつきが主体 (評価64件・リピート意向85%)。ソロはきついという声が多く、強度ブースターとしてミックスに使う例が目立つ。',
  'dogma:ct broadleaf':
    'アメリカ産コネチカット・ブロードリーフ (2019年収穫・5年熟成、強度4/5) のノンアロマで、既存登録の K-T BROADLEAF と同一品種。ノートは胡椒・ウイスキー・ヘーゼルナッツ。htreviewsでは序盤の胡椒、オーク樽のウッド、20分前後からのヘーゼルナッツという流れがほぼ共通で、ペンシルバニア・ブロードリーフより複雑と評される (評価34件・リピート意向100%)。',
  'dogma:habano 92':
    'ドミニカ産ハバノ92 (2020年収穫・4年熟成、強度3/5) のノンアロマ。ノートは生クリーム・ブレンド樽・ナッツ。htreviewsではクリーミーさをほぼ全員が認識し、ウイスキー樽のウッドが続く。立ち上がりはやや荒く10〜15分で滑らかになるとの報告が複数あり、ソロでもナッツ・チョコ系の土台としても推される (評価80件・4点64%・リピート意向89%)。',
  'dogma:habano v a':
    'キューバ最良の産地ブエルタ・アバホの種をニカラグアで育てたハバノ (3年熟成) のノンアロマ。ノートはプーアル茶・胡椒・焦がしオーク。htreviewsでは「茶」の風味が最もよく認識され、表示5/5に対し実際の強度は中程度という声が大半 (評価38件・リピート意向97%)。味が単調と感じる人はバニラやクリーム系と合わせることを提案している。',
  'dogma:javana':
    'インドネシア産ジャワの葉 (2022年収穫、セコ層、強度3/5) のノンアロマ。ノートはドライフルーツ・レザー・ナッツ。htreviewsではプルーン系のドライフルーツと革が主体で、セラーのような湿った「動物的」ニュアンスを魅力と取る人と嫌う人に割れる (評価31件・リピート意向88%)。熱耐性が低く、過熱すると甘ったるくなるので火力を落とすとよい。',
  'dogma:pa broadleaf ligero':
    'アメリカ産ペンシルバニア・ブロードリーフの上段リヘロ層 (5年熟成、強度5/5) のノンアロマ。ノートはナッツ・チョコ・胡椒・コジナキ・スパイス。htreviewsでは序盤の胡椒のピリつきの後に生ナッツが出る流れで、強度は序盤しっかりだが10〜15分で落ち着き、表示ほどではないという意見が多い (評価34件・リピート意向97%)。公式はリヘロ層は序盤が荒いので長めの加熱を勧めている。',
  'dogma:pa broadleaf seko':
    'アメリカ産ペンシルバニア・ブロードリーフのセコ (フィラー) 層 (5年熟成、強度4/5) のノンアロマ。ノートは胡椒・ブラウニー・マカダミア。htreviewsでは序盤10分の胡椒の後にナッツが主役になり、人によってココアやミルクチョコ的な甘みを拾う。滑らかで分かりやすい反面「退屈」という評価もある (評価32件・4点59%・リピート意向96%)。',
  'dogma:san andres':
    'メキシコ産サン・アンドレス (2022年収穫、セコ層、強度2/5) のノンアロマ。ノートはパン・オールスパイス・チョーク。htreviewsでは舌に残るチョークのミネラル感・収斂感が最大の特徴とされ、オールスパイスのピリつきが続く。軽く穏やかで初心者向けと勧められる一方「地味」という評価もある (評価39件・リピート意向94%)。',
  'dogma:villanueva hs':
    'ドミニカのビジャヌエバ近郊の在来種とハバノの選抜品種 (2021年収穫・3年熟成、強度2/5) のノンアロマ。ノートはナッツのラフコーヒーと焦がし砂糖。htreviewsでは甘いナッツ・キャラメル・クリーミーさが特徴でライン中最もクリーミーと評され、「甘いノンアロマの最高峰」という絶賛と「薄く単調」という低評価に分かれる (評価48件・リピート意向81%)。公式はラズベリーに20〜30%重ねるミックスも提案。',
  // NASH ノーアロマ シガーライン — htreviews.org の各ページ (公式説明・レビュー) を要約 (2026-10 時点)。
  // いずれも香料なしの葉巻品種のノンアロマ。公告表記は「NASH ノーアロマ <品種名>」。
  'nash:ノーアロマ t13':
    'ドミニカ産の葉巻品種 T13 (中強度3/5) のノンアロマ。公式には温かみのあるウッドに繊細なクリーミーバニラ。htreviewsでは4件とも「バニラは背景程度で弱く、酸味のある生のオークが主体」で一致し、ライン4種の中で評価は最も低い。タッチ詰めだと序盤に酸っぱさが出るが、少し休ませるとバニラが戻るとの報告がある。',
  'nash:ノーアロマ クビータ コロンビア':
    'コロンビア産の葉巻品種クビータ (中強度3/5) のノンアロマ。公式にはウッド・ナッツ・ダークチョコの組み合わせ。htreviewsでは乾いた樹皮のようなウッドとローストナッツに、20分頃から苦めのチョコが甘みを演出する流れで、「シンプルで分かりやすく普通に美味い」という評価が主 (評価6件・リピート意向100%)。',
  'nash:ノーアロマ コロホ':
    'エクアドル産の葉巻品種コロホ (中強度3/5) のノンアロマ。公式には「海・火薬・酸っぱいベリー」という独特のプロファイル。htreviewsではヨード・海藻・ウニといった「海」の描写をほぼ全員が認識し、中盤以降に酸っぱいベリー、最後に苦いウッドが出る。「新しい体験」として高評価だが好みは分かれる (評価6件・リピート意向80%)。',
  'nash:ノーアロマ ピロート クバーノ':
    'ドミニカ産の葉巻品種ピロート・クバーノ (中強度3/5) のノンアロマ。公式にはウッドのベースに土の香りと穏やかなナッツ。htreviewsのレビュー3件では軽くスパイシーなシダー系のウッドが中心で、ナッツや土はほぼ感じられないという声があり、デザート系ミックスに強度を足すベースに向くとされる。',
  // NASH (フレーバー付き) — htreviews.org の各ページ (公式説明・レビュー) を要約 (2026-11 時点)。
  // 公告名にライン表記が無いため、White Line (中強度) / Black Line (バーレー葉の強いライン) / Cigar Product (葉巻葉ベース) の
  // どれに当たるかは断定していない。同名ページが複数ラインにある銘柄 (グレープフルーツ / スキットルズ / パッションフルーツ /
  // ブルーベリー / マンゴー) は両ラインの評価を併記。公告名との対応: スキットルズ = Swittles (ex. Skittles)、
  // リプトン = Зеленый чай (ex. Липтон)、トフィー = Ириска、キャロット = Морковный фреш、ローズマリー タイム = Розмарин Чабрец。
  'nash:アロエストロベリー':
    '公式は「濃厚で甘いイチゴに軽いアロエのニュアンス」。htreviewsでは果肉入りアロエドリンクの青さと軽い渋みが乗ったイチゴレモネード風とされ、4点が約6割・リピート意向83% (評価76件)。ソロでは香料が強くくどいという声があり、緑茶・サボテン・ライチ系とのミックスで評価が高い。',
  'nash:キウイ':
    '公式は「種の軽い青っぽさを伴う甘い完熟キウイ」。htreviewsでは説明と違って甘さ控えめで酸味と渋みが勝つ「皮付きの硬いキウイ」という評が多く、香りが弱く早めに葉の味が出るという不満が目立つ (評価18件・リピート意向44%)。焦げやすいので熱のかけすぎに注意とされる。',
  'nash:キャロット':
    '公式は「自然な甘みを持つ搾りたてニンジンの味」。葉巻葉ベースのラインの銘柄で、htreviewsでは「甘く瑞々しいすりおろしニンジン」と「薄く、土や葉っぱの苦味が出る」に賛否が割れる (評価20件・リピート意向65%)。過熱でえぐみが出るとされ、マンゴーなどトロピカル系とのミックスが勧められている。',
  'nash:グルート':
    '公式は「ジュニパーのノートを伴うオークの樹皮」。htreviewsではオーク・樹皮・樹脂・サウナの匂いに控えめな針葉という独特のウッディ系で、「香りの濃いノンアロマのよう」と評される (評価90件・リピート意向93%)。ベリー・柑橘・茶系やアルコール系に樽のニュアンスを足すミックス素材として評価が高く、入れすぎには注意。',
  'nash:グレープフルーツ':
    '公式は「皮のほろ苦さを伴う濃厚なグレープフルーツ」。htreviewsにはWhite LineとBlack Lineの2ページがあり、Whiteは缶の香りは鮮烈だが吸うと弱く早めに薄れる「平均的なグレープフルーツ」(評価14件)、Blackは皮ごとの苦味と酸味が強く、ミックスの酸味付けに20〜30%までという使い方で好評 (評価11件・4点73%)。',
  'nash:ココナツ':
    '公式は「鮮やかなクリーム感のある甘いココナツの果肉」。htreviewsでは純粋なココナツというよりクリーム・ミルク寄りのデザート系で、「チョコなしのバウンティ」と繰り返し例えられる (評価48件・4点71%・リピート意向86%)。ソロは甘ったるく単調という声が多く、パイナップルやラズベリー、コーヒー・チョコ系とのミックス向き。',
  'nash:コーラ キャラメル':
    '公式は「おなじみの炭酸飲料と甘いキャラメルの組み合わせ」。htreviewsでは素直な甘いコーラで、キャラメルは背景の甘さ程度かほぼ感じないという声が多い (評価35件・リピート意向84%)。コーラ系にありがちな草っぽさが無いと評価される一方、甘すぎるという声もあり、チェリーやレモンとのミックスが挙げられている。',
  'nash:ジン':
    '公式は「はっきりしたアルコールノートを伴う濃厚なジン」。葉巻葉ベースのラインの銘柄で、htreviewsではジュニパーとハーブが主体のほろ苦い味とされ、評価は高い (評価26件・リピート意向95%)。アルコール感は「全く無い」から「喉が焼ける」まで割れ、ベリー・柑橘・甘い銘柄に重ねるミックス用として好評。',
  'nash:スキットルズ':
    '公式は「チューイングキャンディ Skittles の甘酸っぱい味」(現地名 Swittles)。htreviewsのWhite Lineは黒スグリやレモン・ライムが前に出る再現度の高いキャンディ系で4点が約半数 (評価162件・リピート意向75%) だが、最近のロットは香りが弱いという声もある。Black Lineは香りがすぐ飛んで葉の味と喉への刺激が残るという不評が大半 (評価29件・リピート意向29%)。',
  'nash:トフィー':
    '公式は「チョコレートとクリームの風味がする、甘くねっとりしたキャンディ」(現地名 Ириска)。htreviewsではトフィーらしさは薄く「ただのキャラメル」という声が多く、甘ったるい派と薄い派に割れる低めの評価 (評価9件・リピート意向50%)。ソロよりミックスのキャラメル要素として少量使う向き。',
  'nash:バクラヴァ':
    '公式は「パイ生地の甘い東洋菓子にバラのニュアンス」。htreviewsでは実態は甘いローズウォーターが主役で、焼き菓子は背景、ナッツや蜂蜜はほぼ感じないという声が大半 (評価11件・リピート意向63%)。ソロは好みが分かれ、焼き菓子・デザート系やナッツ系ミックスの補助向きとされる。',
  'nash:バタースコッチ':
    '公式は「トフィー入りのアルコールリキュール」。htreviewsではクリーミーなキャラメル・トフィーが主体で、リキュール感は「かすか」か「全く感じない」が多数派 (評価37件・4点46%)。香りは弱めでソロだと甘ったるいという声があり、デザート・コーヒー系ミックスに15%ほど足す使い方が挙げられている。',
  'nash:パッションフルーツ':
    '公式は「軽い酸味のある甘いパッションフルーツ」。htreviewsのWhite Lineは甘酸っぱくフレッシュでトロピカルミックスでも埋もれないという評価が多いが、石鹸っぽいという低評価もある (評価20件・4点50%)。葉巻葉ベースのCigar Product版は穏やかでシロップ感が強く、「平坦でリンゴのよう」という声と割れる (評価9件・リピート意向56%)。',
  'nash:パッションフルーツアボガド':
    '公式は「パッションフルーツの甘さと、後味に残るアボカドの包み込むような脂っぽさ」。htreviewsでは軽い酸味の穏やかなパッションフルーツが主役で、アボカドはオイリーさや青っぽさとして背景に出る程度 (評価36件・4点58%・リピート意向87%)。甘すぎる銘柄を和らげるミックス要員として好評で、過熱するとアボカドが苦くなるとされる。',
  'nash:パパイヤ':
    '公式は「とても甘い完熟パパイヤ」。htreviewsでは甘すぎない自然寄りの穏やかなトロピカルという好評が多い一方、「土っぽい」「石鹸っぽい」「香りが弱い」という強い否定もあり評価は割れる (評価20件・4点50%)。香りは控えめなのにミックスでは主導権を取るという指摘がある。',
  'nash:ピーナッツバター':
    '公式は「甘いピーナッツペーストの味」。htreviewsでは再現度が高いとされ、乾いた質感で渋みのある濃いピーナッツ、甘さは控えめ〜中程度 (評価57件・4点60%・リピート意向68%)。ソロは重く口が強く渇くため、バナナ・ミルク系・クッキー・キャラメルとのデザートミックス素材として評価が高い。直火だと乾くのでボウルの下層に入れるという助言がある。',
  'nash:ブラックペッパー':
    '公式は「スパイシーで特徴的な、香り高い黒コショウ」。葉巻葉ベースのラインの銘柄で、htreviewsでは「挽きたて黒コショウの完璧な再現」と絶賛が並ぶ (評価33件・5点76%・リピート意向96%)。実際に喉へ来る辛味があるためソロは好事家向けで、トロピカル・ミルク・ドライフルーツ系のミックスに5〜20%足すのが定番。入れすぎると咳が出る。',
  'nash:ブランデー':
    '公式は「甘い後味を持つ、渋みのあるアルコール飲料」。htreviewsではアルコール感のしっかりした温かい味にオーク樽・ぶどう・焼きりんごのニュアンスとされ、ブランデーそのものかは意見が分かれる (評価40件・4点60%)。ソロは甘く単調という声があり、同ブランドのグルートやプルーンシダーとのミックスが勧められている。',
  'nash:ブルーベリー':
    '公式は「甘く濃厚なベリー」(現地名 Голубика)。htreviewsのWhite Lineは熟した甘いブルーベリーの自然さが評価され、ソロではやや単調だがベリー系ミックスで真価を発揮するという意見が主流 (評価28件・4点64%・リピート意向92%)。Black Lineも落ち着いたベリー味で、Whiteと同じ味だがより強いという比較がある (評価6件)。',
  'nash:プルーンシダー':
    '公式は「フルボディの甘いプルーンに軽いシダーのノート」(Hardhookah とのコラボ)。htreviewsでは甘いプルーンに軽いスモーキーさと樹脂っぽい木・針葉が重なる濃い味で、「ノンアロマに近い」という声が複数ある (評価52件・4点63%・リピート意向77%)。熱を上げると木と酸味が増すため過熱注意で、ソロ向きとする声が多い。',
  'nash:マンゴー':
    '公式は「甘いタイ産マンゴー」。htreviewsのWhite Lineは青臭く甘さの乏しい未熟マンゴーという評が目立ち、トロピカルミックスのベース向きとされる (評価13件・5点なし)。葉巻葉ベースのCigar Product版は「濃厚で甘い完熟マンゴー」で、ジューシーで発色が強く過熱にも強いと好評 (評価10件・リピート意向100%) だが、30分ほどで葉の味が出るという指摘もある。',
  'nash:ライチ':
    '公式は「甘くジューシーで鮮やかな香りのエキゾチックなライチ」。htreviewsのレビューは3件と少なく、実物とは少し違う合成的で甘く水っぽいライチで、香料が強く喉への当たりがあるとされる。非常に鮮やかなので、ソロよりミックスに明るさを足す用途が良いという評価。',
  'nash:ラストサムライ':
    '公式は「バニラとジャスミンを伴うフローラルかつベリーの甘い味」(タグはバニラ・チェリー・ジャスミン)。htreviewsではジャスミンとバニラが前面でチェリーは弱いという声が最多で、香水や石鹸っぽいと感じる人もいて好みが割れる (評価55件・リピート意向52%)。熱は弱めが勧められ、炭を減らすとジャスミンティー風になるという報告がある。',
  'nash:ラベンダー トニック':
    '公式は「甘い山のラベンダーに渋いビターのニュアンスを添えたドリンク」。htreviewsでは評価が低めで割れており、「トニックの苦味が無い」「甘いレモンキャンディ風」「石鹸のよう」「15〜20分で味が消える」という否定的な声が多い (評価24件・リピート意向35%)。優しい甘めのラベンダーで心地よいという肯定的な声もある。',
  'nash:リプトン':
    '公式は「緑茶の爽やかさ」(現地では Липтон から Зеленый чай に改名)。htreviewsではレモンの皮を添えた甘いボトル入り緑茶という評で、4点が56% (評価18件・リピート意向75%)。ソロでは淡白で渋く、酸っぱいラズベリーやリモンチェッロと合わせるミックスのベース向きとされる。',
  'nash:レディシークレット':
    '公式は「ジューシーな甘さ、ベリーの酸味、はっきりした清涼感を持つトロピカルミックス」(ピーチ・マンゴー・ベリー)。htreviewsでは実態は青めのマンゴーとピーチで、ベリーはほぼ感じず清涼感も少しだけという声が多い (評価20件・リピート意向50%)。香水や石鹸っぽさを指摘する声も複数ある。',
  'nash:ローズマリー タイム':
    '公式は「鮮やかなローズマリーの香りに、背景のタイムのノート」。葉巻葉ベースのラインの銘柄で、htreviewsではスパイシーで渋みのあるハーブ系ながらやや甘く、煙が柔らかく喉への刺激が無いと好評 (評価31件・4点68%・リピート意向85%)。茶系やベリー系とのミックスが好まれ、ソロは後半に飽きるという声もある。',
  'nash:ワッフル':
    '公式は「ワッフルの味」。htreviewsではベルギーワッフルではなく乾いたチョコレートウエハースという認識でほぼ一致し、再現度を評価する声と「焦げっぽい」「口が渇く」という不満が拮抗する (評価30件・リピート意向57%)。ミルク系やクリーミーなキャラメルとのミックス向きで、過熱すると酸味や焦げ味が出る。',
  // Debaj (2026-10 追加分) — 公式サイト debajtobacco.com の商品説明を要約。
  'debaj:grape berry':
    'ブドウにベリーを重ね、穏やかな酸味と爽やかな甘さのバランスを狙ったという公式説明。厳選した生のブドウの香りをうたい、50g 箱のほか 250g・1kg でも展開される。',
  // KRAKEN — htreviews.org の各ページ (公式説明・レビュー) を要約 (2026-11 時点)。hookah-reviews.com に記事なし。
  // イカ墨由来の塩とタバコ糖を配合したシガーリーフ系ブランド。Medium Seco = ニカラグア Jalapa 産 Seco 葉、
  // Strong Ligero = ニカラグア Esteli 産 Ligero 葉。公告名にライン表記が無いため、Cheddar Cheese / Creme Brulee / Lemon Cake / Mexican Lime /
  // Original / Peanut / Strawberry は両ラインに存在する旨を併記し (どちらが日本流通品かは断定しない)、
  // Medium Seco だけにある銘柄はそのラインを記載している (Strong Ligero 側は直接プローブで不在を確認)。
  'kraken:black corn':
    'バター焼きや茹でトウモロコシ系のコーン (Medium Seco ライン)。htreviewsでは人工的な甘いポップコーンではなく「本物に近い」自然さが好評で (評価20件・リピート意向80%)、塩気を感じる人もいる。熱が急変するとコーンの香りが飛んで焦げた油だけになるため温度を安定させ、ソロでは単調になりがちなのでキャラメル系やライムとの少量ミックスも提案されている。',
  'kraken:cheddar cheese':
    'チーズ系のガストロノミー (食事系) フレーバー。Medium Seco と Strong Ligero の両ラインにある。htreviewsでは「チェダーというよりプロセスチーズやクリームチーズ」というミルキーな再現が両ラインで共通し、Medium 版は好みが真っ二つ (評価36件・5点42%だが1〜2点も9%・リピート意向74%)、Strong 版は4〜5点のみ (評価11件・リピート意向100%)。ソロでは飽きやすくミックス向きで、同ブランドのコーンやピーナッツ、ハチミツとの組み合わせが挙がる。匂いが強く器具の洗浄が大変という注意も複数。',
  'kraken:creme brulee':
    'クレームブリュレのバニラ香に焦がしカラメルのニュアンスを重ねたデザート系。Medium Seco と Strong Ligero の両ラインにある。htreviewsでは Medium 版はバニラ・クリーム・焦がし砂糖が公式通りに出てクレームブリュレのアイスのようだと好評 (評価21件・4点67%・リピート意向81%) だが、「繊細で薄く、後半は水っぽい」という声が多く、ソロより20%程度のミックス向きとされる。苦味やヨード臭をロット不良と疑う報告も複数。Strong 版は評価がまだ無い。',
  'kraken:earl grey tea':
    'ベルガモットの明るいシトラス香と紅茶の上品な渋みにシガーリーフのスパイス感が乗る (Medium Seco ライン)。htreviewsでは「濃く淹れた渋いアールグレイそのもの」と再現度は高評価 (評価12件・リピート意向88%) だが、香料が非常に濃くソロでは過剰で舌が痺れるという声が多く、チャーシェア30〜40%以下でのミックスが推奨されている。',
  'kraken:guava supreme':
    'ピリッとした酸味を持つインドグアバの果肉を再現 (Medium Seco ライン)。htreviewsではピンクグアバのジュースに近い再現度で Kraken 内でもトップ級という支持が多く (評価19件・リピート意向94%)、序盤5〜10分の皮をかじるような草っぽい渋みから甘さへ移る味の推移が特徴とされる。香りが非常に強く、ミックスでは15〜20%でも支配的。',
  'kraken:lemon cake':
    '口の中で溶けるクリーミーなケーキ生地にレモンの皮の香り。Medium Seco と Strong Ligero の両ラインにある。htreviewsでは Medium 版はレモンピールの苦味から中盤以降に生地のデザート感へ移る展開で、「レモンワッフルの中身そのもの」と好評な一方「レモン洗剤」「石鹸っぽい」という否定もある (評価25件・リピート意向82%)。Strong 版は「吸った中で最高のレモンケーキ」という声もあり (評価10件・リピート意向86%)、香料は同一で Strong の原料のほうが焼き菓子に合うという比較が複数。耐熱性は高くなく焦がさない注意が必要。',
  'kraken:mango alphonso':
    '「マンゴーの王」アルフォンソ種を題材に、甘さに草とレモンのニュアンスを重ねた (Medium Seco ライン)。htreviewsではグリーンマンゴーや皮のような青い草っぽさで評価が真っ二つに割れ、「化学的でない自然な皮の味」と絶賛する声と「熟れすぎ・甘すぎ」という低評価が並ぶ (評価12件・リピート意向63%)。甘いトロピカル系ミックスには不向きとされる。',
  'kraken:mexican lime':
    'ライムの酸味に皮のほどよい苦味とスパイス感。Medium Seco と Strong Ligero の両ラインにある。htreviewsでは Medium 版は皮付きライムの立体感にシガーリーフの甘さが乗ると高評価 (評価23件・リピート意向88%) で、Cuba Libre 系ミックスの柑橘役にも推奨。Strong 版は「ゼストばかりでライム本体が薄い」と評価が割れる (評価8件・リピート意向60%)。',
  'kraken:moroccan mint':
    '過度なメントール感やペッパー感のない柔らかく繊細なミント (Medium Seco ライン)。htreviewsでは「ミントとメントールの中間、甘くも苦くもない」でシガーリーフの草っぽいベースと良く調和すると好評で、評価は4〜5点のみ (評価18件・リピート意向100%)。フルーツやハーブ系ミックスのブースターとしての使い方も推奨されている。',
  'kraken:original':
    '香料なしのシガーリーフをそのまま味わうノンアロマ。Medium Seco と Strong Ligero の両ラインにある。htreviewsでは Medium 版はナッツや焙煎したヒマワリの種のような香味に後半コニャック的な甘さが出ると高評価 (評価39件・リピート意向90%) だが、序盤に喉を打つロット差の報告もある。Strong 版はダークチョコやヘーゼルナッツ寄りで草っぽさが無く (評価16件・リピート意向69%)、デザート系ミックスの土台に向く。',
  'kraken:peanut':
    'ピーナッツ単品のフレーバー。Medium Seco と Strong Ligero の両ラインにある。htreviewsでは Medium 版は「皮付きで塩気のない、強く焙煎したピーナッツ」で焼き菓子系ミックスに好適とされ、Kraken 内で最多の高評価 (評価69件・5点61%・リピート意向86%)。Strong 版は逆に「生ピーナッツ」と表現され、乾きすぎず飽きずに吸えると好評 (評価15件・リピート意向82%)。ソロは好みが分かれる。',
  'kraken:strawberry':
    '繊細で香り高いイチゴに心地よい酸味、シガーリーフと合わさるとワインと蜂蜜のニュアンスという公式説明。Medium Seco と Strong Ligero の両ラインにある。htreviewsでは Medium 版は「イチゴ本体というより濃い自家製イチゴジャムのシロップ」で甘さが強く、市場トップ級という声もあり安定した高評価 (評価19件・リピート意向80%) だが、強い原料が前に出て隠せないという不満も。Strong 版は評価4件のみで賛否が割れ、同ブランドの Wild Strawberry のほうが良いという意見もある。',
  'kraken:yubari melon':
    '日本の夕張メロンを題材にした、香り高くジューシーで控えめな甘さのメロン (Medium Seco ライン)。htreviewsでは低評価が優勢な好事家向けの銘柄 (評価15件・リピート意向36%) で、慣れたハニーデュー系とは別物のカンタロープ系で甘さが最小限、カボチャやパパイヤ的な青い渋みがあるとされる。甘いフレーバーを足して補う意見のほか、ロット不良を疑う報告も複数。',
  // Sapphire Crown — htreviews.org のメインライン (`/tobaccos/sapphire-crown/main/<slug>`) の公式説明・評価分布・レビューを要約 (2026-11 時点)。
  // ロシアの炭メーカー Crown 製で、Virginia + 2 種の Burley 葉を使用。公式強度ミディアム、ユーザー評価では中軽め。hookah-reviews.com に記事なし。
  // 公告の MORS は htreviews の «Ягодный морс» (ベリーのモルス) として扱った。
  'sapphire-crown:bitter cherry':
    '公式は「種のある熟したチェリー」。htreviewsでは種の風味がはっきり出るオーソドックスなチェリーとして評価4点が44%・リピート意向73% (評価45件)。香りは控えめで鮮烈さを求めるとぼやけて感じるという声もあり、ソロよりミックス向きとされる。',
  'sapphire-crown:cherry energy':
    '公式は「熟したサクランボ果汁ベースのエナジードリンク」(2025年追加)。htreviewsでは甘さ穏やかで中軽めのチェリーとして評価4点が49%・リピート意向63% (評価45件) だが、エナジードリンクらしさはほぼ感じないという指摘が多く、デザート系とのミックスが提案されている。',
  'sapphire-crown:code red':
    '公式は「ほろ苦いピンクグレープフルーツ、ラズベリー、イチゴ、ライチの組み合わせ」。htreviewsでは評価3〜4点が82%・リピート意向92% (評価29件)。熱を入れすぎるとライチと石鹸っぽさが前に出てベリーが消えるとされ、温度を抑えると甘酸っぱいイチゴとラズベリーが出てくるという。',
  'sapphire-crown:crownberry':
    '公式は「ブラックベリー、ラズベリー、ワイルドストロベリー、ブルーベリーの森のベリー」。htreviewsでは特定のベリーが際立たないモルス風の平均的なベリーミックスで、評価3〜4点が72%・リピート意向69% (評価22件)。ソロでもミックスでも使えるが、他社の森ベリー系に比べ印象が薄いという声もある。',
  'sapphire-crown:eden raspberry':
    '公式は「酸味のある熟したラズベリー」。htreviewsでは甘みと酸味のバランスが良く化学的な香りがないラズベリーとして評価4点が59%・リピート意向88% (評価37件)。ソロでもミックスでも扱いやすく、ラズベリー系の上位候補に挙げる声がある。',
  'sapphire-crown:ekzo':
    '公式は「メロンとスイカのアイスクリーム」(2024年追加)。htreviewsでは評価4点が49%・リピート意向83% (評価41件) だが、実際は冷感のあるメロンが主体でスイカは弱いという感想が多い。香りが薄く焦げやすいとの指摘もあり、熱は控えめに。',
  'sapphire-crown:matcha cocos':
    '公式は「ココナッツ入りの抹茶ミルクシェイク」(2024年追加)。htreviewsではココナッツミルクのまろやかさが抹茶の渋みを和らげて再現度が高いと好評で、評価4〜5点が79%・リピート意向87% (評価52件)。同ブランドの代表格に挙げられ、ソロ向き。',
  'sapphire-crown:mejumi':
    '公式は「トロピカルなパイナップルとメロンの果汁入りミルクドリンク」(ロシアの乳性飲料の再現)。htreviewsでは賛否が分かれ、評価4〜5点が59%の一方で1〜2点も20% (評価68件・リピート意向73%)。クリーミーな果実系として好む人と「甘いミルクだけで果実が立たない」とする人に割れる。',
  'sapphire-crown:mors':
    '公式は「ほのかな甘さと際立つ酸味の濃厚なベリーブレンド、子どもの頃のあの味」(露名 Ягодный морс、2026年4月追加)。htreviewsでは甘酸っぱいベリー飲料の雰囲気がよく出ているとして評価4点が80%・リピート意向100% (評価10件) と序盤は高評価。やや水っぽさはあるがミックスのベリー担当に向くという。',
  'sapphire-crown:pineapple funta':
    '公式は「パイナップルのファンタ風ソーダ」(2024年追加)。htreviewsでは濃いパイナップルは出るが炭酸感はほぼ無いとされ、評価3点が57%・リピート意向35% (評価37件) と同ブランドでは低調。少し石鹸っぽいという指摘もあり、炭酸系フレーバーを少量足して補う使い方が挙がっている。',
  'sapphire-crown:ripe mango':
    '公式は「ジューシーで熟したマンゴー」。htreviewsでは吸い込みにクリーミーさ、吐き出しに青みと軽い酸味が出る少し変わったマンゴーで、評価4〜5点が80%・リピート意向71% (評価35件)。持続が長く、ミックスでは少量で効くという。',
  'sapphire-crown:skittlez':
    '公式は「甘酸っぱいフルーツキャンディ」(2024年追加)。htreviewsでは評価4点が52%・リピート意向74% (評価44件) だが、同系統の他社品 (NASH / DEUS 等) と比べると酸味が弱く石鹸っぽさが出るという比較が目立つ。',
  'sapphire-crown:sunny peach':
    '公式は「ジューシーな熟した桃」。htreviewsでは軽くクリーミーで甘さ控えめの桃だが香りの強さが足りないとされ、評価3点が37%・リピート意向50% (評価19件)。ソロは桃好き向け、ミックスでは埋もれやすいとの声。',
  'sapphire-crown:tropic juice':
    '公式は「酸味のあるパイナップルとパッションフルーツのトロピカルジュース」(2025年追加)。htreviewsでは評価4点が50%・リピート意向56% (評価14件) で、MustHave の同系統に似ているがやや薄く平坦という比較が多い。ソロ向きのシンプルなトロピカル。',
  'sapphire-crown:tropic mamba':
    '公式は「エキゾチックフルーツと甘いソフトキャンディのミックス」(2024年追加)。htreviewsでは評価3点が46%・リピート意向58% (評価28件) と評価が割れ、熱に弱いとされる。温度を抑えると酸味とクリーミーさのあるフルーツキャンディになるという。',
  'sapphire-crown:waffles':
    '公式は「サクサクのクリーミーなワッフル」(2023年追加)。htreviewsではクリーミーさと焼き菓子の質感が出た上質なワッフルとして評価4〜5点が76%・リピート意向77% (評価40件)。ソロでも、ベリー・フルーツ・アイスクリーム系ミックスのベースとしても使いやすい。',
  'sapphire-crown:yuzu honey':
    '公式は「日本の柑橘ユズと蜂蜜の甘さ」(2023年追加)。htreviewsでは蜂蜜が前に出てユズは控えめという感想が多く、評価4点が51%・リピート意向77% (評価53件)。ソロでは好評だがトロピカル系の甘いミックスとは合わないとされ、桜系との組み合わせが提案されている。',
  // Tombacco Whiteline (2026-10 公告分) — 公式サイト tombacco.co.id「Whiteline – New Flavors」の英語説明と、
  // 日本代理店シーシャモンスター (shisha-monster.com) の商品説明を要約 (2026-11 時点)。htreviews には未掲載。
  // CARDAMOM / SWEET CARAMEL は販売ページに説明文が無く未記載。
  'tombacco:whiteline aroma lime':
    '日向で熟したライムに柑橘のアロマを重ね、鋭い酸味と爽やかな後味を狙ったライムという公式説明。2026 年追加の Whiteline 新作で、50g〜1kg で展開される。',
  'tombacco:whiteline biscuit':
    'バターの効いた黄金色の焼き菓子にトーストしたバニラの甘さを重ねた、懐かしさのある焼き菓子系という公式説明。Whiteline の 2026 年新作。',
  'tombacco:whiteline chai':
    '濃い紅茶にカルダモンとスパイス、クリーミーな下地を重ねたチャイという公式説明。スパイスと温かみを前面に出した構成で、余韻が長いとされる。',
  'tombacco:whiteline choco brownies':
    '濃いダークココアとチョコファッジに焼きたての生地のニュアンスを加えたブラウニーという公式説明。深みのある濃厚なチョコ系で余韻が長い。',
  'tombacco:whiteline coconut':
    '甘いココナッツ果肉とココナッツミルクに軽くトーストした香りを添えたという公式説明。クリーミーで落ち着いた南国系。',
  'tombacco:whiteline coffee':
    '焙煎したアラビカ豆にダークカカオの苦味とキャラメルの甘さを重ねたコーヒーという公式説明。ボディの強い濃厚なコーヒー系。',
  'tombacco:whiteline earlgrey':
    '濃い紅茶にベルガモットの皮の柑橘香と植物的なニュアンスを重ねたアールグレイという公式説明。キレのある上品な紅茶系。',
  'tombacco:whiteline fine ginger':
    '収穫したての生姜の辛味と温かみのあるハーブに自然な甘さを添えたという公式説明。ピリッとした後に体が温まるような後味。',
  'tombacco:whiteline honey':
    '純粋な蜂蜜の甘さに野の花のニュアンスを加えたハニーという公式説明。濃厚でなめらかな甘さと穏やかな余韻。',
  'tombacco:whiteline jasmine':
    '咲きたてのジャスミンに緑茶の葉をほのかに重ね、控えめな甘さを添えたという公式説明。清潔感のあるフローラル系。',
  'tombacco:whiteline kola':
    'コーラナッツのスパイスに柑橘とキャラメルの甘さを重ねた炭酸感のあるコーラという公式説明。シャープで爽快な後味。',
  'tombacco:whiteline la france':
    '洋梨ラ・フランスの熟した果汁感に花のような甘さと軽い酸味を重ねたという公式説明。日本市場を意識した 2026 年新作。',
  'tombacco:whiteline milk':
    '新鮮な全乳のコクにクリーミーな甘さとほのかなバニラを重ねたミルクという公式説明。ミックスの土台にも使いやすい穏やかな乳系。',
  'tombacco:whiteline mojito':
    '潰したライムとフレッシュミント、きび砂糖の甘さを合わせたモヒートという公式説明。強い清涼感のある爽快な仕上がり。',
  'tombacco:whiteline muscat':
    '日本のマスカットの甘さに花の香りと軽い渋みを重ねたという公式説明。みずみずしくキレのあるブドウ系で、日本市場向けの新作。',
  'tombacco:whiteline needles':
    '檜 (ヒノキ) と松の香りに柑橘のニュアンスを添えた、森林浴を思わせるウッディ系という公式説明 (公式ページ内の呼称は Hinoki)。甘さより香りの落ち着きを前面に出した珍しいタイプ。',
  'tombacco:whiteline pistachio':
    'バターのような地中海産ピスタチオにトーストしたニュアンスとクリーミーな甘さを重ねたという公式説明。ナッツ系の濃厚な仕上がり。',
  'tombacco:whiteline raspberry':
    '完熟ラズベリーの甘酸っぱさに花のようなニュアンスを添えたという公式説明。酸味の効いたはっきりしたベリー系。',
  'tombacco:whiteline rose':
    '摘みたてのバラの花びらに植物的なニュアンスと控えめな甘さを重ねたという公式説明。上品なフローラル系。',
  'tombacco:whiteline tokyo matcha wafer':
    '抹茶の深い旨味にバターの効いたウエハースの甘さを重ね、軽く香ばしい余韻を残すという公式説明。日本の茶室をイメージした Whiteline の 2026 年新作。',
  'tombacco:whiteline vanilla':
    '日本代理店シーシャモンスターの説明では、リッチでクリーミーな質感と控えめで上品な甘さが特徴の雑味のないバニラで、ソロのほかミックスにコクを足す用途に向くとされる。',
  'tombacco:whiteline yogurt':
    'なめらかで酸味のあるヨーグルトにクリーミーなニュアンスと自然な甘さを重ねたという公式説明。すっきりした後味の乳酸系。',
  // Debaj (2026-11 追加分) — 公式サイト debajtobacco.com の商品説明を要約。味の構成の具体的な記述は少ない。
  'debaj:berry':
    '公式サイトは色鮮やかなベリー畑を思わせる香りで気分を落ち着かせるベリーと表現しており、果実の内訳は明記されていない。パッケージにはブラックベリーやラズベリーなどのミックスベリーが描かれている。UAE 製の 50g 箱。',
  'debaj:green lemon':
    '公式サイトはグリーンレモンの爽快さを「若さと活力を取り戻す」味と表現しており、味の具体的な記述は少ない。既存の Debaj Lemon とは別銘柄で、UAE 製の 50g 箱で展開。',
  // BAZA (2026-12 公告分) — htreviews.org の公式説明と評価分布を要約 (2026-12 時点)。hookah-reviews.com は未掲載。
  // Hookah Battle の Enver Pulatov 氏によるバーレー葉ベースのロシア銘柄で、Полегче (軽め) / Покрепче (強め) の 2 ライン。
  // 公告名にライン表記が無いため、公告の並び順と htreviews の掲載ラインで対応付けた。多くは公式説明が 1 文のみ。
  // Fan / No Aroma 5 / No Aroma 7 は対応ページを確定できず未記載。
  'baza:banana':
    '熟した甘いバナナの、やわらかく自然なプロファイル。htreviewsの掲載はПолегче (軽め) ラインで、公式説明のみでレビューはまだ付いていない。',
  'baza:blue haskap':
    'ハスカップ (露名 Жимолость、ブルーハニーサックル) のベリー系。htreviewsの掲載はПолегче (軽め) ラインで、評価9件は4点が過半、評価者は全員がリピート意向あり。',
  'baza:butter':
    'バター風味のクリーミー系。htreviewsではПолегче (軽め) ラインの中で最も評価が集まっている銘柄で、評価105件のうち5点が65%・4点が32%と高水準。',
  'baza:cardamon':
    'カルダモンのスパイス系単体フレーバー。htreviewsの掲載はПокрепче (強め) ラインで、評価8件と少ないが5点が88%を占め、評価者は全員がリピート意向あり。',
  'baza:dandelion':
    'タンポポの花を再現したフローラル系。htreviewsの掲載はПолегче (軽め) ラインで、評価19件すべてが4点以上 (5点74%)、評価者は全員がリピート意向あり。',
  'baza:feijoa':
    'フェイジョアのフルーツ系単体フレーバー。htreviewsの掲載はПолегче (軽め) ラインで、評価13件のうち4点が69%と手堅い評価。',
  'baza:fir':
    'モミの木の針葉樹系フレーバー。htreviewsの掲載はПокрепче (強め) ラインで、評価10件すべてが4点以上 (5点60%)、評価者は全員がリピート意向あり。',
  'baza:kashmir':
    'インドのスパイスを再現した「カシミール」。htreviewsの掲載はПокрепче (強め) ラインで、評価15件のうち5点が67%と好評。',
  'baza:mango':
    'マンゴーのフルーツ系単体フレーバー。htreviewsの掲載はПолегче (軽め) ラインで、評価10件は4点が半数・5点が40%、評価者は全員がリピート意向あり。',
  'baza:milk':
    'ミルクのクリーミー系単体フレーバー。htreviewsの掲載はПолегче (軽め) ラインで、評価32件のうち5点が75%と高評価。',
  'baza:milky chocolate':
    'ミルクチョコレートのデザート系。htreviewsの掲載はПолегче (軽め) ラインで、評価33件は4点が58%・5点が27%と堅実な評価。',
  'baza:mineral water':
    '塩味とミネラル感のある、甘さを抑えた清涼なミネラルウォーター系。htreviewsの掲載はПолегче (軽め) ラインで、評価34件のほぼすべてが4点以上、評価者は全員がリピート意向あり。公式説明では単体でもミックスのアクセントでも使えるとされる。',
  'baza:musk':
    'ムスク (麝香) のスパイス系フレーバー。htreviewsの掲載はПокрепче (強め) ラインで、評価9件すべてが4点以上 (5点67%)、評価者は全員がリピート意向あり。',
  'baza:nuts':
    'ナッツ系の単体フレーバー。htreviewsの掲載はПокрепче (強め) ラインで、評価9件は4点が過半だが2〜3点も混じり、評価はやや割れる。',
  'baza:orange':
    'オレンジの柑橘系単体フレーバー。htreviewsの掲載はПокрепче (強め) ラインで、評価15件は4点が47%・5点が27%、2〜3点も一定数あり評価は割れる。',
  'baza:peonies':
    '牡丹 (ピオニー) のフローラル系。htreviewsの掲載はПокрепче (強め) ラインで、評価9件すべてが4点以上 (5点56%)、評価者は全員がリピート意向あり。',
  'baza:pistachio':
    '乾いた質感と上品なほろ苦さを持つ、深みのあるピスタチオ。htreviewsの掲載はПокрепче (強め) ラインで、評価11件は5点45%・4点36%、評価者は全員がリピート意向あり。',
  'baza:popcorn':
    'ポップコーンのガストロノミー系フレーバー。htreviewsの掲載はПолегче (軽め) ラインで、評価19件は4点が58%・5点が32%。',
  'baza:powder':
    'ベリーのアクセントとパウダリーな質感を持つ、甘いフローラル系。htreviewsの掲載はПокрепче (強め) ラインで、評価15件は4点が67%・5点が27%。',
  'baza:rose':
    '花の甘さに軽い渋みとかすかな酸味を添えたローズ。htreviewsの掲載はПокрепче (強め) ラインで、評価は6件と少ないがすべて4点以上、評価者は全員がリピート意向あり。',
  'baza:saffron':
    'スパイシーで温かみのある濃厚なサフラン。htreviewsの掲載はПокрепче (強め) ラインで、評価はまだ2件しかなく傾向は定まっていない。',
  'baza:suede':
    'ニッチ香水に着想を得た、スエード革の複合的な香り。htreviewsの掲載はПокрепче (強め) ラインで、評価23件すべてが4点以上 (5点61%)、評価者は全員がリピート意向あり。',
  'baza:tarragon':
    'ほのかな甘さと涼しい後味を持つ、フレッシュでハーバルなタラゴン (露名 Тархун)。htreviewsの掲載はПолегче (軽め) ラインで、評価6件と少ないが評価者は全員がリピート意向あり。',
  'baza:white tea':
    '白茶のティー系フレーバー。htreviewsのПолегче (軽め) ラインのページでは評価19件のうち4点と5点が各47%と好評 (同名は Покрепче ラインにも掲載がある)。',
  // DARKSIDE (2026-12 公告分) — htreviews.org の公式説明を要約。ティー 4 種は中国向け限定ラインで評価がほぼ無い。
  'darkside:blueberry blast 2 0':
    '甘いブルーベリーに軽い酸味を添えたベリー系。旧 Blueberry Blast を新原料でゼロから組み直し、より自然な果実に近づけたリニューアル版。htreviewsでは評価24件のうち4点が半数だが1〜3点も4割近くあり、評価は割れる。',
  'darkside:elderberry tea':
    'エルダーベリーの酸味を効かせた濃いめの茶系フレーバー。htreviewsでは中国向け限定ライン (China Exclusive) として掲載されており、評価は1件のみで傾向は未確定。',
  'darkside:juniper tea':
    '針葉樹とベリーのノートを重ねた濃いめの緑茶系 (ジュニパー)。htreviewsでは中国向け限定ライン (China Exclusive) として掲載されており、評価は1件のみで傾向は未確定。',
  'darkside:lilac tea':
    '花びらを合わせたフローラルな緑茶系。htreviewsでは中国向け限定ライン (China Exclusive) として掲載されており、評価は1件のみで傾向は未確定。',
  'darkside:wintergreen tea':
    'ウィンターグリーンの清涼感に、ハーブとほのかな甘さを重ねたミント系の茶フレーバー。公式説明では樟脳キャンディやバームに例えられる。htreviewsでは中国向け限定ライン (China Exclusive) として掲載されており、評価は1件のみ。',
}

// Editor's Selection の手書き短評を id フォールバックとして流用
const CURATED_NOTE_BY_ID = new Map<number, string>()
for (const pick of EDITORS_PICKS) {
  if (pick.note) CURATED_NOTE_BY_ID.set(pick.id, pick.note)
}

/**
 * FLAVOR_DESCRIPTIONS の参照キー。将来の生成スクリプトからも使えるよう公開。
 */
export function flavorDescriptionKey(manufacturer: string, productName: string): string {
  return `${brandSlug(manufacturer)}:${normalizeFlavorName(productName, manufacturer)}`
}

/**
 * フレーバーの説明を返す。見つからなければ `null` (UI 側で非表示にする)。
 */
export function getFlavorDescription(
  flavor: Pick<ShishaFlavor, 'id' | 'manufacturer' | 'productName'>
): string | null {
  const byName = FLAVOR_DESCRIPTIONS[flavorDescriptionKey(flavor.manufacturer, flavor.productName)]
  if (byName) return byName
  return CURATED_NOTE_BY_ID.get(flavor.id) ?? null
}

/**
 * `description` が空のフレーバーに既知の説明を埋めて返す。元データに
 * description がある場合はそちらを優先する (resolveFlavorImage と同じ流儀)。
 */
export function resolveFlavorDescription<
  T extends Pick<ShishaFlavor, 'id' | 'manufacturer' | 'productName'> & { description?: string },
>(flavor: T): T {
  if (flavor.description && flavor.description.trim() !== '') return flavor
  const description = getFlavorDescription(flavor)
  if (!description) return flavor
  return { ...flavor, description }
}
