import type { Language } from '../types';

export type ColorGroupId = 'beige' | 'ash' | 'warm' | 'hightone';
export type ColorFinishId = 'glossy' | 'sheer' | 'calm';

export interface ColorFinishOption {
  id: ColorFinishId;
  label: string;
  promptDirective: string;
}

export interface ColorShadeMeta {
  id: string;
  group: ColorGroupId;
  groupLabel: string;
  name: Record<Language, string>;
  color: string;
  blend: 'multiply' | 'soft-light' | 'color' | 'screen';
  benefit: string;
  skinToneMatch: string;
  fadingNote: string;
  promptDirective: string;
}

export interface ColorModelMeta {
  id: string;
  label: string;
  shortLabel: string;
  lengthLabel: string;
  group: 'original' | 'salon';
  visualNote: string;
}

export interface ColorAiDiagnosisResponse {
  shadeId: string;
  modelId: string;
  shadeTitle: string;
  modelLabel: string;
  headline: string;
  modelAndColorMatch: string;
  skinToneAndFadeGuide: string;
  careAndGlossTip: string;
  benefits: string[];
  stylistOrderMemo: string;
  boundPrompt: string;
  generatedAt: string;
}

export const COLOR_FINISH_OPTIONS: ColorFinishOption[] = [
  {
    id: 'glossy',
    label: 'ツヤ感グロス',
    promptDirective: '天使の輪が映えるしっとり艶やかなグロス仕上げを中心に案内すること'
  },
  {
    id: 'sheer',
    label: '透明感シアー',
    promptDirective: '自然光でふわっと透けるような軽やかで柔らかい透明感シアー仕上げを中心に案内すること'
  },
  {
    id: 'calm',
    label: '上品ナチュラル',
    promptDirective: 'オフィスや普段使いになじみ、伸びても境目が目立ちにくい上品ナチュラル仕上げを中心に案内すること'
  }
];

export const COLOR_SHADES_META: ColorShadeMeta[] = [
  {
    id: 'sandybrown',
    group: 'beige',
    groupLabel: 'ベージュ・ブラウン',
    name: {
      ja: '透け感サンドブラウン (人気No.1)',
      en: 'Sandy Brown (Top Sheer Beige)',
      zh: '轻透细沙棕 (人气No.1)',
      ko: '투명감 샌디 브라운 (인기 1위)',
      fr: 'Brun Sable Lumineux'
    },
    color: '#c29b74',
    blend: 'multiply',
    benefit: '赤み・黄みを抑え、光が当たるとふんわり透ける大人のツヤ髪に仕上げます。',
    skinToneMatch: 'イエベ・ブルベ問わず肌が明るく見えます',
    fadingNote: 'まろやかなベージュへ自然に褪色してキレイが続きます',
    promptDirective: '赤みや黄みを抑えたサンドベージュ×ブラウンの透け感ツヤカラーとして案内すること'
  },
  {
    id: 'greige',
    group: 'ash',
    groupLabel: 'アッシュ・寒色',
    name: {
      ja: 'スモーキーグレージュ (赤み消し)',
      en: 'Smoky Greige (No Redness)',
      zh: '烟熏灰米色 (去橘红调)',
      ko: '스모키 그레이지 (붉은기 제로)',
      fr: 'Gris Cendré Fumé'
    },
    color: '#9d9489',
    blend: 'multiply',
    benefit: '気になる赤みを消し、ブリーチなしでも柔らかな透明感を引き出します。',
    skinToneMatch: 'ブルベ・赤みが気になりやすい方に特におすすめ',
    fadingNote: '黄色っぽくギラつかず上品なソフトベージュに落ち着きます',
    promptDirective: 'オレンジみや赤みを抑えた洗練スモーキーグレージュの透明感カラーとして案内すること'
  },
  {
    id: 'milktea',
    group: 'beige',
    groupLabel: 'ベージュ・ブラウン',
    name: {
      ja: 'まろやかミルクティーベージュ',
      en: 'Creamy Milk Tea Beige',
      zh: '温润奶茶米色 (柔和显白)',
      ko: '부드러운 밀크티 베이지',
      fr: 'Thé au Lait Crémeux'
    },
    color: '#d1bca0',
    blend: 'soft-light',
    benefit: '女性らしい優しさと華やかさをプラス。肌色がワントーン明るく見えます。',
    skinToneMatch: '明るく柔らかい印象にしたい方・イエベ春/ブルベ夏',
    fadingNote: 'クリーミーで優しげなベージュトーンを長く楽しめます',
    promptDirective: 'まろやかで柔らかいミルクティーベージュの肌映えカラーとして案内すること'
  },
  {
    id: 'lavender',
    group: 'warm',
    groupLabel: 'ピンク・暖色',
    name: {
      ja: 'ラベンダーピンク (ツヤ感アップ)',
      en: 'Lavender Pink Glow',
      zh: '薰衣草粉紫 (倍添水光)',
      ko: '라벤더 핑크 (생기 윤광)',
      fr: 'Lavande Rosée Brillante'
    },
    color: '#8e6b82',
    blend: 'color',
    benefit: 'パサつきを抑えて潤いのあるツヤ髪に。血色感を高めて健康的な肌映えに。',
    skinToneMatch: 'ブルベ・お顔に自然な血色と透明感を足したい方',
    fadingNote: '黄ばみを抑えながら柔らかなピンクブラウンに変化します',
    promptDirective: '潤いツヤと血色感を引き出す上品なラベンダーピンクカラーとして案内すること'
  },
  {
    id: 'olive',
    group: 'ash',
    groupLabel: 'アッシュ・寒色',
    name: {
      ja: 'ミントオリーブアッシュ',
      en: 'Mint Olive Ash',
      zh: '薄荷橄榄灰 (高级清透)',
      ko: '민트 올리브 애쉬',
      fr: 'Olive Menthe Cendrée'
    },
    color: '#687762',
    blend: 'multiply',
    benefit: 'オレンジみを完璧にカバー。太陽光の下で透き通るような上品な軽やかさ。',
    skinToneMatch: '赤み・オレンジみが強い髪質・イエベ秋にも好相性',
    fadingNote: '透明感のあるやわらかなマットベージュへ変化します',
    promptDirective: '赤みを打ち消して爽やかな透け感を出すミントオリーブアッシュとして案内すること'
  },
  {
    id: 'mocha',
    group: 'beige',
    groupLabel: 'ベージュ・ブラウン',
    name: {
      ja: '深みモカショコラ',
      en: 'Deep Mocha Choco',
      zh: '浓郁摩卡黑巧',
      ko: '딥 모카 쇼콜라',
      fr: 'Mocha Intense Profond'
    },
    color: '#443228',
    blend: 'multiply',
    benefit: '落ち着いたトーンながら光に透けるツヤ。オフィスや接客業にも最適です。',
    skinToneMatch: 'すべての肌トーン・オフィスや学校でも上品に決まります',
    fadingNote: '色持ちがとても良く、艶やかなブラウンを長くキープします',
    promptDirective: '落ち着きと圧倒的なツヤ感を両立する深みモカショコラカラーとして案内すること'
  },
  {
    id: 'cinnamon',
    group: 'warm',
    groupLabel: 'ピンク・暖色',
    name: {
      ja: 'シナモンハニーベージュ',
      en: 'Cinnamon Honey Beige',
      zh: '肉桂蜂蜜暖棕',
      ko: '시나몬 허니 베이지',
      fr: 'Cannelle Miel Doré'
    },
    color: '#ab7047',
    blend: 'multiply',
    benefit: '温かみのある明るいトーンで、お顔全体をパッと華やかで明るい印象に。',
    skinToneMatch: 'イエベ春・秋やヘルシーで明るい雰囲気にしたい方',
    fadingNote: '自然で温かいハニーブラウンとして華やかさが続きます',
    promptDirective: '温かみと華やかさでお顔を明るく見せるシナモンハニーベージュとして案内すること'
  },
  {
    id: 'platinum',
    group: 'hightone',
    groupLabel: 'ハイトーン',
    name: {
      ja: 'プラチナアイスアッシュ',
      en: 'Platinum Ice Ash',
      zh: '白金冷萃灰 (纯净轻盈)',
      ko: '플래티넘 아이스 애쉬',
      fr: 'Platine Glacé Lumineux'
    },
    color: '#d7dee3',
    blend: 'screen',
    benefit: 'くすみのないクリアな輝き。憧れのハイトーン外国人風スタイルに。',
    skinToneMatch: '透明感ある明るいトーン・個性や洗練モードを楽しみたい方',
    fadingNote: 'くすみを防ぎ、明るくクリアなペールトーンを楽しめます',
    promptDirective: 'くすみのない澄んだ輝きを放つプラチナアイスアッシュのハイトーンカラーとして案内すること'
  }
];

export const COLOR_MODELS_META: ColorModelMeta[] = [
  // === 今の既存モデル4名をそのまま完全保持 ===
  {
    id: 'model1',
    label: 'モデルA（ウェーブロング）',
    shortLabel: '元モデルA',
    lengthLabel: 'ロング',
    group: 'original',
    visualNote: '既存のウェーブロング女性モデル（華やかな揺れ感に映えるカラー提案にすること）'
  },
  {
    id: 'model2',
    label: 'モデルB（大人ボブ）',
    shortLabel: '元モデルB',
    lengthLabel: 'ボブ',
    group: 'original',
    visualNote: '既存の大人ボブ女性モデル（まとまりのあるボブのツヤと顔映えを中心に提案すること）'
  },
  {
    id: 'model3',
    label: 'モデルC（レイヤーセミロング）',
    shortLabel: '元モデルC',
    lengthLabel: 'セミロング',
    group: 'original',
    visualNote: '既存のレイヤーセミロング女性モデル（軽やかな毛先と透明感を中心に提案すること）'
  },
  {
    id: 'model4',
    label: 'モデルD（メンズカジュアル）',
    shortLabel: '元モデルD',
    lengthLabel: 'メンズ',
    group: 'original',
    visualNote: '既存のメンズカジュアル男性モデル（清潔感と男性向けの自然な発色・セットしやすさを中心に提案すること）'
  },

  // === 追加モデル（黒人モデル含むインターナショナル＆サロンモデル 6名） ===
  {
    id: 'orig-black',
    label: 'モデルE（カーリーロング・ブラック）',
    shortLabel: 'カーリー',
    lengthLabel: 'ロング',
    group: 'salon',
    visualNote: '豊かな立体カールが美しいブラック（黒人）女性モデル（立体カールが光を受けて際立つ保湿ツヤカラーとして提案すること）'
  },
  {
    id: 'salon-short',
    label: 'モデルF（サロン・ショート）',
    shortLabel: 'ショート',
    lengthLabel: 'ショート',
    group: 'salon',
    visualNote: 'すっきりとした女性ショートヘアモデル（首元と顔まわりの透明感・小顔効果を中心に提案すること）'
  },
  {
    id: 'salon-bob',
    label: 'モデルG（サロン・丸みボブ）',
    shortLabel: '丸みボブ',
    lengthLabel: 'ボブ',
    group: 'salon',
    visualNote: '艶やかな丸みシルエットの女性ボブモデル（光がきれいに反射する上品なツヤ感を中心に提案すること）'
  },
  {
    id: 'salon-medium',
    label: 'モデルH（サロン・ミディアム）',
    shortLabel: 'ミディアム',
    lengthLabel: 'ミディアム',
    group: 'salon',
    visualNote: '肩〜鎖骨ラインの女性レイヤーミディアムモデル（オフィスでも私服でも映える柔らかな質感を中心に提案すること）'
  },
  {
    id: 'salon-long',
    label: 'モデルI（サロン・艶ロング）',
    shortLabel: '艶ロング',
    lengthLabel: 'ロング',
    group: 'salon',
    visualNote: '胸下までの上品なストレートロング女性モデル（天使の輪のツヤと色の深みを中心に提案すること）'
  },
  {
    id: 'salon-mens',
    label: 'モデルJ（サロン・メンズ）',
    shortLabel: 'メンズ',
    lengthLabel: 'メンズ',
    group: 'salon',
    visualNote: 'サイドをすっきり整えた日本男性ショートモデル（ビジネスでも浮かない大人の清潔感と垢抜けカラーを中心に提案すること）'
  }
];

export function describeColorIntensity(intensity: number): string {
  if (intensity <= 40) return 'ほんのり・自然なニュアンス発色';
  if (intensity <= 70) return '標準・サロンおすすめのバランス発色';
  return 'くっきり・透明感際立つしっかり発色';
}

export function describeColorGloss(gloss: number): string {
  if (gloss <= 35) return '落ち着きあるソフトマット・ナチュラル質感';
  if (gloss <= 70) return 'ほどよいツヤ・柔らかな光沢仕上げ';
  return '極上の艶グロス・天使の輪キラめく仕上げ';
}

export function buildColorBoundPrompt(params: {
  shadeId: string;
  modelId: string;
  isCustomPhoto?: boolean;
  intensity: number;
  gloss: number;
  finishId: ColorFinishId;
  salonName?: string;
  language?: Language;
}): {
  prompt: string;
  shade: ColorShadeMeta;
  model: ColorModelMeta;
  finish: ColorFinishOption;
  intensityLabel: string;
  glossLabel: string;
} {
  const shade = COLOR_SHADES_META.find((s) => s.id === params.shadeId) ?? COLOR_SHADES_META[0];
  const model = COLOR_MODELS_META.find((m) => m.id === params.modelId) ?? COLOR_MODELS_META[0];
  const finish = COLOR_FINISH_OPTIONS.find((f) => f.id === params.finishId) ?? COLOR_FINISH_OPTIONS[0];
  const intensity = Math.min(100, Math.max(20, Math.round(params.intensity)));
  const gloss = Math.min(100, Math.max(10, Math.round(params.gloss)));
  const intensityLabel = describeColorIntensity(intensity);
  const glossLabel = describeColorGloss(gloss);
  const salonName = params.salonName?.trim() || 'Hair Studio 10';
  const languageLabel: Record<Language, string> = {
    ja: '日本語',
    en: 'English',
    zh: '简体中文',
    ko: '한국어',
    fr: 'Français'
  };
  const outputLang = languageLabel[params.language ?? 'ja'];
  const modelDesc = params.isCustomPhoto
    ? 'お客様ご自身のアップロード写真（髪型・顔立ちをそのまま活かしてカラーのみ試着）'
    : `${model.label} — ${model.visualNote}`;

  const prompt = [
    `あなたは美容室「${salonName}」の専属カラーリストAIです。`,
    `「AI 毛染め・ヘアカラー試着シミュレーター」および「ヘアカラー一覧」でお客様が選んだモデル・髪色・調整値・表示画像に【100%完全一致】するカラー提案を「${outputLang}」で生成してください。`,
    '',
    '【お客様が選んだ試着条件（すべて必須で反映）】',
    `1. 選択モデル・髪型: ${modelDesc}`,
    `2. 選択カラー名: ${shade.name.ja}（系統: ${shade.groupLabel}）`,
    `3. 発色の強さ設定: ${intensity}%（${intensityLabel}）`,
    `4. ツヤ感設定: ${gloss}%（${glossLabel}）`,
    `5. 仕上がりの質感イメージ: ${finish.label}（${finish.promptDirective}）`,
    '',
    '【出力画像と必ず一致させるカラー固定仕様】',
    `・カラーID: ${shade.id}`,
    `・色味特徴: ${shade.promptDirective}`,
    `・お客様メリット: ${shade.benefit}`,
    `・似合う肌トーン: ${shade.skinToneMatch}`,
    `・色落ちの変化: ${shade.fadingNote}`,
    `・モデルの長さ区分: ${params.isCustomPhoto ? 'お客様写真に準拠' : model.lengthLabel}`,
    '',
    '【厳守ルール】',
    '・提案するカラー名・モデルの長さ・性別（レディース／メンズ）は、上記の選択条件と表示画像から絶対にブレないこと。',
    '・メンズモデルが選ばれている場合は、女性向けメイク表現を使わず清潔感・ビジネス適合性・肌映えを中心に案内すること。',
    '・美容師向けの専門用語（薬剤の配合比率・放置時間・オキシ%・アルカリ度・pH・トーンレベル番号など）は一切使用しないこと。',
    '・お客様が安心＆ワクワクする言葉（「透明感のあるカラーに仕上げます」「色落ちしてもキレイが続きます」など）でベネフィットを中心に伝えること。'
  ].join('\n');

  return {
    prompt,
    shade,
    model,
    finish,
    intensityLabel,
    glossLabel
  };
}
