import type { Language } from '../types';

export type FaceShapeId = 'oval' | 'round' | 'square' | 'long' | 'heart';
export type HairLengthId = 'short' | 'medium' | 'long' | 'mens';
export type DamageLevelId = 'healthy' | 'mild' | 'high';
export type DesiredVibeId = 'natural' | 'elegant' | 'cool' | 'cute';
export type CounselingStyleKey = `${HairLengthId}_${DesiredVibeId}`;

export interface QuestionnaireOption<T extends string> {
  id: T;
  label: string;
  shortLabel: string;
  description: string;
  promptDirective: string;
}

export interface CounselingStyleProfile {
  key: CounselingStyleKey;
  hairLength: HairLengthId;
  desiredVibe: DesiredVibeId;
  styleName: string;
  styleTag: string;
  colorToneName: string;
  toneHex: string;
  bangsType: string;
  silhouetteNote: string;
  visualSpec: string;
  makeupHarmony: string;
  recommendedServiceIds: string[];
}

export interface AiDiagnosisResponse {
  styleTitle: string;
  matchScore: number;
  headline: string;
  faceShapeAdvice: string;
  colorAndMakeupAdvice: string;
  hairCareAdvice: string;
  morningStylingTip: string;
  benefits: string[];
  stylistMemo: string;
  boundPrompt: string;
  matchedStyleKey: CounselingStyleKey;
  recommendedServiceIds: string[];
  generatedAt: string;
}

export const FACE_SHAPE_OPTIONS: QuestionnaireOption<FaceShapeId>[] = [
  {
    id: 'oval',
    label: '卵型・理想バランス',
    shortLabel: '卵型',
    description: '縦横のバランスが整っており、前髪やシルエットの自由度が高いタイプ',
    promptDirective: '卵型の整ったバランスを活かしつつ、顔まわりから自然な立体感と清潔感を引き出すこと'
  },
  {
    id: 'round',
    label: '丸顔（小顔に見せたい）',
    shortLabel: '丸顔',
    description: '頬の丸みを活かしつつ、縦ラインと顔まわりの引き締めでシャープな印象に',
    promptDirective: '丸顔の横幅をすっきり見せるため、トップの適度な立ち上がりと縦長シルエット・頬骨を自然にカバーする顔まわりの毛流れを重視すること'
  },
  {
    id: 'square',
    label: 'エラ張り・角型',
    shortLabel: 'エラ張り・角型',
    description: 'フェイスラインを柔らかい曲線と軽やかな毛先で包み込み、優しい印象に',
    promptDirective: 'エラや顎ラインの角ばりを和らげるため、耳横から顎にかけての柔らかいレイヤーと丸みのある毛流れで優しく包み込むデザインにすること'
  },
  {
    id: 'long',
    label: '面長（トップふんわり）',
    shortLabel: '面長',
    description: 'サイドのふんわり感と前髪のバランスで、コンパクトな小顔シルエットに',
    promptDirective: '面長の縦長感を緩和するため、前髪で額のバランスを整え、耳横〜サイドにひし形の横幅ボリュームを持たせるデザインにすること'
  },
  {
    id: 'heart',
    label: '逆三角・シャープ',
    shortLabel: '逆三角',
    description: '顎まわりのシャープさを活かし、毛先に柔らかな厚みと丸みをプラス',
    promptDirective: '逆三角形のシャープな顎ラインと調和させるため、ハチまわりはタイトに収め、毛先や顎下に優しい丸みと柔らかさを与えること'
  }
];

export const HAIR_LENGTH_OPTIONS: QuestionnaireOption<HairLengthId>[] = [
  {
    id: 'short',
    label: 'ショート',
    shortLabel: 'ショート',
    description: '首元すっきり・ドライヤー時短・360度きれいな丸みフォルム',
    promptDirective: '女性のショートヘア（顎ライン〜襟足すっきりの短めスタイル）に厳密に一致させ、ミディアムやロング・メンズへ絶対に変更しないこと'
  },
  {
    id: 'medium',
    label: 'ミディアム',
    shortLabel: 'ミディアム',
    description: '鎖骨〜肩ラインの上品レングス・アレンジも下ろしスタイルも自在',
    promptDirective: '女性のミディアムヘア（肩〜鎖骨付近の長さ）に厳密に一致させ、ショートや胸下ロング・メンズへ絶対に変更しないこと'
  },
  {
    id: 'long',
    label: 'ロング',
    shortLabel: 'ロング',
    description: '胸ライン下の華やかなロング・ツヤと揺れ感が引き立つ女性らしい印象',
    promptDirective: '女性のロングヘア（胸下までしっかり長さがあるスタイル）に厳密に一致させ、ショートや肩上ボブ・メンズへ絶対に変更しないこと'
  },
  {
    id: 'mens',
    label: 'メンズ',
    shortLabel: 'メンズ',
    description: '清潔感と立体感のあるメンズスタイル・毎朝のセットが3分で決まる',
    promptDirective: '男性向けメンズヘアスタイルに厳密に一致させ、女性向けロングやボブなどのスタイル表現を一切混ぜないこと'
  }
];

export const DAMAGE_LEVEL_OPTIONS: QuestionnaireOption<DamageLevelId>[] = [
  {
    id: 'healthy',
    label: '健康毛・自然なツヤ',
    shortLabel: '健康毛',
    description: 'ダメージが少なく、本来のツヤやしなやかな弾力をそのまま活かせる状態',
    promptDirective: '現在の健康なツヤを活かしつつ、手触りと色持ちの良さをさらに引き上げる軽やかな仕上げ・ケア方法を提案すること'
  },
  {
    id: 'mild',
    label: 'カラー毛・少し乾燥',
    shortLabel: '少し乾燥・カラー毛',
    description: '毛先の軽いうるおい不足や色落ちが気になるため、ツヤ補給を重視',
    promptDirective: 'カラーによる乾燥や褪色を防ぐため、うるおい補給・ツヤ感アップ・紫外線や熱ダメージへのホームケアを優しく案内すること'
  },
  {
    id: 'high',
    label: 'パサつき・広がりが気になる',
    shortLabel: 'パサつき・広がり',
    description: '保湿ケアでしっとりまとめ、朝の手ぐしだけで落ち着く質感を目指す',
    promptDirective: 'パサつき・広がりを抑える集中保湿トリートメントや、摩擦・熱ダメージを避けてしっとりまとまる優しいお手入れ手順を最優先で案内すること'
  }
];

export const DESIRED_VIBE_OPTIONS: QuestionnaireOption<DesiredVibeId>[] = [
  {
    id: 'natural',
    label: 'ナチュラル・爽やか',
    shortLabel: 'ナチュラル',
    description: '作り込みすぎない自然体の可愛さと清潔感で、誰からも好印象',
    promptDirective: '気取らず爽やかで親しみやすいナチュラルテイストに統一し、抜け感と透明感を強調すること'
  },
  {
    id: 'elegant',
    label: '上品・エレガント',
    shortLabel: '上品・エレガント',
    description: 'ツヤと柔らかな曲線が織りなす、大人っぽく洗練された華やかさ',
    promptDirective: '気品とツヤ感が際立つ大人エレガントテイストに統一し、落ち着きと華やかさのバランスを強調すること'
  },
  {
    id: 'cool',
    label: 'クール・洗練モード',
    shortLabel: 'クール・モード',
    description: 'シャープなラインと透明感カラーで、都会的でスタイリッシュな存在感',
    promptDirective: '洗練された都会的クール・モードテイストに統一し、すっきりとした毛流れと透明感ある寒色系ニュアンスを強調すること'
  },
  {
    id: 'cute',
    label: '大人可愛い・柔らか',
    shortLabel: '大人可愛い',
    description: 'ふんわり丸みと柔らかな質感で、明るく優しげな表情を引き立てる',
    promptDirective: '柔らかく親しみやすい大人可愛いテイストに統一し、ふんわりした丸みと温かみのある髪色ニュアンスを強調すること'
  }
];

export const COUNSELING_STYLE_MATRIX: Record<CounselingStyleKey, CounselingStyleProfile> = {
  // === SHORT ===
  short_natural: {
    key: 'short_natural',
    hairLength: 'short',
    desiredVibe: 'natural',
    styleName: '軽やかエアリー・ナチュラルショート',
    styleTag: 'ショート × ナチュラル',
    colorToneName: 'ウォームチェスナットブラウン',
    toneHex: '#8d6647',
    bangsType: '軽やかなシースルーバング',
    silhouetteNote: '顎ラインで柔らかく収まる、首筋すっきりのナチュラルショート',
    visualSpec: '顎丈の軽やかなレイヤーショート、繊細な薄め前髪、自然な丸みのある襟足、温かみのある透明感チェスナットブラウン',
    makeupHarmony: '素肌感を活かしたツヤベース＆ナチュラルベージュピンクのリップ',
    recommendedServiceIds: ['c1', 'col1', 't2']
  },
  short_elegant: {
    key: 'short_elegant',
    hairLength: 'short',
    desiredVibe: 'elegant',
    styleName: '気品コンパクト・艶大人ショート',
    styleTag: 'ショート × 上品・エレガント',
    colorToneName: 'ディープショコラブラウン',
    toneHex: '#4f3a30',
    bangsType: '上品に流すサイドパートバング',
    silhouetteNote: '後頭部に美しい丸みを持たせ、サイドをすっきりと収めた気品ショート',
    visualSpec: '後頭部がふんわり美しいコンパクト大人ショート、斜めに流す上品な長め前髪、艶やかなディープショコラブラウン',
    makeupHarmony: '血色感のあるローズベージュチーク＆上品なセミツヤリップ',
    recommendedServiceIds: ['c1', 'col1', 't1']
  },
  short_cool: {
    key: 'short_cool',
    hairLength: 'short',
    desiredVibe: 'cool',
    styleName: '洗練ハンサム・シアーグレージュショート',
    styleTag: 'ショート × クール・モード',
    colorToneName: 'スモーキーアッシュグレージュ',
    toneHex: '#7d7a72',
    bangsType: '抜け感のあるセンターパート流し',
    silhouetteNote: '襟足をシャープに絞り、顔まわりに動きを添えたハンサムショート',
    visualSpec: 'タイトな襟足と動きのある表面レイヤーが魅力のクール系ショート、長めかきあげ風パートバング、赤みゼロのスモーキーアッシュグレージュ',
    makeupHarmony: '繊細なアイラインと洗練されたミュートベージュリップ',
    recommendedServiceIds: ['c1', 'col1', 't2']
  },
  short_cute: {
    key: 'short_cute',
    hairLength: 'short',
    desiredVibe: 'cute',
    styleName: 'ふんわり丸み・ミルクティーショートボブ',
    styleTag: 'ショート × 大人可愛い',
    colorToneName: 'ミルクティーベージュ',
    toneHex: '#b3957c',
    bangsType: '目元がきれいに見えるシースルーバング',
    silhouetteNote: '耳下〜顎ラインに柔らかな丸みを出した、ふんわり大人可愛いボブ',
    visualSpec: '空気感たっぷりの丸みショートボブ、柔らかな薄め前髪、優しげで明るいミルクティーベージュブラウン',
    makeupHarmony: 'ふんわりピーチピンクチーク＆うるツヤコーラルリップ',
    recommendedServiceIds: ['c1', 'col1', 'p1']
  },

  // === MEDIUM ===
  medium_natural: {
    key: 'medium_natural',
    hairLength: 'medium',
    desiredVibe: 'natural',
    styleName: '抜け感レイヤー・ナチュラルミディアム',
    styleTag: 'ミディアム × ナチュラル',
    colorToneName: 'シアーサンドブラウン',
    toneHex: '#b2916c',
    bangsType: 'ふんわり軽やかなシースルーバング',
    silhouetteNote: '肩にあたって自然に外へ弾む、柔らかなレイヤーミディアム',
    visualSpec: '肩〜鎖骨付近の軽やかレイヤーミディアム、毛先が自然に揺れる柔らかなシルエット、光に透けるシアーサンドブラウン',
    makeupHarmony: 'ヘルシーな素肌グロウ＆シアーアプリコットリップ',
    recommendedServiceIds: ['c1', 'col1', 't2']
  },
  medium_elegant: {
    key: 'medium_elegant',
    hairLength: 'medium',
    desiredVibe: 'elegant',
    styleName: '艶ウェーブ・くびれエレガントミディ',
    styleTag: 'ミディアム × 上品・エレガント',
    colorToneName: 'リッチモカブラウン',
    toneHex: '#5a4337',
    bangsType: '顔まわりを流す大人カーテンバング',
    silhouetteNote: '鎖骨でゆったり波打つSカールと上品なくびれラインのミディアム',
    visualSpec: '鎖骨下まで上品なS字ウェーブが続く大人ミディアム、センターから流れる顔まわりレイヤー、深いツヤのリッチモカブラウン',
    makeupHarmony: 'コーラルローズのツヤ肌チーク＆上品グロウリップ',
    recommendedServiceIds: ['c1', 'p1', 't1']
  },
  medium_cool: {
    key: 'medium_cool',
    hairLength: 'medium',
    desiredVibe: 'cool',
    styleName: 'ストレート美ライン・クールグレージュミディ',
    styleTag: 'ミディアム × クール・モード',
    colorToneName: 'クリアスモーキーグレージュ',
    toneHex: '#737068',
    bangsType: 'すっきり抜け感のある薄めフルバング',
    silhouetteNote: 'シャープなツヤストレートに顔まわりレイヤーを重ねた都会派ミディ',
    visualSpec: '鎖骨ラインのすっきりストレートミディアム、顔に沿うシャープな毛先レイヤー、赤みを抑えたクリアスモーキーグレージュ',
    makeupHarmony: '透明感セミマット肌＆落ち着いたヌードベージュリップ',
    recommendedServiceIds: ['c1', 'col1', 't1']
  },
  medium_cute: {
    key: 'medium_cute',
    hairLength: 'medium',
    desiredVibe: 'cute',
    styleName: '愛されワンカール・ピンクベージュミディ',
    styleTag: 'ミディアム × 大人可愛い',
    colorToneName: '艶ピンクベージュ',
    toneHex: '#b38c84',
    bangsType: '束感のあるふんわりシースルーバング',
    silhouetteNote: '肩まわりで柔らかくカールが重なる、ふんわり愛されミディアム',
    visualSpec: '毛先にふんわり柔らかな動きがある愛されミディアム、軽やかな薄め前髪、肌が明るく見える艶ピンクベージュ',
    makeupHarmony: '血色ピンクチーク＆ぷっくりツヤ感のあるローズピンクリップ',
    recommendedServiceIds: ['c1', 'col1', 't2']
  },

  // === LONG ===
  long_natural: {
    key: 'long_natural',
    hairLength: 'long',
    desiredVibe: 'natural',
    styleName: '素髪ツヤ・ナチュラルロングレイヤー',
    styleTag: 'ロング × ナチュラル',
    colorToneName: 'ナチュラルウォームブラウン',
    toneHex: '#6d503d',
    bangsType: '透け感のある軽やかな前髪',
    silhouetteNote: '胸下まで美しく流れる、自然な揺れ感のツヤロングスタイル',
    visualSpec: '胸ライン下までのナチュラルなソフトウェーブ＆レイヤーロング、軽やかな薄め前髪、落ち着いたウォームブラウン',
    makeupHarmony: '自然な立体感ベース＆柔らかいピンクベージュリップ',
    recommendedServiceIds: ['c1', 'col1', 't1']
  },
  long_elegant: {
    key: 'long_elegant',
    hairLength: 'long',
    desiredVibe: 'elegant',
    styleName: '韓国風女神ウェーブ・エレガントロング',
    styleTag: 'ロング × 上品・エレガント',
    colorToneName: 'グロスディープモカ',
    toneHex: '#50392e',
    bangsType: 'サイドへ流れる上品なカーテンバング',
    silhouetteNote: '顔まわりのくびれと大きなウェーブが華やかな女王級ロング',
    visualSpec: '胸下まで華やかなゆったりウェーブが続く韓国風エレガントロング、頬を優しく沿うサイドバング、深みとツヤのグロスディープモカ',
    makeupHarmony: '洗練ツヤ肌ハイライト＆華やかなコーラルレッドリップ',
    recommendedServiceIds: ['c1', 'p1', 't1']
  },
  long_cool: {
    key: 'long_cool',
    hairLength: 'long',
    desiredVibe: 'cool',
    styleName: '極艶ストレート・ダークグレージュロング',
    styleTag: 'ロング × クール・モード',
    colorToneName: 'ダークアッシュグレージュ',
    toneHex: '#615e59',
    bangsType: '洗練センターパートの長め前髪',
    silhouetteNote: 'ストンと落ちる美シルエットに繊細な毛先レイヤーを加えたクールロング',
    visualSpec: '胸下まで真っ直ぐ落ちる艶ストレートロング、センターパートの長めカーテンバング、クールで透明感のあるダークアッシュグレージュ',
    makeupHarmony: 'シャープな眉メイク＆都会的なマットベージュリップ',
    recommendedServiceIds: ['c1', 'p2', 'col1']
  },
  long_cute: {
    key: 'long_cute',
    hairLength: 'long',
    desiredVibe: 'cute',
    styleName: 'ほわほわゆる波・ミルキーベージュロング',
    styleTag: 'ロング × 大人可愛い',
    colorToneName: 'ストロベリーミルクティー',
    toneHex: '#b4907d',
    bangsType: 'エアリーで可愛いシースルーバング',
    silhouetteNote: '全体に柔らかいゆるウェーブをまとったロマンチックロング',
    visualSpec: '胸下までの柔らかいほわほわゆる巻きロング、薄く軽やかな前髪、透明感あふれるストロベリーミルクティーベージュ',
    makeupHarmony: '透明感ベビーピンクチーク＆うるツヤピンクリップ',
    recommendedServiceIds: ['c1', 'col1', 'p1']
  },

  // === MENS ===
  mens_natural: {
    key: 'mens_natural',
    hairLength: 'mens',
    desiredVibe: 'natural',
    styleName: '爽やか好印象・ナチュラルマッシュ',
    styleTag: 'メンズ × ナチュラル',
    colorToneName: 'ナチュラルダークブラウン',
    toneHex: '#3e332c',
    bangsType: '眉ラインの軽やかな流し前髪',
    silhouetteNote: '清潔感があり耳まわりと襟足がすっきり整った王道メンズマッシュ',
    visualSpec: 'ふんわり自然な毛流れの爽やかメンズショートマッシュ、眉まわりの軽やかな流し前髪、清潔感のあるナチュラルダークブラウン',
    makeupHarmony: '自然な眉ライン調整＆健康的なツヤ肌ケア',
    recommendedServiceIds: ['c2', 'spa1']
  },
  mens_elegant: {
    key: 'mens_elegant',
    hairLength: 'mens',
    desiredVibe: 'elegant',
    styleName: '大人の品格・センターパート毛流れスタイル',
    styleTag: 'メンズ × 上品・エレガント',
    colorToneName: 'グロッシーエスプレッソ',
    toneHex: '#322924',
    bangsType: '立ち上げて後ろへ流すセンターパート',
    silhouetteNote: 'スーツにも私服にも映える、色気と知性を兼ね備えた大人スタイル',
    visualSpec: '自然な毛流れを後ろへ流した上品なメンズセンターパート、清潔に整えた襟足、艶のあるダークエスプレッソブラウン',
    makeupHarmony: '輪郭を引き締める上品な眉デザイン＆爽やかなスキンケア仕上げ',
    recommendedServiceIds: ['c2', 'p1', 'spa1']
  },
  mens_cool: {
    key: 'mens_cool',
    hairLength: 'mens',
    desiredVibe: 'cool',
    styleName: 'シャープ2ブロック・アップバングショート',
    styleTag: 'メンズ × クール・モード',
    colorToneName: 'スモーキーダークアッシュ',
    toneHex: '#4b4945',
    bangsType: '立体的に立ち上げたアップバング',
    silhouetteNote: 'サイドをすっきり整え、トップの束感で精悍に仕上げたクールショート',
    visualSpec: 'サイドをすっきり刈り上げた清潔感あるメンズ2ブロックショート、立体的に立ち上げたアップバング、クールなスモーキーダークアッシュ',
    makeupHarmony: 'シャープに整えた凛々しい眉スタイリング＆マット仕上げ',
    recommendedServiceIds: ['c2', 'col1', 'spa1']
  },
  mens_cute: {
    key: 'mens_cute',
    hairLength: 'mens',
    desiredVibe: 'cute',
    styleName: 'ふんわり韓国風・波巻きマッシュパーマ',
    styleTag: 'メンズ × 大人可愛い',
    colorToneName: 'キャラメルモカブラウン',
    toneHex: '#84644b',
    bangsType: '柔らかく下ろしたカールシースルーバング',
    silhouetteNote: '優しい丸みと柔らかな動きで親しみやすさ抜群のメンズパーマ',
    visualSpec: 'ふんわりした柔らかいウェーブが印象的な韓国風メンズマッシュパーマ、目元にかかる軽いウェーブ前髪、温かみのあるキャラメルモカブラウン',
    makeupHarmony: '優しい印象のナチュラル眉＆透明感のあるうるおい肌',
    recommendedServiceIds: ['c2', 'p1', 'col1']
  }
};

export function getCounselingStyleKey(
  hairLength: HairLengthId,
  desiredVibe: DesiredVibeId
): CounselingStyleKey {
  return `${hairLength}_${desiredVibe}`;
}

export function getOptionById<T extends string>(
  options: QuestionnaireOption<T>[],
  id: string
): QuestionnaireOption<T> | undefined {
  return options.find((opt) => opt.id === id);
}

export function buildBoundDiagnosisPrompt(params: {
  faceShape: FaceShapeId;
  hairLength: HairLengthId;
  damageLevel: DamageLevelId;
  desiredVibe: DesiredVibeId;
  salonName?: string;
  language?: Language;
}): {
  prompt: string;
  profile: CounselingStyleProfile;
  faceOption: QuestionnaireOption<FaceShapeId>;
  lengthOption: QuestionnaireOption<HairLengthId>;
  damageOption: QuestionnaireOption<DamageLevelId>;
  vibeOption: QuestionnaireOption<DesiredVibeId>;
} {
  const faceOption = FACE_SHAPE_OPTIONS.find((o) => o.id === params.faceShape) ?? FACE_SHAPE_OPTIONS[0];
  const lengthOption = HAIR_LENGTH_OPTIONS.find((o) => o.id === params.hairLength) ?? HAIR_LENGTH_OPTIONS[1];
  const damageOption = DAMAGE_LEVEL_OPTIONS.find((o) => o.id === params.damageLevel) ?? DAMAGE_LEVEL_OPTIONS[1];
  const vibeOption = DESIRED_VIBE_OPTIONS.find((o) => o.id === params.desiredVibe) ?? DESIRED_VIBE_OPTIONS[0];
  const profile = COUNSELING_STYLE_MATRIX[getCounselingStyleKey(lengthOption.id, vibeOption.id)];
  const salonName = params.salonName?.trim() || 'Hair Studio 10';
  const languageLabel: Record<Language, string> = {
    ja: '日本語',
    en: 'English',
    zh: '简体中文',
    ko: '한국어',
    fr: 'Français'
  };
  const outputLang = languageLabel[params.language ?? 'ja'];

  const prompt = [
    `あなたは美容室「${salonName}」の専属トップスタイリストAIです。`,
    `以下のお客様アンケート4項目と、出力画像として表示されているヘアスタイル定義に【100%完全一致】する診断結果を「${outputLang}」で作成してください。`,
    '',
    '【アンケート選択条件（すべて必須で反映）】',
    `1. お顔型: ${faceOption.label}（${faceOption.promptDirective}）`,
    `2. ご希望の髪の長さ: ${lengthOption.label}（${lengthOption.promptDirective}）`,
    `3. 現在の髪のコンディション: ${damageOption.label}（${damageOption.promptDirective}）`,
    `4. なりたい印象・雰囲気: ${vibeOption.label}（${vibeOption.promptDirective}）`,
    '',
    '【出力画像と必ず一致させるヘアスタイル固定仕様】',
    `・スタイル名: ${profile.styleName}`,
    `・カテゴリータグ: ${profile.styleTag}`,
    `・正確な見た目の特徴: ${profile.visualSpec}`,
    `・前髪デザイン: ${profile.bangsType}`,
    `・シルエット: ${profile.silhouetteNote}`,
    `・髪色トーン: ${profile.colorToneName}`,
    `・似合うメイク/身だしなみ調和: ${profile.makeupHarmony}`,
    '',
    '【厳守ルール】',
    '・提案するスタイル名・長さ・前髪・髪色・シルエットは、上記の固定仕様と出力画像の内容から絶対にブレないこと。',
    '・美容師向けの専門用語（薬剤の配合比率・放置時間・アルカリ度・pH・ロッドmm・カットの角度や技法名など）は一切使用しないこと。',
    '・お客様がワクワクして理解しやすい言葉（「朝のスタイリングが簡単になります」「透明感のあるカラーに仕上げます」等）でベネフィットを中心に伝えること。',
    '・メンズが選択された場合は、女性向けメイクではなく清潔感・眉スタイリング・朝のセットしやすさを中心に案内すること。'
  ].join('\n');

  return {
    prompt,
    profile,
    faceOption,
    lengthOption,
    damageOption,
    vibeOption
  };
}
