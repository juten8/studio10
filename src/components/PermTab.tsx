import React, { useState, useRef, useMemo, useCallback, useEffect } from 'react';
import {
  Sparkles,
  Check,
  Plus,
  Clock,
  CheckCircle2,
  BookmarkCheck,
  ShieldCheck,
  Smile,
  Zap,
  Waves,
  Sliders,
  Eye,
  Camera,
  Upload,
  RefreshCw,
  Wand2,
  Loader2,
  AlertCircle,
  RotateCcw,
  FileText,
  ChevronDown,
  ChevronUp,
  UserCheck
} from 'lucide-react';
import { Language, StylistConsultationItem } from '../types';
import { translations } from '../data/translations';
import { StepGuide } from './StepGuide';
import {
  PERM_MODELS,
  PERM_STYLE_SPECS,
  PERM_FINISH_OPTIONS,
  buildPermBoundPrompt,
  type PermFinishId,
  type PermLengthGroup,
  type PermStyleSpec,
  type PermModelSpec,
  type PermAiDiagnosisResponse
} from '../data/permMeta';
import { PERM_STYLE_VISUALS, PERM_MODEL_VISUALS } from '../data/permImages';

interface PermTabProps {
  currentLang: Language;
  onAddServiceToEstimate: (serviceId: string) => void;
  selectedServiceIds: string[];
  salonName: string;
  onSaveToConsultation: (item: StylistConsultationItem) => void;
  savedConsultationIds: string[];
}

export const PermTab: React.FC<PermTabProps> = ({
  currentLang,
  onAddServiceToEstimate,
  selectedServiceIds,
  salonName,
  onSaveToConsultation,
  savedConsultationIds
}) => {
  const t = translations[currentLang];

  // Synchronized Model + Perm State (always 100% matched by default)
  const [selectedPermId, setSelectedPermId] = useState<string>(PERM_STYLE_SPECS[0].id);
  const [selectedModelId, setSelectedModelId] = useState<string>(PERM_MODELS[0].id);
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);
  const [waveIntensity, setWaveIntensity] = useState<number>(65);
  const [volumeBounce, setVolumeBounce] = useState<number>(60);
  const [finishId, setFinishId] = useState<PermFinishId>('glossy');
  const [listLengthFilter, setListLengthFilter] = useState<'all' | PermLengthGroup>('all');

  // Comparison Slider State
  const [splitPos, setSplitPos] = useState<number>(50);
  const [isComparing, setIsComparing] = useState<boolean>(true);
  const [justSavedId, setJustSavedId] = useState<string | null>(null);

  // Real Gemini AI State
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [aiResult, setAiResult] = useState<PermAiDiagnosisResponse | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSignature, setAiSignature] = useState<string>('');
  const [showBoundPrompt, setShowBoundPrompt] = useState<boolean>(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const simulatorRef = useRef<HTMLDivElement>(null);
  const listSectionRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const selectedPerm: PermStyleSpec = useMemo(
    () => PERM_STYLE_SPECS.find((p) => p.id === selectedPermId) ?? PERM_STYLE_SPECS[0],
    [selectedPermId]
  );

  const selectedModel: PermModelSpec = useMemo(
    () => PERM_MODELS.find((m) => m.id === selectedModelId) ?? PERM_MODELS[0],
    [selectedModelId]
  );

  const isCustomPhoto = Boolean(customPhotoUrl);
  const permVisual = PERM_STYLE_VISUALS[selectedPerm.id];
  const modelVisual = PERM_MODEL_VISUALS[selectedModel.id];

  // Before = user uploaded photo OR matched preset model's Before portrait
  const beforeImageSrc = customPhotoUrl ?? modelVisual.before;
  // After = keep the exact selected original model photo (e.g., Black/international models) when keepSameModelForAfter is true; otherwise show matched salon perm result
  const afterImageSrc = !isCustomPhoto && selectedModel.keepSameModelForAfter
    ? modelVisual.after
    : permVisual.after;

  const boundBundle = useMemo(
    () =>
      buildPermBoundPrompt({
        permId: selectedPerm.id,
        modelId: selectedModel.id,
        isCustomPhoto,
        waveIntensity,
        volumeBounce,
        finishId,
        salonName,
        language: currentLang
      }),
    [selectedPerm.id, selectedModel.id, isCustomPhoto, waveIntensity, volumeBounce, finishId, salonName, currentLang]
  );

  const currentSignature = `${selectedPerm.id}|${isCustomPhoto ? 'custom' : selectedModel.id}|${waveIntensity}|${volumeBounce}|${finishId}|${currentLang}`;
  const isAiMatchingCurrent = Boolean(aiResult) && aiSignature === currentSignature;

  const filteredListStyles = useMemo(() => {
    if (listLengthFilter === 'all') return PERM_STYLE_SPECS;
    return PERM_STYLE_SPECS.filter((p) => p.lengthGroup === listLengthFilter);
  }, [listLengthFilter]);

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const runPermAiProposal = useCallback(
    async (
      params: {
        permId: string;
        modelId: string;
        isCustomPhoto: boolean;
        waveIntensity: number;
        volumeBounce: number;
        finishId: PermFinishId;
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
          simulatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      }

      try {
        const res = await fetch('/api/perm/diagnose', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            permId: params.permId,
            modelId: params.modelId,
            isCustomPhoto: params.isCustomPhoto,
            waveIntensity: params.waveIntensity,
            volumeBounce: params.volumeBounce,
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
              : 'パーマAI提案の取得に失敗しました。もう一度お試しください。'
          );
        }

        const sig = `${params.permId}|${params.isCustomPhoto ? 'custom' : params.modelId}|${params.waveIntensity}|${params.volumeBounce}|${params.finishId}|${currentLang}`;
        setAiResult(data as PermAiDiagnosisResponse);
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

  // Picking a preset model ALWAYS pairs its matching perm style (prevents gender/length mismatch!)
  const handleSelectModel = (model: PermModelSpec) => {
    setCustomPhotoUrl(null);
    setSelectedModelId(model.id);
    setSelectedPermId(model.pairedPermId);
    setAiError(null);
  };

  // Picking a perm style ALWAYS syncs its matching model (unless user uploaded their own photo)
  const handleSelectPermStyle = (perm: PermStyleSpec, scrollToSim = false) => {
    setSelectedPermId(perm.id);
    if (!customPhotoUrl) {
      setSelectedModelId(perm.pairedModelId);
    }
    setAiError(null);
    if (scrollToSim) {
      setTimeout(() => {
        simulatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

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

  const handleBookmark = (perm: PermStyleSpec = selectedPerm) => {
    const isCurrentAi = isAiMatchingCurrent && aiResult && aiResult.permId === perm.id;
    const notes = isCurrentAi
      ? aiResult.stylistOrderMemo
      : `モデル: ${isCustomPhoto ? 'お客様写真' : selectedModel.label} / カール: ${waveIntensity}% / ボリューム: ${volumeBounce}% / 質感: ${boundBundle.finish.label}`;

    onSaveToConsultation({
      id: perm.id,
      title: `${perm.name}（パーマAI試着）`,
      category: 'perm',
      image: perm.id === selectedPerm.id ? afterImageSrc : PERM_STYLE_VISUALS[perm.id].after,
      notes,
      addedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    setJustSavedId(perm.id);
    setTimeout(() => setJustSavedId(null), 2200);
  };

  const isSelectedInCart = selectedServiceIds.includes(selectedPerm.serviceId);
  const isSavedToConsultation = savedConsultationIds.includes(selectedPerm.id);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-teal-950 via-slate-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-teal-800/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-black bg-teal-400 text-slate-950 tracking-wider">
              5. パーマ生成AIシミュレーション
            </span>
            <span className="text-xs text-teal-300 font-semibold">
              選択モデル×スタイル×プロンプト完全一致
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            {salonName} パーマ生成AIシミュレーター
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            元々のインターナショナルモデル4名（黒人モデル・海外モデル含む）とスタイル別サロンモデル7名の計11名、またはご自身の写真から選んで、パーマ・カール強さ・質感をプロンプト連動で比較できます。
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-teal-400/30 text-teal-200">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>毎朝のコテ巻き時間がゼロに</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-teal-400/30 text-teal-200">
              <Smile className="w-4 h-4 text-emerald-400" />
              <span>雨の日でも広がらない</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-teal-400/30 text-teal-200">
              <Waves className="w-4 h-4 text-purple-400" />
              <span>全11名のモデル＆写真撮影対応</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Step Guide */}
      <StepGuide
        title="パーマAIシミュレーション かんたん4ステップガイド"
        subtitle="モデル・スタイル・カールの強さを選ぶだけで、画像とAIプロンプトが100%連動します"
        badgeColorClass="teal"
        steps={[
          {
            stepNumber: 1,
            title: 'モデルまたは写真を選ぶ',
            desc: '元々のモデル4名・サロンモデル7名の計11名、またはスマホ写真・カメラから準備',
            icon: <UserCheck className="w-5 h-5 text-teal-600" />,
            actionLabel: 'モデルを選ぶ',
            onAction: () => {
              simulatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          },
          {
            stepNumber: 2,
            title: 'パーマの種類を選ぶ',
            desc: 'デジタルパーマ・ボブ・ショート・艶ストレート・メンズ波巻きまで一覧から選択',
            icon: <Waves className="w-5 h-5 text-teal-600" />,
            actionLabel: '一覧を見る',
            onAction: () => {
              listSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          },
          {
            stepNumber: 3,
            title: 'カール・質感＆AI提案',
            desc: '強さと質感を調整し、選択条件にひも付いたAI診断ガイドとBefore/Afterを比較',
            icon: <Sliders className="w-5 h-5 text-teal-600" />,
            actionLabel: 'AI提案を生成',
            onAction: () => {
              runPermAiProposal(
                {
                  permId: selectedPerm.id,
                  modelId: selectedModel.id,
                  isCustomPhoto,
                  waveIntensity,
                  volumeBounce,
                  finishId
                },
                true
              );
            }
          },
          {
            stepNumber: 4,
            title: '仕上がりをスタッフへ提示',
            desc: '「このウェーブにしたい！」をオーダーメモ付きで相談リストに保存して提示',
            icon: <BookmarkCheck className="w-5 h-5 text-teal-600" />,
            actionLabel: '相談リストに保存',
            onAction: () => handleBookmark(selectedPerm)
          }
        ]}
      />

      {/* =========================================================================
          パーマ・カール リアルタイム試着シミュレーター（モデル×スタイル×プロンプト完全一致）
         ========================================================================= */}
      <div
        ref={simulatorRef}
        className="bg-white rounded-3xl p-5 sm:p-7 border-2 border-teal-200/90 shadow-xl space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-teal-50 text-teal-600">
                <Waves className="w-5 h-5" />
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                パーマ・カール リアルタイム試着シミュレーター
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              選んだモデル・パーマ種類・カール強さをプロンプトにひも付け、画像とAI提案を必ず一致させます
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsComparing(!isComparing)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                isComparing
                  ? 'bg-teal-100 text-teal-950 border-teal-300 shadow-xs'
                  : 'bg-slate-100 text-slate-700 border-slate-300'
              }`}
            >
              <Eye className="w-4 h-4" />
              <span>Before / After 分割比較</span>
            </button>

            <button
              onClick={() => {
                setWaveIntensity(65);
                setVolumeBounce(60);
                setFinishId('glossy');
                setSplitPos(50);
                setCustomPhotoUrl(null);
              }}
              className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 border border-slate-200 transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>初期化</span>
            </button>
          </div>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Interactive Before/After Preview + Expanded Model Selector */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative w-full aspect-[4/3] sm:h-[420px] sm:aspect-auto rounded-3xl overflow-hidden shadow-lg border border-slate-200 select-none bg-slate-950">
              {/* Before Layer (Matched model base or user's own photo) */}
              <img
                key={beforeImageSrc}
                src={beforeImageSrc}
                alt="Before パーマ前"
                className="absolute inset-0 w-full h-full object-cover object-top"
                style={
                  !isCustomPhoto && selectedModel.keepSameModelForAfter
                    ? { filter: 'saturate(85%) brightness(0.96)' }
                    : undefined
                }
              />

              {/* After Layer (Exact matched original model or selected perm style) */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none transition-all duration-75"
                style={{
                  clipPath: isComparing ? `inset(0 0 0 ${splitPos}%)` : 'none'
                }}
              >
                <img
                  key={afterImageSrc}
                  src={afterImageSrc}
                  alt={selectedPerm.name}
                  className="w-full h-full object-cover object-top"
                  style={{
                    filter: `contrast(${98 + volumeBounce * 0.16}%) saturate(${96 + waveIntensity * 0.2}%) brightness(${finishId === 'glossy' ? 1.04 : finishId === 'airy' ? 1.06 : 0.99})`
                  }}
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-teal-950/20 via-transparent to-white/15 pointer-events-none"
                  style={{ opacity: waveIntensity / 130 }}
                />
              </div>

              {/* Split Slider Handle */}
              {isComparing && (
                <>
                  <div
                    className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20 pointer-events-none"
                    style={{ left: `${splitPos}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-slate-900 text-teal-400 border-2 border-white flex items-center justify-center text-xs font-black shadow-xl">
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
                    title="ドラッグしてBefore/Afterを比較"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-lg z-10 border border-white/20">
                    Before ({isCustomPhoto ? 'あなたのお写真' : selectedModel.shortLabel})
                  </span>
                  <span className="absolute top-3 right-3 bg-teal-400 text-slate-950 text-[11px] font-black px-2.5 py-1 rounded-lg z-10 border border-teal-500 shadow-md">
                    After ({selectedPerm.lengthLabel}・一致画像)
                  </span>
                </>
              )}

              {/* Bottom Active Status Bar */}
              <div className="absolute bottom-3 left-3 right-3 bg-slate-950/90 backdrop-blur-md rounded-2xl p-3 border border-white/20 flex items-center justify-between text-white z-20">
                <div className="truncate pr-2">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="inline-flex items-center gap-0.5 bg-emerald-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded">
                      <Check className="w-2.5 h-2.5" />
                      画像一致
                    </span>
                    <span className="text-[11px] text-teal-200 font-semibold truncate">
                      {isCustomPhoto ? 'お客様のお写真' : selectedModel.label}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-white truncate">
                    {selectedPerm.name}
                  </p>
                </div>

                <button
                  onClick={() => onAddServiceToEstimate(selectedPerm.serviceId)}
                  className="text-xs font-bold bg-teal-400 hover:bg-teal-300 text-slate-950 px-3 py-1.5 rounded-xl transition shrink-0 cursor-pointer"
                >
                  {isSelectedInCart ? '見積済' : '見積に追加'}
                </button>
              </div>
            </div>

            {/* Expanded Model Selection Panel (4 Original Diverse Models + 7 Salon Models + Upload + Camera) */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
                  <UserCheck className="w-4 h-4 text-teal-600" />
                  モデル選択（全{PERM_MODELS.length}名・選ぶと写真とプロンプトが一致）
                </span>
                {isCustomPhoto && (
                  <button
                    onClick={() => setCustomPhotoUrl(null)}
                    className="text-[11px] font-bold text-teal-700 hover:underline cursor-pointer"
                  >
                    モデル写真に戻す
                  </button>
                )}
              </div>

              {/* Group 1: Restored Original International / Diverse Models */}
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold text-slate-600">
                  オリジナルモデル（カーリー・海外・メンズ 4名）
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {PERM_MODELS.filter((m) => m.group === 'original').map((model) => {
                    const isActive = !isCustomPhoto && selectedModelId === model.id;
                    return (
                      <button
                        key={model.id}
                        onClick={() => handleSelectModel(model)}
                        className={`group rounded-xl overflow-hidden border-2 transition cursor-pointer text-left bg-white ${
                          isActive
                            ? 'border-teal-500 ring-2 ring-teal-400/40 shadow-sm'
                            : 'border-slate-200 hover:border-teal-300'
                        }`}
                        title={model.label}
                      >
                        <div className="aspect-square overflow-hidden bg-slate-100">
                          <img
                            src={PERM_MODEL_VISUALS[model.id].after}
                            alt={model.label}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition"
                          />
                        </div>
                        <p
                          className={`text-[10px] font-bold px-1 py-1 text-center truncate ${
                            isActive ? 'bg-teal-500 text-white' : 'text-slate-700'
                          }`}
                        >
                          {model.shortLabel}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Group 2: Japanese Salon Models + Upload / Camera */}
              <div className="space-y-1.5 pt-2 border-t border-slate-200/80">
                <p className="text-[11px] font-bold text-slate-600">
                  サロン別モデル（7名）＋ ご自身の写真
                </p>
                <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                  {PERM_MODELS.filter((m) => m.group === 'salon').map((model) => {
                    const isActive = !isCustomPhoto && selectedModelId === model.id;
                    return (
                      <button
                        key={model.id}
                        onClick={() => handleSelectModel(model)}
                        className={`group rounded-xl overflow-hidden border-2 transition cursor-pointer text-left bg-white ${
                          isActive
                            ? 'border-teal-500 ring-2 ring-teal-400/40 shadow-sm'
                            : 'border-slate-200 hover:border-teal-300'
                        }`}
                        title={model.label}
                      >
                        <div className="aspect-square overflow-hidden bg-slate-100">
                          <img
                            src={PERM_MODEL_VISUALS[model.id].after}
                            alt={model.label}
                            className="w-full h-full object-cover object-top group-hover:scale-105 transition"
                          />
                        </div>
                        <p
                          className={`text-[10px] font-bold px-1 py-1 text-center truncate ${
                            isActive ? 'bg-teal-500 text-white' : 'text-slate-700'
                          }`}
                        >
                          {model.shortLabel}
                        </p>
                      </button>
                    );
                  })}

                  {/* Upload Photo */}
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
                    title="スマホの写真を選ぶ"
                  >
                    <Upload className="w-4 h-4 text-teal-600" />
                    <span className="text-[10px] font-bold">写真を選ぶ</span>
                  </button>

                  {/* Camera Capture */}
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
                    className="rounded-xl bg-teal-400 hover:bg-teal-300 border-2 border-teal-500 flex flex-col items-center justify-center gap-1 p-2 text-slate-950 transition cursor-pointer shadow-xs"
                    title="カメラで撮影する"
                  >
                    <Camera className="w-4 h-4" />
                    <span className="text-[10px] font-extrabold">カメラ撮影</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Style Picker, Sliders, Finish Selector, Real Gemini AI & Bound Prompt */}
          <div className="lg:col-span-6 space-y-4">
            {/* Perm Style Quick Picker */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-extrabold text-slate-800 tracking-wide">
                  パーマスタイルの種類を選ぶ（{PERM_STYLE_SPECS.length}種）
                </label>
                <span className="text-[11px] font-semibold text-teal-700">
                  連動中: {selectedPerm.lengthLabel}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">
                {PERM_STYLE_SPECS.map((perm) => {
                  const isCurrent = selectedPermId === perm.id;
                  return (
                    <button
                      key={perm.id}
                      onClick={() => handleSelectPermStyle(perm)}
                      className={`p-2.5 rounded-2xl text-left border-2 transition cursor-pointer flex items-center gap-2.5 ${
                        isCurrent
                          ? 'bg-teal-50/90 border-teal-500 shadow-xs'
                          : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                      }`}
                    >
                      <img
                        src={PERM_STYLE_VISUALS[perm.id].after}
                        alt={perm.name}
                        className="w-11 h-11 rounded-xl object-cover object-top shrink-0 border border-white shadow-2xs"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-black bg-teal-100 text-teal-900 px-1.5 py-0.5 rounded inline-block mb-0.5">
                          {perm.lengthLabel}
                        </span>
                        <h4 className="text-[11px] font-bold text-slate-900 truncate">
                          {perm.name}
                        </h4>
                        <p className="text-[10px] text-slate-500">
                          ¥{perm.priceYen.toLocaleString()} (税込)
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sliders & Finish */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-800">
                <Sliders className="w-4 h-4 text-teal-600" />
                <span>カール・ボリューム・質感調整（プロンプト自動連動）</span>
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-700 mb-1">
                  <span className="font-semibold">カールの強さ：{boundBundle.waveLabel}</span>
                  <span className="font-black text-teal-700">{waveIntensity}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={waveIntensity}
                  onChange={(e) => setWaveIntensity(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs text-slate-700 mb-1">
                  <span className="font-semibold">ふんわり感：{boundBundle.volumeLabel}</span>
                  <span className="font-black text-teal-700">{volumeBounce}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={volumeBounce}
                  onChange={(e) => setVolumeBounce(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
                />
              </div>

              <div className="pt-1">
                <p className="text-[11px] font-bold text-slate-600 mb-1.5">仕上がり質感の希望:</p>
                <div className="grid grid-cols-3 gap-1.5">
                  {PERM_FINISH_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setFinishId(opt.id)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-bold transition border cursor-pointer ${
                        finishId === opt.id
                          ? 'bg-teal-600 text-white border-teal-700 shadow-2xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Primary AI Proposal CTA */}
            <button
              onClick={() =>
                runPermAiProposal({
                  permId: selectedPerm.id,
                  modelId: selectedModel.id,
                  isCustomPhoto,
                  waveIntensity,
                  volumeBounce,
                  finishId
                })
              }
              disabled={isGeneratingAi}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-teal-500 via-teal-400 to-emerald-400 hover:from-teal-400 hover:to-emerald-300 disabled:opacity-70 text-slate-950 font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
            >
              {isGeneratingAi ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>AIがモデル＆条件からパーマ提案を生成中...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  <span>この条件＆モデルでAIパーマ提案を生成</span>
                </>
              )}
            </button>

            {/* AI Error */}
            {aiError && (
              <div className="rounded-2xl bg-rose-50 border border-rose-200 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-start gap-2 text-xs text-rose-800">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <p className="font-medium leading-relaxed">{aiError}</p>
                </div>
                <button
                  onClick={() =>
                    runPermAiProposal({
                      permId: selectedPerm.id,
                      modelId: selectedModel.id,
                      isCustomPhoto,
                      waveIntensity,
                      volumeBounce,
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

            {/* AI Result Card OR Instant Style Benefits */}
            {isGeneratingAi ? (
              <div className="rounded-2xl bg-teal-50/70 border border-teal-200 p-5 text-center space-y-2">
                <Loader2 className="w-6 h-6 text-teal-600 animate-spin mx-auto" />
                <p className="text-sm font-extrabold text-slate-900">
                  「{selectedPerm.name}」のAI診断ガイドを作成しています
                </p>
                <p className="text-xs text-slate-600">
                  モデル・カール{waveIntensity}%・ふんわり{volumeBounce}%・{boundBundle.finish.label}をプロンプトにひも付け中
                </p>
              </div>
            ) : isAiMatchingCurrent && aiResult ? (
              <div className="rounded-2xl bg-gradient-to-br from-teal-50/90 via-white to-slate-50 border-2 border-teal-300 p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-lg">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    AI提案・モデル＆画像一致済み
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    {aiResult.modelLabel}
                  </span>
                </div>

                <div>
                  <h4 className="text-base font-black text-slate-900">{aiResult.styleTitle}</h4>
                  {aiResult.headline && (
                    <p className="text-xs font-bold text-teal-800 mt-0.5">{aiResult.headline}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="bg-white rounded-xl p-2.5 border border-slate-200">
                    <p className="font-extrabold text-slate-900 mb-0.5">モデル＆スタイル相性</p>
                    <p className="text-slate-600 leading-relaxed">{aiResult.modelAndStyleMatch}</p>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-slate-200">
                    <p className="font-extrabold text-slate-900 mb-0.5">カール＆ふんわり感ガイド</p>
                    <p className="text-slate-600 leading-relaxed">{aiResult.curlAndVolumeGuide}</p>
                  </div>
                  <div className="bg-white rounded-xl p-2.5 border border-slate-200 sm:col-span-2">
                    <p className="font-extrabold text-slate-900 mb-0.5">毎朝の簡単スタイリング</p>
                    <p className="text-slate-600 leading-relaxed">{aiResult.morningStyling}</p>
                  </div>
                </div>

                {aiResult.benefits.length > 0 && (
                  <div className="space-y-1">
                    {aiResult.benefits.map((b, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-xs text-teal-950 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                )}

                {aiResult.stylistOrderMemo && (
                  <div className="bg-slate-900 text-white rounded-xl p-3 text-xs">
                    <p className="font-bold text-teal-300 mb-0.5">美容師に見せるオーダーメモ</p>
                    <p className="text-slate-100 leading-relaxed">{aiResult.stylistOrderMemo}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-4 bg-teal-50/70 border border-teal-200/80 rounded-2xl text-xs text-teal-950 leading-relaxed space-y-2">
                <p className="font-bold text-teal-900 flex items-center gap-1.5 text-sm">
                  <Sparkles className="w-4 h-4 text-teal-600" />
                  <span>朝の生活が変わる嬉しいメリット</span>
                </p>
                <ul className="space-y-1.5">
                  {selectedPerm.customerBenefits.map((b, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-slate-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Bound Prompt Accordion */}
            <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/70">
              <button
                onClick={() => setShowBoundPrompt((prev) => !prev)}
                className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-teal-600" />
                  選択条件・モデル・スライダー値とひも付いたAIプロンプトを確認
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

            {/* Bookmark */}
            <button
              onClick={() => handleBookmark(selectedPerm)}
              className={`w-full py-3.5 px-4 rounded-2xl text-xs sm:text-sm font-extrabold flex items-center justify-center gap-2 shadow-md transition cursor-pointer border ${
                justSavedId === selectedPerm.id || isSavedToConsultation
                  ? 'bg-amber-400 text-slate-950 border-amber-500'
                  : 'bg-slate-900 hover:bg-slate-800 text-teal-300 border-slate-900'
              }`}
            >
              <BookmarkCheck className="w-4 h-4 text-amber-400" />
              <span>
                {justSavedId === selectedPerm.id
                  ? '★ 美容師に見せるリストに保存しました！'
                  : isSavedToConsultation
                  ? '★ 美容師に見せるリストに保存済み'
                  : '★ このシミュレーション結果を美容師に見せるリストに保存'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          パーマスタイル一覧（全7スタイル・モデル＆プロンプト完全連動）
         ========================================================================= */}
      <section ref={listSectionRef} className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-2 border-b border-slate-200">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              パーマスタイル一覧（全{PERM_STYLE_SPECS.length}スタイル）
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              気になるスタイルをタップすると、上の試着シミュレーターに一致モデルとプロンプトが自動反映されます
            </p>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {([
              { id: 'all', label: 'すべて' },
              { id: 'long', label: 'ロング' },
              { id: 'medium', label: 'ミディアム' },
              { id: 'bob', label: 'ボブ' },
              { id: 'short', label: 'ショート' },
              { id: 'mens', label: 'メンズ' }
            ] as { id: 'all' | PermLengthGroup; label: string }[]).map((len) => (
              <button
                key={len.id}
                onClick={() => setListLengthFilter(len.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition cursor-pointer ${
                  listLengthFilter === len.id
                    ? 'bg-teal-600 text-white shadow-2xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {len.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListStyles.map((perm) => {
            const isSelected = selectedPermId === perm.id;
            const isSaved = savedConsultationIds.includes(perm.id);
            const isInCart = selectedServiceIds.includes(perm.serviceId);
            const pairedModel = PERM_MODELS.find((m) => m.id === perm.pairedModelId);

            return (
              <article
                key={perm.id}
                onClick={() => handleSelectPermStyle(perm, true)}
                className={`group cursor-pointer bg-white rounded-3xl overflow-hidden border-2 transition-all duration-300 flex flex-col ${
                  isSelected
                    ? 'border-teal-500 ring-2 ring-teal-300/60 shadow-xl'
                    : 'border-slate-200/80 hover:border-teal-400 shadow-sm hover:shadow-xl'
                }`}
              >
                <div className="relative h-64 overflow-hidden bg-slate-900">
                  <img
                    src={PERM_STYLE_VISUALS[perm.id].after}
                    alt={perm.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md">
                    {perm.lengthLabel} • {perm.tag}
                  </span>
                  {isSelected && (
                    <span className="absolute top-3 right-3 bg-teal-400 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-lg shadow-md">
                      試着中
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs bg-slate-950/80 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15">
                    <span className="font-semibold truncate">
                      {pairedModel?.shortLabel}モデル連動
                    </span>
                    <span className="font-black text-teal-300 shrink-0">
                      ¥{perm.priceYen.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h4 className="text-base sm:text-lg font-extrabold text-slate-900 leading-snug group-hover:text-teal-700 transition">
                      {perm.name}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                      {perm.desc}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-600 font-medium">
                      <span className="inline-flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-lg">
                        <Clock className="w-3 h-3 text-teal-600" />
                        約{perm.durationMin}分
                      </span>
                      <span className="inline-flex items-center gap-1 bg-teal-50 text-teal-900 px-2 py-1 rounded-lg">
                        持ち目安: {perm.lastingPeriod}
                      </span>
                    </div>

                    <div className="space-y-1 bg-teal-50/60 p-3 rounded-2xl border border-teal-200/70 text-xs text-teal-950 font-medium">
                      {perm.customerBenefits.slice(0, 2).map((b, idx) => (
                        <div key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-slate-100" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => {
                        setSelectedPermId(perm.id);
                        const nextModelId = customPhotoUrl ? selectedModelId : perm.pairedModelId;
                        if (!customPhotoUrl) {
                          setSelectedModelId(perm.pairedModelId);
                        }
                        runPermAiProposal(
                          {
                            permId: perm.id,
                            modelId: nextModelId,
                            isCustomPhoto,
                            waveIntensity,
                            volumeBounce,
                            finishId
                          },
                          true
                        );
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-teal-300 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Wand2 className="w-3.5 h-3.5" />
                      <span>試着に反映＆AI提案を生成</span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleBookmark(perm)}
                        className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer border ${
                          justSavedId === perm.id || isSaved
                            ? 'bg-amber-400 text-slate-950 border-amber-500'
                            : 'bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300'
                        }`}
                      >
                        <BookmarkCheck className="w-3.5 h-3.5" />
                        <span>{isSaved ? '保存済' : '保存'}</span>
                      </button>

                      <button
                        onClick={() => onAddServiceToEstimate(perm.serviceId)}
                        className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center justify-center gap-1 ${
                          isInCart
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {isInCart ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span>見積済</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-slate-600" />
                            <span>見積に追加</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">{t.customerDisclaimer}</p>
      </div>
    </div>
  );
};
