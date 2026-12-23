import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  buildBoundDiagnosisPrompt,
  DAMAGE_LEVEL_OPTIONS,
  DESIRED_VIBE_OPTIONS,
  FACE_SHAPE_OPTIONS,
  HAIR_LENGTH_OPTIONS,
  type DamageLevelId,
  type DesiredVibeId,
  type FaceShapeId,
  type HairLengthId,
} from './src/data/counselingMeta.ts';
import {
  buildCatalogBoundPrompt,
  CATALOG_CATEGORY_META,
  CATALOG_LENGTH_META,
  CATALOG_STYLE_SPECS,
  type CatalogCategoryFilterId,
  type CatalogLengthFilterId,
} from './src/data/catalogMeta.ts';
import {
  buildPermBoundPrompt,
  PERM_FINISH_OPTIONS,
  PERM_MODELS,
  PERM_STYLE_SPECS,
  type PermFinishId,
} from './src/data/permMeta.ts';
import {
  buildColorBoundPrompt,
  COLOR_FINISH_OPTIONS,
  COLOR_MODELS_META,
  COLOR_SHADES_META,
  type ColorFinishId,
} from './src/data/colorMeta.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

const VALID_FACE_SHAPES = new Set<string>(FACE_SHAPE_OPTIONS.map((o) => o.id));
const VALID_HAIR_LENGTHS = new Set<string>(HAIR_LENGTH_OPTIONS.map((o) => o.id));
const VALID_DAMAGE_LEVELS = new Set<string>(DAMAGE_LEVEL_OPTIONS.map((o) => o.id));
const VALID_DESIRED_VIBES = new Set<string>(DESIRED_VIBE_OPTIONS.map((o) => o.id));
const VALID_CATALOG_CATEGORIES = new Set<string>(CATALOG_CATEGORY_META.map((o) => o.id));
const VALID_CATALOG_LENGTHS = new Set<string>(CATALOG_LENGTH_META.map((o) => o.id));
const VALID_CATALOG_STYLE_IDS = new Set<string>(CATALOG_STYLE_SPECS.map((s) => s.id));
const VALID_PERM_IDS = new Set<string>(PERM_STYLE_SPECS.map((p) => p.id));
const VALID_PERM_MODEL_IDS = new Set<string>(PERM_MODELS.map((m) => m.id));
const VALID_PERM_FINISH_IDS = new Set<string>(PERM_FINISH_OPTIONS.map((f) => f.id));
const VALID_COLOR_SHADE_IDS = new Set<string>(COLOR_SHADES_META.map((s) => s.id));
const VALID_COLOR_MODEL_IDS = new Set<string>(COLOR_MODELS_META.map((m) => m.id));
const VALID_COLOR_FINISH_IDS = new Set<string>(COLOR_FINISH_OPTIONS.map((f) => f.id));
const VALID_LANGUAGES = new Set<string>(['ja', 'en', 'zh', 'ko', 'fr']);

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const DIAGNOSIS_SCHEMA = {
  type: 'object',
  properties: {
    styleTitle: {
      type: 'string',
      description: 'Must strictly match the exact hairstyle name provided in the prompt.',
    },
    matchScore: {
      type: 'integer',
      description: 'Compatibility score between 92 and 99.',
    },
    headline: {
      type: 'string',
      description: 'Short, warm, customer-friendly catchphrase describing why this exact hairstyle fits the 4 chosen conditions.',
    },
    faceShapeAdvice: {
      type: 'string',
      description: 'Concrete, easy-to-understand explanation of how this specific length, bangs, and silhouette flatter the chosen face shape.',
    },
    colorAndMakeupAdvice: {
      type: 'string',
      description: 'How the exact hair color shown in the photo harmonizes with makeup (or eyebrow grooming & clean skin care for men) and the chosen vibe.',
    },
    hairCareAdvice: {
      type: 'string',
      description: 'Practical, gentle, non-jargon care advice matched directly to the selected hair condition level.',
    },
    morningStylingTip: {
      type: 'string',
      description: 'Simple 2-3 step morning styling tip tailored to this exact hairstyle length and vibe.',
    },
    benefits: {
      type: 'array',
      items: { type: 'string' },
      description: 'Exactly 3 short customer-facing benefits tailored to all 4 selected questionnaire items.',
    },
    stylistMemo: {
      type: 'string',
      description: 'A friendly 1-2 sentence summary the customer can show directly to their stylist at the salon.',
    },
  },
  required: [
    'styleTitle',
    'matchScore',
    'headline',
    'faceShapeAdvice',
    'colorAndMakeupAdvice',
    'hairCareAdvice',
    'morningStylingTip',
    'benefits',
    'stylistMemo',
  ],
};

const CATALOG_DIAGNOSIS_SCHEMA = {
  type: 'object',
  properties: {
    styleTitle: {
      type: 'string',
      description: 'Must strictly match the exact hairstyle name provided in the prompt.',
    },
    headline: {
      type: 'string',
      description: 'Short, inspiring, customer-friendly catchphrase aligned strictly with the selected category, length, and image.',
    },
    matchReason: {
      type: 'string',
      description: 'Clear explanation of why this exact photo/style matches the selected category and length filter.',
    },
    silhouetteHighlight: {
      type: 'string',
      description: 'How the exact silhouette, bangs, and length shown in the image look flattering and balanced.',
    },
    colorToneGuide: {
      type: 'string',
      description: 'Description of the exact tone/color shown in the photo and how it enhances skin brightness or occasion atmosphere.',
    },
    morningStyling: {
      type: 'string',
      description: 'Simple, jargon-free daily styling or wearing comfort guide for this exact style.',
    },
    benefits: {
      type: 'array',
      items: { type: 'string' },
      description: 'Exactly 3 concise customer-facing benefits strictly matching the selected style.',
    },
    stylistOrderMemo: {
      type: 'string',
      description: 'A short 1-2 sentence order memo the customer can directly show to their stylist.',
    },
  },
  required: [
    'styleTitle',
    'headline',
    'matchReason',
    'silhouetteHighlight',
    'colorToneGuide',
    'morningStyling',
    'benefits',
    'stylistOrderMemo',
  ],
};

const PERM_DIAGNOSIS_SCHEMA = {
  type: 'object',
  properties: {
    styleTitle: {
      type: 'string',
      description: 'Must strictly match the exact perm hairstyle name provided in the prompt.',
    },
    headline: {
      type: 'string',
      description: 'Short, warm, customer-friendly catchphrase aligned strictly with the selected model, perm style, and slider values.',
    },
    modelAndStyleMatch: {
      type: 'string',
      description: 'Explanation of how the selected model/length pairs with this exact perm style photo.',
    },
    curlAndVolumeGuide: {
      type: 'string',
      description: 'How the chosen curl strength % and volume bounce % settings shape the final look shown in the simulator.',
    },
    morningStyling: {
      type: 'string',
      description: 'Simple, jargon-free morning styling steps matching the chosen finish texture and exact perm style.',
    },
    benefits: {
      type: 'array',
      items: { type: 'string' },
      description: 'Exactly 3 concise customer-facing benefits strictly matching the selected perm style.',
    },
    stylistOrderMemo: {
      type: 'string',
      description: 'Friendly 1-2 sentence order memo reflecting the exact perm style, curl strength, volume, and finish texture.',
    },
  },
  required: [
    'styleTitle',
    'headline',
    'modelAndStyleMatch',
    'curlAndVolumeGuide',
    'morningStyling',
    'benefits',
    'stylistOrderMemo',
  ],
};

const COLOR_DIAGNOSIS_SCHEMA = {
  type: 'object',
  properties: {
    shadeTitle: {
      type: 'string',
      description: 'Must strictly match the exact hair color shade name provided in the prompt.',
    },
    headline: {
      type: 'string',
      description: 'Short, warm, customer-friendly catchphrase matching the selected model, hair color, intensity %, and gloss %.',
    },
    modelAndColorMatch: {
      type: 'string',
      description: 'Concrete explanation of how this exact hair color complements the selected model hairstyle and length.',
    },
    skinToneAndFadeGuide: {
      type: 'string',
      description: 'Skin tone brightening harmony and how gracefully this exact color fades over time.',
    },
    careAndGlossTip: {
      type: 'string',
      description: 'Simple, jargon-free home care tip to keep this exact gloss % and color vibrancy lasting longer.',
    },
    benefits: {
      type: 'array',
      items: { type: 'string' },
      description: 'Exactly 3 concise customer-facing benefits strictly matching the selected color shade.',
    },
    stylistOrderMemo: {
      type: 'string',
      description: 'Friendly 1-2 sentence salon order memo summarizing the chosen color shade, intensity %, gloss %, and finish.',
    },
  },
  required: [
    'shadeTitle',
    'headline',
    'modelAndColorMatch',
    'skinToneAndFadeGuide',
    'careAndGlossTip',
    'benefits',
    'stylistOrderMemo',
  ],
};

function parseUpstreamError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  const lower = raw.toLowerCase();

  if (lower.includes('api_key_invalid') || lower.includes('permission_denied') || lower.includes('403')) {
    return {
      status: 403,
      message: 'AI診断のAPIキー設定を確認してください（Settings > Secrets パネルでキーを確認できます）。',
    };
  }
  if (lower.includes('resource_exhausted') || lower.includes('429')) {
    return {
      status: 429,
      message: 'ただいまAI診断のリクエストが混み合っています。少し待ってから再度お試しください。',
    };
  }
  if (lower.includes('not_found') || lower.includes('404')) {
    return {
      status: 502,
      message: 'AIモデルへの接続先が見つかりませんでした。時間をおいて再度お試しください。',
    };
  }
  return {
    status: 502,
    message: 'AI診断の生成中に通信エラーが発生しました。もう一度お試しください。',
  };
}

async function createStructuredWithRetry(
  prompt: string,
  systemInstruction: string,
  schema: Record<string, unknown>
) {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      return await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: systemInstruction,
        input: prompt,
        generation_config: { thinking_level: 'minimal' },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema,
        },
        store: false,
      });
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message.toLowerCase() : '';
      const isTransient = msg.includes('503') || msg.includes('500') || msg.includes('timeout') || msg.includes('fetch');
      if (!isTransient || attempt === 1) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/counseling/diagnose', async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'AI診断用APIキーが未設定です。Settings > Secrets パネルで GEMINI_API_KEY を設定してください。',
      });
      return;
    }

    const body = req.body ?? {};
    const faceShape = typeof body.faceShape === 'string' ? body.faceShape : '';
    const hairLength = typeof body.hairLength === 'string' ? body.hairLength : '';
    const damageLevel = typeof body.damageLevel === 'string' ? body.damageLevel : '';
    const desiredVibe = typeof body.desiredVibe === 'string' ? body.desiredVibe : '';
    const language = typeof body.language === 'string' && VALID_LANGUAGES.has(body.language) ? body.language : 'ja';
    const salonName = typeof body.salonName === 'string' ? body.salonName.slice(0, 80) : 'Hair Studio 10';

    if (
      !VALID_FACE_SHAPES.has(faceShape) ||
      !VALID_HAIR_LENGTHS.has(hairLength) ||
      !VALID_DAMAGE_LEVELS.has(damageLevel) ||
      !VALID_DESIRED_VIBES.has(desiredVibe)
    ) {
      res.status(400).json({ error: 'アンケートの選択項目が正しくありません。4項目すべてを選択してください。' });
      return;
    }

    const { prompt, profile } = buildBoundDiagnosisPrompt({
      faceShape: faceShape as FaceShapeId,
      hairLength: hairLength as HairLengthId,
      damageLevel: damageLevel as DamageLevelId,
      desiredVibe: desiredVibe as DesiredVibeId,
      salonName,
      language: language as 'ja' | 'en' | 'zh' | 'ko' | 'fr',
    });

    const systemInstruction =
      'You are an empathetic, refined Japanese hair salon AI stylist. Strictly obey the exact hairstyle name, length, bangs, silhouette, and hair color provided in the user prompt so the text diagnosis matches the displayed salon photo 100%. Never use technical hairdresser jargon such as developer ratios, processing minutes, pH, alkalinity, rod diameters, or cutting angles. Always return valid JSON matching the requested schema.';

    try {
      const interaction = await createStructuredWithRetry(prompt, systemInstruction, DIAGNOSIS_SCHEMA);
      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'AIから診断結果が返却されませんでした。もう一度お試しください。',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      const matchScoreRaw = Number(parsed.matchScore);
      const matchScore = Number.isFinite(matchScoreRaw)
        ? Math.min(99, Math.max(90, Math.round(matchScoreRaw)))
        : 97;

      const benefits = Array.isArray(parsed.benefits)
        ? parsed.benefits.filter((b: unknown): b is string => typeof b === 'string' && b.trim().length > 0).slice(0, 3)
        : [];

      res.json({
        styleTitle: language === 'ja' ? profile.styleName : (typeof parsed.styleTitle === 'string' && parsed.styleTitle.trim() ? parsed.styleTitle.trim() : profile.styleName),
        matchScore,
        headline: typeof parsed.headline === 'string' ? parsed.headline.trim() : '',
        faceShapeAdvice: typeof parsed.faceShapeAdvice === 'string' ? parsed.faceShapeAdvice.trim() : '',
        colorAndMakeupAdvice: typeof parsed.colorAndMakeupAdvice === 'string' ? parsed.colorAndMakeupAdvice.trim() : '',
        hairCareAdvice: typeof parsed.hairCareAdvice === 'string' ? parsed.hairCareAdvice.trim() : '',
        morningStylingTip: typeof parsed.morningStylingTip === 'string' ? parsed.morningStylingTip.trim() : '',
        benefits,
        stylistMemo: typeof parsed.stylistMemo === 'string' ? parsed.stylistMemo.trim() : '',
        boundPrompt: prompt,
        matchedStyleKey: profile.key,
        recommendedServiceIds: profile.recommendedServiceIds,
        generatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('[counseling/diagnose] Error:', err);
      const { status, message } = parseUpstreamError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/catalog/diagnose', async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'AIスタイル提案用APIキーが未設定です。Settings > Secrets パネルで GEMINI_API_KEY を設定してください。',
      });
      return;
    }

    const body = req.body ?? {};
    const category = typeof body.category === 'string' ? body.category : 'all';
    const length = typeof body.length === 'string' ? body.length : 'all';
    const styleId = typeof body.styleId === 'string' ? body.styleId : '';
    const language = typeof body.language === 'string' && VALID_LANGUAGES.has(body.language) ? body.language : 'ja';
    const salonName = typeof body.salonName === 'string' ? body.salonName.slice(0, 80) : 'Hair Studio 10';

    if (!VALID_CATALOG_CATEGORIES.has(category) || !VALID_CATALOG_LENGTHS.has(length)) {
      res.status(400).json({ error: 'カテゴリーまたは髪の長さの選択が正しくありません。' });
      return;
    }

    if (styleId && !VALID_CATALOG_STYLE_IDS.has(styleId)) {
      res.status(400).json({ error: '選択されたヘアスタイルが見つかりませんでした。' });
      return;
    }

    const { prompt, spec, categoryMeta, lengthMeta } = buildCatalogBoundPrompt({
      category: category as CatalogCategoryFilterId,
      length: length as CatalogLengthFilterId,
      styleId,
      salonName,
      language: language as 'ja' | 'en' | 'zh' | 'ko' | 'fr',
    });

    const systemInstruction =
      'You are an empathetic, refined Japanese hair salon AI style advisor. Strictly obey the exact hairstyle ID, style name, category, length, bangs, silhouette, and color tone specified in the user prompt so the generated guide matches the displayed catalog photo 100%. Never use technical hairdresser jargon such as developer ratios, processing minutes, pH, alkalinity, rod diameters, or cutting angles. Always return valid JSON matching the requested schema.';

    try {
      const interaction = await createStructuredWithRetry(
        prompt,
        systemInstruction,
        CATALOG_DIAGNOSIS_SCHEMA
      );
      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'AIからスタイル提案が返却されませんでした。もう一度お試しください。',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      const benefits = Array.isArray(parsed.benefits)
        ? parsed.benefits.filter((b: unknown): b is string => typeof b === 'string' && b.trim().length > 0).slice(0, 3)
        : [];

      res.json({
        styleId: spec.id,
        styleTitle: language === 'ja' ? spec.styleName : (typeof parsed.styleTitle === 'string' && parsed.styleTitle.trim() ? parsed.styleTitle.trim() : spec.styleName),
        categoryLabel: categoryMeta.label,
        lengthLabel: lengthMeta.label,
        headline: typeof parsed.headline === 'string' ? parsed.headline.trim() : '',
        matchReason: typeof parsed.matchReason === 'string' ? parsed.matchReason.trim() : '',
        silhouetteHighlight: typeof parsed.silhouetteHighlight === 'string' ? parsed.silhouetteHighlight.trim() : '',
        colorToneGuide: typeof parsed.colorToneGuide === 'string' ? parsed.colorToneGuide.trim() : '',
        morningStyling: typeof parsed.morningStyling === 'string' ? parsed.morningStyling.trim() : '',
        benefits,
        stylistOrderMemo: typeof parsed.stylistOrderMemo === 'string' ? parsed.stylistOrderMemo.trim() : '',
        boundPrompt: prompt,
        recommendedServiceIds: spec.recommendedServiceIds,
        generatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('[catalog/diagnose] Error:', err);
      const { status, message } = parseUpstreamError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/perm/diagnose', async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'パーマAI提案用APIキーが未設定です。Settings > Secrets パネルで GEMINI_API_KEY を設定してください。',
      });
      return;
    }

    const body = req.body ?? {};
    const permId = typeof body.permId === 'string' ? body.permId : '';
    const modelId = typeof body.modelId === 'string' ? body.modelId : '';
    const finishId = typeof body.finishId === 'string' ? body.finishId : 'glossy';
    const isCustomPhoto = Boolean(body.isCustomPhoto);
    const waveIntensity = Number(body.waveIntensity);
    const volumeBounce = Number(body.volumeBounce);
    const language = typeof body.language === 'string' && VALID_LANGUAGES.has(body.language) ? body.language : 'ja';
    const salonName = typeof body.salonName === 'string' ? body.salonName.slice(0, 80) : 'Hair Studio 10';

    if (!VALID_PERM_IDS.has(permId)) {
      res.status(400).json({ error: '選択されたパーマスタイルが見つかりませんでした。' });
      return;
    }
    if (!isCustomPhoto && !VALID_PERM_MODEL_IDS.has(modelId)) {
      res.status(400).json({ error: '選択されたモデルが見つかりませんでした。' });
      return;
    }
    if (!VALID_PERM_FINISH_IDS.has(finishId)) {
      res.status(400).json({ error: '仕上がり質感の選択が正しくありません。' });
      return;
    }

    const safeWave = Number.isFinite(waveIntensity) ? waveIntensity : 65;
    const safeVolume = Number.isFinite(volumeBounce) ? volumeBounce : 60;

    const { prompt, perm, model } = buildPermBoundPrompt({
      permId,
      modelId: isCustomPhoto ? '' : modelId,
      isCustomPhoto,
      waveIntensity: safeWave,
      volumeBounce: safeVolume,
      finishId: finishId as PermFinishId,
      salonName,
      language: language as 'ja' | 'en' | 'zh' | 'ko' | 'fr',
    });

    const systemInstruction =
      'You are an empathetic, refined Japanese hair salon AI perm advisor. Strictly obey the exact perm style ID, style name, length, gender, model, curl intensity %, volume %, and finish texture provided in the user prompt so the generated advice matches the displayed simulator photo 100%. Never use technical hairdresser jargon such as pH, alkalinity, GMT, rod diameters, heating temperatures, developer ratios, or processing minutes. Always return valid JSON matching the requested schema.';

    try {
      const interaction = await createStructuredWithRetry(
        prompt,
        systemInstruction,
        PERM_DIAGNOSIS_SCHEMA
      );
      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'AIからパーマ提案が返却されませんでした。もう一度お試しください。',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      const benefits = Array.isArray(parsed.benefits)
        ? parsed.benefits.filter((b: unknown): b is string => typeof b === 'string' && b.trim().length > 0).slice(0, 3)
        : [];

      res.json({
        permId: perm.id,
        modelId: isCustomPhoto ? 'custom' : model.id,
        styleTitle: language === 'ja' ? perm.name : (typeof parsed.styleTitle === 'string' && parsed.styleTitle.trim() ? parsed.styleTitle.trim() : perm.name),
        modelLabel: isCustomPhoto ? 'お客様のお写真' : model.label,
        headline: typeof parsed.headline === 'string' ? parsed.headline.trim() : '',
        modelAndStyleMatch: typeof parsed.modelAndStyleMatch === 'string' ? parsed.modelAndStyleMatch.trim() : '',
        curlAndVolumeGuide: typeof parsed.curlAndVolumeGuide === 'string' ? parsed.curlAndVolumeGuide.trim() : '',
        morningStyling: typeof parsed.morningStyling === 'string' ? parsed.morningStyling.trim() : '',
        benefits,
        stylistOrderMemo: typeof parsed.stylistOrderMemo === 'string' ? parsed.stylistOrderMemo.trim() : '',
        boundPrompt: prompt,
        serviceId: perm.serviceId,
        generatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('[perm/diagnose] Error:', err);
      const { status, message } = parseUpstreamError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/color/diagnose', async (req: Request, res: Response) => {
    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'カラーAI提案用APIキーが未設定です。Settings > Secrets パネルで GEMINI_API_KEY を設定してください。',
      });
      return;
    }

    const body = req.body ?? {};
    const shadeId = typeof body.shadeId === 'string' ? body.shadeId : '';
    const modelId = typeof body.modelId === 'string' ? body.modelId : '';
    const finishId = typeof body.finishId === 'string' ? body.finishId : 'glossy';
    const isCustomPhoto = Boolean(body.isCustomPhoto);
    const intensity = Number(body.intensity);
    const gloss = Number(body.gloss);
    const language = typeof body.language === 'string' && VALID_LANGUAGES.has(body.language) ? body.language : 'ja';
    const salonName = typeof body.salonName === 'string' ? body.salonName.slice(0, 80) : 'Hair Studio 10';

    if (!VALID_COLOR_SHADE_IDS.has(shadeId)) {
      res.status(400).json({ error: '選択されたカラーが見つかりませんでした。' });
      return;
    }
    if (!isCustomPhoto && !VALID_COLOR_MODEL_IDS.has(modelId)) {
      res.status(400).json({ error: '選択されたモデルが見つかりませんでした。' });
      return;
    }
    if (!VALID_COLOR_FINISH_IDS.has(finishId)) {
      res.status(400).json({ error: '仕上がり質感の選択が正しくありません。' });
      return;
    }

    const { prompt, shade, model } = buildColorBoundPrompt({
      shadeId,
      modelId: isCustomPhoto ? '' : modelId,
      isCustomPhoto,
      intensity: Number.isFinite(intensity) ? intensity : 65,
      gloss: Number.isFinite(gloss) ? gloss : 55,
      finishId: finishId as ColorFinishId,
      salonName,
      language: language as 'ja' | 'en' | 'zh' | 'ko' | 'fr',
    });

    const systemInstruction =
      'You are an empathetic, refined Japanese hair salon AI colorist. Strictly obey the exact hair color shade ID, shade name, model hairstyle/length/gender, intensity %, gloss %, and finish texture specified in the user prompt so the generated advice matches the displayed simulator photo 100%. Never use technical hairdresser jargon such as developer ratios, oxidant percentages, processing minutes, alkalinity, pH, or numeric level codes. Always return valid JSON matching the requested schema.';

    try {
      const interaction = await createStructuredWithRetry(
        prompt,
        systemInstruction,
        COLOR_DIAGNOSIS_SCHEMA
      );
      const rawText = interaction.output_text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'AIからカラー提案が返却されませんでした。もう一度お試しください。',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      const benefits = Array.isArray(parsed.benefits)
        ? parsed.benefits.filter((b: unknown): b is string => typeof b === 'string' && b.trim().length > 0).slice(0, 3)
        : [];

      res.json({
        shadeId: shade.id,
        modelId: isCustomPhoto ? 'custom' : model.id,
        shadeTitle: language === 'ja' ? shade.name.ja : (typeof parsed.shadeTitle === 'string' && parsed.shadeTitle.trim() ? parsed.shadeTitle.trim() : shade.name.ja),
        modelLabel: isCustomPhoto ? 'お客様のお写真' : model.label,
        headline: typeof parsed.headline === 'string' ? parsed.headline.trim() : '',
        modelAndColorMatch: typeof parsed.modelAndColorMatch === 'string' ? parsed.modelAndColorMatch.trim() : '',
        skinToneAndFadeGuide: typeof parsed.skinToneAndFadeGuide === 'string' ? parsed.skinToneAndFadeGuide.trim() : '',
        careAndGlossTip: typeof parsed.careAndGlossTip === 'string' ? parsed.careAndGlossTip.trim() : '',
        benefits,
        stylistOrderMemo: typeof parsed.stylistOrderMemo === 'string' ? parsed.stylistOrderMemo.trim() : '',
        boundPrompt: prompt,
        generatedAt: new Date().toISOString(),
      });
    } catch (err) {
      console.error('[color/diagnose] Error:', err);
      const { status, message } = parseUpstreamError(err);
      res.status(status).json({ error: message });
    }
  });

  if (isProd) {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get(/.*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Hair Studio 10 server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
