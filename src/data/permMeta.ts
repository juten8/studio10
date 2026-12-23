import type { Language } from '../types';

export type PermFinishId = 'glossy' | 'airy' | 'wet';
export type PermLengthGroup = 'long' | 'medium' | 'bob' | 'short' | 'mens';

export interface PermFinishOption {
  id: PermFinishId;
  label: string;
  description: string;
  promptDirective: string;
}

export interface PermModelSpec {
  id: string;
  label: string;
  shortLabel: string;
  lengthLabel: string;
  lengthGroup: PermLengthGroup;
  pairedPermId: string;
  description: string;
  group: 'original' | 'salon';
  keepSameModelForAfter?: boolean;
  visualPromptNote?: string;
}

export interface PermStyleSpec {
  id: string;
  serviceId: string;
  pairedModelId: string;
  lengthGroup: PermLengthGroup;
  lengthLabel: string;
  name: string;
  subtitle: string;
  tag: string;
  desc: string;
  visualSpec: string;
  customerBenefits: [string, string, string];
  idealFor: string;
  finishTexture: string;
  lastingPeriod: string;
  durationMin: number;
  priceYen: number;
  homeCare: string;
}

export interface PermAiDiagnosisResponse {
  permId: string;
  modelId: string;
  styleTitle: string;
  modelLabel: string;
  headline: string;
  modelAndStyleMatch: string;
  curlAndVolumeGuide: string;
  morningStyling: string;
  benefits: string[];
  stylistOrderMemo: string;
  boundPrompt: string;
  serviceId: string;
  generatedAt: string;
}

export const PERM_FINISH_OPTIONS: PermFinishOption[] = [
  {
    id: 'glossy',
    label: 'ツヤ感しっとり',
    description: '毛先までまとまる上品な保湿グロス仕上げ',
    promptDirective: '毛先のパサつきを抑え、光をきれいに反射するしっとり艶やかな仕上がりを重視すること'
  },
  {
    id: 'airy',
    label: 'エアリー抜け感',
    description: '空気を含んだように軽く柔らかいナチュラル仕上げ',
    promptDirective: '重たく見せず、空気を含んだようにふんわり柔らかく揺れる抜け感のある仕上がりを重視すること'
  },
  {
    id: 'wet',
    label: '束感・ニュアンス',
    description: 'オイルやバームでこなれた動きを出す今っぽ束感仕上げ',
    promptDirective: 'バームやオイルをなじませたような、おしゃれで立体的な束感・濡れツヤニュアンスの仕上がりを重視すること'
  }
];

export const PERM_MODELS: PermModelSpec[] = [
  // === 元々のオリジナル・インターナショナルモデル（4名復元） ===
  {
    id: 'orig-pm1',
    label: '元モデルA（ロングウェーブ・カーリー）',
    shortLabel: '元モデルA',
    lengthLabel: 'ロング',
    lengthGroup: 'long',
    pairedPermId: 'perm-digital-korean',
    description: '華やかな立体カールが映えるブラック・カーリーロングモデル',
    group: 'original',
    keepSameModelForAfter: true,
    visualPromptNote: '表示されている写真は、豊かで艶やかなロングウェーブ・立体カールが美しいブラック（黒人）女性モデルです。その豊かなウェーブと保湿ツヤ感を活かす提案にしてください。'
  },
  {
    id: 'orig-pm2',
    label: '元モデルB（ミディアムレイヤー）',
    shortLabel: '元モデルB',
    lengthLabel: 'ミディアム',
    lengthGroup: 'medium',
    pairedPermId: 'perm-cosme-nuance',
    description: '抜け感のある柔らかいウェーブが映えるミディアムモデル',
    group: 'original',
    keepSameModelForAfter: true,
    visualPromptNote: '表示されている写真は、自然で柔らかなミディアムレイヤーヘアの海外女性モデルです。軽やかな動きと透明感のあるツヤを活かす提案にしてください。'
  },
  {
    id: 'orig-pm3',
    label: '元モデルC（ボブカール）',
    shortLabel: '元モデルC',
    lengthLabel: 'ボブ',
    lengthGroup: 'bob',
    pairedPermId: 'perm-bob-curl',
    description: '軽やかな動きが引き立つボブカール・サロンモデル',
    group: 'original',
    keepSameModelForAfter: true,
    visualPromptNote: '表示されている写真は、表情を明るく引き立てるボブカールヘアの女性モデルです。毛先の柔らかな丸みと扱いやすさを活かす提案にしてください。'
  },
  {
    id: 'orig-pm4',
    label: '元モデルD（メンズパーマ）',
    shortLabel: '元モデルD',
    lengthLabel: 'メンズ',
    lengthGroup: 'mens',
    pairedPermId: 'perm-mens-shadow',
    description: '清潔感と立体感のある毛流れが映えるメンズモデル',
    group: 'original',
    keepSameModelForAfter: true,
    visualPromptNote: '表示されている写真は、サイドをすっきり整えた立体的なヘアスタイルの海外男性モデルです。清潔感と朝のセットしやすさを活かす提案にしてください。'
  },

  // === 日本サロン・レングス別モデル（7名） ===
  {
    id: 'model-long',
    label: 'モデルA（ロング・ウェーブ）',
    shortLabel: 'ロング',
    lengthLabel: 'ロング',
    lengthGroup: 'long',
    pairedPermId: 'perm-digital-korean',
    description: '胸下ロング × 韓国風コテ巻きウェーブ向け',
    group: 'salon'
  },
  {
    id: 'model-medium',
    label: 'モデルB（ミディアム・スチーム）',
    shortLabel: 'ミディアム',
    lengthLabel: 'ミディアム',
    lengthGroup: 'medium',
    pairedPermId: 'perm-cosme-nuance',
    description: '肩〜鎖骨ミディ × 柔らかニュアンスウェーブ向け',
    group: 'salon'
  },
  {
    id: 'model-bob',
    label: 'モデルC（ボブ・外ハネカール）',
    shortLabel: 'ボブ',
    lengthLabel: 'ボブ',
    lengthGroup: 'bob',
    pairedPermId: 'perm-bob-curl',
    description: '顎〜首丈ボブ × 抜け感外ハネ＆ゆるウェーブ向け',
    group: 'salon'
  },
  {
    id: 'model-short',
    label: 'モデルD（ショート・エアリー）',
    shortLabel: 'ショート',
    lengthLabel: 'ショート',
    lengthGroup: 'short',
    pairedPermId: 'perm-short-airy',
    description: '顎丈ショート × ふんわり丸みカール向け',
    group: 'salon'
  },
  {
    id: 'model-straight',
    label: 'モデルE（ロング・美髪ストレート）',
    shortLabel: '艶ストレート',
    lengthLabel: 'ロング',
    lengthGroup: 'long',
    pairedPermId: 'perm-acid-straight',
    description: 'うねり・広がりを抑えた地毛風ツヤストレート向け',
    group: 'salon'
  },
  {
    id: 'model-mens-shadow',
    label: 'モデルF（メンズ・シャドウパーマ）',
    shortLabel: 'メンズ上品',
    lengthLabel: 'メンズ',
    lengthGroup: 'mens',
    pairedPermId: 'perm-mens-shadow',
    description: 'センターパート × 自然な毛流れシャドウパーマ向け',
    group: 'salon'
  },
  {
    id: 'model-mens-wave',
    label: 'モデルG（メンズ・波巻きマッシュ）',
    shortLabel: 'メンズ波巻',
    lengthLabel: 'メンズ',
    lengthGroup: 'mens',
    pairedPermId: 'perm-mens-wave',
    description: '韓国風マッシュ × ふんわり波巻き束感パーマ向け',
    group: 'salon'
  }
];

export const PERM_STYLE_SPECS: PermStyleSpec[] = [
  {
    id: 'perm-digital-korean',
    serviceId: 'p1',
    pairedModelId: 'model-long',
    lengthGroup: 'long',
    lengthLabel: 'ロング',
    name: 'コテ巻き風・韓国形状記憶デジタルパーマ',
    subtitle: '毎朝のコテ巻きから解放！手ぐしでくるくる乾かすだけでふんわりカール',
    tag: '人気No.1 朝の時短パーマ',
    desc: '毎朝コテで巻かなくても、手ぐしでくるくると乾かすだけでサロン帰りの弾力あるウェーブがよみがえります。髪に優しい低ダメージケアで、パサつかず毛先までしっとり柔らかな仕上がりです。',
    visualSpec: '胸ライン下までの艶やかな韓国風ゆったりS字ウェーブ、顔まわりから外へ流れるエレガントな毛流れ、深みのあるモカブラウンロング',
    customerBenefits: [
      '朝のスタイリングが簡単になり、アイロンを使う時間がゼロになります',
      '雨の日や湿気でもカールが取れにくく、一日中ふんわり感が持続',
      '毛先までしっとりなめらかな手触りで、上品なツヤが引き立ちます'
    ],
    idealFor: '朝の準備時間を短縮したい方・コテで巻くのが苦手な方・ふんわり華やかなロングにしたい方',
    finishTexture: 'ふんわり弾力があり、しっとり柔らかい手触り',
    lastingPeriod: '約4〜6ヶ月（カールの持ちが長くコスパ抜群）',
    durationMin: 120,
    priceYen: 14300,
    homeCare: '夜お風呂上がりに、毛先を指先で外側にねじりながら乾かすだけで翌朝もキレイが続きます。'
  },
  {
    id: 'perm-cosme-nuance',
    serviceId: 'p1',
    pairedModelId: 'model-medium',
    lengthGroup: 'medium',
    lengthLabel: 'ミディアム',
    name: 'ナチュラルニュアンス・ふんわりスチームパーマ',
    subtitle: 'くせ毛のような自然な動きで、ペタッとしやすい髪をふんわりボリュームアップ',
    tag: '自然なボリューム感',
    desc: '強すぎない柔らかいウェーブで、元々のくせ毛のようなこなれ感を演出。トップがペタッとしやすい肩〜鎖骨ミディアムも、自然にふんわり立ち上がって明るく若々しい印象に仕上がります。',
    visualSpec: '肩〜鎖骨ラインのミディアムヘア、ふんわり自然なS字スチームウェーブ、薄めの軽やかなシースルーバング、透け感サンドブラウン',
    customerBenefits: [
      'トップに自然な立ち上がりが生まれ、若々しく華やかな印象に',
      'オイルやバームを揉み込むだけで、30秒でおしゃれな束感が完成',
      '結んだときも後れ毛が可愛く揺れて、アレンジの幅が広がります'
    ],
    idealFor: 'トップのボリュームが欲しい方・結んだ時もおしゃれに見せたい方・ミディアムの方',
    finishTexture: '空気を含んだような軽やかさ・さらさら柔らかな質感',
    lastingPeriod: '約2〜3ヶ月',
    durationMin: 100,
    priceYen: 9900,
    homeCare: '少量のオイルやバームを手にとり、くしゃっと揉み込むだけで簡単におしゃれスタイルが決まります。'
  },
  {
    id: 'perm-bob-curl',
    serviceId: 'p1',
    pairedModelId: 'model-bob',
    lengthGroup: 'bob',
    lengthLabel: 'ボブ',
    name: 'ふんわり外ハネ・くびれウェーブボブパーマ',
    subtitle: 'コテいらずの抜け感ボブ！バームをなじませるだけで旬のくびれシルエット',
    tag: 'ボブ人気No.1 抜け感カール',
    desc: '顎下〜首まわりで軽やかに外ハネ＆ゆるウェーブが弾む大人可愛いボブパーマ。重たくなりがちなボブに空気感と動きを添えて、小顔効果と時短スタイリングを同時に叶えます。',
    visualSpec: '顎〜首丈の柔らかい外ハネ＆ゆるSウェーブボブパーマ、繊細な薄め前髪、温かみのあるキャラメルモカブラウン',
    customerBenefits: [
      '毎朝のコテ巻きから解放され、忙しい朝にぐっと余裕が生まれます',
      '頬横の柔らかなウェーブが、お顔立ちを優しくコンパクトに見せます',
      '湿気の多い日でもカールが崩れにくく、夕方まで抜け感キープ'
    ],
    idealFor: 'ボブが重たく見えやすい方・外ハネを毎日アイロンで作っている方・小顔に見せたい方',
    finishTexture: '軽やかな毛先の弾みと、柔らかな束感',
    lastingPeriod: '約3〜5ヶ月',
    durationMin: 110,
    priceYen: 11000,
    homeCare: '半分ほど乾かしたらヘアバームを毛先にもみ込み、自然乾燥または弱風で整えるだけ。'
  },
  {
    id: 'perm-short-airy',
    serviceId: 'p1',
    pairedModelId: 'model-short',
    lengthGroup: 'short',
    lengthLabel: 'ショート',
    name: 'ふんわりエアリー・大人ショートカールパーマ',
    subtitle: '直毛でぺたんとしやすいショートも、乾かすだけで立体的な丸みフォルムに',
    tag: '絶壁カバー＆朝ラク',
    desc: '顎ラインのコンパクトショートに、柔らかく揺れるエアリーカールをプラス。トップと後頭部に自然な丸みが生まれるので、横顔まで美しく、優しく親しみやすい雰囲気に仕上がります。',
    visualSpec: '顎丈の軽やかな女性ショートパーマ、頬まわりに優しい揺れ感と丸みカール、シースルーバング、温かなキャラメルチェスナットブラウン',
    customerBenefits: [
      '乾かすだけで自然なトップのボリュームと美しい後頭部シルエットが完成',
      '短時間でセットが決まるので、朝の支度がとてもラクになります',
      '直毛・硬い髪質にも柔らかな女性らしい丸みをプラス'
    ],
    idealFor: 'ショートでも優しい印象にしたい方・トップが潰れやすい方・時短派の方',
    finishTexture: 'ふんわり軽く、空気をまとった柔らかさ',
    lastingPeriod: '約2.5〜3.5ヶ月',
    durationMin: 100,
    priceYen: 11000,
    homeCare: '軽く根元を濡らして乾かした後、少量のムースやバームを毛先に揉み込むだけで再現できます。'
  },
  {
    id: 'perm-acid-straight',
    serviceId: 'p2',
    pairedModelId: 'model-straight',
    lengthGroup: 'long',
    lengthLabel: 'ロング',
    name: '髪質改善・地毛風オーガニックストレート',
    subtitle: '不自然な針金感をゼロに。生まれつきの直毛のようなサラツヤ美髪へ',
    tag: 'クセ・広がり改善',
    desc: 'ツンツンした硬さがなく、地毛のような自然な丸みと柔らかい毛先をキープ。頑固なうねりや広がりをしっかり抑え、雨の日でも風になびくサラサラのツヤ髪を叶えます。',
    visualSpec: '胸下までなめらかにまとまる極艶オーガニックストレートロング、自然に内側へ収まる柔らかい毛先、薄め前髪、艶ダークモカブラウン',
    customerBenefits: [
      '雨の日や湿気でもうねらず広がらない、憧れのサラサラ美髪に',
      '不自然な硬さがなく、毛先まで柔らかく自然にまとまります',
      '毎朝のヘアアイロン時間がなくなり、寝起きでも手ぐしでスルン'
    ],
    idealFor: '雨の日に髪が広がる方・うねりやパサつきが気になる方・毎朝アイロンで伸ばしている方',
    finishTexture: 'シルクのような極上のなめらかさ・天使の輪ツヤ感',
    lastingPeriod: '約6ヶ月〜（伸びた根元のメンテナンスでずっとキレイ）',
    durationMin: 180,
    priceYen: 19800,
    homeCare: 'ドライヤーで上から優しく風を当てるだけで、つるんとした艶ストレートが輝きます。'
  },
  {
    id: 'perm-mens-shadow',
    serviceId: 'c2',
    pairedModelId: 'model-mens-shadow',
    lengthGroup: 'mens',
    lengthLabel: 'メンズ',
    name: 'メンズ シャドウニュアンスパーマ＆毛流れ補正',
    subtitle: '乾かすだけで前髪とトップが自然に立ち上がり、朝3分でセット完了',
    tag: 'メンズ上品No.1',
    desc: '計算されたセンターパートの毛流れと柔らかな立体感で、スーツにも私服にも映える大人の清潔感を演出。直毛で動きが出にくい男性でも、さっと乾かすだけでカッコよくキマります。',
    visualSpec: '自然な立ち上がりと柔らかい毛流れのメンズシャドウパーマ、すっきり整えたサイド、上品なセンターパート前髪、艶ダークチャコールブラウン',
    customerBenefits: [
      '朝のセットが3分で完了！忙しい出勤前の時間が大幅に短縮されます',
      'つぶれやすいトップが自然に立ち上がり、知的で清潔感のある印象に',
      'ワックスを軽く揉み込むだけで、サロン帰りの毛流れが簡単に再現'
    ],
    idealFor: '朝のスタイリングを時短したい男性・大人っぽい清潔感を出したい方・直毛の方',
    finishTexture: '自然な束感と、動かしやすい軽やかなホールド感',
    lastingPeriod: '約1.5〜2.5ヶ月',
    durationMin: 90,
    priceYen: 8800,
    homeCare: '前髪を軽く立ち上げながら8割乾かし、少量のバームやワックスを全体になじませるだけ。'
  },
  {
    id: 'perm-mens-wave',
    serviceId: 'p1',
    pairedModelId: 'model-mens-wave',
    lengthGroup: 'mens',
    lengthLabel: 'メンズ',
    name: 'メンズ 韓国風・ふんわり波巻きマッシュパーマ',
    subtitle: '優しい丸みと立体ウェーブで、親しみやすさ＆おしゃれ度を一気にアップ',
    tag: 'メンズトレンドNo.1',
    desc: '目元まわりにかかる軽やかなウェーブと、全体に広がるふんわりした波打ち動きが魅力の韓国風マッシュパーマ。セットが苦手な方でも揉み込むだけでこなれた束感が生まれます。',
    visualSpec: 'ふんわりした波打ちウェーブが印象的な韓国風メンズマッシュパーマ、目元にかかる軽いウェーブ前髪、温かなキャラメルモカブラウン',
    customerBenefits: [
      '直毛・硬い髪質でも、柔らかく親しみやすいおしゃれな動きが出ます',
      'ワックスを揉み込むだけでプロっぽい束感が完成し、失敗しにくい',
      '清潔感を保ちながら、デートや私服に映えるトレンド感をプラス'
    ],
    idealFor: '韓国風マッシュにしたい男性・優しく柔らかい印象にしたい方・セットを楽にしたい方',
    finishTexture: 'ふんわり柔らかく、立体的な波打ち束感',
    lastingPeriod: '約2〜3ヶ月',
    durationMin: 110,
    priceYen: 11000,
    homeCare: '軽く湿らせた状態に柔らかめのワックスやバームを揉み込み、自然につまんで整えるだけ。'
  }
];

export function describeWaveStrength(waveIntensity: number): string {
  if (waveIntensity <= 40) return 'ゆるめ・自然な毛先ニュアンス';
  if (waveIntensity <= 70) return '標準・ふんわりコテ巻き風ウェーブ';
  return 'しっかり・華やかで立体的な弾力カール';
}

export function describeVolumeBounce(volumeBounce: number): string {
  if (volumeBounce <= 40) return 'すっきり収まるコンパクトバランス';
  if (volumeBounce <= 70) return '自然な立ち上がりのバランス仕上げ';
  return 'トップふんわり華やかボリュームアップ';
}

export function buildPermBoundPrompt(params: {
  permId: string;
  modelId: string;
  isCustomPhoto?: boolean;
  waveIntensity: number;
  volumeBounce: number;
  finishId: PermFinishId;
  salonName?: string;
  language?: Language;
}): {
  prompt: string;
  perm: PermStyleSpec;
  model: PermModelSpec;
  finish: PermFinishOption;
  waveLabel: string;
  volumeLabel: string;
} {
  const perm = PERM_STYLE_SPECS.find((p) => p.id === params.permId) ?? PERM_STYLE_SPECS[0];
  const model =
    PERM_MODELS.find((m) => m.id === params.modelId) ??
    PERM_MODELS.find((m) => m.id === perm.pairedModelId) ??
    PERM_MODELS[0];
  const finish = PERM_FINISH_OPTIONS.find((f) => f.id === params.finishId) ?? PERM_FINISH_OPTIONS[0];
  const waveIntensity = Math.min(100, Math.max(20, Math.round(params.waveIntensity)));
  const volumeBounce = Math.min(100, Math.max(20, Math.round(params.volumeBounce)));
  const waveLabel = describeWaveStrength(waveIntensity);
  const volumeLabel = describeVolumeBounce(volumeBounce);
  const salonName = params.salonName?.trim() || 'Hair Studio 10';
  const languageLabel: Record<Language, string> = {
    ja: '日本語',
    en: 'English',
    zh: '简体中文',
    ko: '한국어',
    fr: 'Français'
  };
  const outputLang = languageLabel[params.language ?? 'ja'];
  const modelSourceDesc = params.isCustomPhoto
    ? 'お客様ご自身のアップロード写真（Before比較用）＋ 選択されたパーマ仕上がりイメージ'
    : `${model.label}（${model.description}）`;

  const visualSpecText = model.visualPromptNote
    ? `${model.visualPromptNote}（組み合わせパーマ仕様: ${perm.visualSpec}）`
    : perm.visualSpec;

  const prompt = [
    `あなたは美容室「${salonName}」の専属パーマアドバイザーAIです。`,
    `「パーマ・カール リアルタイム試着シミュレーター」および「パーマスタイル一覧」でお客様が選んだ条件・モデル・表示画像に【100%完全一致】する診断提案を「${outputLang}」で生成してください。`,
    '',
    '【お客様が選んだ試着条件（すべて必須で反映）】',
    `1. 選択モデル: ${modelSourceDesc}`,
    `2. 選択パーマスタイル: ${perm.name}（長さ: ${perm.lengthLabel}）`,
    `3. カールの強さ設定: ${waveIntensity}%（${waveLabel}）`,
    `4. ふんわり感・立ち上がり設定: ${volumeBounce}%（${volumeLabel}）`,
    `5. 仕上がり質感の希望: ${finish.label}（${finish.promptDirective}）`,
    '',
    '【出力画像と必ず一致させるパーマ固定仕様】',
    `・スタイルID: ${perm.id}`,
    `・スタイル名: ${perm.name}`,
    `・対象レングス・区分: ${perm.lengthLabel}`,
    `・見た目の特徴（After画像と同一）: ${visualSpecText}`,
    `・質感: ${perm.finishTexture}`,
    `・持ちの目安: ${perm.lastingPeriod}`,
    `・料金目安: ¥${perm.priceYen.toLocaleString()}（税込）`,
    '',
    '【厳守ルール】',
    '・提案するスタイル名・長さ・性別（レディース／メンズ）・カールデザインは、上記の固定仕様と表示画像から絶対にブレないこと。',
    '・髪質改善ストレートが選ばれている場合は、ウェーブ・カール表現をせず、自然な丸みとサラツヤな直毛美髪として案内すること。',
    '・メンズが選ばれている場合は、女性向け表現を混ぜず清潔感・朝のセット3分・自然な毛流れを中心に案内すること。',
    '・美容師向けの専門用語（薬剤の配合比率・放置時間・アルカリ度・pH・ロッドmm・加温温度・還元剤名など）は一切使用しないこと。',
    '・お客様がワクワクしてイメージしやすい言葉（「朝のスタイリングが簡単になります」「雨の日でも広がらず快適です」など）でベネフィットを中心に伝えること。'
  ].join('\n');

  return {
    prompt,
    perm,
    model,
    finish,
    waveLabel,
    volumeLabel
  };
}
