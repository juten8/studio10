import { Language } from '../types';

export const translations: Record<Language, {
  appName: string;
  // 6 Primary User Tabs
  navTabHairstyle: string;
  navTabKitsuke: string;
  navTabTotalBeauty: string;
  navTabColor: string;
  navTabPerm: string;
  navTabStaff: string;
  // Utility Tabs
  navTabMenu: string;
  navTabConsent: string;
  staffBadge: string;
  consultationButton: string;
  settings: string;
  settingsTitle: string;
  salonNameLabel: string;
  save: string;
  cancel: string;
  reset: string;
  
  // Requirement 1: Top Welcome Message
  welcomeTitle: string;
  welcomeSubtitle: string;
  welcomeDescription: string;
  startSimulationBtn: string;
  browseCatalogBtn: string;

  // Requirement 2: 4-Step Customer Guide
  stepGuideTitle: string;
  stepGuideSubtitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  step4Title: string;
  step4Desc: string;

  // Requirement 4: Customer Disclaimer
  customerDisclaimer: string;
  privacyBadge: string;

  // Catalog / Hairstyle
  catalogTitle: string;
  catalogSubtitle: string;
  filterAll: string;
  filterColor: string;
  filterCut: string;
  filterKitsuke: string;
  filterMakeup: string;
  filterPerm: string;
  filterTreatment: string;
  lengthAll: string;
  lengthShort: string;
  lengthBob: string;
  lengthMedium: string;
  lengthLong: string;
  lengthMens: string;
  tryColorSim: string;
  viewDetails: string;
  recommendedFace: string;
  maintenanceLevel: string;
  stylingAdvice: string;
  customerBenefitsLabel: string;
  addToEstimate: string;
  addedToEstimate: string;
  showToStylistBtn: string;
  savedToStylist: string;

  // Virtual Try-on (4. 毛染め生成AI)
  simulatorTitle: string;
  simulatorSubtitle: string;
  selectModel: string;
  uploadPhoto: string;
  takePhotoCamera: string;
  selectColorTone: string;
  splitComparison: string;
  colorIntensity: string;
  hairGloss: string;
  resetTone: string;
  simBenefitNote: string;

  // Counseling (3. ヘアメイクトータルビューティ)
  counselingTitle: string;
  counselingSubtitle: string;
  faceShapeLabel: string;
  hairLengthLabel: string;
  hairDamageLabel: string;
  desiredVibeLabel: string;
  generateSuggestion: string;
  analyzingHair: string;
  aiRecommendationTitle: string;
  customerBenefitTitle: string;

  // Perm (5. パーマ生成AI)
  permTitle: string;
  permSubtitle: string;
  permBenefitHeader: string;
  permIdealFor: string;
  permFinishTexture: string;
  permLasting: string;

  // Menu & Cart
  menuTitle: string;
  menuSubtitle: string;
  menuNameHeader: string;
  menuDescHeader: string;
  menuDurationHeader: string;
  menuPriceHeader: string;
  estimateCartTitle: string;
  noServicesSelected: string;
  totalEstimate: string;
  taxIncluded: string;
  estTime: string;
  firstTimeDiscount: string;
  clearCart: string;
  printEstimate: string;

  // Consent
  consentTitle: string;
  consentSubtitle: string;
  custNameLabel: string;
  custNamePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  medicalScreeningTitle: string;
  qDiamine: string;
  qScalp: string;
  qBleach: string;
  qInjury: string;
  qPregnancy: string;
  yes: string;
  no: string;
  termsTitle: string;
  termsContent: string[];
  agreeCheckbox: string;
  signatureTitle: string;
  signaturePrompt: string;
  clearSignature: string;
  saveConsentBtn: string;
  consentSavedSuccess: string;
  savedRecordsTab: string;
  newConsentTab: string;
  noRecordsYet: string;
  searchRecordPlaceholder: string;
  signedAt: string;

  // Staff (6. 従業員マニュアル)
  staffBanner: string;
  staffLoginTitle: string;
  staffLoginDesc: string;
  staffPassPlaceholder: string;
  staffLoginBtn: string;
  staffInvalidPass: string;
  staffLogout: string;
  recipeTitle: string;
  recipeBaseLevel: string;
  recipeFinishLevel: string;
  recipeFormula: string;
  recipeOx: string;
  recipeRatio: string;
  recipeTimer: string;
  recipeTip: string;
  timerSection: string;
  startTimer: string;
  pauseTimer: string;
  resetTimer: string;
  timerFinished: string;
}> = {
  ja: {
    appName: "Hair Studio 10",
    navTabHairstyle: "1. ヘアスタイルAI生成",
    navTabKitsuke: "2. 着付け、和装AIスタイル",
    navTabTotalBeauty: "3. ヘアメイクトータルビューティ",
    navTabColor: "4. 毛染め生成AI",
    navTabPerm: "5. パーマ生成AIシミュレーション",
    navTabStaff: "従業員マニュアル",
    navTabMenu: "料金表・お見積り",
    navTabConsent: "施術同意書",
    staffBadge: "スタッフ専用",
    consultationButton: "スタイリストに見せる",
    settings: "店舗設定",
    settingsTitle: "店舗・ブランド詳細設定",
    salonNameLabel: "社名・サロン名",
    save: "保存する",
    cancel: "キャンセル",
    reset: "初期値に戻す",

    // 要件1
    welcomeTitle: "AI ヘアスタイル・シミュレーター",
    welcomeSubtitle: "Hair Studio 10専用 お客様向けデジタルヘアカタログ",
    welcomeDescription: "あなたの『なりたい』をAIが可視化します。ご自身の写真を使って、最新のスタイルやカラーを画面上でお試しいただけます。お待ちの時間に、ぜひあなたに一番似合うスタイルを見つけてみてください！",
    startSimulationBtn: "はじめる（シミュレーションをスタート）",
    browseCatalogBtn: "人気スタイル一覧を見る",

    // 要件2
    stepGuideTitle: "カンタン操作 4ステップガイド",
    stepGuideSubtitle: "タブレットをタップするだけで、理想のスタイルがすぐに見つかります",
    step1Title: "STEP 1：お顔の写真を準備する",
    step1Desc: "スマホの写真を選ぶ、または撮影する",
    step2Title: "STEP 2：なりたいスタイル＆カラーを選ぶ",
    step2Desc: "長さや色を選択",
    step3Title: "STEP 3：AIシミュレーション完成！",
    step3Desc: "数秒で新しいスタイルを表示",
    step4Title: "STEP 4：スタイリストへ相談",
    step4Desc: "お気に入りの画像をスタッフに見せる",

    // 要件4
    customerDisclaimer: "ご利用にあたって：AI画像は仕上がりイメージです。現在の髪質や履歴により実際の仕上がりと異なる場合があります。アップロードされた画像は保存されませんのでご安心ください。",
    privacyBadge: "プライバシー保護：画像は保存されません",

    // カタログ
    catalogTitle: "最新ヘアスタイル＆カラー一覧",
    catalogSubtitle: "お好みの長さや雰囲気に合わせて、一番似合うスタイルをお選びいただけます",
    filterAll: "すべて",
    filterColor: "透明感カラー",
    filterCut: "似合わせカット",
    filterKitsuke: "着付け・和装",
    filterMakeup: "ヘアメイク",
    filterPerm: "ふんわりパーマ",
    filterTreatment: "髪質改善ケア",
    lengthAll: "すべての長さ",
    lengthShort: "ショート",
    lengthBob: "ボブ",
    lengthMedium: "ミディアム",
    lengthLong: "ロング",
    lengthMens: "メンズ",
    tryColorSim: "カラー試着シミュレーター",
    viewDetails: "スタイル詳細を見る",
    recommendedFace: "おすすめのお顔立ち",
    maintenanceLevel: "サロンに通うおすすめ周期",
    stylingAdvice: "毎朝のスタイリング方法",
    customerBenefitsLabel: "お客様への嬉しいメリット",
    addToEstimate: "このメニューを見積に追加",
    addedToEstimate: "見積に追加済み",
    showToStylistBtn: "お気に入りに追加・スタッフに見せる",
    savedToStylist: "お気に入りに保存しました！",

    // 試着・毛染め
    simulatorTitle: "AI 毛染め・ヘアカラー試着シミュレーター",
    simulatorSubtitle: "ご自身の写真やお好みのモデルで、気になるヘアカラーの仕上がりをリアルタイム体験",
    selectModel: "モデル写真を選ぶ",
    uploadPhoto: "スマホから写真を選ぶ",
    takePhotoCamera: "カメラで撮影する",
    selectColorTone: "お好みのヘアカラーを選ぶ",
    splitComparison: "Before / After 分割比較",
    colorIntensity: "発色のニュアンス・強さ",
    hairGloss: "ツヤ感・うるおい質感",
    resetTone: "リセット",
    simBenefitNote: "赤みを抑えて光に透けるような透明感と、手触りなめらかなツヤ髪を実感していただけます。",

    // カウンセリング・トータルビューティ
    counselingTitle: "ヘアメイク・トータルビューティAI診断",
    counselingSubtitle: "お顔型や髪のお悩み、なりたい印象にぴったりの似合わせスタイルをAIがご提案します",
    faceShapeLabel: "お顔型のタイプ",
    hairLengthLabel: "ご希望の髪の長さ",
    hairDamageLabel: "現在の髪のコンディション",
    desiredVibeLabel: "なりたい印象・雰囲気",
    generateSuggestion: "AIで似合わせスタイルを診断する",
    analyzingHair: "あなたにぴったりのスタイルを分析中...",
    aiRecommendationTitle: "AIスタイリストからのおすすめスタイル",
    customerBenefitTitle: "このスタイルで実感できるメリット",

    // パーマ
    permTitle: "パーマ生成AI・質感スタイルカタログ",
    permSubtitle: "乾かすだけでサロン帰りのふんわり感が続く、ダメージレスな最新パーマスタイル",
    permBenefitHeader: "毎日の生活がラクになるメリット",
    permIdealFor: "こんな方におすすめ",
    permFinishTexture: "仕上がりの手触り・質感",
    permLasting: "カールの持続期間目安",

    // 料金表・お見積り
    menuTitle: "Hair Studio 10 施術メニュー＆料金表",
    menuSubtitle: "わかりやすい明朗会計。お好みのメニューをタップして料金と目安時間をご確認いただけます",
    menuNameHeader: "メニュー名",
    menuDescHeader: "特徴・仕上がり",
    menuDurationHeader: "目安時間",
    menuPriceHeader: "価格 (税込)",
    estimateCartTitle: "本日のお見積り・合計シミュレーション",
    noServicesSelected: "左側のメニューをタップすると、合計金額とお時間がすぐに分かります",
    totalEstimate: "概算お見積り合計",
    taxIncluded: "消費税込み",
    estTime: "目安所要時間",
    firstTimeDiscount: "初回ご来店 10%OFF 適用",
    clearCart: "クリア",
    printEstimate: "お見積りを保存・印刷",

    // 施術同意書
    consentTitle: "Hair Studio 10 施術同意書・安全確認事項",
    consentSubtitle: "お客様に安心・安全な施術をご提供するため、施術前の確認事項および同意書へのご署名をお願いしております",
    custNameLabel: "お客様氏名",
    custNamePlaceholder: "山田 花子",
    phoneLabel: "ご連絡先 (電話番号)",
    phonePlaceholder: "090-1234-5678",
    medicalScreeningTitle: "施術前問診・アレルギーおよび頭皮状態の確認",
    qDiamine: "過去にヘアカラーや白髪染めで、かゆみ・赤み・腫れ・ジアミンアレルギー等を経験されたことはありますか？",
    qScalp: "現在、頭皮にしみ・傷・湿疹・日焼け・ヒリつきなど気になる皮膚トラブルはありますか？",
    qBleach: "過去6ヶ月以内に、ブリーチ・黒染め・縮毛矯正・セルフカラー・ヘナの履歴はありますか？",
    qInjury: "アルコール消毒やエタノール等でお肌が赤くなったり、化粧品等で刺激を感じやすい体質ですか？",
    qPregnancy: "現在、ご妊娠中または授乳中ですか？",
    yes: "はい",
    no: "いいえ",
    termsTitle: "施術に関する重要説明および同意事項",
    termsContent: [
      "第1条【事前カウンセリングと説明確認】当サロンではお客様の安全と理想の仕上がりを第一に考え、施術工程・使用薬剤・期待される効果について事前の丁寧な説明を行い、ご納得の上で施術を開始いたします。",
      "第2条【毛髪履歴と仕上がりに関する確認】過去のブリーチ、縮毛矯正、黒染め、セルフカラー等の履歴や毛髪のダメージレベルにより、1回の施術でご希望の明度・発色・質感が難しい場合があり、毛髪保護を優先した施術工程をご案内いたします。",
      "第3条【アレルギー既往歴の申告】過去にカラー剤等で皮膚異常を感じられた経験がある場合は必ず事前にお申し出ください。頭皮保護オイルの塗布やノンジアミン薬剤への変更など適切な安全対策を講じます。",
      "第4条【パッチテスト及び即日施術への同意】皮膚アレルギー試験（パッチテスト）の事前案内を理解した上で、即日施術を希望される場合は、事前カウンセリングに基づき自己の判断と同意のもとで施術を受けることとします。",
      "第5条【施術中の違和感と中断申告】施術中に頭皮の熱感・かゆみ・痛みなど少しでも異常やご気分の変化を感じられた際は、遠慮なくスタッフにお知らせください。速やかに薬剤の水洗・冷却・施術中断等の処置を行います。",
      "第6条【貴重品・お召し物の管理】薬剤の飛散防止に万全の配慮をしておりますが、万が一の付着を防ぐため貴金属類はお外しいただき、貴重品はお手元または専用ロッカーにて自己管理をお願いいたします。",
      "第7条【技術保証・無料お直し制度（10日間）】万が一仕上がりにご不都合（カラーの色むら、パーマの落ち、カットライン等）が生じた場合は、施術日より10日以内にご連絡いただくことで無料にてお直し施術を承ります。",
      "第8条【個人情報の適正管理】ご記入いただいた氏名、連絡先、同意内容は安全な施術履歴の管理のみに使用し、法令に基づく場合を除き第三者に提供することはございません。"
    ],
    agreeCheckbox: "上記すべての施術同意事項および注意事項を確認し、十分理解した上で施術に同意いたします",
    signatureTitle: "お客様 電子ご署名 (サイン)",
    signaturePrompt: "枠内を指またはタッチペン等でなぞってご署名ください",
    clearSignature: "書き直す",
    saveConsentBtn: "同意して電子署名を保存する",
    consentSavedSuccess: "施術同意書が正常に保存・記録されました",
    savedRecordsTab: "保存済み同意書一覧",
    newConsentTab: "新規同意書作成",
    noRecordsYet: "保存された同意書はありません",
    searchRecordPlaceholder: "お客様氏名で検索...",
    signedAt: "ご署名日時",

    // 従業員マニュアル
    staffBanner: "Hair Studio 10 従業員マニュアル（スタッフ専用ポータル）",
    staffLoginTitle: "スタッフ認証",
    staffLoginDesc: "薬剤調合レシピ・技術工程マニュアルの閲覧には暗証番号が必要です。",
    staffPassPlaceholder: "暗証番号を入力 (デモ: 1234)",
    staffLoginBtn: "認証してマニュアルを開く",
    staffInvalidPass: "暗証番号が正しくありません (デモ番号: 1234)",
    staffLogout: "ログアウト",
    recipeTitle: "カラー薬剤配合レシピ＆技術工程",
    recipeBaseLevel: "対象ベース明度",
    recipeFinishLevel: "仕上がり目標",
    recipeFormula: "1剤配合比率",
    recipeOx: "オキシ2剤選定",
    recipeRatio: "混合比率",
    recipeTimer: "自然放置時間",
    recipeTip: "技術者向け施術ポイント",
    timerSection: "サロン放置タイマー",
    startTimer: "スタート",
    pauseTimer: "一時停止",
    resetTimer: "リセット",
    timerFinished: "放置時間が終了しました！テスト毛をご確認ください。"
  },
  en: {
    appName: "Hair Studio 10",
    navTabHairstyle: "1. Hairstyle AI",
    navTabKitsuke: "2. Kitsuke & Kimono AI",
    navTabTotalBeauty: "3. Hair & Makeup Total Beauty",
    navTabColor: "4. Hair Color AI",
    navTabPerm: "5. Perm AI Simulation",
    navTabStaff: "Staff Manual",
    navTabMenu: "Service Menu & Prices",
    navTabConsent: "Consent Form",
    staffBadge: "Staff Only",
    consultationButton: "Show to Stylist",
    settings: "Settings",
    settingsTitle: "Salon Configuration",
    salonNameLabel: "Salon Name",
    save: "Save",
    cancel: "Cancel",
    reset: "Restore Defaults",

    welcomeTitle: "AI Hairstyle Simulator",
    welcomeSubtitle: "Hair Studio 10 Exclusive Digital Hair Catalog",
    welcomeDescription: "AI visualizes the hair you've always dreamed of. Use your own photo to preview the latest hairstyles and colors directly on screen. Please enjoy exploring styles that suit you best during your visit!",
    startSimulationBtn: "Get Started (Start Simulation)",
    browseCatalogBtn: "Browse Trending Styles",

    stepGuideTitle: "Simple 4-Step Guide",
    stepGuideSubtitle: "Tap the tablet screen to discover your ideal salon look in seconds",
    step1Title: "STEP 1: Prepare Your Face Photo",
    step1Desc: "Select from your smartphone or snap a photo",
    step2Title: "STEP 2: Choose Desired Style & Color",
    step2Desc: "Pick your preferred length and shades",
    step3Title: "STEP 3: AI Simulation Completed!",
    step3Desc: "Instantly view your refreshed look",
    step4Title: "STEP 4: Consult with Stylist",
    step4Desc: "Show your favorite saved images to your stylist",

    customerDisclaimer: "Terms of Use: AI images are finishing visual previews. Actual results may vary depending on current hair history and texture. Uploaded photos are never stored on servers.",
    privacyBadge: "Privacy Protected: Photos are never saved",

    catalogTitle: "Trending Hairstyle & Color Catalog",
    catalogSubtitle: "Find flattering hairstyles tailored to your face shape and personal vibe",
    filterAll: "All",
    filterColor: "Radiant Color",
    filterCut: "Personal Cut",
    filterKitsuke: "Kimono & Kitsuke",
    filterMakeup: "Hair & Makeup",
    filterPerm: "Soft Perm",
    filterTreatment: "Hair Care",
    lengthAll: "All Lengths",
    lengthShort: "Short",
    lengthBob: "Bob",
    lengthMedium: "Medium",
    lengthLong: "Long",
    lengthMens: "Men's",
    tryColorSim: "Try Color Simulator",
    viewDetails: "View Details",
    recommendedFace: "Best Face Shapes",
    maintenanceLevel: "Recommended Visit Cycle",
    stylingAdvice: "Daily Styling Routine",
    customerBenefitsLabel: "Customer Benefits",
    addToEstimate: "Add to Estimate",
    addedToEstimate: "Added to Estimate",
    showToStylistBtn: "Save to Show Stylist",
    savedToStylist: "Saved to your consultation card!",

    simulatorTitle: "AI Hair Color Generative Try-On",
    simulatorSubtitle: "Experience salon signature colors in real-time on your own selfie or preset models",
    selectModel: "Select Model",
    uploadPhoto: "Upload Photo",
    takePhotoCamera: "Take Camera Photo",
    selectColorTone: "Select Color Tone",
    splitComparison: "Split Before / After",
    colorIntensity: "Color Vibrancy",
    hairGloss: "Gloss & Silkiness",
    resetTone: "Reset",
    simBenefitNote: "Delivers sheer, light-catching clarity while keeping hair conditioned and glossy.",

    counselingTitle: "Total Beauty & Hair Diagnosis AI",
    counselingSubtitle: "Personalized recommendations crafted for your facial harmony and lifestyle",
    faceShapeLabel: "Face Shape",
    hairLengthLabel: "Desired Length",
    hairDamageLabel: "Hair Condition",
    desiredVibeLabel: "Desired Impression",
    generateSuggestion: "Diagnose with AI",
    analyzingHair: "Analyzing flattering styles...",
    aiRecommendationTitle: "AI Stylist Recommendation",
    customerBenefitTitle: "Benefits You Will Experience",

    permTitle: "Perm & Texture Generative AI",
    permSubtitle: "Low-maintenance, bouncy waves and organic smoothness that recreate salon style at home",
    permBenefitHeader: "How It Makes Daily Life Easier",
    permIdealFor: "Ideal For",
    permFinishTexture: "Texture & Feel",
    permLasting: "Estimated Longevity",

    menuTitle: "Hair Studio 10 Service Menu & Prices",
    menuSubtitle: "Transparent pricing. Tap items to check real-time estimated time and price",
    menuNameHeader: "Service",
    menuDescHeader: "Benefits & Description",
    menuDurationHeader: "Est. Time",
    menuPriceHeader: "Price (Tax Inc.)",
    estimateCartTitle: "Live Service Estimate",
    noServicesSelected: "Tap any menu item on the left to calculate total cost and duration",
    totalEstimate: "Estimated Total",
    taxIncluded: "Tax Included",
    estTime: "Estimated Duration",
    firstTimeDiscount: "First-Time 10% Discount Applied",
    clearCart: "Clear",
    printEstimate: "Save / Print Estimate",

    consentTitle: "Hair Studio 10 Client Consultation & Consent",
    consentSubtitle: "To ensure a safe and pleasant visit, please verify allergy and hair history",
    custNameLabel: "Your Name",
    custNamePlaceholder: "Jane Doe",
    phoneLabel: "Phone Number",
    phonePlaceholder: "090-1234-5678",
    medicalScreeningTitle: "Safety & Allergy Screening",
    qDiamine: "Have you ever experienced itching, rash, or allergies from hair color?",
    qScalp: "Do you currently have scalp irritation, scratches, or sensitive skin?",
    qBleach: "Have you had bleach, perms, or chemical straightening within the past 6 months?",
    qInjury: "Do you have sensitive skin or alcohol sensitivity?",
    qPregnancy: "Are you currently pregnant or nursing?",
    yes: "Yes",
    no: "No",
    termsTitle: "Terms of Comfort & Safety",
    termsContent: [
      "1. We prioritize hair health and scalp safety with custom consultations and gentle protective care.",
      "2. Please inform us of any prior allergic responses so we can tailor the safest service plan.",
      "3. Previous chemical history may require customized processing to achieve optimal results.",
      "4. Please notify your stylist immediately if you feel any discomfort at any time."
    ],
    agreeCheckbox: "I have read and agree to the above safety notices",
    signatureTitle: "Client Signature",
    signaturePrompt: "Please sign in the box with your finger or stylus",
    clearSignature: "Clear",
    saveConsentBtn: "Save & Complete",
    consentSavedSuccess: "Consent agreement saved successfully",
    savedRecordsTab: "Saved Records",
    newConsentTab: "New Form",
    noRecordsYet: "No records yet",
    searchRecordPlaceholder: "Search by name...",
    signedAt: "Signed at",

    staffBanner: "Hair Studio 10 Staff Technical Manual (Staff Only)",
    staffLoginTitle: "Staff Authentication",
    staffLoginDesc: "Passcode required to view chemical recipes and salon operational manuals.",
    staffPassPlaceholder: "Enter Passcode (Demo: 1234)",
    staffLoginBtn: "Unlock Manual",
    staffInvalidPass: "Invalid passcode (Demo: 1234)",
    staffLogout: "Log Out",
    recipeTitle: "Color Formulation & Technical Process",
    recipeBaseLevel: "Target Base Level",
    recipeFinishLevel: "Target Finish",
    recipeFormula: "Tube 1 Formulation",
    recipeOx: "Developer (OX)",
    recipeRatio: "Mixing Ratio",
    recipeTimer: "Processing Time",
    recipeTip: "Master Stylist Tip",
    timerSection: "Salon Processing Timer",
    startTimer: "Start",
    pauseTimer: "Pause",
    resetTimer: "Reset",
    timerFinished: "Processing time is up! Please inspect hair strand."
  },
  zh: {
    appName: "Hair Studio 10",
    navTabHairstyle: "1. 发型AI生成",
    navTabKitsuke: "2. 和装和服AI风格",
    navTabTotalBeauty: "3. 整体美妆造型",
    navTabColor: "4. 染发AI生成",
    navTabPerm: "5. 烫发AI生成",
    navTabStaff: "6. 员工手册",
    navTabMenu: "价目表与预算",
    navTabConsent: "问诊与同意书",
    staffBadge: "员工专用",
    consultationButton: "向发型师展示",
    settings: "店铺设置",
    settingsTitle: "店铺信息设定",
    salonNameLabel: "沙龙名称",
    save: "保存",
    cancel: "取消",
    reset: "恢复默认",

    welcomeTitle: "AI 发型模拟器",
    welcomeSubtitle: "Hair Studio 10 专用 顾客自主数码发型目录",
    welcomeDescription: "AI让您的心中理想发型即刻呈现。您可以使用自己的照片，在平板上自由试戴最新潮流发型与发色。在等候时间里，尽情发现最适合您的专属发型吧！",
    startSimulationBtn: "开始体验（启动发型模拟）",
    browseCatalogBtn: "浏览精选发型",

    stepGuideTitle: "直观便捷 4步操作指南",
    stepGuideSubtitle: "只需轻触平板屏幕，数秒内发现心仪发型",
    step1Title: "STEP 1：准备面部照片",
    step1Desc: "从手机相册挑选，或现场直接拍摄",
    step2Title: "STEP 2：挑选心仪发型与发色",
    step2Desc: "挑选长度、发色与卷度",
    step3Title: "STEP 3：AI模拟生成完成！",
    step3Desc: "数秒即可预览焕然一新的发型效果",
    step4Title: "STEP 4：与发型师沟通",
    step4Desc: "将保存的心仪效果图展示给发型师",

    customerDisclaimer: "使用须知：AI生成图像为最终效果参考图。实际完成效果可能因当前发质与历史烫染记录有所不同。您上传的照片不会在服务器存储，敬请放心体验。",
    privacyBadge: "隐私保护：照片不作保留",

    catalogTitle: "最新潮流发型与色彩画册",
    catalogSubtitle: "结合脸型与个人气质，轻松找到最显气质的专属发型",
    filterAll: "全部",
    filterColor: "透明感发色",
    filterCut: "修颜定制剪发",
    filterKitsuke: "传统和装和服",
    filterMakeup: "整体美妆",
    filterPerm: "蓬松卷发",
    filterTreatment: "发质改善护理",
    lengthAll: "所有长度",
    lengthShort: "短发",
    lengthBob: "波波头",
    lengthMedium: "中长发",
    lengthLong: "长发",
    lengthMens: "男士发型",
    tryColorSim: "试戴染发模拟器",
    viewDetails: "查看发型详情",
    recommendedFace: "适宜脸型",
    maintenanceLevel: "建议到店周期",
    stylingAdvice: "日常打理方法",
    customerBenefitsLabel: "带给您的美丽改变",
    addToEstimate: "添加至预算",
    addedToEstimate: "已添加",
    showToStylistBtn: "收藏并向发型师展示",
    savedToStylist: "已保存至咨询卡！",

    simulatorTitle: "AI 染发色彩试戴模拟器",
    simulatorSubtitle: "使用本人照片或精选模特，实时感受通透潮流发色效果",
    selectModel: "选择模特",
    uploadPhoto: "上传照片",
    takePhotoCamera: "拍照上传",
    selectColorTone: "选择发色色调",
    splitComparison: "Before / After 分割对比",
    colorIntensity: "色彩显色度",
    hairGloss: "光泽与滋润质感",
    resetTone: "重置",
    simBenefitNote: "告别暗沉与发红发黄，呈现如日光照射般的纯净通透光泽。",

    counselingTitle: "整体美妆与发型AI诊断",
    counselingSubtitle: "依据脸型比例与个人期望，AI为您推荐量身定制的最佳造型",
    faceShapeLabel: "脸型特征",
    hairLengthLabel: "期望长度",
    hairDamageLabel: "当前发质状态",
    desiredVibeLabel: "想要的气质风格",
    generateSuggestion: "AI智能分析诊断",
    analyzingHair: "正在分析最适合您的发型...",
    aiRecommendationTitle: "AI发型顾问专属建议",
    customerBenefitTitle: "此款造型的专属优势",

    permTitle: "烫发生成AI・质感造型目录",
    permSubtitle: "洗发吹干即显柔顺卷度，告别繁琐晨间打理的低损烫发",
    permBenefitHeader: "让晨间打理更轻松的优势",
    permIdealFor: "推荐人群",
    permFinishTexture: "完成触感与质感",
    permLasting: "卷度持久度预估",

    menuTitle: "Hair Studio 10 服务项目与价格表",
    menuSubtitle: "清晰透明的收费标准，轻触即可查看服务内容与预估时间",
    menuNameHeader: "服务名称",
    menuDescHeader: "特色与效果",
    menuDurationHeader: "预估时间",
    menuPriceHeader: "价格 (含税)",
    estimateCartTitle: "本次服务预算模拟",
    noServicesSelected: "轻触左侧项目即可快速计算总金额与所需时间",
    totalEstimate: "预估合计金额",
    taxIncluded: "包含消费税",
    estTime: "预估所需时间",
    firstTimeDiscount: "首次到店尊享9折优惠",
    clearCart: "清空",
    printEstimate: "保存或打印预算清单",

    consentTitle: "Hair Studio 10 顾客健康咨询与确认书",
    consentSubtitle: "为保障您的头皮与健康安全，请确认以下问诊事项",
    custNameLabel: "顾客姓名",
    custNamePlaceholder: "张小丽",
    phoneLabel: "联系电话",
    phonePlaceholder: "138-0000-0000",
    medicalScreeningTitle: "安全与敏感筛查",
    qDiamine: "您过去染发时是否有过发痒、红肿或对对苯二胺过敏？",
    qScalp: "您当前头皮是否有刺痛、伤口或敏感不适？",
    qBleach: "过去6个月内是否有漂发、拉直或烫发记录？",
    qInjury: "您是否属于易敏感体质或对酒精过敏？",
    qPregnancy: "您目前是否怀孕或处于哺乳期？",
    yes: "是",
    no: "否",
    termsTitle: "温馨提示与确认",
    termsContent: [
      "1. 本沙龙始终将您的发质健康与舒适度放在首位，采用温和保护配方。",
      "2. 如有染发过敏史请提前告知，我们将为您制定温和安心的操作方案。",
      "3. 发丝过去的受损或多段历史色可能需要个性化调色以达到最佳光泽。",
      "4. 过程中如有任何不适，请随时向发型师反馈。"
    ],
    agreeCheckbox: "本人已阅读并确认以上安全注意事项",
    signatureTitle: "顾客电子签名",
    signaturePrompt: "请用手指或触控笔在框内签名",
    clearSignature: "重写",
    saveConsentBtn: "保存并确认",
    consentSavedSuccess: "问诊信息已成功记录",
    savedRecordsTab: "已存档案",
    newConsentTab: "新建问诊",
    noRecordsYet: "暂无记录",
    searchRecordPlaceholder: "按姓名搜索...",
    signedAt: "签署时间",

    staffBanner: "Hair Studio 10 员工技术手册（员工专享后台）",
    staffLoginTitle: "员工身份验证",
    staffLoginDesc: "查看药剂配方与技术规范手册需要输入密码。",
    staffPassPlaceholder: "输入密码 (演示密码: 1234)",
    staffLoginBtn: "解锁技术手册",
    staffInvalidPass: "密码错误 (演示密码: 1234)",
    staffLogout: "退出登录",
    recipeTitle: "染发药剂调配与技术工艺",
    recipeBaseLevel: "初始底色色度",
    recipeFinishLevel: "目标发色色度",
    recipeFormula: "1剂调配比例",
    recipeOx: "双氧水(OX)浓度",
    recipeRatio: "混合比例",
    recipeTimer: "自然停放时间",
    recipeTip: "技师操作重点提示",
    timerSection: "沙龙计时器",
    startTimer: "开始",
    pauseTimer: "暂停",
    resetTimer: "复位",
    timerFinished: "停放时间已到！请检查发丝反应。"
  },
  ko: {
    appName: "Hair Studio 10",
    navTabHairstyle: "1. 헤어스타일 AI 생성",
    navTabKitsuke: "2. 키츠케・와소 AI 스타일",
    navTabTotalBeauty: "3. 헤어메이크 토탈뷰티",
    navTabColor: "4. 염색 생성 AI",
    navTabPerm: "5. 펌 생성 AI",
    navTabStaff: "6. 직원 매뉴얼",
    navTabMenu: "시술 메뉴・견적",
    navTabConsent: "사전 문진・동의서",
    staffBadge: "스태프 전용",
    consultationButton: "디자이너에게 보여주기",
    settings: "매장 설정",
    settingsTitle: "살롱 정보 설정",
    salonNameLabel: "살롱 이름",
    save: "저장",
    cancel: "취소",
    reset: "기본값 복원",

    welcomeTitle: "AI 헤어스타일 시뮬레이터",
    welcomeSubtitle: "Hair Studio 10 전용 고객 셀프 디지털 헤어 카탈로그",
    welcomeDescription: "당신이 꿈꾸던 이상적인 스타일을 AI가 시각화해 드립니다. 본인의 사진으로 최신 유행 스타일과 컬러를 화면에서 직접 체험해 보세요. 대기 시간 동안 나에게 가장 잘 어울리는 스타일을 발견해 보세요!",
    startSimulationBtn: "시작하기 (시뮬레이션 시작)",
    browseCatalogBtn: "인기 스타일 카탈로그 보기",

    stepGuideTitle: "간편한 4단계 셀프 가이드",
    stepGuideSubtitle: "태블릿 터치 몇 번으로 이상적인 살롱 룩을 즉시 찾으실 수 있습니다",
    step1Title: "STEP 1: 얼굴 사진 준비하기",
    step1Desc: "스마트폰 사진 선택 또는 즉석 촬영",
    step2Title: "STEP 2: 원하는 스타일 & 컬러 선택",
    step2Desc: "길이와 컬러, 웨이브 선택",
    step3Title: "STEP 3: AI 시뮬레이션 완성!",
    step3Desc: "단 몇 초 만에 새로워진 스타일 확인",
    step4Title: "STEP 4: 디자이너와 상담하기",
    step4Desc: "마음에 드는 사진을 담당 스태프에게 보여주기",

    customerDisclaimer: "이용 안내: AI 이미지는 완성 예상 이미지입니다. 고객님의 현재 모발 상태 및 이전 시술 이력에 따라 실제 결과와 차이가 있을 수 있습니다. 업로드된 사진은 서버에 저장되지 않으므로 안심하고 이용하세요.",
    privacyBadge: "개인정보 보호: 사진은 저장되지 않습니다",

    catalogTitle: "트렌드 헤어스타일 & 컬러 컬렉션",
    catalogSubtitle: "얼굴형과 개인의 분위기에 가장 잘 어울리는 스타일을 선택해 보세요",
    filterAll: "전체",
    filterColor: "투명감 컬러",
    filterCut: "퍼스널 컷",
    filterKitsuke: "기모노・키츠케",
    filterMakeup: "헤어메이크업",
    filterPerm: "볼륨 펌",
    filterTreatment: "모발 케어",
    lengthAll: "모든 길이",
    lengthShort: "숏",
    lengthBob: "단발 / 보브",
    lengthMedium: "미디엄",
    lengthLong: "롱",
    lengthMens: "맨즈",
    tryColorSim: "컬러 피팅 시뮬레이터",
    viewDetails: "스타일 상세보기",
    recommendedFace: "추천 얼굴형",
    maintenanceLevel: "권장 방문 주기",
    stylingAdvice: "손쉬운 홈 스타일링법",
    customerBenefitsLabel: "고객님이 누릴 수 있는 장점",
    addToEstimate: "견적에 추가",
    addedToEstimate: "견적에 추가됨",
    showToStylistBtn: "디자이너에게 보여주기 저장",
    savedToStylist: "상담 카드에 저장되었습니다!",

    simulatorTitle: "AI 헤어 컬러 가상 피팅 시뮬레이터",
    simulatorSubtitle: "본인 사진이나 추천 모델로 살롱 시그니처 컬러를 실시간으로 체험해 보세요",
    selectModel: "모델 선택",
    uploadPhoto: "사진 업로드",
    takePhotoCamera: "카메라 촬영",
    selectColorTone: "컬러 톤 선택",
    splitComparison: "Before / After 분할 비교",
    colorIntensity: "발색 뉘앙스・강도",
    hairGloss: "윤기・촉촉함",
    resetTone: "초기화",
    simBenefitNote: "붉은기를 줄이고 은은한 투명감과 손끝에 느껴지는 부드러운 윤기를 선사합니다.",

    counselingTitle: "토탈뷰티 & 헤어 메이크업 AI 진단",
    counselingSubtitle: "얼굴형과 고민, 원하는 분위기에 꼭 맞는 맞춤형 스타일을 제안해 드립니다",
    faceShapeLabel: "얼굴형 타입",
    hairLengthLabel: "희망 모발 길이",
    hairDamageLabel: "현재 모발 손상도",
    desiredVibeLabel: "원하는 이미지 분위기",
    generateSuggestion: "AI 스타일 진단 시작",
    analyzingHair: "최적의 헤어스타일을 분석 중...",
    aiRecommendationTitle: "AI 스타일리스트 맞춤 추천",
    customerBenefitTitle: "이 스타일로 얻을 수 있는 장점",

    permTitle: "펌 생성 AI・텍스처 스타일 카탈로그",
    permSubtitle: "드라이만으로 살롱에서 막 나온 듯한 탄력과 자연스러운 웨이브를 완성",
    permBenefitHeader: "바쁜 아침이 여유로워지는 장점",
    permIdealFor: "이런 분께 추천합니다",
    permFinishTexture: "완성 시 질감과 촉감",
    permLasting: "컬 유지 기간 예상",

    menuTitle: "Hair Studio 10 시술 메뉴 및 가격표",
    menuSubtitle: "투명하고 정직한 가격. 메뉴를 터치해 예상 소요 시간과 금액을 확인해 보세요",
    menuNameHeader: "메뉴명",
    menuDescHeader: "특징 및 완성 효과",
    menuDurationHeader: "예상 시간",
    menuPriceHeader: "가격 (부가세 포함)",
    estimateCartTitle: "오늘의 예상 시술 견적",
    noServicesSelected: "왼쪽 메뉴를 선택하시면 총 금액과 시간이 즉시 계산됩니다",
    totalEstimate: "예상 총 금액",
    taxIncluded: "부가세 포함",
    estTime: "예상 소요 시간",
    firstTimeDiscount: "첫 방문 10% 할인 적용",
    clearCart: "초기화",
    printEstimate: "견적서 저장 및 출력",

    consentTitle: "Hair Studio 10 고객 상담 및 시술 동의서",
    consentSubtitle: "안전하고 만족스러운 시술을 위해 알레르기 및 두피 상태를 확인해 주세요",
    custNameLabel: "고객명",
    custNamePlaceholder: "김미소",
    phoneLabel: "연락처",
    phonePlaceholder: "010-1234-5678",
    medicalScreeningTitle: "안전 및 알레르기 확인",
    qDiamine: "과거 염색 시 가려움, 발진 등 디아민 알레르기를 경험하신 적이 있습니까?",
    qScalp: "현재 두피에 상처나 따가움, 민감한 부위가 있습니까?",
    qBleach: "최근 6개월 이내 탈색, 매직, 펌 시술 이력이 있습니까?",
    qInjury: "피부가 매우 민감하거나 알코올에 반응하는 편입니까?",
    qPregnancy: "현재 임신 중이거나 수유 중이십니까?",
    yes: "예",
    no: "아니오",
    termsTitle: "확인 및 안내 사항",
    termsContent: [
      "1. 살롱은 고객님의 모발과 두피 건강을 최우선으로 보호 처치를 진행합니다.",
      "2. 알레르기 이력이 있으신 경우 안전한 맞춤 레시피로 안내해 드립니다.",
      "3. 기존 탈색 및 염색 이력에 따라 당일 최적의 발색을 위해 조율될 수 있습니다.",
      "4. 시술 중 불편한 점이 있으시면 언제든지 담당 스태프에게 말씀해 주세요."
    ],
    agreeCheckbox: "위 내용을 충분히 확인하고 동의합니다",
    signatureTitle: "고객 전자 서명",
    signaturePrompt: "손가락 또는 터치펜으로 서명해 주세요",
    clearSignature: "지우기",
    saveConsentBtn: "동의 및 저장 완료",
    consentSavedSuccess: "동의서가 안전하게 저장되었습니다",
    savedRecordsTab: "저장된 차트 목록",
    newConsentTab: "새 문진표 작성",
    noRecordsYet: "저장된 기록이 없습니다",
    searchRecordPlaceholder: "이름으로 검색...",
    signedAt: "서명 일시",

    staffBanner: "Hair Studio 10 직원 전용 기술 매뉴얼",
    staffLoginTitle: "스태프 인증",
    staffLoginDesc: "약제 배합 레시피 및 시술 공정 매뉴얼 조회를 위해 비밀번호를 입력해 주세요.",
    staffPassPlaceholder: "비밀번호 입력 (데모: 1234)",
    staffLoginBtn: "매뉴얼 열기",
    staffInvalidPass: "비밀번호가 올바르지 않습니다 (데모: 1234)",
    staffLogout: "로그아웃",
    recipeTitle: "컬러 약제 조색 레시피 및 기술 공정",
    recipeBaseLevel: "베이스 명도",
    recipeFinishLevel: "목표 톤 레벨",
    recipeFormula: "1제 배합비",
    recipeOx: "산화제(OX)",
    recipeRatio: "혼합 비율",
    recipeTimer: "자연 방치 시간",
    recipeTip: "디자이너 실무 팁",
    timerSection: "살롱 방치 타이머",
    startTimer: "시작",
    pauseTimer: "일시정지",
    resetTimer: "초기화",
    timerFinished: "방치 시간이 완료되었습니다! 테스트 모발을 확인해 주세요."
  },
  fr: {
    appName: "Hair Studio 10",
    navTabHairstyle: "1. Coiffure IA",
    navTabKitsuke: "2. Kimono & Kitsuke IA",
    navTabTotalBeauty: "3. Total Beauty & Maquillage",
    navTabColor: "4. Coloration IA",
    navTabPerm: "5. Permanente IA",
    navTabStaff: "6. Manuel Équipe",
    navTabMenu: "Carte & Tarifs",
    navTabConsent: "Questionnaire & Accord",
    staffBadge: "Équipe Uniquement",
    consultationButton: "Montrer au Coiffeur",
    settings: "Paramètres",
    settingsTitle: "Configuration Salon",
    salonNameLabel: "Nom du Salon",
    save: "Enregistrer",
    cancel: "Annuler",
    reset: "Restaurer",

    welcomeTitle: "Simulateur de Coiffure IA",
    welcomeSubtitle: "Catalogue Digital Client Dédié Hair Studio 10",
    welcomeDescription: "L'IA visualise instantanément la coiffure de vos rêves. Utilisez votre propre photo pour essayer les styles et reflets les plus récents sur tablette. Profitez de votre temps d'attente pour trouver le look qui vous sublime !",
    startSimulationBtn: "Commencer (Lancer la simulation)",
    browseCatalogBtn: "Voir le catalogue des styles",

    stepGuideTitle: "Guide Facile en 4 Étapes",
    stepGuideSubtitle: "Touchez simplement l'écran de la tablette pour découvrir votre style idéal",
    step1Title: "ÉTAPE 1 : Préparez votre photo de visage",
    step1Desc: "Choisissez une photo sur votre smartphone ou prenez-en une",
    step2Title: "ÉTAPE 2 : Choisissez votre style & couleur",
    step2Desc: "Sélectionnez longueur, reflets et volume",
    step3Title: "ÉTAPE 3 : Simulation IA terminée !",
    step3Desc: "Admirez votre nouvelle allure en quelques secondes",
    step4Title: "ÉTAPE 4 : Échangez avec votre styliste",
    step4Desc: "Montrez votre sélection préférée à notre équipe",

    customerDisclaimer: "Conditions d'utilisation : Les images IA sont des prévisualisations de finition. Le résultat réel peut varier selon la nature de vos cheveux et votre historique capillaire. Vos photos ne sont pas conservées sur le serveur.",
    privacyBadge: "Confidentialité garantie : aucune photo stockée",

    catalogTitle: "Tendances Coupes & Couleurs",
    catalogSubtitle: "Des styles pensés pour sublimer la morphologie de votre visage",
    filterAll: "Tous",
    filterColor: "Couleur Transparente",
    filterCut: "Coupe Personnalisée",
    filterKitsuke: "Kimono & Kitsuke",
    filterMakeup: "Mise en Beauté",
    filterPerm: "Permanente Douce",
    filterTreatment: "Soin Réparateur",
    lengthAll: "Toutes longueurs",
    lengthShort: "Court",
    lengthBob: "Carré / Bob",
    lengthMedium: "Mi-long",
    lengthLong: "Long",
    lengthMens: "Hommes",
    tryColorSim: "Simulateur de Couleur",
    viewDetails: "Détails du Style",
    recommendedFace: "Formes de visage idéales",
    maintenanceLevel: "Fréquence d'entretien",
    stylingAdvice: "Conseils de coiffage quotidien",
    customerBenefitsLabel: "Bénéfices pour vous",
    addToEstimate: "Ajouter au devis",
    addedToEstimate: "Ajouté",
    showToStylistBtn: "Garder pour montrer au styliste",
    savedToStylist: "Enregistré dans votre fiche !",

    simulatorTitle: "Simulateur de Coloration Cheveux IA",
    simulatorSubtitle: "Visualisez les nuances salon sur votre propre visage ou sur nos modèles",
    selectModel: "Choisir un modèle",
    uploadPhoto: "Importer une photo",
    takePhotoCamera: "Prendre une photo",
    selectColorTone: "Sélectionner la nuance",
    splitComparison: "Mode Avant / Après",
    colorIntensity: "Intensité de la nuance",
    hairGloss: "Brillance & Hydratation",
    resetTone: "Réinitialiser",
    simBenefitNote: "Neutralise les reflets indésirables pour apporter transparence lumineuse et douceur soyeuse.",

    counselingTitle: "Diagnostic IA Total Beauty & Visagisme",
    counselingSubtitle: "Des recommandations personnalisées en harmonie avec vos traits",
    faceShapeLabel: "Forme du visage",
    hairLengthLabel: "Longueur souhaitée",
    hairDamageLabel: "Sensibilisation actuelle",
    desiredVibeLabel: "Style & ambiance recherchés",
    generateSuggestion: "Diagnostiquer avec l'IA",
    analyzingHair: "Recherche des meilleures harmonies...",
    aiRecommendationTitle: "Conseil Styliste IA",
    customerBenefitTitle: "Vos bénéfices concrets",

    permTitle: "Permanente & Texture Générative IA",
    permSubtitle: "Des boucles faciles à vivre au quotidien et un brushing instantané",
    permBenefitHeader: "Ce que cela change au quotidien",
    permIdealFor: "Recommandé pour",
    permFinishTexture: "Toucher & Texture",
    permLasting: "Durée estimée",

    menuTitle: "Carte des Prestations & Tarifs",
    menuSubtitle: "Transparence absolue. Touchez les prestations pour estimer le montant et la durée",
    menuNameHeader: "Prestation",
    menuDescHeader: "Bénéfices & Rendu",
    menuDurationHeader: "Durée estimée",
    menuPriceHeader: "Tarif TTC",
    estimateCartTitle: "Devis & Estimation en Direct",
    noServicesSelected: "Sélectionnez des soins à gauche pour calculer le temps et le tarif",
    totalEstimate: "Total estimé",
    taxIncluded: "TVA comprise",
    estTime: "Durée estimée",
    firstTimeDiscount: "Remise 10% première visite",
    clearCart: "Vider",
    printEstimate: "Enregistrer / Imprimer",

    consentTitle: "Hair Studio 10 Consultation & Fiche Santé",
    consentSubtitle: "Pour votre confort et votre sécurité, merci de vérifier ces quelques points",
    custNameLabel: "Nom & Prénom",
    custNamePlaceholder: "Camille Martin",
    phoneLabel: "Numéro de téléphone",
    phonePlaceholder: "06 12 34 56 78",
    medicalScreeningTitle: "Points de Sécurité & Allergies",
    qDiamine: "Avez-vous déjà eu des réactions ou allergies aux colorations ?",
    qScalp: "Avez-vous des lésions ou démangeaisons sur le cuir chevelu ?",
    qBleach: "Avez-vous fait une décoloration ou un défrisage ces 6 derniers mois ?",
    qInjury: "Avez-vous une peau particulièrement réactive à l'alcool ?",
    qPregnancy: "Êtes-vous actuellement enceinte ou allaitante ?",
    yes: "Oui",
    no: "Non",
    termsTitle: "Engagements de Sécurité",
    termsContent: [
      "1. Nous mettons un point d'honneur à préserver la fibre et le cuir chevelu avec des soins doux.",
      "2. Signalez-nous tout antécédent allergique afin d'adapter la formule.",
      "3. L'historique capillaire peut nécessiter un protocole sur-mesure pour un résultat optimal.",
      "4. Prévenez immédiatement l'équipe si vous ressentez une gêne quelconque."
    ],
    agreeCheckbox: "J'ai pris connaissance de ces informations et donne mon accord",
    signatureTitle: "Signature Client",
    signaturePrompt: "Signez dans le cadre avec le doigt ou un stylet",
    clearSignature: "Effacer",
    saveConsentBtn: "Valider & Enregistrer",
    consentSavedSuccess: "Fiche de consultation enregistrée",
    savedRecordsTab: "Historique",
    newConsentTab: "Nouveau formulaire",
    noRecordsYet: "Aucune fiche enregistrée",
    searchRecordPlaceholder: "Rechercher par nom...",
    signedAt: "Date & Heure",

    staffBanner: "Hair Studio 10 Manuel Technique (Accès Réservé)",
    staffLoginTitle: "Authentification Équipe",
    staffLoginDesc: "Code requis pour consulter les dosages chimiques et fiches techniques.",
    staffPassPlaceholder: "Code secret (Démo: 1234)",
    staffLoginBtn: "Déverrouiller le manuel",
    staffInvalidPass: "Code incorrect (Démo: 1234)",
    staffLogout: "Déconnexion",
    recipeTitle: "Formulations Chimiques & Protocoles",
    recipeBaseLevel: "Hauteur de ton initiale",
    recipeFinishLevel: "Objectif reflet",
    recipeFormula: "Formule Tube 1",
    recipeOx: "Oxydant (2e composant)",
    recipeRatio: "Ratio de mélange",
    recipeTimer: "Temps de pause",
    recipeTip: "Conseil technique d'expert",
    timerSection: "Minuteur de Pose",
    startTimer: "Démarrer",
    pauseTimer: "Pause",
    resetTimer: "Réinitialiser",
    timerFinished: "Temps de pose écoulé ! Vérifiez la mèche test."
  }
};
