// ===============================================
// サイトの中身はすべてこのファイルで管理します。
// 実績・曲・写真・レシピを増やすときは、ここに1ブロック足すだけ。
//   youtube: 動画ID(https://youtu.be/XXXX の XXXX 部分)
//   nico:    ニコニコの動画ID(sm○○○○)
//   どちらもなければ link: に好きなURL
// ===============================================

const SITE = {
  name: "音羽ねぅ",
  en: "NEuOtoha",
  catch: "あなたの音楽に、ぴったりの映像を。",
  role: "ボカロP・映像クリエイター\nボカロ曲や歌ってみたのMVをつくっています",
  profile: [
    "ボカロ曲・歌ってみたのMV制作をしています。",
    "自身でも楽曲制作をしているので、音を大切にして映像を作っています。",
    "皆様の素敵な作品に携わらせていただけたら幸いです。",
  ],
  icon: "img/icon.jpg", // 置いていなければ頭文字が表示されます
  sns: [
    { label: "X", url: "https://x.com/neuneu_otoha" },
    { label: "YouTube", url: "https://www.youtube.com/playlist?list=PL1thhCxnP183MOg1E4vPsFdn8zNoC7bDN" },
    { label: "Instagram", url: "https://www.instagram.com/neuneu_otoha/" },
    { label: "foriio", url: "https://www.foriio.com/neuotoha" },
  ],
  // フッターに出すショップなどのリンク
  shops: [
    { label: "BOOTH", sub: "ショップ", url: "https://neu-otoha.booth.pm/" },
    { label: "欲しいものリスト", sub: "Amazon", url: "https://www.amazon.co.jp/hz/wishlist/ls/1R9MS13DVJ5GN" },
  ],
  // フッターの「もっと知りたい方へ」に出すページ(false で非公開)
  pages: { music: true, photo: false, recipe: false },
  form: "https://forms.gle/SzxFAZSeJcvYujQe8", // 依頼フォーム(Googleフォーム)
  dm: "https://x.com/neuneu_otoha",
  mail: "32amy232@gmail.com",
};

// 実績の絞り込みボタン(cat の値と対応)
const CATEGORIES = ["すべて", "楽曲MV", "歌ってみた", "自作曲"];
// トップのPick Up:最新の自作曲を先頭に1本+残りは新しい順(WORKSの上から)
const PICKUP_COUNT = 6;

// ---- 動画実績(上にあるものほど先に表示)----
const WORKS = [
  { title: "POISON & SUGAR", sub: "音羽ねぅ feat. 重音テト", cat: "自作曲", nico: "sm46149383" },
  { title: "ごめんなさい、でも人で居たい", sub: "ゆたそ feat. 初音ミク", cat: "楽曲MV", youtube: "d0J9UXiEIlg" },
  { title: "GLAMOROUS SKY", sub: "covered by 音蓮みずの", cat: "歌ってみた", youtube: "9OGjd8PsS6Y" },
  { title: "追憶 ～秋空と影法師～", sub: "れいびぃ☆", cat: "楽曲MV", youtube: "7DejePO-_3E" },
  { title: "Stand Tall", sub: "佐岡すー feat. 夏色花梨", cat: "楽曲MV", youtube: "5JF6c-bszis" },
  { title: "青すぎる夕暮れ", sub: "佐岡すー feat. 小春六花", cat: "楽曲MV", youtube: "pM6UcPqTvcI" },
  { title: "無音域", sub: "有村紫 feat. 初音ミク", cat: "楽曲MV", youtube: "5ZZwP8pAhN8" },
  { title: "境目の世界で", sub: "ミソラソラ・みたにみく(VocaDuo2026)", cat: "楽曲MV", youtube: "xKkaRbAt0EA" },
  { title: "小さなリアル", sub: "てんしのわ / 天彩たたん(VocaDuo2026)", cat: "楽曲MV", youtube: "5UJCgO6z2eY" },
  { title: "magnet -recall-", sub: "SALA × はらもりよしな", cat: "歌ってみた", youtube: "AelumoVhXe8" },
  { title: "潮風OneDays", sub: "Nε:0n feat. 小樽潮風高校軽音部", cat: "楽曲MV", youtube: "qKhlz_l5vqI", role: "イラスト・動画" },
  { title: "桜ノ雨", sub: "みやの すぅ × 宮野姫佳 × 水無月ろく × 夢幻ユーリ × 星渡ゆまる × いおり", cat: "歌ってみた", youtube: "ezmndSNMRqQ" },
  { title: "電子の世界の天使たちへ", sub: "せーらん feat. 蒼姫ラピス", cat: "楽曲MV", youtube: "RYryuYZ6uBk" },
  { title: "消し跡", sub: "Toraijin feat. 知声", cat: "楽曲MV", nico: "sm46017187" },
  { title: "君の知らない物語", sub: "covered by 星風はる", cat: "歌ってみた", youtube: "wnTs6KQVQ3g" },
  { title: "Heart and heart", sub: "音羽ねぅ feat. 重音テト", cat: "自作曲", youtube: "mEmHKdLoDKM" },
  { title: "ヘッドフォニックサマー", sub: "udonzky feat. 宮舞モカ", cat: "楽曲MV", nico: "sm45255403" },
  { title: "地上のアンドロメダ", sub: "めりっさ feat. MEIKO", cat: "楽曲MV", nico: "sm45291247" },
  { title: "worldEnd;", sub: "音羽ねぅ feat. 重音テト", cat: "自作曲", nico: "sm45317300" },
  { title: "ユウシャノココロ:↑↓→", sub: "音羽ねぅ feat. 蒼姫ラピス", cat: "自作曲", youtube: "0diJgtHC-BE" },
  { title: "青春アミーゴ", sub: "碧芽かぶ × Kurosuke", cat: "歌ってみた", nico: "sm45223432", role: "イラスト・動画" },
  { title: "ロープウェイ", sub: "佐岡すー feat. 夏色花梨", cat: "楽曲MV", nico: "sm44623334" },
  { title: "I wish", sub: "Nε:0n feat. 宮舞モカ", cat: "楽曲MV", nico: "sm44434930", role: "イラスト・動画" },
  { title: "等身大の君へ", sub: "めりっさ feat. MEIKO", cat: "楽曲MV", nico: "sm44364141" },
  { title: "プリムラは夏を越さない", sub: "アワダチソウ feat. 双葉湊音", cat: "楽曲MV", nico: "sm44300376" },
  { title: "儚き夜の詩", sub: "浅葱 feat. HARUKA", cat: "楽曲MV", nico: "sm44060308" },
  { title: "Charmy Gloomy", sub: "めりっさ feat. 鏡音リン", cat: "楽曲MV", youtube: "6iT5BNKNDjY" },
  { title: "Distance", sub: "音羽ねぅ feat. 可不", cat: "自作曲", youtube: "ceS_2yPcxi0" },
  { title: "Hollow", sub: "めりっさ feat. KAITO", cat: "楽曲MV", youtube: "aDmiM78zoiI" },
  { title: "いのちと時間", sub: "なな(氏)", cat: "楽曲MV", nico: "sm40417610", role: "動画・イラスト・3Dモデリング" },
  { title: "流れゆく街", sub: "d-kami feat. 弦巻マキ", cat: "楽曲MV", nico: "sm43388812" },
  { title: "ハローグッバイ", sub: "せーらん feat. 蒼姫ラピス", cat: "楽曲MV", nico: "sm44014933" },
  { title: "Ambivalence", sub: "Nε:0n feat. 夏色花梨", cat: "楽曲MV", youtube: "_CQIZs4EC4U", role: "イラスト・動画" },
  { title: "ブルーライオット", sub: "めりっさ feat. MEIKO", cat: "楽曲MV", nico: "sm40437895" },
  { title: "ライアー", sub: "bunkiman feat. 初音ミク", cat: "楽曲MV", youtube: "_5Oy9ZXkTwQ" },
  { title: "letter", sub: "音羽ねぅ feat. 音街ウナ", cat: "自作曲", youtube: "f8ZPm4PkVP8" },
];

// ---- 料金 ----
// example: 参考になる実績のタイトル(WORKSのtitleと同じ文字)を入れるとリンクが出ます
const PLANS = [
  { name: "一枚絵 + 歌詞入れ", price: "4,000円〜", note: "イラスト1枚に歌詞テロップを乗せるシンプルな構成", example: "" },
  { name: "MV制作", price: "20,000円〜", note: "歌詞モーション・エフェクト・カメラワークを使った構成。3DCGなど工数のかかる演出は、内容に応じてお見積もりします", example: "" },
  { name: "Shorts動画", price: "5,000円〜", note: "縦型のショート動画。MV制作と一緒のご依頼なら +3,500円で承ります", example: "" },
];

// 料金表のすぐ下に目立たせて出す案内
const PLAN_POINTS = [
  "内容によっては、20,000円以下でもご相談いただけます。ご予算があればお気軽にお知らせください。",
];

// ご用意いただくもの
const MATERIALS = {
  title: "ご用意いただくもの",
  items: [
    "イラスト(人物と背景は、できるだけ別のレイヤーに分けてください。一枚絵でも制作可能です)",
    "音源(完成前の場合は、仮音源をご用意ください)",
    "歌詞データ(動画内のクレジット表記も一緒に、または別途ご用意ください)",
    "参考動画・イメージ(あれば)",
  ],
  note: "素材は、やり取り開始後にギガファイル便などでお送りください。",
};

// こんなこともできます
const CAN_DO = {
  title: "こんなこともできます",
  items: [
    "音源が完成していなくても、仮音源(頭出しが同じもの)があれば先に制作を始められます",
    "レイヤー分けしたイラストがあれば、まばたき・髪揺れなどのアニメーションも可能です",
    "3DCGを使った表現も一部対応可能です。やってみたい表現があればお気軽にご相談ください",
    "お急ぎのご依頼もご相談ください(ご希望に添えない場合もございます)",
  ],
};

// ---- 「カメラを使ったMVとは?」の説明 ----
// 図を用意したら img/ に置いて image: にパスを書く(なければ仮の枠が出ます)
const CAMERA_EXPLAIN = {
  show: false, // 図ができたら true にすると表示されます
  title: "「カメラを使ったMV」とは?",
  text: [
    "イラストを人物・背景・小物などのパーツに分けて、奥行きのある空間に並べます。",
    "その中を仮想のカメラが動くことで、手前のものは速く、奥のものはゆっくり動いて見える「視差(パララックス)」が生まれ、一枚絵でも立体的な映像になります。",
  ],
  figures: [
    { image: "", caption: "① レイヤー分けしたイラストを奥行き方向に配置" },
    { image: "", caption: "② カメラが動くと、手前と奥で動く速さが変わる" },
  ],
  note: "カメラ演出をご希望の場合、イラストのレイヤー分け(人物と背景を別ファイルにする等)が必要になります。分け方がわからない場合はご相談ください。",
};

const REQUEST_NOTES = [
  "お支払いは、ワンコーラス完成時に銀行振込でお願いしております(その他の方法をご希望の場合はご相談ください)。",
  "納期は2週間〜1ヶ月程度です。",
  "参考動画の完全な再現はお受けできない場合がございます。",
  "イラストの色味調整・加工が不可の場合は、事前にお知らせください。",
  "実績としての公開が不可の場合は、事前にお知らせください。",
  "参考金額は、予告なく変更になる場合がございます。",
];

// ---- 自作曲 ----(ニコニコのマイリスト「投稿動画」と同じ並び・新しい順)
// サムネは img/works/sm○○.jpg
const MUSIC = [
  { title: "POISON & SUGAR", vocal: "重音テト", year: "2026", nico: "sm46149383" },
  { title: "Heart and heart", vocal: "重音テト", year: "2026", nico: "sm45913964" },
  { title: "worldEnd;", vocal: "重音テト", year: "2025", nico: "sm45317300" },
  { title: "フラッシュ・ライト", vocal: "可不", year: "2024", nico: "sm43972089" },
  { title: "ユウシャノココロ:↑↓→", vocal: "蒼姫ラピス", year: "2024", nico: "sm43935206" },
  { title: "Distance", vocal: "可不", year: "2022", nico: "sm41537583" },
  { title: "真昼のナイフ", vocal: "鏡音リン", year: "2021", nico: "sm39560676" },
  { title: "letter", vocal: "音街ウナ", year: "2021", nico: "sm39109264" },
  { title: "メーデイアの片割れ", vocal: "音街ウナ", year: "2020", nico: "sm37952375" },
  { title: "misora", vocal: "蒼姫ラピス", year: "2020", nico: "sm37253321" },
  { title: "君と僕の1ページ", vocal: "音街ウナ", year: "2020", nico: "sm36280400" },
  { title: "影夏", vocal: "flower", year: "2019", nico: "sm35496696" },
  { title: "おやすみを言う前に", vocal: "音街ウナ", year: "2019", nico: "sm35183437" },
  { title: "チョコパフェが食べたいの", vocal: "音街ウナ", year: "2019", nico: "sm34619147" },
  { title: "nightDrop", vocal: "初音ミク", year: "2018", nico: "sm34262247" },
  { title: "彩夏", vocal: "蒼姫ラピス", year: "2018", nico: "sm33756027" },
  { title: "物語みたいに", vocal: "音街ウナ", year: "2018", nico: "sm33387863" },
  { title: "アダバナメランコリー", vocal: "鏡音リン・レン", year: "2018", nico: "sm32889398" },
  { title: "to(rn:ne)", vocal: "蒼姫ラピス", year: "2018", nico: "sm32549260" },
  { title: "墓積みブラバード", vocal: "初音ミクV3 SOLID×DARK", year: "2017", nico: "sm31815783" },
  { title: "目覚めの国のアリス", vocal: "蒼姫ラピス", year: "2017", nico: "sm31240812" },
  { title: "月に兎", vocal: "蒼姫ラピス", year: "2017", nico: "sm30580106" },
  { title: "お願い☆サンタさん", vocal: "蒼姫ラピス", year: "2016", nico: "sm30289583" },
  { title: "真昼のナイフ", vocal: "鏡音リン", year: "2016", nico: "sm30030548" },
  { title: "無口な夏と君の恋", vocal: "初音ミクDark", year: "2016", nico: "sm29569019" },
  { title: "懐影", vocal: "蒼姫ラピス", year: "2016", nico: "sm29121076" },
  { title: "ディア・イカロス", vocal: "初音ミク", year: "2016", nico: "sm28928602" },
  { title: "去りゆく人へ贈るには", vocal: "蒼姫ラピス", year: "2016", nico: "sm28631274" },
];

// ---- 写真 ----(img/photo/ に画像を置いてパスを書く)
const PHOTOS = [
  { src: "", caption: "サンプル写真1" },
  { src: "", caption: "サンプル写真2" },
  { src: "", caption: "サンプル写真3" },
  { src: "", caption: "サンプル写真4" },
  { src: "", caption: "サンプル写真5" },
  { src: "", caption: "サンプル写真6" },
];

// ---- レシピ ----
const RECIPES = [
  {
    title: "作業のおともに、はちみつレモン(サンプル)",
    time: "5分",
    img: "",
    ingredients: ["レモン 1個", "はちみつ 大さじ3", "お湯 or 炭酸水 適量"],
    steps: ["レモンを薄切りにする", "瓶にレモンとはちみつを交互に入れる", "一晩おいたらお湯か炭酸で割る"],
  },
];
