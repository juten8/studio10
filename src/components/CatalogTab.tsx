import React, { useState, useRef, useMemo, useCallback, useEffect } from 'react';
import {
  Sparkles,
  Eye,
  Plus,
  Check,
  Camera,
  Palette,
  BookmarkCheck,
  ShieldCheck,
  ArrowRight,
  SlidersHorizontal,
  Scissors,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Loader2,
  AlertCircle,
  RotateCcw,
  FileText,
  Wand2
} from 'lucide-react';
import { HairStyle, Language, StylistConsultationItem } from '../types';
import { catalogStyles } from '../data/catalogData';
import {
  buildCatalogBoundPrompt,
  getCategoryMeta,
  getLengthMeta,
  type CatalogCategoryFilterId,
  type CatalogLengthFilterId,
  type CatalogAiDiagnosisResponse
} from '../data/catalogMeta';
import { translations } from '../data/translations';
import { StyleDetailModal } from './StyleDetailModal';
import { VirtualColorTryOn } from './VirtualColorTryOn';

interface CatalogTabProps {
  currentLang: Language;
  onAddServiceToEstimate: (serviceId: string) => void;
  onAddMultipleServicesToEstimate: (serviceIds: string[]) => void;
  selectedServiceIds: string[];
  salonName: string;
  onSaveToConsultation: (item: StylistConsultationItem) => void;
  savedConsultationIds: string[];
  onOpenConsultationModal: () => void;
}

export const CatalogTab: React.FC<CatalogTabProps> = ({
  currentLang,
  onAddMultipleServicesToEstimate,
  selectedServiceIds,
  salonName,
  onSaveToConsultation,
  savedConsultationIds,
  onOpenConsultationModal
}) => {
  const t = translations[currentLang];
  const [selectedCategory, setSelectedCategory] = useState<CatalogCategoryFilterId>('all');
  const [selectedLength, setSelectedLength] = useState<CatalogLengthFilterId>('all');
  const [selectedStyleId, setSelectedStyleId] = useState<string>('color-medium');
  const [activeModalStyle, setActiveModalStyle] = useState<HairStyle | null>(null);
  const [showSimulator, setShowSimulator] = useState<boolean>(false);
  const [simulatorImage, setSimulatorImage] = useState<string | undefined>(undefined);
  const [justSavedId, setJustSavedId] = useState<string | null>(null);

  // Real Gemini AI Prompt-Bound State
  const [isGeneratingAi, setIsGeneratingAi] = useState<boolean>(false);
  const [aiProposal, setAiProposal] = useState<CatalogAiDiagnosisResponse | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSignature, setAiSignature] = useState<string>('');
  const [showBoundPrompt, setShowBoundPrompt] = useState<boolean>(false);

  const catalogGridRef = useRef<HTMLDivElement>(null);
  const boundPreviewRef = useRef<HTMLDivElement>(null);
  const simulatorRef = useRef<HTMLDivElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Filter styles (5 categories × 5 lengths = 25 unique exact-matched items)
  const filteredStyles = useMemo(() => {
    return catalogStyles.filter((style) => {
      const matchesCategory =
        selectedCategory === 'all' || style.category === selectedCategory;
      const matchesLength =
        selectedLength === 'all' || style.length === selectedLength;
      return matchesCategory && matchesLength;
    });
  }, [selectedCategory, selectedLength]);

  // Ensure the active bound style ALWAYS belongs to the currently filtered results
  const activeStyle = useMemo<HairStyle>(() => {
    const exactMatch = filteredStyles.find((s) => s.id === selectedStyleId);
    if (exactMatch) return exactMatch;
    return filteredStyles[0] ?? catalogStyles[2];
  }, [filteredStyles, selectedStyleId]);

  useEffect(() => {
    if (activeStyle.id !== selectedStyleId) {
      setSelectedStyleId(activeStyle.id);
    }
  }, [activeStyle.id, selectedStyleId]);

  // Build exact prompt strictly bound to current category, length, and displayed hairstyle image
  const boundBundle = useMemo(
    () =>
      buildCatalogBoundPrompt({
        category: selectedCategory,
        length: selectedLength,
        styleId: activeStyle.id,
        salonName,
        language: currentLang
      }),
    [selectedCategory, selectedLength, activeStyle.id, salonName, currentLang]
  );

  const activeCatMeta = getCategoryMeta(activeStyle.category);
  const activeLenMeta = getLengthMeta(activeStyle.length);
  const currentSignature = `${selectedCategory}|${selectedLength}|${activeStyle.id}|${currentLang}`;
  const isAiMatchingCurrent = Boolean(aiProposal) && aiSignature === currentSignature;

  useEffect(() => {
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const runCatalogAiProposal = useCallback(
    async (
      params: {
        category: CatalogCategoryFilterId;
        length: CatalogLengthFilterId;
        styleId: string;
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
          boundPreviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 60);
      }

      try {
        const res = await fetch('/api/catalog/diagnose', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            category: params.category,
            length: params.length,
            styleId: params.styleId,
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
              : 'AIスタイル提案の取得に失敗しました。もう一度お試しください。'
          );
        }

        const sig = `${params.category}|${params.length}|${data.styleId}|${currentLang}`;
        setAiProposal(data as CatalogAiDiagnosisResponse);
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

  const handleSelectCategory = (catId: CatalogCategoryFilterId) => {
    setSelectedCategory(catId);
    const nextFiltered = catalogStyles.filter(
      (s) => (catId === 'all' || s.category === catId) && (selectedLength === 'all' || s.length === selectedLength)
    );
    if (nextFiltered.length > 0 && !nextFiltered.some((s) => s.id === selectedStyleId)) {
      setSelectedStyleId(nextFiltered[0].id);
    }
    setAiError(null);
  };

  const handleSelectLength = (lenId: CatalogLengthFilterId) => {
    setSelectedLength(lenId);
    const nextFiltered = catalogStyles.filter(
      (s) => (selectedCategory === 'all' || s.category === selectedCategory) && (lenId === 'all' || s.length === lenId)
    );
    if (nextFiltered.length > 0 && !nextFiltered.some((s) => s.id === selectedStyleId)) {
      setSelectedStyleId(nextFiltered[0].id);
    }
    setAiError(null);
  };

  const handleSelectStyleCard = (style: HairStyle, autoScroll = true) => {
    setSelectedStyleId(style.id);
    setAiError(null);
    if (autoScroll) {
      setTimeout(() => {
        boundPreviewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleStartSimulation = (style?: HairStyle) => {
    const target = style ?? activeStyle;
    setSimulatorImage(target.image);
    setShowSimulator(true);
    setTimeout(() => {
      simulatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleBrowseCatalog = () => {
    catalogGridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBookmarkForStylist = (style: HairStyle) => {
    const memoNote =
      isAiMatchingCurrent && aiProposal && style.id === aiProposal.styleId && aiProposal.stylistOrderMemo
        ? aiProposal.stylistOrderMemo
        : style.description[currentLang];

    onSaveToConsultation({
      id: style.id,
      title: style.title[currentLang],
      category: style.category,
      image: style.image,
      toneName: style.toneName[currentLang],
      toneColor: style.toneColor,
      notes: memoNote,
      addedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    setJustSavedId(style.id);
    setTimeout(() => setJustSavedId(null), 2500);
  };

  const isActiveSaved = savedConsultationIds.includes(activeStyle.id);
  const isActiveJustSaved = justSavedId === activeStyle.id;
  const isActiveAddedToEstimate = activeStyle.recommendedServiceIds.every((id) =>
    selectedServiceIds.includes(id)
  );

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white p-6 sm:p-10 shadow-2xl border border-amber-500/20">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs sm:text-sm font-semibold tracking-wide">
            <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
            <span>{t.welcomeSubtitle.replace('Hair Studio 10', salonName)}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
            {t.welcomeTitle}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-slate-300 leading-relaxed font-normal">
            {t.welcomeDescription}
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleStartSimulation()}
              className="px-6 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-950 hover:from-amber-300 hover:to-amber-400 font-extrabold text-base sm:text-lg shadow-lg hover:shadow-amber-500/30 transition-all flex items-center gap-3 transform active:scale-95 cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-slate-950" />
              <span>{t.startSimulationBtn}</span>
              <ArrowRight className="w-5 h-5 text-slate-950" />
            </button>

            <button
              onClick={handleBrowseCatalog}
              className="px-5 py-4 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm sm:text-base border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Scissors className="w-4 h-4 text-amber-300" />
              <span>{t.browseCatalogBtn}</span>
            </button>
          </div>
        </div>

        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-[radial-gradient(circle_at_70%_30%,_rgba(245,158,11,0.18),transparent_70%)] pointer-events-none" />
      </div>

      {/* 4-Step Guide */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-slate-100">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>{t.stepGuideTitle}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t.stepGuideSubtitle}
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
            ※各ステップをタップして直接体験できます
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => handleStartSimulation()}
            className="group cursor-pointer rounded-2xl p-5 border-2 border-slate-200/90 hover:border-amber-400 bg-slate-50/70 hover:bg-amber-50/40 transition-all duration-200 flex flex-col justify-between space-y-3 shadow-2xs hover:shadow-md"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-slate-900 text-amber-400">
                  STEP 1
                </span>
                <div className="w-10 h-10 rounded-xl bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-amber-600 transition">
                  <Camera className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                お顔の写真を準備する
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                スマホの写真を選ぶ、またはカメラでその場で撮影して即シミュレーション
              </p>
            </div>
            <span className="text-[11px] font-bold text-amber-600 group-hover:underline flex items-center gap-1 pt-2">
              写真をえらぶ <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          <div
            onClick={handleBrowseCatalog}
            className="group cursor-pointer rounded-2xl p-5 border-2 border-slate-200/90 hover:border-amber-400 bg-slate-50/70 hover:bg-amber-50/40 transition-all duration-200 flex flex-col justify-between space-y-3 shadow-2xs hover:shadow-md"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-slate-900 text-amber-400">
                  STEP 2
                </span>
                <div className="w-10 h-10 rounded-xl bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-amber-600 transition">
                  <Palette className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                なりたいスタイル＆カラーを選ぶ
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                ショート・ボブからロング、メンズや和装まで条件でぴったりの1枚を表示
              </p>
            </div>
            <span className="text-[11px] font-bold text-amber-600 group-hover:underline flex items-center gap-1 pt-2">
              スタイルをさがす <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          <div
            onClick={() => handleStartSimulation()}
            className="group cursor-pointer rounded-2xl p-5 border-2 border-slate-200/90 hover:border-amber-400 bg-slate-50/70 hover:bg-amber-50/40 transition-all duration-200 flex flex-col justify-between space-y-3 shadow-2xs hover:shadow-md"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-slate-900 text-amber-400">
                  STEP 3
                </span>
                <div className="w-10 h-10 rounded-xl bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-amber-600 transition">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                AIシミュレーション完成！
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                選んだ条件と画像をプロンプト連動させて、あなた専用のAI提案を表示
              </p>
            </div>
            <span className="text-[11px] font-bold text-amber-600 group-hover:underline flex items-center gap-1 pt-2">
              シミュレーターへ <ArrowRight className="w-3 h-3" />
            </span>
          </div>

          <div
            onClick={onOpenConsultationModal}
            className="group cursor-pointer rounded-2xl p-5 border-2 border-slate-200/90 hover:border-amber-400 bg-slate-50/70 hover:bg-amber-50/40 transition-all duration-200 flex flex-col justify-between space-y-3 shadow-2xs hover:shadow-md"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-slate-900 text-amber-400">
                  STEP 4
                </span>
                <div className="w-10 h-10 rounded-xl bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-amber-600 transition">
                  <BookmarkCheck className="w-5 h-5" />
                </div>
              </div>
              <h3 className="font-extrabold text-slate-900 text-base leading-snug">
                スタイリストへ相談
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                お気に入りの画像をスタッフに見せるだけ！「なりたい」がスムーズに伝わります
              </p>
            </div>
            <span className="text-[11px] font-bold text-amber-600 group-hover:underline flex items-center gap-1 pt-2">
              保存したスタイルを見る <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </div>
      </section>

      {/* Simulator Anchor */}
      <div ref={simulatorRef}>
        {showSimulator ? (
          <VirtualColorTryOn
            currentLang={currentLang}
            initialStyleImage={simulatorImage}
            onClose={() => setShowSimulator(false)}
            onSelectToneForEstimate={() => {
              onAddMultipleServicesToEstimate(['col1']);
            }}
          />
        ) : (
          <div className="bg-gradient-to-r from-amber-50 via-white to-amber-50 p-6 rounded-3xl border border-amber-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-amber-500/20 text-amber-700">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900">
                  {t.simulatorTitle}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                {t.simBenefitNote}
              </p>
            </div>
            <button
              onClick={() => handleStartSimulation()}
              className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>シミュレーターを開く</span>
            </button>
          </div>
        )}
      </div>

      {/* =========================================================================
          最新ヘアスタイル＆カラー一覧（選択条件 × プロンプト連動 × 完全一致画像）
         ========================================================================= */}
      <div ref={catalogGridRef} className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-2 border-b border-slate-200">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {t.catalogTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              カテゴリーや長さを選ぶと、条件にぴったり一致する画像とAIプロンプトが自動で連動します
            </p>
          </div>
          <span className="text-xs text-slate-600 font-bold bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
            一致スタイル {filteredStyles.length} 件 / 全 {catalogStyles.length} 種
          </span>
        </div>

        {/* Filter Bar */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-2xs space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              カテゴリー:
            </span>
            {([
              { id: 'all', label: t.filterAll },
              { id: 'color', label: t.filterColor },
              { id: 'cut', label: t.filterCut },
              { id: 'perm', label: t.filterPerm },
              { id: 'makeup', label: t.filterMakeup },
              { id: 'kitsuke', label: t.filterKitsuke }
            ] as { id: CatalogCategoryFilterId; label: string }[]).map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleSelectCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-amber-300 shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
              髪の長さ:
            </span>
            {([
              { id: 'all', label: t.lengthAll },
              { id: 'short', label: t.lengthShort },
              { id: 'bob', label: t.lengthBob },
              { id: 'medium', label: t.lengthMedium },
              { id: 'long', label: t.lengthLong },
              { id: 'mens', label: t.lengthMens }
            ] as { id: CatalogLengthFilterId; label: string }[]).map((len) => (
              <button
                key={len.id}
                onClick={() => handleSelectLength(len.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition shrink-0 cursor-pointer border ${
                  selectedLength === len.id
                    ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-2xs'
                    : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200'
                }`}
              >
                {len.label}
              </button>
            ))}
          </div>
        </div>

        {/* =====================================================================
            選択条件 × プロンプト完全連動プレビュー & AIスタイル提案パネル
           ===================================================================== */}
        <section
          ref={boundPreviewRef}
          className="bg-white rounded-3xl border-2 border-amber-300/90 shadow-lg overflow-hidden"
        >
          {/* Header Strip */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 text-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
                <Wand2 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-extrabold tracking-tight">
                  選択条件・プロンプト連動スタイルプレビュー
                </h3>
                <p className="text-[11px] text-amber-200/90">
                  表示中の写真と選択条件を100%ひも付けてAIスタイル提案を作成します
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/20 text-white">
                {activeCatMeta.label}
              </span>
              <span className="text-amber-300">×</span>
              <span className="px-2.5 py-1 rounded-lg bg-amber-400/20 border border-amber-300/40 text-amber-200">
                {activeLenMeta.label}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Guaranteed Exact-Matched Image */}
            <div className="lg:col-span-5 bg-slate-950 relative">
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[380px] overflow-hidden">
                <img
                  key={activeStyle.image}
                  src={activeStyle.image}
                  alt={activeStyle.title[currentLang]}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4 pt-14 text-white">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500 text-white text-[10px] font-extrabold">
                      <Check className="w-3 h-3" />
                      条件完全一致
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-black/60 border border-white/20 text-[10px] font-semibold">
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/60"
                        style={{ backgroundColor: activeStyle.toneColor }}
                      />
                      {activeStyle.toneName[currentLang]}
                    </span>
                  </div>
                  <p className="text-base font-extrabold leading-snug">
                    {activeStyle.title[currentLang]}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Bound Specs, Accordion Prompt & Real AI Proposal */}
            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                {/* Summary Chips */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <p className="text-[10px] font-bold text-slate-400">カテゴリー</p>
                    <p className="font-extrabold text-slate-900 mt-0.5">{activeCatMeta.label}</p>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                    <p className="text-[10px] font-bold text-slate-400">髪の長さ</p>
                    <p className="font-extrabold text-slate-900 mt-0.5">{activeLenMeta.label}</p>
                  </div>
                  <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-3">
                    <p className="text-[10px] font-bold text-amber-700">連動トーン</p>
                    <p className="font-extrabold text-amber-950 mt-0.5 flex items-center gap-1.5 truncate">
                      <span
                        className="w-3 h-3 rounded-full border border-slate-300 shrink-0"
                        style={{ backgroundColor: activeStyle.toneColor }}
                      />
                      <span className="truncate">{activeStyle.toneName[currentLang]}</span>
                    </p>
                  </div>
                </div>

                {/* Primary AI Generation Action */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() =>
                      runCatalogAiProposal({
                        category: selectedCategory,
                        length: selectedLength,
                        styleId: activeStyle.id
                      })
                    }
                    disabled={isGeneratingAi}
                    className="flex-1 min-w-[220px] py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 disabled:opacity-70 text-slate-950 font-extrabold text-sm shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isGeneratingAi ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>AIが選択条件からスタイル提案を作成中...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>この条件＆画像でAI提案を生成</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handleStartSimulation(activeStyle)}
                    className="py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>自分の写真で試す</span>
                  </button>
                </div>

                {/* Error State */}
                {aiError && (
                  <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5 text-xs text-rose-800">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                      <p className="font-medium leading-relaxed">{aiError}</p>
                    </div>
                    <button
                      onClick={() =>
                        runCatalogAiProposal({
                          category: selectedCategory,
                          length: selectedLength,
                          styleId: activeStyle.id
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>再試行</span>
                    </button>
                  </div>
                )}

                {/* Real AI Result Block */}
                {isGeneratingAi ? (
                  <div className="rounded-2xl bg-amber-50/60 border border-amber-200 p-5 space-y-2.5 text-center">
                    <Loader2 className="w-7 h-7 text-amber-600 animate-spin mx-auto" />
                    <p className="text-sm font-extrabold text-slate-900">
                      「{activeCatMeta.label} × {activeLenMeta.label}」に完全一致するAI提案を生成しています
                    </p>
                    <p className="text-xs text-slate-600">
                      左の写真（{activeStyle.title[currentLang]}）のシルエット・前髪・カラー情報をプロンプトにひも付けています
                    </p>
                  </div>
                ) : isAiMatchingCurrent && aiProposal ? (
                  <div className="rounded-2xl bg-gradient-to-br from-amber-50/80 via-white to-slate-50 border border-amber-300 p-4 sm:p-5 space-y-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        AI提案・条件＆画像一致済み
                      </span>
                      <span className="text-[11px] font-bold text-slate-500">
                        {aiProposal.categoryLabel} × {aiProposal.lengthLabel}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-base sm:text-lg font-black text-slate-900">
                        {aiProposal.styleTitle}
                      </h4>
                      {aiProposal.headline && (
                        <p className="text-xs sm:text-sm font-bold text-amber-800 mt-0.5">
                          {aiProposal.headline}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                      <div className="bg-white rounded-xl p-3 border border-slate-200">
                        <p className="font-extrabold text-slate-900 mb-1">条件にマッチする理由</p>
                        <p className="text-slate-600 leading-relaxed">{aiProposal.matchReason}</p>
                      </div>
                      <div className="bg-white rounded-xl p-3 border border-slate-200">
                        <p className="font-extrabold text-slate-900 mb-1">シルエット・前髪の魅力</p>
                        <p className="text-slate-600 leading-relaxed">{aiProposal.silhouetteHighlight}</p>
                      </div>
                      <div className="bg-white rounded-xl p-3 border border-slate-200">
                        <p className="font-extrabold text-slate-900 mb-1">カラー・トーンの見え方</p>
                        <p className="text-slate-600 leading-relaxed">{aiProposal.colorToneGuide}</p>
                      </div>
                      <div className="bg-white rounded-xl p-3 border border-slate-200">
                        <p className="font-extrabold text-slate-900 mb-1">毎日のお手入れ・快適さ</p>
                        <p className="text-slate-600 leading-relaxed">{aiProposal.morningStyling}</p>
                      </div>
                    </div>

                    {aiProposal.benefits.length > 0 && (
                      <div className="bg-amber-50/70 rounded-xl p-3 border border-amber-200/80 space-y-1">
                        <p className="text-[11px] font-extrabold text-amber-900">おすすめポイント</p>
                        {aiProposal.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-amber-950 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {aiProposal.stylistOrderMemo && (
                      <div className="bg-slate-900 text-white rounded-xl p-3.5 text-xs">
                        <p className="font-bold text-amber-300 mb-1">美容師に見せるオーダーメモ</p>
                        <p className="text-slate-100 leading-relaxed">{aiProposal.stylistOrderMemo}</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 space-y-2.5">
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      {activeStyle.description[currentLang]}
                    </p>
                    {activeStyle.customerBenefits?.[currentLang] && (
                      <div className="space-y-1 pt-1">
                        {activeStyle.customerBenefits[currentLang].map((benefit, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-800 font-medium">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <p className="text-[11px] text-amber-800 font-semibold pt-1">
                      ※「この条件＆画像でAI提案を生成」をタップすると、選択中の条件にひも付いたAI診断ガイドが表示されます。
                    </p>
                  </div>
                )}

                {/* Expandable Bound Prompt Viewer */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/70">
                  <button
                    onClick={() => setShowBoundPrompt((prev) => !prev)}
                    className="w-full px-4 py-2.5 flex items-center justify-between text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-amber-600" />
                      選択条件とひも付いたAIプロンプトを確認する
                    </span>
                    {showBoundPrompt ? (
                      <ChevronUp className="w-4 h-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    )}
                  </button>
                  {showBoundPrompt && (
                    <div className="px-4 pb-4 pt-2 border-t border-slate-200 bg-white">
                      <pre className="text-[11px] leading-relaxed text-slate-700 whitespace-pre-wrap font-sans bg-slate-50 p-3 rounded-xl border border-slate-200/80 max-h-64 overflow-y-auto">
                        {boundBundle.prompt}
                      </pre>
                    </div>
                  )}
                </div>
              </div>

              {/* Quick Actions Footer */}
              <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => handleBookmarkForStylist(activeStyle)}
                  className={`flex-1 min-w-[180px] py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer border ${
                    isActiveJustSaved || isActiveSaved
                      ? 'bg-amber-400 text-slate-950 border-amber-500'
                      : 'bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300'
                  }`}
                >
                  <BookmarkCheck className="w-4 h-4" />
                  <span>
                    {isActiveJustSaved
                      ? t.savedToStylist
                      : isActiveSaved
                      ? '★ リストに保存済み'
                      : t.showToStylistBtn}
                  </span>
                </button>

                <button
                  onClick={() => setActiveModalStyle(activeStyle)}
                  className="py-2.5 px-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{t.viewDetails}</span>
                </button>

                <button
                  onClick={() =>
                    onAddMultipleServicesToEstimate(activeStyle.recommendedServiceIds)
                  }
                  className={`py-2.5 px-3.5 rounded-xl border text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                    isActiveAddedToEstimate
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  {isActiveAddedToEstimate ? (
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
        </section>

        {/* Grid of Matched Styles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStyles.map((style) => {
            const isSelected = style.id === activeStyle.id;
            const isSavedToStylist = savedConsultationIds.includes(style.id);
            const isJustSaved = justSavedId === style.id;
            const isAddedToEstimate = style.recommendedServiceIds.every((id) =>
              selectedServiceIds.includes(id)
            );
            const catMeta = getCategoryMeta(style.category);
            const lenMeta = getLengthMeta(style.length);

            return (
              <div
                key={style.id}
                onClick={() => handleSelectStyleCard(style, true)}
                className={`group cursor-pointer bg-white rounded-3xl overflow-hidden border-2 transition-all duration-300 flex flex-col ${
                  isSelected
                    ? 'border-amber-500 ring-2 ring-amber-300/60 shadow-xl'
                    : 'border-slate-200/80 hover:border-amber-400 shadow-sm hover:shadow-xl'
                }`}
              >
                {/* Photo Area */}
                <div className="relative h-72 overflow-hidden bg-slate-900">
                  <img
                    src={style.image}
                    alt={style.title[currentLang]}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />

                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-slate-900 text-[11px] font-bold px-2.5 py-1 rounded-lg shadow-md border border-white/40">
                    {catMeta.label} × {lenMeta.label}
                  </span>

                  {isSelected && (
                    <span className="absolute top-3 right-14 bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-lg shadow-md">
                      連動中
                    </span>
                  )}

                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-slate-950/85 backdrop-blur-md text-white text-xs px-2.5 py-1 rounded-lg border border-white/20">
                    <span
                      className="w-3 h-3 rounded-full border border-white/50"
                      style={{ backgroundColor: style.toneColor }}
                    />
                    <span>{style.toneName[currentLang]}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStartSimulation(style);
                    }}
                    className="absolute top-3 right-3 p-2.5 rounded-full bg-slate-950/80 hover:bg-slate-950 text-amber-400 backdrop-blur-md border border-white/20 shadow-md transition transform group-hover:scale-110 cursor-pointer"
                    title={t.tryColorSim}
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <p className="text-[11px] font-bold text-amber-700">{style.tag[currentLang]}</p>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-amber-600 transition leading-snug">
                      {style.title[currentLang]}
                    </h3>

                    {style.customerBenefits?.[currentLang] && (
                      <div className="space-y-1 bg-amber-50/60 p-3 rounded-2xl border border-amber-200/60 text-xs text-amber-950 font-medium">
                        {style.customerBenefits[currentLang].slice(0, 2).map((benefit, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {style.description[currentLang]}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-3 border-t border-slate-100 space-y-2" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => {
                        setSelectedStyleId(style.id);
                        runCatalogAiProposal(
                          {
                            category: selectedCategory,
                            length: selectedLength,
                            styleId: style.id
                          },
                          true
                        );
                      }}
                      className="w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Wand2 className="w-3.5 h-3.5" />
                      <span>この髪型でAI提案を生成</span>
                    </button>

                    <button
                      onClick={() => handleBookmarkForStylist(style)}
                      className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer border ${
                        isJustSaved || isSavedToStylist
                          ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-sm'
                          : 'bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300'
                      }`}
                    >
                      <BookmarkCheck className="w-4 h-4" />
                      <span>
                        {isJustSaved
                          ? t.savedToStylist
                          : isSavedToStylist
                          ? '★ 美容師に見せるリストに保存済み'
                          : t.showToStylistBtn}
                      </span>
                    </button>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setActiveModalStyle(style)}
                        className="flex-1 py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>{t.viewDetails}</span>
                      </button>

                      <button
                        onClick={() =>
                          onAddMultipleServicesToEstimate(style.recommendedServiceIds)
                        }
                        className={`py-2 px-3 rounded-xl border text-xs font-semibold transition cursor-pointer flex items-center gap-1 ${
                          isAddedToEstimate
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                        }`}
                        title={isAddedToEstimate ? t.addedToEstimate : t.addToEstimate}
                      >
                        {isAddedToEstimate ? (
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
              </div>
            );
          })}
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-slate-50 rounded-2xl p-4 sm:p-5 border border-slate-200 flex items-start sm:items-center gap-3 text-xs text-slate-600">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 sm:mt-0" />
        <div className="flex-1 leading-relaxed">
          <p className="font-bold text-slate-800 mb-0.5">
            {t.privacyBadge}
          </p>
          <p>{t.customerDisclaimer}</p>
        </div>
      </div>

      {/* Style Details Modal */}
      {activeModalStyle && (
        <StyleDetailModal
          style={activeModalStyle}
          currentLang={currentLang}
          onClose={() => setActiveModalStyle(null)}
          onOpenColorSim={(style) => handleStartSimulation(style)}
          onAddServicesToEstimate={(ids) => onAddMultipleServicesToEstimate(ids)}
          selectedServiceIds={selectedServiceIds}
        />
      )}
    </div>
  );
};
