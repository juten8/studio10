import type { Language } from '../types';

export type CatalogCategoryFilterId = 'all' | 'color' | 'cut' | 'perm' | 'makeup' | 'kitsuke';
export type CatalogStyleCategoryId = Exclude<CatalogCategoryFilterId, 'all'>;
export type CatalogLengthFilterId = 'all' | 'short' | 'bob' | 'medium' | 'long' | 'mens';
export type CatalogStyleLengthId = Exclude<CatalogLengthFilterId, 'all'>;

export interface CatalogFilterMeta<T extends string> {
  id: T;
  label: string;
  promptDirective: string;
}

export interface CatalogStyleSpec {
  id: string;
  category: CatalogStyleCategoryId;
  length: CatalogStyleLengthId;
  styleName: string;
  tagLabel: string;
  toneName: string;
  toneHex: string;
  bangsType: string;
  silhouetteNote: string;
  visualSpec: string;
  beautyPoint: string;
  faceMatch: string;
  maintenanceNote: string;
  recommendedServiceIds: string[];
}

export interface CatalogAiDiagnosisResponse {
  styleId: string;
  styleTitle: string;
  categoryLabel: string;
  lengthLabel: string;
  headline: string;
  matchReason: string;
  silhouetteHighlight: string;
  colorToneGuide: string;
  morningStyling: string;
  benefits: string[];
  stylistOrderMemo: string;
  boundPrompt: string;
  recommendedServiceIds: string[];
  generatedAt: string;
}

export const CATALOG_CATEGORY_META: CatalogFilterMeta<CatalogCategoryFilterId>[] = [
  {
    id: 'all',
    label: 'すべて',
    promptDirective: '全カテゴリーの中から、選択された長さとスタイルに最もふさわしい総合提案を行うこと'
  },
  {
    id: 'color',
    label: 'カラー',
    promptDirective: '透明感・ツヤ感・肌色映え・色落ち後の美しさを中心にカラーの魅力を提案すること'
  },
  {
    id: 'cut',
    label: 'カット',
    promptDirective: '小顔シルエット・骨格補正・ドライヤーだけで決まるまとまりと再現性を中心に提案すること'
  },
  {
    id: 'perm',
    label: 'パーマ',
    promptDirective: '毎朝のアイロン時短・ふんわり動き・柔らかなカール持続と湿気に強い扱いやすさを中心に提案すること'
  },
  {
    id: 'makeup',
    label: 'ヘアメイク',
    promptDirective: '髪色と調和するパーソナルカラーメイク（メンズの場合は眉スタイリングと清潔感ケア）を中心に提案すること'
  },
  {
    id: 'kitsuke',
    label: '着付け・和装',
    promptDirective: '晴れの日や記念撮影で苦しくなく美しく過ごせる着付け・ヘアアレンジの快適さと写真映えを中心に提案すること'
  }
];

export const CATALOG_LENGTH_META: CatalogFilterMeta<CatalogLengthFilterId>[] = [
  {
    id: 'all',
    label: 'すべての長さ',
    promptDirective: '選択されたスタイルカードの実際の髪の長さ・性別・シルエットに厳密に一致させること'
  },
  {
    id: 'short',
    label: 'ショート',
    promptDirective: '女性のショートヘア（首元・襟足すっきりの短めスタイル）に厳密に一致させ、ボブ・ミディアム・ロング・メンズへ絶対に変更しないこと'
  },
  {
    id: 'bob',
    label: 'ボブ',
    promptDirective: '女性のボブスタイル（顎ライン〜肩上のまとまりあるシルエット）に厳密に一致させ、ショート・ロング・メンズへ絶対に変更しないこと'
  },
  {
    id: 'medium',
    label: 'ミディアム',
    promptDirective: '女性のミディアムヘア（肩〜鎖骨ラインの上品な長さ）に厳密に一致させ、ショート・ロング・メンズへ絶対に変更しないこと'
  },
  {
    id: 'long',
    label: 'ロング',
    promptDirective: '女性のロングヘア（胸ライン下の華やかな長さ）に厳密に一致させ、ショート・ボブ・メンズへ絶対に変更しないこと'
  },
  {
    id: 'mens',
    label: 'メンズ',
    promptDirective: '男性向けメンズスタイルに厳密に一致させ、女性向けボブやロングの表現を一切混ぜないこと'
  }
];

export const CATALOG_STYLE_SPECS: CatalogStyleSpec[] = [
  // ======================== COLOR (5) ========================
  {
    id: 'color-short',
    category: 'color',
    length: 'short',
    styleName: '洗練ハンサム・シアーグレージュショート',
    tagLabel: '赤みゼロ・透け感ショート',
    toneName: 'スモーキーアッシュグレージュ',
    toneHex: '#7d7a72',
    bangsType: '抜け感のあるセンターパート流し',
    silhouetteNote: '襟足をシャープに絞り、顔まわりに動きを添えたハンサムショート',
    visualSpec: 'タイトな襟足と動きのある表面レイヤーが魅力のクール系女性ショート、長めかきあげ風パートバング、赤みゼロのスモーキーアッシュグレージュ',
    beautyPoint: 'クールな印象の寒色系カラーが透明感を引き立て、洗練された肌映えを叶えます',
    faceMatch: '丸顔・卵型・ベース型（すっきり縦ラインで小顔見え）',
    maintenanceNote: '約6〜8週間（色落ちしても柔らかなベージュに変化します）',
    recommendedServiceIds: ['c1', 'col1', 't2']
  },
  {
    id: 'color-bob',
    category: 'color',
    length: 'bob',
    styleName: '透明感オリーブベージュ・ツヤ丸みボブ',
    tagLabel: '肌映えNo.1 透明感ボブ',
    toneName: 'シアーオリーブベージュ',
    toneHex: '#8d866f',
    bangsType: '軽やかなシースルーバング',
    silhouetteNote: '顎〜肩上ラインでツヤっと丸く収まる、上品なコンパクトボブ',
    visualSpec: '丸みのある滑らかな肩上ボブ、繊細な薄め前髪、赤みをしっかり抑えた透明感オリーブベージュカラー',
    beautyPoint: '光に当たると透けるオリーブの柔らかさで、ボブでも重たくならず軽やかな印象に',
    faceMatch: 'すべての顔型・特に赤みや黄みが気になる方におすすめ',
    maintenanceNote: '約6〜8週間（褪色時も上品なマットベージュが長持ちします）',
    recommendedServiceIds: ['c1', 'col1', 't1']
  },
  {
    id: 'color-medium',
    category: 'color',
    length: 'medium',
    styleName: '透け感サンドブラウン・大人艶ミディアム',
    tagLabel: '人気No.1 透明感カラー',
    toneName: 'サンドブラウン (ツヤ感ベージュ)',
    toneHex: '#b2916c',
    bangsType: 'ふんわり軽やかなシースルーバング',
    silhouetteNote: '鎖骨〜肩ラインで自然に外へ揺れる、柔らかなレイヤーミディアム',
    visualSpec: '肩〜鎖骨付近の軽やかレイヤーミディアム、自然な毛先の動き、光に透けるシアーサンドブラウン',
    beautyPoint: '肌なじみ抜群のベージュブラウンで、オフィスでも浮かずに上品なツヤ髪へ',
    faceMatch: 'すべての顔型・イエベ／ブルベ問わずお肌が明るく見えます',
    maintenanceNote: '約2ヶ月（根元が伸びても境目が自然で目立ちにくいカラーです）',
    recommendedServiceIds: ['c1', 'col1', 't1']
  },
  {
    id: 'color-long',
    category: 'color',
    length: 'long',
    styleName: '極艶ストレート・ダークグレージュロング',
    tagLabel: '天使の輪・美髪ツヤロング',
    toneName: 'ダークアッシュグレージュ',
    toneHex: '#615e59',
    bangsType: '洗練センターパートの長め前髪',
    silhouetteNote: '胸下まで真っ直ぐ美しく落ちる、凛とした艶ストレートロング',
    visualSpec: '胸ライン下までの艶やかなストレートロング、センターパートの長めカーテンバング、透明感あるダークアッシュグレージュ',
    beautyPoint: '暗めトーンでも透け感があるから重くならず、髪本来のツヤが最大限に引き立ちます',
    faceMatch: '丸顔・面長・卵型（縦ラインとツヤ感で洗練された印象に）',
    maintenanceNote: '約2ヶ月（色持ちが良く、落ち着いた品のあるトーンをキープ）',
    recommendedServiceIds: ['c1', 'col1', 't1']
  },
  {
    id: 'color-mens',
    category: 'color',
    length: 'mens',
    styleName: 'シャープ2ブロック・スモーキーアッシュメンズ',
    tagLabel: '清潔感×垢抜けメンズカラー',
    toneName: 'スモーキーダークアッシュ',
    toneHex: '#4b4945',
    bangsType: '立体的に立ち上げたアップバング',
    silhouetteNote: 'サイドをすっきり整え、トップの束感で精悍に仕上げたクールショート',
    visualSpec: 'サイドをすっきり整えた清潔感あるメンズ2ブロックショート、立ち上げたアップバング、クールなスモーキーダークアッシュ',
    beautyPoint: '重くなりがちな黒髪から一歩垢抜け、光の角度で表情が変わる上品な大人の男らしさに',
    faceMatch: '丸顔・卵型・ベース型（おでこを出してシャープに好印象）',
    maintenanceNote: '約1〜1.5ヶ月（伸びても清潔感のある自然なスタイルを維持）',
    recommendedServiceIds: ['c2', 'col1', 'spa1']
  },

  // ======================== CUT (5) ========================
  {
    id: 'cut-short',
    category: 'cut',
    length: 'short',
    styleName: '軽やかエアリー・ナチュラルショート',
    tagLabel: '乾かすだけで決まるショート',
    toneName: 'ウォームチェスナットブラウン',
    toneHex: '#8d6647',
    bangsType: '軽やかなシースルーバング',
    silhouetteNote: '顎ラインで柔らかく収まり、首筋がすっきりと長く見える丸みショート',
    visualSpec: '顎丈の軽やかなレイヤー女性ショート、繊細な薄め前髪、自然な丸みのある襟足、温かみのあるチェスナットブラウン',
    beautyPoint: '後頭部の絶壁をカバーして360度きれいな横顔に。ドライヤー時間が驚くほど短くなります',
    faceMatch: '面長・卵型・後頭部の丸みが欲しい方',
    maintenanceNote: '約1〜1.5ヶ月（首まわりの美ラインをすっきりキープ）',
    recommendedServiceIds: ['c1', 't2']
  },
  {
    id: 'cut-bob',
    category: 'cut',
    length: 'bob',
    styleName: '顎下コンパクト・切りっぱなしタッセルボブ',
    tagLabel: '小顔見せ・王道ミニボブ',
    toneName: '艶ダークエスプレッソ',
    toneHex: '#3d3028',
    bangsType: '抜け感のあるシースルーバング',
    silhouetteNote: '顎ラインでぷつっと綺麗に揃えた、耳掛けも可愛いコンパクトボブ',
    visualSpec: '顎ラインでまっすぐ美しく揃った女性タッセルボブ、片耳にかけたすっきりシルエット、薄め前髪、艶やかなダークエスプレッソブラウン',
    beautyPoint: 'オイルをさっと通すだけで旬の韓国っぽモードな質感に。忙しい朝の準備がぐっと楽になります',
    faceMatch: '卵型・面長・逆三角（コンパクトな顎ラインで小顔効果抜群）',
    maintenanceNote: '約1.5〜2ヶ月（毛先のきれいなラインとまとまりを持続）',
    recommendedServiceIds: ['c1', 't1']
  },
  {
    id: 'cut-medium',
    category: 'cut',
    length: 'medium',
    styleName: 'ストレート美ライン・くびれレイヤーミディ',
    tagLabel: '結べる長さ・上品ミディアム',
    toneName: 'クリアスモーキーグレージュ',
    toneHex: '#737068',
    bangsType: 'すっきり抜け感のある薄めフルバング',
    silhouetteNote: '鎖骨ラインにシャープなツヤストレートと顔まわりレイヤーを重ねた都会派ミディ',
    visualSpec: '鎖骨ラインのすっきりストレート女性ミディアム、顔に沿う繊細なレイヤー、クリアスモーキーグレージュ',
    beautyPoint: '下ろしても綺麗にまとまり、結んでも顔まわりが可愛く残る万能な長さです',
    faceMatch: '丸顔・エラ張り・卵型（頬から顎ラインを自然にカバー）',
    maintenanceNote: '約2ヶ月（顔まわりの動きと毛先の軽さをキープ）',
    recommendedServiceIds: ['c1', 't1']
  },
  {
    id: 'cut-long',
    category: 'cut',
    length: 'long',
    styleName: '韓国風くびれレイヤー・小顔ロング',
    tagLabel: '小顔効果＆時短ロング',
    toneName: 'ナチュラルウォームブラウン',
    toneHex: '#6d503d',
    bangsType: '透け感のある軽やかな前髪',
    silhouetteNote: '胸下まで柔らかく流れるレイヤーで、自然なくびれと華やかさを演出',
    visualSpec: '胸ライン下までのナチュラルなレイヤー女性ロング、軽やかな薄め前髪、柔らかな揺れ感のウォームブラウン',
    beautyPoint: '重たく見えがちなロングに空気感と動きをプラス。後ろに軽く流すだけでサロン帰りの仕上がりに',
    faceMatch: '丸顔・面長・エラ張り（フェイスラインをすっきり見せます）',
    maintenanceNote: '約2ヶ月（毛先の軽さと美しいレイヤーバランスを維持）',
    recommendedServiceIds: ['c1', 't2']
  },
  {
    id: 'cut-mens',
    category: 'cut',
    length: 'mens',
    styleName: '爽やか好印象・ナチュラルマッシュカット',
    tagLabel: '朝3分で決まる王道メンズ',
    toneName: 'ナチュラルダークブラウン',
    toneHex: '#3e332c',
    bangsType: '眉ラインの軽やかな流し前髪',
    silhouetteNote: '耳まわりと襟足を清潔に整えた、誰からも好印象の王道メンズマッシュ',
    visualSpec: 'ふんわり自然な毛流れの爽やかメンズショートマッシュ、眉まわりの軽やかな流し前髪、ナチュラルダークブラウン',
    beautyPoint: 'ワックスなしでも乾かすだけで形が整い、ビジネスでもプライベートでも爽やかな第一印象に',
    faceMatch: 'すべての顔型・特に面長や逆三角型に自然になじみます',
    maintenanceNote: '約1ヶ月（耳まわりと襟足を整えて清潔感をキープ）',
    recommendedServiceIds: ['c2', 'spa1']
  },

  // ======================== PERM (5) ========================
  {
    id: 'perm-short',
    category: 'perm',
    length: 'short',
    styleName: 'ふんわり丸み・ニュアンスショートパーマ',
    tagLabel: '絶壁カバー＆朝ラクカール',
    toneName: 'ミルクティーベージュ',
    toneHex: '#b3957c',
    bangsType: '目元がきれいに見えるシースルーバング',
    silhouetteNote: '耳下〜顎ラインに柔らかな丸みと空気感を添えた、大人可愛いショートパーマ',
    visualSpec: '空気感たっぷりのふんわり丸み女性ショートボブパーマ、柔らかな薄め前髪、明るいミルクティーベージュ',
    beautyPoint: '直毛でぺたんとしやすい髪も、軽く揉み込むだけでふんわり優しいボリュームが生まれます',
    faceMatch: '面長・卵型・ボリュームが出にくい方',
    maintenanceNote: '約3〜4ヶ月（自然な柔らかさが長く続きます）',
    recommendedServiceIds: ['c1', 'p1', 't2']
  },
  {
    id: 'perm-bob',
    category: 'perm',
    length: 'bob',
    styleName: 'ふんわり外ハネ・くびれウェーブボブパーマ',
    tagLabel: 'コテいらずのトレンドボブ',
    toneName: 'ウォームキャラメルモカ',
    toneHex: '#8d6647',
    bangsType: '繊細な束感シースルーバング',
    silhouetteNote: '顎下〜首まわりで軽やかに外ハネ＆Sカールが弾む大人可愛いボブパーマ',
    visualSpec: '顎から首丈の柔らかい外ハネ＆ゆるウェーブ女性ボブパーマ、軽やかな薄め前髪、温かみのあるキャラメルモカブラウン',
    beautyPoint: '毎朝コテで巻く手間がゼロに。バームをなじませるだけで抜け感のある今っぽボブが完成します',
    faceMatch: '丸顔・エラ張り・卵型（頬横のゆるウェーブが表情を明るく）',
    maintenanceNote: '約3〜5ヶ月（湿気の多い日でもカールが崩れにくい仕様です）',
    recommendedServiceIds: ['c1', 'p1', 't1']
  },
  {
    id: 'perm-medium',
    category: 'perm',
    length: 'medium',
    styleName: '艶ウェーブ・くびれエレガントミディパーマ',
    tagLabel: '上品な揺れ感・形状記憶',
    toneName: 'リッチモカブラウン',
    toneHex: '#5a4337',
    bangsType: '顔まわりを流す大人カーテンバング',
    silhouetteNote: '鎖骨でゆったり波打つSカールと上品なくびれラインが美しいミディアム',
    visualSpec: '鎖骨下まで上品なS字ウェーブが続く女性大人ミディアムパーマ、流れる顔まわりレイヤー、深いツヤのリッチモカブラウン',
    beautyPoint: '髪をいたわる優しいカールで、結ぶだけでもこなれた華やかな後ろ姿になります',
    faceMatch: '丸顔・面長・逆三角（柔らかな曲線が女性らしさを演出）',
    maintenanceNote: '約4〜5ヶ月（長持ちする上品カールでお手入れラクラク）',
    recommendedServiceIds: ['c1', 'p1', 't1']
  },
  {
    id: 'perm-long',
    category: 'perm',
    length: 'long',
    styleName: '乾かすだけでコテ巻き風・女神ウェーブロング',
    tagLabel: '毎朝のコテ巻きから解放！',
    toneName: 'グロスディープモカ',
    toneHex: '#50392e',
    bangsType: 'サイドへ流れる上品なカーテンバング',
    silhouetteNote: '顔まわりのくびれと大きなゆったりウェーブが華やかな韓国風ロング',
    visualSpec: '胸下まで華やかなゆったりウェーブが続く韓国風女性エレガントロングパーマ、頬を沿うサイドバング、グロスディープモカ',
    beautyPoint: '指でくるくる乾かすだけでサロン帰りのコテ巻き感。雨の日や湿気でも一日中ふんわり持続',
    faceMatch: '丸顔・面長（ゆったりしたウェーブが頬と輪郭を優しくカバー）',
    maintenanceNote: '約4〜6ヶ月（一度かけると持ちが長く、朝の支度時間を大幅短縮）',
    recommendedServiceIds: ['c1', 'p1', 't1']
  },
  {
    id: 'perm-mens',
    category: 'perm',
    length: 'mens',
    styleName: 'ふんわり韓国風・波巻きマッシュパーマ',
    tagLabel: '朝ラク・トレンドメンズパーマ',
    toneName: 'キャラメルモカブラウン',
    toneHex: '#84644b',
    bangsType: '柔らかく下ろしたカールシースルーバング',
    silhouetteNote: '優しい丸みと柔らかな動きで親しみやすさ抜群のメンズマッシュパーマ',
    visualSpec: 'ふんわりした柔らかいウェーブが印象的な韓国風メンズマッシュパーマ、目元にかかる軽いウェーブ前髪、キャラメルモカブラウン',
    beautyPoint: 'スタイリング剤を揉み込むだけで立体的な束感と動きが完成。直毛や硬い髪質の方にも大人気',
    faceMatch: 'すべての顔型・特に直毛でセットがすぐ落ちてしまう方',
    maintenanceNote: '約2〜3ヶ月（根元が伸びても自然になじみます）',
    recommendedServiceIds: ['c2', 'p1', 'col1']
  },

  // ======================== MAKEUP (5) ========================
  {
    id: 'makeup-short',
    category: 'makeup',
    length: 'short',
    styleName: '気品コンパクト艶ショート×ローズベージュメイク',
    tagLabel: '大人上品・トータルビューティ',
    toneName: 'ディープショコラブラウン',
    toneHex: '#4f3a30',
    bangsType: '上品に流すサイドパートバング',
    silhouetteNote: '後頭部に美しい丸みを持たせ、サイドをすっきりと収めた気品ショート',
    visualSpec: '後頭部が美しいコンパクトな女性大人ショート、斜めに流す上品な長め前髪、ディープショコラブラウン、血色感ローズベージュメイク',
    beautyPoint: 'すっきりしたショートヘアにお顔立ちを華やかに見せるローズベージュメイクを合わせ、気品ある印象に',
    faceMatch: '卵型・面長・ベース型（おでこや頬に自然なツヤを添えて立体感UP）',
    maintenanceNote: 'お出かけ・お食事会・プロフィール撮影などの特別な日に',
    recommendedServiceIds: ['mk1', 'c1', 'col1']
  },
  {
    id: 'makeup-bob',
    category: 'makeup',
    length: 'bob',
    styleName: '柔らか艶ボブ×コーラルローズ似合わせメイク',
    tagLabel: '写真映え抜群・パーソナルカラー',
    toneName: 'ウォームチェスナットブラウン',
    toneHex: '#8d6448',
    bangsType: '透け感のある軽やかシースルーバング',
    silhouetteNote: '顎ラインで柔らかく内側へ収まる、清潔感と優しさに満ちたツヤボブ',
    visualSpec: '柔らかい丸みの女性顎丈ボブ、軽やかな薄め前髪、温かみのあるチェスナットブラウン、透明感ツヤ肌＆コーラルローズリップ',
    beautyPoint: '髪色とリップ・チークの色味を調和させることで、お肌がパッと明るく写真映えが格段にアップ',
    faceMatch: 'すべての顔型・透明感と血色感を両方叶えたい方',
    maintenanceNote: '記念撮影・デート・ブライダルゲストなど幅広いシーンに',
    recommendedServiceIds: ['mk1', 'c1']
  },
  {
    id: 'makeup-medium',
    category: 'makeup',
    length: 'medium',
    styleName: '愛されワンカールミディ×ツヤ肌ピンクメイク',
    tagLabel: '肌トーンUP・トータルメイク',
    toneName: '艶ピンクベージュ',
    toneHex: '#b38c84',
    bangsType: '束感のあるふんわりシースルーバング',
    silhouetteNote: '肩まわりで柔らかく毛先がまとまる、好印象な愛されミディアム',
    visualSpec: '毛先に柔らかな動きがある女性ミディアム、軽やかな薄め前髪、艶ピンクベージュ、透明感ピンクチーク＆うるツヤローズリップ',
    beautyPoint: 'パーソナルカラーに合わせてくすみを飛ばすツヤ肌メイクをご提案。夕方まで崩れにくく笑顔に自信',
    faceMatch: '丸顔・面長・明るく親しみやすい表情を引き立てたい方',
    maintenanceNote: '女子会・結婚式参列・季節のイメージチェンジに最適',
    recommendedServiceIds: ['mk1', 'c1', 'col1']
  },
  {
    id: 'makeup-long',
    category: 'makeup',
    length: 'long',
    styleName: 'ほわほわゆる波ロング×ベビーピンク艶メイク',
    tagLabel: '多幸感あふれる・華やかメイク',
    toneName: 'ストロベリーミルクティー',
    toneHex: '#b4907d',
    bangsType: 'エアリーで可愛いシースルーバング',
    silhouetteNote: '全体に柔らかいゆるウェーブをまとったロマンチックロング',
    visualSpec: '胸下までの柔らかいほわほわゆる巻き女性ロング、薄め前髪、透明感ストロベリーミルクティー、ベビーピンクチーク＆うるツヤリップ',
    beautyPoint: 'ふんわり揺れる明るいロングと透け感メイクの相乗効果で、記念日やイベントの主役級オーラに',
    faceMatch: 'すべての顔型・ふんわり可愛く華やかな印象になりたい方',
    maintenanceNote: 'パーティー・記念フォト・イベント参列におすすめ',
    recommendedServiceIds: ['mk1', 'p1', 'col1']
  },
  {
    id: 'makeup-mens',
    category: 'makeup',
    length: 'mens',
    styleName: '大人の品格センターパート＆眉スタイリング',
    tagLabel: '清潔感MAX・メンズトータル',
    toneName: 'グロッシーエスプレッソ',
    toneHex: '#322924',
    bangsType: '立ち上げて後ろへ流すセンターパート',
    silhouetteNote: 'スーツにも私服にも映える、色気と知性を兼ね備えた大人メンズスタイル',
    visualSpec: '自然な毛流れを後ろへ流した上品なメンズセンターパート、整えた襟足、艶ダークエスプレッソブラウン、凛々しい眉スタイリング',
    beautyPoint: 'お顔立ちに合う自然な眉ラインと清潔感のある髪流れで、第一印象の信頼感と魅力を大きく高めます',
    faceMatch: 'すべての顔型・スーツ姿や写真撮影をかっこよく決めたい方',
    maintenanceNote: 'ビジネス・ブライダル新郎・記念撮影前のメンテナンスに',
    recommendedServiceIds: ['c2', 'spa1']
  },

  // ======================== KITSUKE (5) ========================
  {
    id: 'kitsuke-short',
    category: 'kitsuke',
    length: 'short',
    styleName: '卒業式 袴・和モダンハーフアップ＆ショートアレンジ',
    tagLabel: '卒業式・歩きやすい美袴',
    toneName: '深みクラシックブラウン',
    toneHex: '#5c4033',
    bangsType: '軽やかに整えた上品シースルーバング',
    silhouetteNote: 'ショート〜肩上でも華やかに決まる和モダンヘアと美シルエット袴',
    visualSpec: '卒業式の華やかな袴スタイル、和モダンな髪飾りを添えたすっきり上品アレンジ、動きやすく足元がきれいに見える丈バランス',
    beautyPoint: '壇上での証書授与や階段でもつまずかず、一日中着崩れしにくくお友達との撮影を満喫できます',
    faceMatch: 'ショートヘアの方・ブーツ／草履どちらにも対応可能',
    maintenanceNote: '卒業式・修了式・記念フォト撮影（着付け約45分）',
    recommendedServiceIds: ['kit-hakama', 'mk1']
  },
  {
    id: 'kitsuke-bob',
    category: 'kitsuke',
    length: 'bob',
    styleName: '純白Aラインウェディングドレス・クラシカルシニヨン',
    tagLabel: 'ブライダル洋装・チャペル映え',
    toneName: '艶ナチュラルダークブラウン',
    toneHex: '#4a372d',
    bangsType: '清楚に流した上品エレガントバング',
    silhouetteNote: 'ボブの長さでも美しくまとまるクラシカルシニヨンと純白Aラインドレス',
    visualSpec: 'チャペルに映える純白サテンAラインのウェディングドレス、ロングベール＆ティアラ、上品にまとめたクラシカルブライダルヘア',
    beautyPoint: '締め付け感のない優しいフィッティングで、お食事も歓談もリラックスしながら最高の立ち姿に',
    faceMatch: '挙式・フォトウェディング・披露宴のすべてにおすすめ',
    maintenanceNote: 'ブライダル洋装ヘアメイク＆フィッティング（約90分）',
    recommendedServiceIds: ['dress-wedding-aline', 'mk1']
  },
  {
    id: 'kitsuke-medium',
    category: 'kitsuke',
    length: 'medium',
    styleName: '伝統格式 白無垢・綿帽子花嫁スタイル',
    tagLabel: '和装花嫁・苦しくない着付け',
    toneName: '艶漆黒〜ダークブラウン',
    toneHex: '#2e2623',
    bangsType: '清楚で気品ある花嫁前髪アレンジ',
    silhouetteNote: '清らかな白無垢の艶と美しい衿元を引き立てる正統派花嫁スタイル',
    visualSpec: '日本の婚礼の最高格式である純白の白無垢和装、上品な綿帽子・べっ甲かんざし、清らかな花嫁和装ヘアメイク',
    beautyPoint: '体に負担をかけない丁寧な立体補正で、長時間の神前式でも息苦しくなく美しい姿勢がずっと続きます',
    faceMatch: '神前式・和装前撮り・ご家族との記念撮影に最適',
    maintenanceNote: '和装ブライダルお支度（約90分）',
    recommendedServiceIds: ['kit-bridal-1', 'mk1']
  },
  {
    id: 'kitsuke-long',
    category: 'kitsuke',
    length: 'long',
    styleName: '成人式 桜色振袖・華やか立体花帯＆アップヘア',
    tagLabel: '成人式・写真映え抜群の振袖',
    toneName: '艶モカブラウン',
    toneHex: '#593f32',
    bangsType: 'お顔まわりを彩る軽やか流しバング',
    silhouetteNote: 'ロングヘアを活かした華やかなアレンジと立体花帯結びの桜色振袖',
    visualSpec: '大人の門出を彩る華やかな桜色の四季桜花文様振袖、立体的な花帯結び、ちりめん髪飾りや水引が映える華やかアップヘア',
    beautyPoint: '同窓会やお食事会まで苦しくならず笑顔が続き、後ろ姿の立体帯結びまで記憶に残る美しさに',
    faceMatch: '成人式・前撮り・お祝いの席を明るく華やかに演出',
    maintenanceNote: '振袖着付け＆ヘアセット（約60分）',
    recommendedServiceIds: ['kit-furisode', 'mk1']
  },
  {
    id: 'kitsuke-mens',
    category: 'kitsuke',
    length: 'mens',
    styleName: '正統紋付羽織袴・爽やかショートヘア＆着付け',
    tagLabel: '新郎・成人式メンズ和装',
    toneName: 'ナチュラルダークブラック',
    toneHex: '#2b2928',
    bangsType: '清潔感のある自然な流しバング',
    silhouetteNote: '凛とした黒紋付羽織袴に似合う、爽やかで端正なメンズショートスタイル',
    visualSpec: '格式高い黒の紋付羽織袴に白羽織紐を合わせた正統派メンズ和装、清潔感あるすっきりショートヘア、凛々しく整えた眉',
    beautyPoint: '動きやすく着崩れしにくい丁寧なお着付けと、写真映えする端正なヘア＆眉セットで晴れの日を堂々と',
    faceMatch: '新郎和装・成人式・ご家族の記念撮影におすすめ',
    maintenanceNote: 'メンズ和装着付け＆ヘアセット（約45〜60分）',
    recommendedServiceIds: ['c2', 'spa1']
  }
];

export function getCatalogStyleSpecById(styleId: string): CatalogStyleSpec | undefined {
  return CATALOG_STYLE_SPECS.find((s) => s.id === styleId);
}

export function getCategoryMeta(id: string): CatalogFilterMeta<CatalogCategoryFilterId> {
  return CATALOG_CATEGORY_META.find((c) => c.id === id) ?? CATALOG_CATEGORY_META[0];
}

export function getLengthMeta(id: string): CatalogFilterMeta<CatalogLengthFilterId> {
  return CATALOG_LENGTH_META.find((l) => l.id === id) ?? CATALOG_LENGTH_META[0];
}

export function buildCatalogBoundPrompt(params: {
  category: CatalogCategoryFilterId;
  length: CatalogLengthFilterId;
  styleId: string;
  salonName?: string;
  language?: Language;
}): {
  prompt: string;
  spec: CatalogStyleSpec;
  categoryMeta: CatalogFilterMeta<CatalogCategoryFilterId>;
  lengthMeta: CatalogFilterMeta<CatalogLengthFilterId>;
} {
  const categoryMeta = getCategoryMeta(params.category);
  const lengthMeta = getLengthMeta(params.length);

  // Strict fallback resolution: match exact styleId first; otherwise match category+length
  let spec = getCatalogStyleSpecById(params.styleId);
  if (!spec) {
    spec =
      CATALOG_STYLE_SPECS.find(
        (s) =>
          (params.category === 'all' || s.category === params.category) &&
          (params.length === 'all' || s.length === params.length)
      ) ?? CATALOG_STYLE_SPECS[2];
  }

  const salonName = params.salonName?.trim() || 'Hair Studio 10';
  const languageLabel: Record<Language, string> = {
    ja: '日本語',
    en: 'English',
    zh: '简体中文',
    ko: '한국어',
    fr: 'Français'
  };
  const outputLang = languageLabel[params.language ?? 'ja'];
  const actualCatMeta = getCategoryMeta(spec.category);
  const actualLenMeta = getLengthMeta(spec.length);

  const prompt = [
    `あなたは美容室「${salonName}」の専属スタイルアドバイザーAIです。`,
    `「最新ヘアスタイル＆カラー一覧」でお客様が選択した絞り込み条件および表示中のヘアスタイル画像に【100%完全一致】するスタイル提案を「${outputLang}」で生成してください。`,
    '',
    '【お客様が選んだ絞り込み条件（プロンプト連動・必須反映）】',
    `1. カテゴリー選択: ${categoryMeta.label}（${categoryMeta.promptDirective}）`,
    `2. 髪の長さ選択: ${lengthMeta.label}（${lengthMeta.promptDirective}）`,
    '',
    '【出力画像と必ず一致させるヘアスタイル固定仕様】',
    `・スタイルID: ${spec.id}`,
    `・スタイル名: ${spec.styleName}`,
    `・該当カテゴリー: ${actualCatMeta.label} ／ 該当の長さ: ${actualLenMeta.label}`,
    `・見た目の特徴（画像と同一）: ${spec.visualSpec}`,
    `・前髪デザイン: ${spec.bangsType}`,
    `・シルエット: ${spec.silhouetteNote}`,
    `・カラー/トーン: ${spec.toneName}`,
    `・似合う方・おすすめ層: ${spec.faceMatch}`,
    `・持ち・目安シーン: ${spec.maintenanceNote}`,
    `・魅力ポイント: ${spec.beautyPoint}`,
    '',
    '【厳守ルール】',
    '・提案するスタイル名・長さ・前髪・髪色・カテゴリー（ヘア／メイク／着付け／メンズ）は、上記の固定仕様と表示画像から絶対にブレないこと。',
    '・美容師向けの専門用語（薬剤の配合比率・放置時間・pH・アルカリ度・ロッドmm・カット角度や技法名など）は一切使用しないこと。',
    '・お客様がワクワクしてイメージしやすい言葉（「透明感のあるカラーに仕上げます」「朝のスタイリングが簡単になります」「苦しくなく一日中快適です」など）でベネフィットを中心に伝えること。',
    '・メンズが選択されている場合は、女性向けメイクではなく清潔感・眉スタイリング・セットの手軽さを中心に案内すること。'
  ].join('\n');

  return {
    prompt,
    spec,
    categoryMeta: actualCatMeta,
    lengthMeta: actualLenMeta
  };
}
