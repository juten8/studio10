// All 4 original color simulator model photos kept intact + 6 added diverse/salon models
import salonShortImg from '../assets/images/counseling_short_cool_1797992117336.jpg';
import salonBobImg from '../assets/images/catalog_bob_color_1797992887874.jpg';
import salonMediumImg from '../assets/images/counseling_medium_natural_1797992120849.jpg';
import salonLongImg from '../assets/images/counseling_long_cool_1797992145773.jpg';
import salonMensImg from '../assets/images/counseling_mens_cool_1797992143468.jpg';

export const COLOR_MODEL_IMAGES: Record<string, string> = {
  // 今の既存モデル4名（変更せずそのまま保持）
  model1: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
  model2: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80',
  model3: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=80',
  model4: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80',

  // 追加モデル6名（ブラック・カーリーモデル＋サロンモデル5名）
  'orig-black': 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
  'salon-short': salonShortImg,
  'salon-bob': salonBobImg,
  'salon-medium': salonMediumImg,
  'salon-long': salonLongImg,
  'salon-mens': salonMensImg
};
