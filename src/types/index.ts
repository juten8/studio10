export type Language = 'ja' | 'en' | 'zh' | 'ko' | 'fr';

// Exact 6-item primary menu order as requested by user, plus utility tabs for menu calculator and consent form
export type TabType =
  | 'hairstyle'    // 1. ヘアスタイルAI生成
  | 'kitsuke'      // 2. 着付け、和装AIスタイル
  | 'totalbeauty'  // 3. ヘアメイクトータルビューティ
  | 'color'        // 4. 毛染め生成AI
  | 'perm'         // 5. パーマ生成AI
  | 'staff'        // 6. 従業員マニュアル（スタッフ専用）
  | 'menu'         // 料金表・お見積り
  | 'consent';     // 施術同意書・問診票

export interface KitsukeStyleItem {
  id: string;
  category: 'bridal' | 'ceremony' | 'formal' | 'dress-wedding' | 'dress-color';
  attireType?: 'dress' | 'kimono';
  silhouette?: string;
  name: Record<Language, string>;
  titleJp: string;
  image: string;
  secondaryImage?: string;
  desc: Record<Language, string>;
  // Customer-facing benefits (No hairdresser technical jargon)
  customerBenefits: Record<Language, string[]>;
  headwear: {
    wig: string;
    cover: string;
    ornaments: string;
  };
  accessories: string[];
  durationMin: number;
  priceYen: number;
  serviceId: string;
}

export interface HairStyle {
  id: string;
  title: Record<Language, string>;
  category: 'color' | 'cut' | 'perm' | 'treatment' | 'kitsuke' | 'makeup';
  length: 'short' | 'bob' | 'medium' | 'long' | 'mens';
  tag: Record<Language, string>;
  image: string;
  secondaryImage?: string;
  description: Record<Language, string>;
  toneColor: string; // hex representation for tone
  toneName: Record<Language, string>;
  faceMatch: Record<Language, string>;
  maintenanceLevel: Record<Language, string>;
  // Benefit-driven customer advice
  stylingAdvice: Record<Language, string>;
  stylingTip?: Record<Language, string>;
  customerBenefits?: Record<Language, string[]>;
  recommendedServiceIds: string[];
}

export interface MenuItem {
  id: string;
  category: 'cut' | 'color' | 'perm' | 'treatment' | 'spa' | 'kitsuke' | 'makeup';
  name: Record<Language, string>;
  desc: Record<Language, string>;
  customerBenefits?: Record<Language, string>;
  durationMin: number;
  priceYen: number;
  isPopular?: boolean;
}

export interface ConsentRecord {
  id: string;
  createdAt: string;
  customerName: string;
  furigana?: string;
  phone: string;
  ageGroup?: string;
  visitType?: string;
  hasDiamineAllergy: boolean;
  hasScalpSensitivity: boolean;
  hasRecentBleach: boolean;
  hasSkinInjury: boolean;
  isPregnantOrNursing: boolean;
  hasMedication?: boolean;
  patchTestAgreed?: boolean;
  additionalNotes: string;
  acceptedTerms: boolean;
  signatureDataUrl: string;
  verifiedByStaff: string;
}

export interface StylistConsultationItem {
  id: string;
  title: string;
  category: string;
  image: string;
  toneName?: string;
  toneColor?: string;
  notes?: string;
  addedAt: string;
}

export interface PermStyleItem {
  id: string;
  serviceId: string;
  name: Record<Language, string>;
  subtitle: string;
  tag: string;
  image: string;
  secondaryImage?: string;
  desc: Record<Language, string>;
  // Pure customer benefits (no pH, GMT, rod mm, heating curve jargon)
  customerBenefits: string[];
  idealFor: string;
  finishTexture: string;
  lastingPeriod: string;
  durationMin: number;
  priceYen: number;
  homeCare: string;
}

export interface ManualStep {
  stepNumber: number;
  stepTitle: string;
  procedure: string;
  durationOrRatio?: string;
  precautions: string;
}

export interface StaffAiManual {
  id: string;
  manualNumber: number;
  title: string;
  categoryTag: string;
  objective: string;
  targetVisual: string;
  targetCustomer: string;
  requiredTools: string[];
  formulationTable?: { label: string; value: string }[];
  steps: ManualStep[];
  troubleshootingTip: string;
  qualityStandard: string;
}

export interface StaffRecipe {
  id: string;
  title: string;
  category: string;
  targetBase: string;
  targetResult: string;
  formula: string;
  oxDeveloper: string;
  ratio: string;
  processingTime: string;
  applicationGuide: string;
  troubleshootingTip: string;
}

export interface SalonSettings {
  salonName: string;
  subtitle: string;
  phone: string;
  address: string;
  instagram: string;
  openHours: string;
}
