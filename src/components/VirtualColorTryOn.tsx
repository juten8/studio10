import React, { useState, useRef, useMemo, useCallback, useEffect } from 'react';
import {
  Sparkles,
  Sliders,
  RefreshCw,
  Upload,
  Camera,
  Check,
  Eye,
  BookmarkCheck,
  ShieldCheck,
  UserCheck,
  Wand2,
  Loader2,
  AlertCircle,
  RotateCcw,
  FileText,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Palette
} from 'lucide-react';
import { Language, StylistConsultationItem } from '../types';
import { translations } from '../data/translations';
import {
  COLOR_SHADES_META,
  COLOR_MODELS_META,
  COLOR_FINISH_OPTIONS,
  buildColorBoundPrompt,
  type ColorGroupId,
  type ColorFinishId,
  type ColorShadeMeta,
  type ColorModelMeta,
  type ColorAiDiagnosisResponse
} from '../data/colorMeta';
import { COLOR_MODEL_IMAGES } from '../data/colorImages';

interface VirtualColorTryOnProps {
  currentLang: Language;
  initialStyleImage?: string;
  salonName?: string;
  onClose?: () => void;
  onSelectToneForEstimate?: (toneName: string) => void;
  onSaveToConsultation?: (item: StylistConsultationItem) => void;
  isSaved?: boolean;
}

export const VirtualColorTryOn: React.FC<VirtualColorTryOnProps> = ({
  currentLang,
  initialStyleImage,
  salonName = 'Hair Studio 10',
  onClose,
  onSelectToneForEstimate,
  onSaveToConsultation
}) => {
  const t = translations[currentLang];

  // Keep existing model1 as default; if initialStyleImage is passed from Catalog, preserve it as customPhotoUrl
  const [selectedModelId, setSelectedModelId] = useState<string>(COLOR_MODELS_META[0].id);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(() => {
    if (!initialStyleImage) return null;
    const matchedKey = Object.keys(COLOR_MODEL_IMAGES).find(
      (k) => COLOR_MODEL_IMAGES[k] === initialStyleImage
    );
    return matchedKey ? null : initialStyleImage;
  });

  useEffect(() => {
    if (!initialStyleImage) return;
    const matchedKey = Object.keys(COLOR_MODEL_IMAGES).find(
      (k) => COLOR_MODEL_IMAGES[k] === initialStyleImage
    );
    if (matchedKey) {
      setSelectedModelId(matchedKey);
      setCustomPhotoUrl(null);
    } else {
      setCustomPhotoUrl(initialStyleImage);
    }
  }, [initialStyleImage]);

  const [selectedShadeId, setSelectedShadeId] = useState<string>(COLOR_SHADES_META[0].id);
  const [intensity, setIntensity] = useState<number>(65);
  const [gloss, setGloss] = useState<number>(55);
  const [finishId, setFinishId] = useState<ColorFinishId>('glossy');
  const [listGroupFilter, setListGroupFilter] = useState<'all' | ColorGroupId>('all');
  const [splitPos, setSplitPos] = useState<number>(50);
  const [isComparing, setIsComparing] = useState<boolean>(true);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  // Real Gemini AI State
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<ColorAiDiagnosisResponse | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSignature, setAiSignature] = useState<string>('');
  const [showBoundPrompt, setShowBoundPrompt] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const simulatorTopRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const selectedModel: ColorModelMeta = useMemo(
    () => COLOR_MODELS_META.find((m) => m.id === selectedModelId) ?? COLOR_MODELS_META[0],
    [selectedModelId]
  );

  const selectedShade: ColorShadeMeta = useMemo(
    () => COLOR_SHADES_META.find((s) => s.id === selectedShadeId) ?? COLOR_SHADES_META[0],
    [selectedShadeId]
  );

  const isCustomPhoto = Boolean(customPhotoUrl);
  const activeModelImage = customPhotoUrl ?? COLOR_MODEL_IMAGES[selectedModel.id];

  const boundBundle = useMemo(
    () =>
      buildColorBoundPrompt({
        shadeId: selectedShade.id,
        modelId: selectedModel.id,
        isCustomPhoto,
        intensity,
        gloss,
        finishId,
        salonName,
        language: currentLang
      }),
    [selectedShade.id, selectedModel.id, isCustomPhoto, intensity, gloss, finishId, salonName, currentLang]
  );

  const currentSignature = `${selectedShade.id}|${isCustomPhoto ? 'custom' : selectedModel.id}|${intensity}|${gloss}|${finishId}|${currentLang}`;
  const isAiMatchingCurrent = Boolean(aiResult) && aiSignature === currentSignature;

  const filteredShades = useMemo(() => {
    if (listGroupFilter === 'all') return COLOR_SHADES_META;
    return COLOR_SHADES_META.filter((s) => s.group === listGroupFilter);
  }, [listGroupFilter]);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const runColorAiProposal = useCallback(
    async (
      params: {
        shadeId: string;
        modelId: string;
        isCustomPhoto: boolean;
        intensity: number;
        gloss: number;
        finishId: ColorFinishId;
      },
      shouldScroll = false
    ) => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsGeneratingAi(true);
      setAiError(null);

      if (shouldScroll) {
        setTimeout(() => {
          simulatorTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }

      try {
        const res = await fetch('/api/color/diagnose', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            shadeId: params.shadeId,
            modelId: params.modelId,
            isCustomPhoto: params.isCustomPhoto,
            intensity: params.intensity,
            gloss: params.gloss,
            finishId: params.finishId,
            salonName,
            language: currentLang
          }),
          signal: controller.signal
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(
            typeof data?.error === 'string'
              ? data.error
              : 'カラーAI提案の取得に失敗しました。もう一度お試しください。'
          );
        }

        const sig = `${params.shadeId}|${params.isCustomPhoto ? 'custom' : params.modelId}|${params.intensity}|${params.gloss}|${params.finishId}|${currentLang}`;
        setAiResult(data as ColorAiDiagnosisResponse);
        setAiSignature(sig);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setAiError(
          err instanceof Error
            ? err.message
            : 'AI通信中にエラーが発生しました。少し時間をおいてお試しください。'
        );
      } finally {
        if (abortControllerRef.current === controller) {
          setIsGeneratingAi(false);
        }
      }
    },
    [salonName, currentLang]
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCustomPhotoUrl(reader.result);
          setAiError(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSelectModel = (model: ColorModelMeta) => {
    setCustomPhotoUrl(null);
    setSelectedModelId(model.id);
    setAiError(null);
  };

  const handleReset = () => {
    setIntensity(65);
    setGloss(55);
    setFinishId('glossy');
    setSplitPos(50);
    setSelectedShadeId(COLOR_SHADES_META[0].id);
    setCustomPhotoUrl(null);
    setSelectedModelId(COLOR_MODELS_META[0].id);
    setAiError(null);
  };

  const handleSaveStylistMemo = (shade: ColorShadeMeta = selectedShade) => {
    if (!onSaveToConsultation) return;
    const isCurrentAi = isAiMatchingCurrent && aiResult && aiResult.shadeId === shade.id;
    const notes = isCurrentAi
      ? aiResult.stylistOrderMemo
      : `モデル: ${isCustomPhoto ? 'お客様写真' : selectedModel.label} / 発色: ${intensity}% / ツヤ: ${gloss}% / 質感: ${boundBundle.finish.label}`;

    onSaveToConsultation({
      id: `sim-${shade.id}-${Date.now().toString(36)}`,
      title: `${shade.name[currentLang]} 試着シミュレーション`,
      category: 'color',
      image: activeModelImage,
      toneName: shade.name[currentLang],
      toneColor: shade.color,
      notes,
      addedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-8 mb-8 animate-fade-in">
      {/* =========================================================================
          AI 毛染め・ヘアカラー試着シミュレーター（既存モデル保持＋追加6名＋プロンプト連動）
         ========================================================================= */}
      <div
        ref={simulatorTopRef}
        className="bg-white rounded-3xl border-2 border-amber-200/90 shadow-xl overflow-hidden p-5 sm:p-7 space-y-6"
      >
        {/* Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-500/10 text-amber-600">
                <Sparkles className="w-5 h-5" />
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                {t.simulatorTitle}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              選んだモデル・カラー・発色・ツヤ感をプロンプトにひも付け、表示画像とAI提案を必ず一致させます
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsComparing(!isComparing)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                isComparing
                  ? 'bg-amber-100 text-amber-950 border-amber-300 shadow-xs'
                  : 'bg-slate-100 text-slate-700 border-slate-300'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>{t.splitComparison}</span>
            </button>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.resetTone}</span>
            </button>

            {onClose && (
              <button
                onClick={onClose}
                className="text-slate-400 hover:text-slate-700 text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer"
              >
                閉じる
              </button>
            )}
          </div>
        </div>

        {/* Main Simulation Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Canvas + Expanded Model Selector */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative w-full aspect-[4/3] sm:h-[430px] sm:aspect-auto rounded-3xl overflow-hidden shadow-lg border border-slate-200 select-none bg-slate-950">
              {/* Base (Original Model Image) */}
              <img
                key={activeModelImage}
                src={activeModelImage}
                alt="Hair Model Original"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />

              {/* AI Colored Overlay (Simulated) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none transition-all duration-75"
                style={{
                  clipPath: isComparing ? `inset(0 0 0 ${splitPos}%)` : 'none'
                }}
              >
                <img
                  key={`${activeModelImage}-colored`}
                  src={activeModelImage}
                  alt="Hair Model Colored"
                  className="w-full h-full object-cover object-top"
                  style={{
                    filter: `contrast(${100 + gloss * 0.15}%) saturate(${100 + intensity * 0.22}%) brightness(${finishId === 'sheer' ? 1.04 : finishId === 'glossy' ? 1.02 : 0.99})`
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundColor: selectedShade.color,
                    opacity: (intensity / 100) * 0.56,
                    mixBlendMode: selectedShade.blend
                  }}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-transparent via-white/10 to-white/25 pointer-events-none"
                  style={{
                    opacity: (gloss / 100) * 0.45,
                    mixBlendMode: 'overlay'
                  }}
                />
              </div>

              {/* Split Slider Handle */}
              {isComparing && (
                <>
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20 pointer-events-none"
                    style={{ left: `${splitPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-slate-900 text-amber-400 border-2 border-white flex items-center justify-center text-xs font-black shadow-xl">
                      ⇄
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={splitPos}
                    onChange={(e) => setSplitPos(Number(e.target.value))}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    title="左右にドラッグしてBefore/Afterを比較"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-lg z-10 border border-white/20">
                    Before ({isCustomPhoto ? 'あなたのお写真' : selectedModel.shortLabel})
                  </span>
                  <span className="absolute top-3 right-3 bg-amber-400 text-slate-950 text-[11px] font-black px-2.5 py-1 rounded-lg z-10 border border-amber-500 shadow-md">
                    After (一致カラー試着)
                  </span>
                </>
              )}

              {/* Active Shade Pill */}
              <div className="absolute bottom-3 left-3 right-3 bg-slate-950/90 backdrop-blur-md rounded-2xl p-3 border border-white/20 flex items-center justify-between text-white z-20">
                <div className="flex items-center gap-3 truncate pr-2">
                  <span
                    className="w-5 h-5 rounded-full ring-2 ring-white/60 shrink-0"
                    style={{ backgroundColor: selectedShade.color }}
                  />
                  <div className="truncate">
                    <p className="text-xs sm:text-sm font-bold truncate">
                      {selectedShade.name[currentLang]}
                    </p>
                    <p className="text-[11px] text-amber-300 truncate">
                      {isCustomPhoto ? 'お客様のお写真' : selectedModel.label} • 発色 {intensity}% • ツヤ {gloss}%
                    </p>
                  </div>
                </div>

                {onSelectToneForEstimate && (
                  <button
                    onClick={() => onSelectToneForEstimate(selectedShade.name[currentLang])}
                    className="text-xs font-bold bg-amber-400 hover:bg-amber-300 text-slate-950 px-3 py-1.5 rounded-xl transition shrink-0 cursor-pointer"
                  >
                    {t.addToEstimate}
                  </button>
                )}
              </div>
            </div>

            {/* Model Selection Panel: 4 Existing Original Models Preserved + 6 Added Models */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-amber-600" />
                  {t.selectModel}（全{COLOR_MODELS_META.length}名＋写真撮影）
                </span>
                {isCustomPhoto && (
                  <button
                    onClick={() => setCustomPhotoUrl(null)}
                    className="text-[11px] font-bold text-amber-700 hover:underline cursor-pointer"
                  >
                    モデル写真に戻す
                  </button>
                )}
              </div>

              {/* Group 1: Existing 4 Models Kept Untouched */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold text-slate-600">
                  オリジナルモデル（既存 4名）
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {COLOR_MODELS_META.filter((m) => m.group === 'original').map((model) => {
                    const isActive = !isCustomPhoto && selectedModelId === model.id;
                    return (
                      <button
                        key={model.id}
                        onClick={() => handleSelectModel(model)}
                        className={`group rounded-xl overflow-hidden border-2 transition cursor-pointer bg-white ${
                          isActive
                            ? 'border-amber-500 ring-2 ring-amber-400/40 shadow-sm'
                            : 'border-slate-200 hover:border-amber-300'
                        }`}
                        title={model.label}
                      >
                        <div className="aspect-square overflow-hidden bg-slate-100">
                          <img
                            src={COLOR_MODEL_IMAGES[model.id]}
                            alt={model.label}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition"
                          />
                        </div>
                        <p
                          className={`text-[10px] font-bold px-1 py-1 text-center truncate ${
                            isActive ? 'bg-amber-400 text-slate-950' : 'text-slate-700'
                          }`}
                        >
                          {model.shortLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Group 2: Added Models (Black curly + 5 Salon length models) + Upload/Camera */}
              <div className="space-y-1.5 pt-2 border-t border-slate-200/80">
                <p className="text-[11px] font-bold text-slate-600">
                  追加モデル（カーリー・サロン別 6名）＋ ご自身の写真
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {COLOR_MODELS_META.filter((m) => m.group === 'salon').map((model) => {
                    const isActive = !isCustomPhoto && selectedModelId === model.id;
                    return (
                      <button
                        key={model.id}
                        onClick={() => handleSelectModel(model)}
                        className={`group rounded-xl overflow-hidden border-2 transition cursor-pointer bg-white ${
                          isActive
                            ? 'border-amber-500 ring-2 ring-amber-400/40 shadow-sm'
                            : 'border-slate-200 hover:border-amber-300'
                        }`}
                        title={model.label}
                      >
                        <div className="aspect-square overflow-hidden bg-slate-100">
                          <img
                            src={COLOR_MODEL_IMAGES[model.id]}
                            alt={model.label}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition"
                          />
                        </div>
                        <p
                          className={`text-[10px] font-bold px-1 py-1 text-center truncate ${
                            isActive ? 'bg-amber-400 text-slate-950' : 'text-slate-700'
                          }`}
                        >
                          {model.shortLabel}
                        </p>
                      </button>
                    );
                  })}

                  <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-xl bg-white hover:bg-slate-100 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center gap-1 p-2 text-slate-700 transition cursor-pointer"
                    title="スマホから写真を選ぶ"
                  >
                    <Upload className="w-4 h-4 text-amber-600" />
                    <span className="text-[10px] font-bold">写真を選ぶ</span>
                  </button>

                  <input
                    type="file"
                    ref={cameraInputRef}
                    accept="image/*"
                    capture="user"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <button
                    onClick={() => cameraInputRef.current?.click()}
                    className="rounded-xl bg-amber-400 hover:bg-amber-300 border-2 border-amber-500 flex flex-col items-center justify-center gap-1 p-2 text-slate-950 transition cursor-pointer shadow-xs"
                    title="カメラで撮影する"
                  >
                    <Camera className="w-4 h-4" />
                    <span className="text-[10px] font-extrabold">カメラ撮影</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Tone Palette, Sliders, Finish, Real Gemini AI & Bound Prompt */}
          <div className="lg:col-span-6 space-y-4">
            {/* Shades Palette */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-extrabold text-slate-800 tracking-wide">
                  {t.selectColorTone}（全{COLOR_SHADES_META.length}色）
                </label>
                <span className="text-[11px] text-amber-700 font-semibold">
                  透明感のあるカラーに仕上げます
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {COLOR_SHADES_META.map((shade) => {
                  const isSelected = selectedShadeId === shade.id;
                  return (
                    <button
                      key={shade.id}
                      onClick={() => {
                        setSelectedShadeId(shade.id);
                        setAiError(null);
                      }}
                      className={`flex items-center gap-2.5 p-2.5 rounded-2xl text-left border-2 transition cursor-pointer ${
                        isSelected
                          ? 'border-amber-500 bg-amber-50/80 shadow-sm'
                          : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className="w-7 h-7 rounded-xl shrink-0 shadow-xs border border-black/10 flex items-center justify-center text-white"
                        style={{ backgroundColor: shade.color }}
                      >
                        {isSelected && <Check className="w-4 h-4 stroke-[3]" />}
                      </span>
                      <span className="text-xs font-bold text-slate-900 truncate block">
                        {shade.name[currentLang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Adjustment Sliders & Finish */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
                <Sliders className="w-4 h-4 text-amber-600" />
                <span>発色・ツヤ・質感調整（プロンプト自動連動）</span>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-700 mb-1">
                  <span className="font-semibold">
                    {t.colorIntensity}：{boundBundle.intensityLabel}
                  </span>
                  <span className="font-black text-amber-700">{intensity}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-700 mb-1">
                  <span className="font-semibold">
                    {t.hairGloss}：{boundBundle.glossLabel}
                  </span>
                  <span className="font-black text-amber-700">{gloss}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={gloss}
                  onChange={(e) => setGloss(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <div className="pt-1">
                <p className="text-[11px] font-bold text-slate-600 mb-1.5">仕上がり質感の希望:</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {COLOR_FINISH_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setFinishId(opt.id)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-bold transition border cursor-pointer ${
                        finishId === opt.id
                          ? 'bg-amber-500 text-slate-950 border-amber-600 shadow-2xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Primary AI Proposal Button */}
            <button
              onClick={() =>
                runColorAiProposal({
                  shadeId: selectedShade.id,
                  modelId: selectedModel.id,
                  isCustomPhoto,
                  intensity,
                  gloss,
                  finishId
                })
              }
              disabled={isGeneratingAi}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 disabled:opacity-70 text-slate-950 font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {isGeneratingAi ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>AIがモデル＆カラーから提案を生成中...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>このモデル＆カラーでAI提案を生成</span>
                </>
              )}
            </button>

            {/* AI Error Banner */}
            {aiError && (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-start gap-2 text-xs text-rose-800">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <p className="font-medium leading-relaxed">{aiError}</p>
                </div>
                <button
                  onClick={() =>
                    runColorAiProposal({
                      shadeId: selectedShade.id,
                      modelId: selectedModel.id,
                      isCustomPhoto,
                      intensity,
                      gloss,
                      finishId
                    })
                  }
                  className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>再試行</span>
                </button>
              </div>
            )}

            {/* Real AI Result Card OR Benefit Preview */}
            {isGeneratingAi ? (
              <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 text-center space-y-2">
                <Loader2 className="w-6 h-6 text-amber-600 animate-spin mx-auto" />
                <p className="text-sm font-extrabold text-slate-900">
                  「{selectedShade.name[currentLang]}」のAIカラー提案を作成中
                </p>
                <p className="text-xs text-slate-600">
                  {isCustomPhoto ? 'お客様のお写真' : selectedModel.shortLabel}・発色{intensity}%・ツヤ{gloss}%・{boundBundle.finish.label}をプロンプトにひも付けています
                </p>
              </div>
            ) : isAiMatchingCurrent && aiResult ? (
              <div className="rounded-2xl bg-gradient-to-br from-amber-50/90 via-white to-slate-50 border-2 border-amber-300 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    AI提案・モデル＆カラー一致済み
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    {aiResult.modelLabel}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-black text-slate-900">{aiResult.shadeTitle}</h4>
                  {aiResult.headline && (
                    <p className="text-xs font-bold text-amber-800 mt-0.5">{aiResult.headline}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="bg-white rounded-xl p-2.5 border border-slate-200">
                    <p className="font-extrabold text-slate-900 mb-0.5">モデル＆カラー相性</p>
                    <p className="text-slate-600 leading-relaxed">{aiResult.modelAndColorMatch}</p>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-slate-200">
                    <p className="font-extrabold text-slate-900 mb-0.5">肌映え＆色落ちガイド</p>
                    <p className="text-slate-600 leading-relaxed">{aiResult.skinToneAndFadeGuide}</p>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-slate-200 sm:col-span-2">
                    <p className="font-extrabold text-slate-900 mb-0.5">ツヤと色持ちのケア方法</p>
                    <p className="text-slate-600 leading-relaxed">{aiResult.careAndGlossTip}</p>
                  </div>
                </div>

                {aiResult.benefits.length > 0 && (
                  <div className="space-y-1">
                    {aiResult.benefits.map((b, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-xs text-amber-950 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                )}

                {aiResult.stylistOrderMemo && (
                  <div className="bg-slate-900 text-white rounded-xl p-3 text-xs">
                    <p className="font-bold text-amber-300 mb-0.5">美容師に見せるオーダーメモ</p>
                    <p className="text-slate-100 leading-relaxed">{aiResult.stylistOrderMemo}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 bg-amber-50/70 border border-amber-200/80 rounded-2xl text-xs text-amber-950 leading-relaxed space-y-1">
                <p className="font-bold text-amber-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600" />
                  <span>透明感カラーで実感できるメリット</span>
                </p>
                <p className="font-medium text-slate-700">
                  {selectedShade.benefit} {selectedShade.skinToneMatch}。{selectedShade.fadingNote}。
                </p>
              </div>
            )}

            {/* Bound Prompt Accordion */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/70">
              <button
                onClick={() => setShowBoundPrompt((prev) => !prev)}
                className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-amber-600" />
                  選択条件・モデル・カラーとひも付いたAIプロンプトを確認
                </span>
                {showBoundPrompt ? (
                  <ChevronUp className="w-4 h-4 text-slate-500" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500" />
                )}
              </button>
              {showBoundPrompt && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-200 bg-white">
                  <pre className="text-[11px] leading-relaxed text-slate-700 whitespace-pre-wrap font-sans bg-slate-50 p-3 rounded-xl border border-slate-200/80 max-h-60 overflow-y-auto">
                    {boundBundle.prompt}
                  </pre>
                </div>
              )}
            </div>

            {onSaveToConsultation && (
              <button
                onClick={() => handleSaveStylistMemo(selectedShade)}
                className={`w-full py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-md transition cursor-pointer border ${
                  savedSuccess
                    ? 'bg-amber-400 text-slate-950 border-amber-500'
                    : 'bg-slate-900 hover:bg-slate-800 text-amber-400 border-slate-900'
                }`}
              >
                <BookmarkCheck className="w-4 h-4" />
                <span>
                  {savedSuccess
                    ? '★ 美容師に見せるリストに保存しました！'
                    : '★ このシミュレーション結果を美容師に見せるリストに保存'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* =========================================================================
          ヘアカラー一覧（全8色・選択中のモデル写真にリアルタイム連動表示）
         ========================================================================= */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-2 border-b border-slate-200">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <Palette className="w-6 h-6 text-amber-500" />
              <span>ヘアカラー一覧（全{COLOR_SHADES_META.length}色）</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              選択中の「{isCustomPhoto ? 'あなたのお写真' : selectedModel.label}」に各カラーを連動表示中。タップで試着とAIプロンプトへ即反映されます
            </p>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {([
              { id: 'all', label: 'すべて' },
              { id: 'beige', label: 'ベージュ・ブラウン' },
              { id: 'ash', label: 'アッシュ・寒色' },
              { id: 'warm', label: 'ピンク・暖色' },
              { id: 'hightone', label: 'ハイトーン' }
            ] as { id: 'all' | ColorGroupId; label: string }[]).map((g) => (
              <button
                key={g.id}
                onClick={() => setListGroupFilter(g.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition cursor-pointer ${
                  listGroupFilter === g.id
                    ? 'bg-slate-900 text-amber-300 shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredShades.map((shade) => {
            const isActive = selectedShadeId === shade.id;
            return (
              <article
                key={shade.id}
                onClick={() => {
                  setSelectedShadeId(shade.id);
                  setAiError(null);
                  setTimeout(() => {
                    simulatorTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 60);
                }}
                className={`group cursor-pointer bg-white rounded-3xl overflow-hidden border-2 transition-all duration-300 flex flex-col ${
                  isActive
                    ? 'border-amber-500 ring-2 ring-amber-300/60 shadow-xl'
                    : 'border-slate-200/80 hover:border-amber-400 shadow-sm hover:shadow-lg'
                }`}
              >
                {/* Live Tinted Preview of the EXACT Currently Selected Model */}
                <div className="relative h-56 overflow-hidden bg-slate-900">
                  <img
                    src={activeModelImage}
                    alt={`${selectedModel.label} ${shade.name[currentLang]}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    style={{
                      filter: `contrast(${100 + gloss * 0.14}%) saturate(${100 + intensity * 0.2}%)`
                    }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundColor: shade.color,
                      opacity: (intensity / 100) * 0.56,
                      mixBlendMode: shade.blend
                    }}
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-white/15 pointer-events-none"
                  />

                  <span className="absolute top-2.5 left-2.5 bg-white/95 text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-lg shadow">
                    {shade.groupLabel}
                  </span>

                  {isActive && (
                    <span className="absolute top-2.5 right-2.5 bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-lg shadow">
                      連動中
                    </span>
                  )}

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center gap-2 text-white">
                    <span
                      className="w-4 h-4 rounded-full border border-white/70 shrink-0"
                      style={{ backgroundColor: shade.color }}
                    />
                    <span className="text-xs font-extrabold truncate">
                      {shade.name[currentLang]}
                    </span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5 text-xs">
                    <p className="font-semibold text-slate-800 leading-relaxed line-clamp-2">
                      {shade.benefit}
                    </p>
                    <p className="text-[11px] text-amber-800 font-medium">
                      {shade.skinToneMatch}
                    </p>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedShadeId(shade.id);
                      runColorAiProposal(
                        {
                          shadeId: shade.id,
                          modelId: selectedModel.id,
                          isCustomPhoto,
                          intensity,
                          gloss,
                          finishId
                        },
                        true
                      );
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>反映＆AI提案を生成</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 flex items-center gap-2.5 text-xs text-slate-600">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <p className="leading-relaxed">{t.customerDisclaimer}</p>
      </div>
    </div>
  );
};
