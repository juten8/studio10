// Local static ES imports for all 7 Perm Models (Before) & Exact-Matched Perm Results (After)

import longBeforeImg from '../assets/images/counseling_long_natural_1797992146015.jpg';
import longDigitalAfterImg from '../assets/images/counseling_long_elegant_1797992142631.jpg';

import mediumBeforeImg from '../assets/images/counseling_medium_cool_1797992123333.jpg';
import mediumSteamAfterImg from '../assets/images/perm_medium_steam_1797993478016.jpg';

import bobBeforeImg from '../assets/images/catalog_bob_cut_1797992885178.jpg';
import bobCurlAfterImg from '../assets/images/catalog_bob_perm_1797992885444.jpg';

import shortBeforeImg from '../assets/images/counseling_short_natural_1797992118392.jpg';
import shortAiryAfterImg from '../assets/images/perm_short_airy_1797993480150.jpg';

import straightBeforeImg from '../assets/images/counseling_long_cute_1797992144858.jpg';
import straightLongAfterImg from '../assets/images/perm_straight_long_1797993478729.jpg';

import mensShadowBeforeImg from '../assets/images/counseling_mens_natural_1797992144335.jpg';
import mensShadowAfterImg from '../assets/images/perm_mens_shadow_1797993479754.jpg';

import mensWaveBeforeImg from '../assets/images/counseling_mens_cool_1797992143468.jpg';
import mensWaveAfterImg from '../assets/images/counseling_mens_cute_1797992144585.jpg';

export interface PermVisualPair {
  before: string;
  after: string;
}

export const PERM_STYLE_VISUALS: Record<string, PermVisualPair> = {
  'perm-digital-korean': {
    before: longBeforeImg,
    after: longDigitalAfterImg
  },
  'perm-cosme-nuance': {
    before: mediumBeforeImg,
    after: mediumSteamAfterImg
  },
  'perm-bob-curl': {
    before: bobBeforeImg,
    after: bobCurlAfterImg
  },
  'perm-short-airy': {
    before: shortBeforeImg,
    after: shortAiryAfterImg
  },
  'perm-acid-straight': {
    before: straightBeforeImg,
    after: straightLongAfterImg
  },
  'perm-mens-shadow': {
    before: mensShadowBeforeImg,
    after: mensShadowAfterImg
  },
  'perm-mens-wave': {
    before: mensWaveBeforeImg,
    after: mensWaveAfterImg
  }
};

export const PERM_MODEL_VISUALS: Record<string, { before: string; after: string }> = {
  // 元々のオリジナル・インターナショナルモデル（黒人モデル含む4名）
  'orig-pm1': {
    before: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80'
  },
  'orig-pm2': {
    before: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80'
  },
  'orig-pm3': {
    before: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80'
  },
  'orig-pm4': {
    before: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',
    after: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80'
  },

  // 日本サロン・レングス別モデル（7名）
  'model-long': PERM_STYLE_VISUALS['perm-digital-korean'],
  'model-medium': PERM_STYLE_VISUALS['perm-cosme-nuance'],
  'model-bob': PERM_STYLE_VISUALS['perm-bob-curl'],
  'model-short': PERM_STYLE_VISUALS['perm-short-airy'],
  'model-straight': PERM_STYLE_VISUALS['perm-acid-straight'],
  'model-mens-shadow': PERM_STYLE_VISUALS['perm-mens-shadow'],
  'model-mens-wave': PERM_STYLE_VISUALS['perm-mens-wave']
};
