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
  catch: "音を大切にした映像づくり。",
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
];

// ---- 料金 ----
// example: 参考になる実績のタイトル(WORKSのtitleと同じ文字)を入れるとリンクが出ます
const PLANS = [
  { name: "一枚絵 + 歌詞入れ", price: "4,000円〜", note: "イラスト1枚に歌詞テロップを乗せるシンプルな構成", example: "" },
  { name: "MV(文字アニメーション・エフェクト込)", price: "10,000円〜", note: "歌詞モーション・エフェクトで動きをつけた構成", example: "" },
  { name: "MV(カメラアニメーション込)", price: "18,000円〜", note: "イラストを奥行きのある空間に配置し、カメラワークで見せる構成", example: "" },
];

// ---- 「カメラを使ったMVとは?」の説明 ----
// 図を用意したら img/ に置いて image: にパスを書く(なければ仮の枠が出ます)
const CAMERA_EXPLAIN = {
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
  "上記は目安です。ご予算がある場合はお気軽にご相談ください。",
  "納期は2週間〜1ヶ月程度です。",
  "動画のイメージやリファレンス動画があればご提示ください。",
  "イラストの色味調整・加工が不可の場合は事前にお知らせください。",
  "実績としての公開が不可の場合は事前にお知らせください。",
];

// ---- 自作曲 ----
const MUSIC = [
  { title: "POISON & SUGAR", vocal: "重音テト", year: "", nico: "sm46149383", note: "" },
  { title: "Heart and heart", vocal: "重音テト", year: "", youtube: "mEmHKdLoDKM", note: "" },
  { title: "worldEnd;", vocal: "重音テト", year: "", nico: "sm45317300", note: "" },
  { title: "ユウシャノココロ:↑↓→", vocal: "蒼姫ラピス", year: "", youtube: "0diJgtHC-BE", note: "作詞:象 おふ。" },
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
