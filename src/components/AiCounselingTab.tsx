import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  BookmarkCheck,
  ShieldCheck,
  UserCheck,
  SlidersHorizontal,
  Zap,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  RotateCcw,
  Scissors,
  Palette,
  Heart,
  Clock,
  Check,
  FileText,
  Loader2,
} from 'lucide-react';
import { StepGuide } from './StepGuide';
import { Language, StylistConsultationItem } from '../types';
import { translations } from '../data/translations';
import { serviceMenuItems } from '../data/menuData';
import {
  FACE_SHAPE_OPTIONS,
  HAIR_LENGTH_OPTIONS,
  DAMAGE_LEVEL_OPTIONS,
  DESIRED_VIBE_OPTIONS,
  buildBoundDiagnosisPrompt,
  type FaceShapeId,
  type HairLengthId,
  type DamageLevelId,
  type DesiredVibeId,
  type AiDiagnosisResponse,
} from '../data/counselingMeta';
import { COUNSELING_STYLE_IMAGES } from '../data/counselingImages';

interface AiCounselingTabProps {
  currentLang: Language;
  onApplyStyle: (styleId: string) => void;
  onAddMultipleServices: (serviceIds: string[]) => void;
  salonName: string;
  onSaveToConsultation?: (item: StylistConsultationItem) => void;
  savedConsultationIds?: string[];
}

export const AiCounselingTab: React.FC<AiCounselingTabProps> = ({
  currentLang,
  onAddMultipleServices,
  salonName,
  onSaveToConsultation,
  savedConsultationIds = [],
}) => {
  const t = translations[currentLang];

  // 4 Questionnaire Selections
  const [faceShape, setFaceShape] = useState<FaceShapeId>('oval');
  const [hairLength, setHairLength] = useState<HairLengthId>('medium');
  const [damageLevel, setDamageLevel] = useState<DamageLevelId>('mild');
  const [desiredVibe, setDesiredVibe] = useState<DesiredVibeId>('natural');

  // Real AI Diagnosis State
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<AiDiagnosisResponse | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [diagnosedSignature, setDiagnosedSignature] = useState<string>('');
  const [showPromptDetails, setShowPromptDetails] = useState<boolean>(false);
  const [justSaved, setJustSaved] = useState<boolean>(false);
  const [justAddedServices, setJustAddedServices] = useState<boolean>(false);

  const questionnaireRef = useRef<HTMLDivElement | null>(null);
  const optionsRef = useRef<HTMLDivElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const hasAutoDiagnosedRef = useRef<boolean>(false);

  // Build exact bound prompt + style profile from the 4 current selections
  const boundBundle = useMemo(
    () =>
      buildBoundDiagnosisPrompt({
        faceShape,
        hairLength,
        damageLevel,
        desiredVibe,
        salonName,
        language: currentLang,
      }),
    [faceShape, hairLength, damageLevel, desiredVibe, salonName, currentLang]
  );

  const { profile, faceOption, lengthOption, damageOption, vibeOption, prompt: boundPrompt } = boundBundle;
  const matchedImage = COUNSELING_STYLE_IMAGES[profile.key];
  const currentSignature = `${faceShape}|${hairLength}|${damageLevel}|${desiredVibe}|${currentLang}`;
  const isResultMatchingCurrent = Boolean(aiResult) && diagnosedSignature === currentSignature;

  // Recommended services matched to this exact hairstyle (e.g., c2 for men, c1 for women)
  const matchedServices = useMemo(
    () =>
      profile.recommendedServiceIds
        .map((id) => serviceMenuItems.find((item) => item.id === id))
        .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    [profile.recommendedServiceIds]
  );

  const runAiDiagnosis = useCallback(
    async (
      selections: {
        faceShape: FaceShapeId;
        hairLength: HairLengthId;
        damageLevel: DamageLevelId;
        desiredVibe: DesiredVibeId;
      },
      shouldScroll = false
    ) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const sig = `${selections.faceShape}|${selections.hairLength}|${selections.damageLevel}|${selections.desiredVibe}|${currentLang}`;
      setIsAnalyzing(true);
      setAiError(null);

      if (shouldScroll && window.innerWidth < 1024 && resultRef.current) {
        resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      try {
        const response = await fetch('/api/counseling/diagnose', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            ...selections,
            language: currentLang,
            salonName,
          }),
        });

        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(
            typeof data.error === 'string' && data.error.trim()
              ? data.error
              : 'AI診断の取得に失敗しました。もう一度お試しください。'
          );
        }

        setAiResult(data as AiDiagnosisResponse);
        setDiagnosedSignature(sig);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : 'AI診断中にエラーが発生しました。もう一度お試しください。';
        setAiError(message);
      } finally {
        if (abortControllerRef.current === controller) {
          setIsAnalyzing(false);
        }
      }
    },
    [currentLang, salonName]
  );

  // Automatically produce the first real AI diagnosis on mount so customers immediately see a real AI output
  useEffect(() => {
    if (hasAutoDiagnosedRef.current) return;
    hasAutoDiagnosedRef.current = true;
    void runAiDiagnosis({ faceShape, hairLength, damageLevel, desiredVibe }, false);

    return () => {
      abortControllerRef.current?.abort();
    };
  }, [runAiDiagnosis, faceShape, hairLength, damageLevel, desiredVibe]);

  const handleDiagnoseClick = () => {
    void runAiDiagnosis({ faceShape, hairLength, damageLevel, desiredVibe }, true);
  };

  const consultationId = `counseling-${profile.key}-${faceShape}-${damageLevel}`;
  const isSaved = savedConsultationIds.includes(consultationId);

  const handleSaveToStylist = () => {
    if (!onSaveToConsultation) return;
    const summaryText =
      isResultMatchingCurrent && aiResult?.stylistMemo
        ? aiResult.stylistMemo
        : `${faceOption.shortLabel} / ${lengthOption.shortLabel} / ${damageOption.shortLabel} / ${vibeOption.shortLabel}`;

    onSaveToConsultation({
      id: consultationId,
      title: `${profile.styleName}（${vibeOption.shortLabel}）`,
      category: 'makeup',
      image: matchedImage,
      toneName: profile.colorToneName,
      toneColor: profile.toneHex,
      notes: summaryText,
      addedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2000);
  };

  const handleAddServices = () => {
    onAddMultipleServices(profile.recommendedServiceIds);
    setJustAddedServices(true);
    setTimeout(() => setJustAddedServices(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-pink-950 via-slate-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-pink-900/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-black bg-pink-400 text-slate-950 tracking-wider">
              3. ヘアメイクトータルビューティAI
            </span>
            <span className="text-xs text-pink-200 font-semibold">
              選択条件 × AIプロンプト完全連動診断
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            {salonName} トータルビューティAI診断
          </h2>

          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
            4つの質問を選ぶだけで、選択条件がAIプロンプトに直接ひも付き、選んだ髪型・長さ・雰囲気と完全に一致したヘアスタイル画像とAIパーソナル診断結果をご提案します。
          </p>
        </div>
      </div>

      {/* 4-Step Guide */}
      <StepGuide
        title="トータルビューティAI診断 かんたん4ステップガイド"
        subtitle="4つの質問にタップすると、選択内容に応じた専用プロンプトと一致スタイル画像が自動連携されます"
        badgeColorClass="pink"
        steps={[
          {
            stepNumber: 1,
            title: 'お顔型・お悩みを選ぶ',
            desc: '丸顔・面長・エラ張りなど、ご自身のお顔立ちをタップ選択',
            icon: <UserCheck className="w-5 h-5 text-pink-600" />,
            actionLabel: '質問1へ',
            onAction: () => questionnaireRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
          },
          {
            stepNumber: 2,
            title: '長さ・髪状態・印象を指定',
            desc: '選ぶたびに右側のスタイル画像と髪色・条件プロンプトが完全一致で切り替わります',
            icon: <SlidersHorizontal className="w-5 h-5 text-pink-600" />,
            actionLabel: '質問2〜4へ',
            onAction: () => optionsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
          },
          {
            stepNumber: 3,
            title: 'AIで似合わせ診断を実行',
            desc: '選んだ4条件をひも付けたプロンプトから、AIが専用の診断結果を生成します',
            icon: <Zap className="w-5 h-5 text-pink-600" />,
            actionLabel: 'AIで診断する',
            onAction: handleDiagnoseClick,
          },
          {
            stepNumber: 4,
            title: '一致スタイルをスタッフへ共有',
            desc: '一致画像とAI診断メモを相談リストに保存し、担当スタイリストへ見せるだけ',
            icon: <BookmarkCheck className="w-5 h-5 text-pink-600" />,
            actionLabel: '相談リストに保存',
            onAction: handleSaveToStylist,
          },
        ]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Easy 4-Item Questionnaire (7 cols) */}
        <div
          ref={questionnaireRef}
          className="lg:col-span-7 bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-sm space-y-6"
        >
          <div className="border-b border-slate-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-pink-500" />
                <span>かんたん 4項目アンケート</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                選んだ条件はそのまま画像とAI診断プロンプトに自動でひも付きます
              </p>
            </div>
            <span className="text-xs font-bold text-pink-700 bg-pink-50 px-3 py-1 rounded-full border border-pink-200 self-start sm:self-auto">
              4 / 4 選択中
            </span>
          </div>

          {/* 1. Face Shape */}
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                1. {t.faceShapeLabel}
              </label>
              <span className="text-[11px] text-slate-500 font-medium">{faceOption.shortLabel}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {FACE_SHAPE_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFaceShape(item.id)}
                  className={`min-h-[48px] px-3 py-2.5 rounded-2xl text-xs font-bold text-center border transition cursor-pointer ${
                    faceShape === item.id
                      ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-sm ring-2 ring-amber-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-600 bg-amber-50/70 border border-amber-200/70 rounded-xl px-3.5 py-2 leading-relaxed">
              {faceOption.description}
            </p>
          </div>

          {/* 2. Hair Length */}
          <div ref={optionsRef} className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                2. {t.hairLengthLabel}
              </label>
              <span className="text-[11px] text-slate-500 font-medium">
                画像に必ず反映：{lengthOption.shortLabel}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {HAIR_LENGTH_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setHairLength(item.id)}
                  className={`min-h-[48px] px-3 py-2.5 rounded-2xl text-xs font-bold text-center border transition cursor-pointer ${
                    hairLength === item.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-sm ring-2 ring-slate-300'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 leading-relaxed">
              {lengthOption.description}
            </p>
          </div>

          {/* 3. Hair Condition */}
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                3. {t.hairDamageLabel}
              </label>
              <span className="text-[11px] text-slate-500 font-medium">{damageOption.shortLabel}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {DAMAGE_LEVEL_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDamageLevel(item.id)}
                  className={`min-h-[48px] px-3 py-2.5 rounded-2xl text-xs font-bold text-center border transition cursor-pointer ${
                    damageLevel === item.id
                      ? 'bg-pink-100 text-pink-950 border-pink-400 shadow-sm ring-2 ring-pink-100'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-600 bg-pink-50/60 border border-pink-200/70 rounded-xl px-3.5 py-2 leading-relaxed">
              {damageOption.description}
            </p>
          </div>

          {/* 4. Desired Vibe */}
          <div className="space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-700">
                4. {t.desiredVibeLabel}
              </label>
              <span className="text-[11px] text-slate-500 font-medium">
                画像に必ず反映：{vibeOption.shortLabel}
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {DESIRED_VIBE_OPTIONS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDesiredVibe(item.id)}
                  className={`min-h-[48px] px-3 py-2.5 rounded-2xl text-xs font-bold text-center border transition cursor-pointer ${
                    desiredVibe === item.id
                      ? 'bg-slate-900 text-amber-300 border-slate-900 shadow-sm ring-2 ring-amber-200'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 leading-relaxed">
              {vibeOption.description}
            </p>
          </div>

          {/* Linked Prompt Preview (Accordion) */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowPromptDetails((prev) => !prev)}
              className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-100/80 transition cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-pink-600 shrink-0" />
                <span className="text-xs font-extrabold text-slate-800">
                  AIに送信する条件プロンプトを確認（選択内容と自動連動）
                </span>
              </div>
              {showPromptDetails ? (
                <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
              )}
            </button>
            {showPromptDetails && (
              <div className="px-4 pb-4 pt-1 border-t border-slate-200 space-y-2">
                <div className="flex flex-wrap gap-1.5 text-[11px] font-bold">
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">
                    顔型: {faceOption.shortLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-900 text-white">
                    長さ: {lengthOption.shortLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-pink-100 text-pink-900">
                    状態: {damageOption.shortLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-950 border border-amber-300">
                    印象: {vibeOption.shortLabel}
                  </span>
                </div>
                <pre className="text-[11px] leading-relaxed text-slate-700 bg-white border border-slate-200 rounded-xl p-3 whitespace-pre-wrap font-sans max-h-56 overflow-y-auto">
                  {boundPrompt}
                </pre>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="button"
            onClick={handleDiagnoseClick}
            disabled={isAnalyzing}
            className={`w-full py-4 px-5 rounded-2xl font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg hover:shadow-xl transition cursor-pointer disabled:opacity-70 disabled:cursor-wait ${
              !isResultMatchingCurrent && !isAnalyzing
                ? 'bg-gradient-to-r from-pink-600 via-rose-600 to-amber-500 text-white ring-4 ring-pink-200/70'
                : 'bg-gradient-to-r from-slate-900 via-slate-800 to-pink-950 text-amber-300'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin text-amber-300" />
                <span>選択条件をAIで診断しています...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>
                  {!isResultMatchingCurrent && aiResult
                    ? '選んだ条件でAI診断を更新する'
                    : t.generateSuggestion}
                </span>
              </>
            )}
          </button>

          {!isResultMatchingCurrent && !isAnalyzing && aiResult && (
            <p className="text-center text-xs font-bold text-rose-700">
              ※ アンケート条件を変更しました。上のボタンを押すと最新条件のAI診断結果に切り替わります（画像はすでに一致しています）。
            </p>
          )}
        </div>

        {/* Right: Matched Hairstyle Photo + Real AI Diagnosis Result Card (5 cols) */}
        <div ref={resultRef} className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-b from-white to-pink-50/30 rounded-3xl border border-pink-200/90 p-5 sm:p-6 shadow-xl space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-pink-100">
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-5 h-5 text-pink-600 shrink-0" />
                <h3 className="font-extrabold text-base text-slate-900 truncate">
                  {t.aiRecommendationTitle}
                </h3>
              </div>
              {isResultMatchingCurrent && aiResult && (
                <span className="text-xs font-black bg-pink-100 text-pink-900 px-3 py-1 rounded-full shrink-0">
                  相性度 {aiResult.matchScore}%
                </span>
              )}
            </div>

            {/* Active 4-Condition Summary Strip */}
            <div className="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
              <div className="bg-amber-50 border border-amber-200 text-amber-950 rounded-xl px-2.5 py-1.5 truncate">
                顔型：{faceOption.shortLabel}
              </div>
              <div className="bg-slate-900 text-white rounded-xl px-2.5 py-1.5 truncate">
                長さ：{lengthOption.shortLabel}
              </div>
              <div className="bg-pink-50 border border-pink-200 text-pink-950 rounded-xl px-2.5 py-1.5 truncate">
                状態：{damageOption.shortLabel}
              </div>
              <div className="bg-white border border-slate-300 text-slate-900 rounded-xl px-2.5 py-1.5 truncate">
                印象：{vibeOption.shortLabel}
              </div>
            </div>

            {/* 100% Matched Hairstyle Preview Card */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                <img
                  key={profile.key}
                  src={matchedImage}
                  alt={`${profile.styleName}（${lengthOption.label}・${vibeOption.label}）`}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-2.5 left-2.5 bg-slate-950/85 backdrop-blur-md text-amber-300 text-[11px] font-black px-2.5 py-1 rounded-lg border border-white/15">
                  {profile.styleTag}
                </div>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                  <div className="bg-slate-950/85 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-lg border border-white/15 flex items-center gap-1.5 min-w-0">
                    <span
                      className="w-3 h-3 rounded-full border border-white/60 shrink-0"
                      style={{ backgroundColor: profile.toneHex }}
                    />
                    <span className="truncate">{profile.colorToneName}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>選択した「{lengthOption.shortLabel} × {vibeOption.shortLabel}」に完全一致</span>
                </div>
                <h4 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                  {isResultMatchingCurrent && aiResult?.styleTitle
                    ? aiResult.styleTitle
                    : profile.styleName}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {profile.silhouetteNote}／{profile.bangsType}
                </p>
              </div>
            </div>

            {/* Real AI Diagnosis Section */}
            {isAnalyzing && (
              <div className="bg-white rounded-2xl border border-pink-200 p-5 space-y-3 text-center">
                <div className="flex items-center justify-center gap-2 text-pink-700 font-bold text-sm">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>AIが4項目の条件を分析中...</span>
                </div>
                <p className="text-xs text-slate-500">
                  「{faceOption.shortLabel}・{lengthOption.shortLabel}・{damageOption.shortLabel}・{vibeOption.shortLabel}」に合わせた専用診断レポートを作成しています
                </p>
              </div>
            )}

            {!isAnalyzing && aiError && (
              <div className="bg-rose-50 rounded-2xl border border-rose-200 p-4 space-y-3">
                <div className="flex items-start gap-2.5 text-rose-900">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-extrabold">AI診断を取得できませんでした</p>
                    <p className="text-xs text-rose-800 leading-relaxed">{aiError}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleDiagnoseClick}
                  className="w-full py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>もう一度AI診断を実行する</span>
                </button>
              </div>
            )}

            {!isAnalyzing && !aiError && aiResult && (
              <div
                className={`space-y-3 transition-opacity ${
                  isResultMatchingCurrent ? 'opacity-100' : 'opacity-65'
                }`}
              >
                {!isResultMatchingCurrent && (
                  <div className="bg-amber-50 border border-amber-300 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-amber-950 font-bold">
                    <span>前回の診断を表示中</span>
                    <button
                      type="button"
                      onClick={handleDiagnoseClick}
                      className="px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 text-[11px] font-black cursor-pointer shrink-0"
                    >
                      最新条件でAI診断
                    </button>
                  </div>
                )}

                {/* AI Headline */}
                <div className="bg-slate-900 text-white rounded-2xl p-4 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-amber-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AIパーソナル診断コメント</span>
                  </div>
                  <p className="text-sm font-extrabold leading-snug">
                    {aiResult.headline}
                  </p>
                </div>

                {/* Detailed AI Advice Grid */}
                <div className="space-y-2.5">
                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-1">
                    <h5 className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-amber-600" />
                      <span>お顔型との似合わせ理由</span>
                    </h5>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {aiResult.faceShapeAdvice}
                    </p>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-1">
                    <h5 className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                      <Palette className="w-3.5 h-3.5 text-pink-600" />
                      <span>
                        {hairLength === 'mens'
                          ? '髪色＆身だしなみ・眉の調和'
                          : '髪色＆メイクのトータル調和'}
                      </span>
                    </h5>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {aiResult.colorAndMakeupAdvice}
                    </p>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-1">
                    <h5 className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 text-rose-500" />
                      <span>髪の状態に合わせたケア提案</span>
                    </h5>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {aiResult.hairCareAdvice}
                    </p>
                  </div>

                  <div className="bg-white p-3.5 rounded-2xl border border-slate-200 space-y-1">
                    <h5 className="text-xs font-extrabold text-slate-900 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      <span>毎朝かんたんスタイリング</span>
                    </h5>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {aiResult.morningStylingTip}
                    </p>
                  </div>
                </div>

                {/* AI Tailored Benefits */}
                {aiResult.benefits.length > 0 && (
                  <div className="space-y-2 bg-white p-4 rounded-2xl border border-slate-200 text-xs">
                    <h5 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5">
                      <Scissors className="w-3.5 h-3.5 text-pink-600" />
                      <span>このスタイルで実感できるメリット</span>
                    </h5>
                    <div className="space-y-1.5 text-slate-700 font-medium">
                      {aiResult.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-pink-500 mt-1.5 shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Stylist Sharing Memo */}
                {aiResult.stylistMemo && (
                  <div className="bg-amber-50/80 p-3.5 rounded-2xl border border-amber-200 text-xs space-y-1">
                    <p className="font-extrabold text-amber-950">
                      スタイリストへのオーダーメモ
                    </p>
                    <p className="text-amber-900 leading-relaxed">
                      「{aiResult.stylistMemo}」
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Matched Services Preview */}
            {matchedServices.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-3.5 space-y-2">
                <p className="text-[11px] font-extrabold text-slate-500 uppercase tracking-wider">
                  このスタイルにぴったりの施術メニュー
                </p>
                <div className="divide-y divide-slate-100">
                  {matchedServices.map((svc) => (
                    <div
                      key={svc.id}
                      className="py-1.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-bold text-slate-800 truncate">
                        {svc.name[currentLang] || svc.name.ja}
                      </span>
                      <span className="font-extrabold text-slate-900 shrink-0">
                        ¥{svc.priceYen.toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-2 pt-1">
              {onSaveToConsultation && (
                <button
                  type="button"
                  onClick={handleSaveToStylist}
                  className={`w-full py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition cursor-pointer border shadow-xs ${
                    justSaved || isSaved
                      ? 'bg-amber-400 text-slate-950 border-amber-500'
                      : 'bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300'
                  }`}
                >
                  <BookmarkCheck className="w-4 h-4 text-slate-950" />
                  <span>
                    {justSaved
                      ? '美容師に見せるリストに保存しました'
                      : isSaved
                      ? '美容師に見せるリストに保存済み'
                      : 'この一致画像と診断を相談リストに保存'}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={handleAddServices}
                className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition shadow-xs cursor-pointer"
              >
                <ArrowRight className="w-4 h-4 text-amber-400" />
                <span>
                  {justAddedServices
                    ? 'お見積り（施術同意書下部）に追加しました'
                    : 'このおすすめ施術をお見積りに追加'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Requirement 4 Disclaimer Banner */}
      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">{t.customerDisclaimer}</p>
      </div>
    </div>
  );
};
