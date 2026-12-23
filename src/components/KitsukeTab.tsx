import React, { useState } from 'react';
import { Language, KitsukeStyleItem, StylistConsultationItem } from '../types';
import { translations } from '../data/translations';
import { kitsukeStyles, kitsukeAccessoriesChecklist, bridalKitsukeSchedule } from '../data/kitsukeData';
import { 
  Sparkles, 
  Check, 
  Plus, 
  Clock, 
  Crown, 
  Calendar, 
  CheckCircle2, 
  Eye, 
  BookmarkCheck,
  ShieldCheck,
  HeartHandshake
} from 'lucide-react';
import { StepGuide } from './StepGuide';

interface KitsukeTabProps {
  currentLang: Language;
  onAddServiceToEstimate: (serviceId: string) => void;
  onAddMultipleServicesToEstimate: (serviceIds: string[]) => void;
  selectedServiceIds: string[];
  salonName: string;
  onSaveToConsultation?: (item: StylistConsultationItem) => void;
  savedConsultationIds?: string[];
}

export const KitsukeTab: React.FC<KitsukeTabProps> = ({
  currentLang,
  onAddServiceToEstimate,
  onAddMultipleServicesToEstimate,
  selectedServiceIds,
  salonName,
  onSaveToConsultation,
  savedConsultationIds = []
}) => {
  const t = translations[currentLang];
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalItem, setActiveModalItem] = useState<KitsukeStyleItem | null>(null);
  const [showChecklistModal, setShowChecklistModal] = useState<boolean>(false);
  const [showScheduleModal, setShowScheduleModal] = useState<boolean>(false);
  const [cardActiveImageIndex, setCardActiveImageIndex] = useState<Record<string, number>>({});
  const [modalImageIndex, setModalImageIndex] = useState<number>(0);
  const [galleryTab, setGalleryTab] = useState<'all' | 'dress' | 'kimono'>('all');
  const [justSavedId, setJustSavedId] = useState<string | null>(null);

  const authenticAllGallery = [
    {
      src: '/assets/aistudio/image_fe0317b0.png',
      title: '純白Aライン ウェディングドレス',
      subtitle: 'ロングベール＆ブーケ',
      desc: '大聖堂やチャペルに気品高く映える光沢サテンとレースの王道スタイル。',
      tag: '純白ドレス',
      type: 'dress'
    },
    {
      src: '/assets/aistudio/image_2d9514b9.png',
      title: 'マーメイド＆ガーデンドレス',
      subtitle: '繊細レース＆フラワーアーチ',
      desc: '美しいシルエットと軽やかな着心地でリゾートやガーデンにも最適。',
      tag: 'マーメイド',
      type: 'dress'
    },
    {
      src: '/assets/aistudio/image_e2580271.png',
      title: 'チャペル挙式＆フラワーシャワー',
      subtitle: '新郎新婦パレード＆祝福',
      desc: 'ゲストからの歓声と拍手に包まれる感動の退場シーン。',
      tag: 'チャペル挙式',
      type: 'dress'
    },
    {
      src: '/assets/aistudio/image_a1b480a8.png',
      title: '聖壇 指輪交換セレモニー',
      subtitle: 'ベール越しに誓う瞬間',
      desc: '厳かなチャペルの祭壇で永遠の愛を誓うドラマチックな時間。',
      tag: 'セレモニー',
      type: 'dress'
    },
    {
      src: '/assets/aistudio/image_f1ee2dff.png',
      title: '正統格式 神前挙式 白無垢',
      subtitle: '綿帽子＆黒紋付羽織袴',
      desc: '厳かな神社本殿で執り行う、日本の伝統美を極めた最高格式の婚礼。',
      tag: '格式白無垢',
      type: 'kimono'
    },
    {
      src: '/assets/aistudio/image_499e4c64.png',
      title: '絢爛豪華 色打掛・金蒔絵',
      subtitle: '金糸吉祥織・角隠し',
      desc: '華やかな金糸と伝統吉祥文様が門出を彩る最高級打掛。',
      tag: '伝統色打掛',
      type: 'kimono'
    },
    {
      src: '/assets/aistudio/image_e27a0606.png',
      title: '成人式 桜色振袖',
      subtitle: '立体花帯結び＆日本建築',
      desc: '柔らかな桜色のグラデーションが初々しい大人の門出を祝福。',
      tag: '桜色振袖',
      type: 'kimono'
    },
    {
      src: '/assets/aistudio/image_2556926a.png',
      title: '格式高き 紺藍友禅振袖',
      subtitle: '金襴丸帯＆スタジオ撮影',
      desc: '深みのある紺藍色に豪華な四季花が咲き誇る格調高い振袖姿。',
      tag: '古典振袖',
      type: 'kimono'
    },
    {
      src: '/assets/aistudio/image_69fe9ec5.png',
      title: '卒業式 袴・美シルエット',
      subtitle: '二尺袖・歩きやすい丈感',
      desc: '壇上でも安心して歩ける絶妙なバランスの卒業式スタイル。',
      tag: '卒業式袴',
      type: 'kimono'
    }
  ];

  const filteredGallery = authenticAllGallery.filter((item) => {
    if (galleryTab === 'all') return true;
    return item.type === galleryTab;
  });

  const filteredStyles = kitsukeStyles.filter((item) => {
    if (selectedCategory === 'all') return true;
    return item.category === selectedCategory;
  });

  const handleBookmark = (item: KitsukeStyleItem) => {
    if (onSaveToConsultation) {
      onSaveToConsultation({
        id: item.id,
        title: item.name[currentLang] || item.titleJp,
        category: 'kitsuke',
        image: item.image,
        notes: item.desc[currentLang],
        addedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      setJustSavedId(item.id);
      setTimeout(() => setJustSavedId(null), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Grand Top Banner */}
      <div className="bg-gradient-to-r from-red-950 via-slate-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-red-900/40 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-slate-950 tracking-wider">
              2. 着付け、和装AIスタイル
            </span>
            <span className="text-xs text-amber-300 font-semibold">
              苦しくない立体補正で一日中快適
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            {salonName} ブライダルドレス＆伝統和装アトリエ
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            大聖堂チャペルの純白ウェディングドレスから、伝統格式の白無垢・色打掛、成人式振袖、卒業式袴まで。体に負担をかけない丁寧な着付けで、晴れの日を笑顔で快適に過ごせます。
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <button
              onClick={() => setShowChecklistModal(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition shadow-md cursor-pointer"
            >
              <Crown className="w-4 h-4" />
              <span>お衣装・ご準備品チェックリスト</span>
            </button>

            <button
              onClick={() => setShowScheduleModal(true)}
              className="px-4 py-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-amber-300 font-semibold text-xs border border-amber-400/40 flex items-center gap-1.5 transition cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>当日のお支度タイムスケジュール</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          【お客様向け操作手順：2. 着付け・和装AIスタイル 4ステップガイド】
         ========================================================================= */}
      <StepGuide
        title="着付け・和装 かんたん4ステップガイド"
        subtitle="特別な日の晴れ着やドレスを、タブレットで手軽にコーディネート体験"
        badgeColorClass="red"
        steps={[
          {
            stepNumber: 1,
            title: "シーン・装いを選ぶ",
            desc: "挙式ドレス、白無垢、色打掛、成人式振袖、卒業式袴からお好みをタップ",
            icon: <Crown className="w-5 h-5 text-red-600" />,
            actionLabel: "カテゴリーを選ぶ",
            onAction: () => {
              window.scrollTo({ top: 380, behavior: 'smooth' });
            }
          },
          {
            stepNumber: 2,
            title: "仕上がりイメージを確認",
            desc: "高画質フォトアーカイブやヘアスタイル、帯結び・小物の組み合わせをチェック",
            icon: <Eye className="w-5 h-5 text-red-600" />,
            actionLabel: "フォトを見る",
            onAction: () => {
              window.scrollTo({ top: 780, behavior: 'smooth' });
            }
          },
          {
            stepNumber: 3,
            title: "安心のメリットを確認",
            desc: "長時間でも苦しくない立体補正や、お食事・壇上の歩きやすさを確認",
            icon: <HeartHandshake className="w-5 h-5 text-red-600" />,
            actionLabel: "メリットを見る",
            onAction: () => {
              window.scrollTo({ top: 1200, behavior: 'smooth' });
            }
          },
          {
            stepNumber: 4,
            title: "スタイリストへ相談",
            desc: "お気に入りに保存してスタッフへ提示、またはお見積りに追加",
            icon: <BookmarkCheck className="w-5 h-5 text-red-600" />,
            actionLabel: "相談リストを見る",
            onAction: () => {
              if (kitsukeStyles.length > 0) handleBookmark(kitsukeStyles[0]);
            }
          }
        ]}
      />

      {/* Gallery Preview Switcher */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
          <div>
            <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-600" />
              <span>お衣装フォトアーカイブ</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              実際のサロン撮影・専属スタイリストによる仕上がり写真
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
            <button
              onClick={() => setGalleryTab('all')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                galleryTab === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              すべて
            </button>
            <button
              onClick={() => setGalleryTab('dress')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                galleryTab === 'dress'
                  ? 'bg-slate-900 text-amber-300 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              洋装ドレス
            </button>
            <button
              onClick={() => setGalleryTab('kimono')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                galleryTab === 'kimono'
                  ? 'bg-slate-900 text-amber-300 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              伝統和装
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
          {filteredGallery.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl overflow-hidden border-2 border-slate-200 bg-slate-950 flex flex-col"
            >
              <div className="relative h-44 sm:h-52 overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent" />
                <span className="absolute top-2 left-2 text-[10px] font-black bg-slate-900/85 text-amber-300 px-2 py-0.5 rounded-md border border-white/20">
                  {item.tag}
                </span>
                <div className="absolute bottom-2 left-2 right-2 text-white">
                  <p className="text-xs font-bold truncate">{item.title}</p>
                  <p className="text-[10px] text-amber-300 truncate">{item.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 shrink-0">
          {[
            { id: 'all', label: 'すべて表示' },
            { id: 'dress-wedding', label: 'ウェディングドレス' },
            { id: 'bridal', label: '婚礼和装（白無垢・色打掛）' },
            { id: 'ceremony', label: '式典（成人式・卒業式）' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-amber-300 shadow-md ring-1 ring-amber-400'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <span className="text-xs font-semibold text-slate-400 hidden lg:inline">
          全 {filteredStyles.length} スタイル
        </span>
      </div>

      {/* Main Grid: Style Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStyles.map((item) => {
          const isAdded = selectedServiceIds.includes(item.serviceId);
          const isBookmarked = savedConsultationIds.includes(item.id);
          const isJustBookmarked = justSavedId === item.id;
          const activeIdx = cardActiveImageIndex[item.id] || 0;
          const displayImage = activeIdx === 1 && item.secondaryImage ? item.secondaryImage : item.image;

          return (
            <div
              key={item.id}
              className="group bg-white rounded-3xl overflow-hidden border-2 border-slate-200/90 hover:border-amber-400 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              {/* Photo Area */}
              <div className="relative h-72 overflow-hidden bg-slate-950">
                <img
                  src={displayImage}
                  alt={item.titleJp}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 items-center">
                  <span className={`text-xs font-black px-3 py-1 rounded-full shadow-md border ${
                    item.category === 'dress-wedding'
                      ? 'bg-indigo-950/85 text-sky-200 border-sky-400/40'
                      : item.category === 'bridal'
                      ? 'bg-red-950/85 text-amber-300 border-amber-400/40'
                      : 'bg-slate-900/85 text-slate-200 border-white/20'
                  }`}>
                    {item.silhouette}
                  </span>
                </div>

                {item.secondaryImage && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-slate-950/80 backdrop-blur-md p-1 rounded-lg border border-white/20">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardActiveImageIndex((prev) => ({ ...prev, [item.id]: 0 }));
                      }}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer ${
                        activeIdx === 0
                          ? 'bg-amber-400 text-slate-950'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      写真1
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCardActiveImageIndex((prev) => ({ ...prev, [item.id]: 1 }));
                      }}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer ${
                        activeIdx === 1
                          ? 'bg-amber-400 text-slate-950'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      写真2
                    </button>
                  </div>
                )}

                <div className="absolute bottom-3 left-3 right-3 bg-slate-950/85 backdrop-blur-md text-white text-xs p-2.5 rounded-2xl border border-white/20 flex items-center justify-between">
                  <span className="font-bold text-amber-300">
                    所要時間 約{item.durationMin}分
                  </span>
                  <span className="font-black text-sm text-white">
                    ¥{item.priceYen.toLocaleString()} (税込)
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-red-700 transition leading-snug">
                    {item.name[currentLang] || item.titleJp}
                  </h3>

                  {/* Customer Benefits List */}
                  {item.customerBenefits?.[currentLang] && (
                    <div className="bg-amber-50/70 p-3 rounded-2xl border border-amber-200/70 space-y-1.5 text-xs">
                      {item.customerBenefits[currentLang].slice(0, 2).map((benefit, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-slate-800 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {item.desc[currentLang]}
                  </p>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  {/* Bookmark for Stylist */}
                  <button
                    onClick={() => handleBookmark(item)}
                    className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer border ${
                      isJustBookmarked || isBookmarked
                        ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-sm'
                        : 'bg-amber-50 hover:bg-amber-100 text-amber-950 border-amber-300'
                    }`}
                  >
                    <BookmarkCheck className="w-4 h-4" />
                    <span>
                      {isJustBookmarked
                        ? '保存しました！'
                        : isBookmarked
                        ? '★ 美容師に見せるリストに保存済'
                        : '★ 美容師に見せるリストに保存'}
                    </span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveModalItem(item)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>詳細を見る</span>
                    </button>

                    <button
                      onClick={() => onAddServiceToEstimate(item.serviceId)}
                      className={`py-2.5 px-3.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                        isAdded
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                          : 'bg-slate-900 text-amber-300 hover:bg-slate-800 border-slate-900'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>見積済</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 text-amber-400" />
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

      {/* Style Details Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
              <div>
                <span className="text-[10px] font-black uppercase tracking-wider bg-red-100 text-red-800 px-2.5 py-0.5 rounded-full">
                  {activeModalItem.silhouette}
                </span>
                <h3 className="text-lg font-bold text-slate-900 mt-1">
                  {activeModalItem.name[currentLang] || activeModalItem.titleJp}
                </h3>
              </div>
              <button
                onClick={() => setActiveModalItem(null)}
                className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center text-sm font-bold transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto p-6 space-y-5">
              <div className="space-y-2">
                <div className="relative h-72 sm:h-80 rounded-2xl overflow-hidden bg-slate-950 shadow-inner">
                  <img
                    src={modalImageIndex === 1 && activeModalItem.secondaryImage ? activeModalItem.secondaryImage : activeModalItem.image}
                    alt={activeModalItem.titleJp}
                    className="w-full h-full object-cover"
                  />
                </div>

                {activeModalItem.secondaryImage && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setModalImageIndex(0)}
                      className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition border cursor-pointer ${
                        modalImageIndex === 0
                          ? 'bg-slate-900 text-amber-300 border-amber-400'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      写真1
                    </button>
                    <button
                      onClick={() => setModalImageIndex(1)}
                      className={`flex-1 py-1.5 px-3 rounded-xl text-xs font-bold transition border cursor-pointer ${
                        modalImageIndex === 1
                          ? 'bg-slate-900 text-amber-300 border-amber-400'
                          : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      写真2
                    </button>
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  お衣装の特徴とこだわり
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  {activeModalItem.desc[currentLang]}
                </p>
              </div>

              {/* Customer Benefits */}
              {activeModalItem.customerBenefits?.[currentLang] && (
                <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200 space-y-2 text-xs">
                  <h4 className="font-bold text-amber-950 text-sm flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>当日実感していただけるメリット</span>
                  </h4>
                  <ul className="space-y-1.5">
                    {activeModalItem.customerBenefits[currentLang].map((benefit, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-slate-800 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Headwear & Accessories */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 text-xs">
                <h4 className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Crown className="w-4 h-4 text-amber-600" />
                  <span>セット内容（ヘアアクセサリー＆小物）</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-700 font-medium">
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 block font-bold">ヘアスタイル</span>
                    <span>{activeModalItem.headwear.wig}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200">
                    <span className="text-[10px] text-slate-400 block font-bold">ベール・被り物</span>
                    <span>{activeModalItem.headwear.cover}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-slate-200 sm:col-span-2">
                    <span className="text-[10px] text-slate-400 block font-bold">髪飾り・ジュエリー</span>
                    <span>{activeModalItem.headwear.ornaments}</span>
                  </div>
                </div>
              </div>

              {/* Modal Footer Action */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-500">所要時間 約{activeModalItem.durationMin}分</p>
                  <p className="text-xl font-black text-slate-900">
                    ¥{activeModalItem.priceYen.toLocaleString()} <span className="text-xs font-normal text-slate-500">(税込)</span>
                  </p>
                </div>
                <button
                  onClick={() => {
                    onAddServiceToEstimate(activeModalItem.serviceId);
                    setActiveModalItem(null);
                  }}
                  className="py-3 px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 text-amber-300 font-bold text-xs shadow-lg transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-amber-400" />
                  <span>お見積りに追加する</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Checklist Modal */}
      {showChecklistModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-900 text-white">
              <div className="flex items-center gap-2">
                <Crown className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">お衣装・ご準備品チェックリスト</h3>
              </div>
              <button
                onClick={() => setShowChecklistModal(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-sm font-bold transition cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="overflow-y-auto p-6 space-y-4">
              <p className="text-xs text-slate-600 leading-relaxed">
                サロンにてレンタル可能な小物も多数ご用意しております。ご不明な点はお気軽にスタイリストにお声がけください。
              </p>
              <div className="space-y-4">
                {kitsukeAccessoriesChecklist.map((group, idx) => (
                  <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      {group.category}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {group.items.map((item, itemIdx) => (
                        <div key={itemIdx} className="bg-white p-2.5 rounded-xl border border-slate-200 flex items-center gap-2 text-slate-700 font-medium">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-900 text-white">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-amber-400" />
                <h3 className="text-base font-bold text-white">当日のお支度タイムスケジュール</h3>
              </div>
              <button
                onClick={() => setShowScheduleModal(false)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-sm font-bold transition cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="overflow-y-auto p-6 space-y-3">
              {bridalKitsukeSchedule.map((sched, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-start gap-3">
                  <div className="bg-slate-900 text-amber-300 font-mono text-xs font-bold px-3 py-1.5 rounded-xl shrink-0 text-center">
                    {sched.time}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold text-slate-900">{sched.step}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">{sched.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Requirement 4 Disclaimer Banner */}
      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 flex items-start gap-3 text-xs text-slate-600">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          {t.customerDisclaimer}
        </p>
      </div>
    </div>
  );
};
