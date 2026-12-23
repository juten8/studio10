import { useState, useEffect } from 'react';
import { Language, TabType, SalonSettings, StylistConsultationItem } from './types';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { CatalogTab } from './components/CatalogTab';
import { MenuTab } from './components/MenuTab';
import { KitsukeTab } from './components/KitsukeTab';
import { AiCounselingTab } from './components/AiCounselingTab';
import { VirtualColorTryOn } from './components/VirtualColorTryOn';
import { PermTab } from './components/PermTab';
import { ConsentTab } from './components/ConsentTab';
import { StaffTab } from './components/StaffTab';
import { SettingsModal } from './components/SettingsModal';
import { ConsultationModal } from './components/ConsultationModal';
import { StepGuide } from './components/StepGuide';
import { ShieldCheck, Sparkles, Palette, Zap, Smile, Heart, Camera, Sliders, BookmarkCheck, Eye } from 'lucide-react';
import { translations } from './data/translations';

const DEFAULT_SETTINGS: SalonSettings = {
  salonName: 'Hair Studio 10',
  subtitle: 'お客様向けデジタルヘアカタログ＆AIシミュレーター',
  phone: '0120-388-678',
  address: '〒707-0014 岡山県美作市北山１１７−１',
  instagram: '@hairstudio10_official',
  openHours: '10:00 - 20:00 (火曜定休)'
};

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('ja');
  // Starts on 1. ヘアスタイルAI生成
  const [currentTab, setCurrentTab] = useState<TabType>('hairstyle');
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isConsultationOpen, setIsConsultationOpen] = useState<boolean>(false);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(['c1']);

  // Customer's "スタイリストに見せる" consultation bookmarks
  const [consultationItems, setConsultationItems] = useState<StylistConsultationItem[]>(() => {
    try {
      const stored = localStorage.getItem('hairstudio10_consultation_items');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [settings, setSettings] = useState<SalonSettings>(() => {
    try {
      const stored = localStorage.getItem('hairstudio10_settings');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed.address?.includes('東京都') || parsed.phone === '03-5400-1010' || !parsed.address?.includes('岡山県美作市')) {
          parsed.address = '〒707-0014 岡山県美作市北山１１７−１';
          parsed.phone = '0120-388-678';
          parsed.subtitle = 'お客様向けデジタルヘアカタログ＆AIシミュレーター';
          localStorage.setItem('hairstudio10_settings', JSON.stringify(parsed));
        }
        return parsed;
      }
    } catch {
      // fallback
    }
    return DEFAULT_SETTINGS;
  });

  const t = translations[currentLang];

  const handleSaveSettings = (newSettings: SalonSettings) => {
    setSettings(newSettings);
    localStorage.setItem('hairstudio10_settings', JSON.stringify(newSettings));
  };

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleAddMultipleServicesToEstimate = (serviceIds: string[]) => {
    setSelectedServiceIds((prev) => {
      const set = new Set([...prev, ...serviceIds]);
      return Array.from(set);
    });
  };

  const handleClearServices = () => {
    setSelectedServiceIds([]);
  };

  const handleApplyStyleFromCounseling = () => {
    setCurrentTab('hairstyle');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveToConsultation = (newItem: StylistConsultationItem) => {
    setConsultationItems((prev) => {
      const exists = prev.some((it) => it.id === newItem.id);
      const updated = exists ? prev : [newItem, ...prev];
      try {
        localStorage.setItem('hairstudio10_consultation_items', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const handleRemoveConsultationItem = (id: string) => {
    setConsultationItems((prev) => {
      const updated = prev.filter((it) => it.id !== id);
      try {
        localStorage.setItem('hairstudio10_consultation_items', JSON.stringify(updated));
      } catch (e) {
        console.error(e);
      }
      return updated;
    });
  };

  const handleClearAllConsultation = () => {
    setConsultationItems([]);
    localStorage.removeItem('hairstudio10_consultation_items');
  };

  // Synchronize document title with salon name
  useEffect(() => {
    document.title = `${settings.salonName} - AI ヘアスタイル・シミュレーター`;
  }, [settings.salonName]);

  const savedConsultationIds = consultationItems.map((it) => it.id);

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-900 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* Top Header: Salon Name, Subtitle, Settings & Language */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        settings={settings}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onSelectTab={setCurrentTab}
        currentTab={currentTab}
      />

      {/* Main Menu Bar: Strictly 1 to 5, 施術同意書, and 従業員マニュアル */}
      <Navigation
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        currentLang={currentLang}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* 1. ヘアスタイルAI生成 */}
        {currentTab === 'hairstyle' && (
          <CatalogTab
            currentLang={currentLang}
            onAddServiceToEstimate={(id) => handleToggleService(id)}
            onAddMultipleServicesToEstimate={handleAddMultipleServicesToEstimate}
            selectedServiceIds={selectedServiceIds}
            salonName={settings.salonName}
            onSaveToConsultation={handleSaveToConsultation}
            savedConsultationIds={savedConsultationIds}
            onOpenConsultationModal={() => setIsConsultationOpen(true)}
          />
        )}

        {/* 2. 着付け、和装AIスタイル */}
        {currentTab === 'kitsuke' && (
          <KitsukeTab
            currentLang={currentLang}
            onAddServiceToEstimate={handleToggleService}
            onAddMultipleServicesToEstimate={handleAddMultipleServicesToEstimate}
            selectedServiceIds={selectedServiceIds}
            salonName={settings.salonName}
            onSaveToConsultation={handleSaveToConsultation}
            savedConsultationIds={savedConsultationIds}
          />
        )}

        {/* 3. ヘアメイクトータルビューティ */}
        {currentTab === 'totalbeauty' && (
          <AiCounselingTab
            currentLang={currentLang}
            onApplyStyle={handleApplyStyleFromCounseling}
            onAddMultipleServices={handleAddMultipleServicesToEstimate}
            salonName={settings.salonName}
            onSaveToConsultation={handleSaveToConsultation}
            savedConsultationIds={savedConsultationIds}
          />
        )}

        {/* 4. 毛染め生成AI */}
        {currentTab === 'color' && (
          <div className="space-y-6 animate-fade-in">
            {/* Top Banner for 4. 毛染め生成AI */}
            <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-amber-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-800/40 relative overflow-hidden">
              <div className="relative z-10 max-w-3xl space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-black bg-amber-400 text-slate-950 tracking-wider">
                    4. 毛染め生成AIシミュレーター
                  </span>
                  <span className="text-xs text-amber-300 font-semibold">
                    透明感のあるカラーに仕上げます
                  </span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
                  {settings.salonName} 毛染め生成AIシミュレーター
                </h2>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                  赤みや黄みを抑えた透明感カラーや、まろやかなミルクティーベージュ、ツヤ感ラベンダーピンクなど、あなたに最も似合う髪色をご自身の写真やモデルでリアルタイムにお試しいただけます。
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
                  <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-amber-400/30 text-amber-300">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>赤み・黄みを抑えた透明感</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-amber-400/30 text-amber-300">
                    <Smile className="w-4 h-4 text-emerald-400" />
                    <span>根元が伸びても目立ちにくい</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-amber-400/30 text-amber-300">
                    <Heart className="w-4 h-4 text-pink-400" />
                    <span>手触りなめらかなツヤ感</span>
                  </div>
                </div>
              </div>
            </div>

            {/* =========================================================================
                【お客様向け操作手順：4. 毛染め生成AI 4ステップガイド】
               ========================================================================= */}
            <StepGuide
              title="毛染めAIシミュレーション かんたん4ステップガイド"
              subtitle="ご自身の写真やモデルで、気になる最新ヘアカラーをリアルタイムに体験"
              badgeColorClass="amber"
              steps={[
                {
                  stepNumber: 1,
                  title: "お顔の写真を準備する",
                  desc: "スマホの写真を選ぶ、カメラで直接撮影、またはモデル写真から選択",
                  icon: <Camera className="w-5 h-5 text-amber-600" />,
                  actionLabel: "写真を準備"
                },
                {
                  stepNumber: 2,
                  title: "サロン厳選カラーを選ぶ",
                  desc: "透け感サンドブラウン、スモーキーグレージュなど人気パレットをタップ",
                  icon: <Palette className="w-5 h-5 text-amber-600" />,
                  actionLabel: "カラーを選ぶ"
                },
                {
                  stepNumber: 3,
                  title: "発色＆ツヤ感を調整",
                  desc: "Before/Afterの分割スライダーを見ながら、好みの発色とツヤに微調整",
                  icon: <Sliders className="w-5 h-5 text-amber-600" />,
                  actionLabel: "スライダー調整"
                },
                {
                  stepNumber: 4,
                  title: "この髪色をスタイリストへ相談",
                  desc: "お気に入りに保存して美容師に見せる、またはカラー見積りに追加",
                  icon: <BookmarkCheck className="w-5 h-5 text-amber-600" />,
                  actionLabel: "相談リストに保存"
                }
              ]}
            />

            {/* Dedicated Color Simulator View */}
            <VirtualColorTryOn
              currentLang={currentLang}
              salonName={settings.salonName}
              onSelectToneForEstimate={(toneName) => {
                handleAddMultipleServicesToEstimate(['col1']);
              }}
              onSaveToConsultation={handleSaveToConsultation}
            />
          </div>
        )}

        {/* 5. パーマ生成AIシミュレーション */}
        {currentTab === 'perm' && (
          <PermTab
            currentLang={currentLang}
            onAddServiceToEstimate={handleToggleService}
            selectedServiceIds={selectedServiceIds}
            salonName={settings.salonName}
            onSaveToConsultation={handleSaveToConsultation}
            savedConsultationIds={savedConsultationIds}
          />
        )}

        {/* 従業員マニュアル (スタッフ専用・暗証番号ロック - ボタンリンクから遷移) */}
        {currentTab === 'staff' && (
          <StaffTab
            currentLang={currentLang}
            salonName={settings.salonName}
          />
        )}

        {/* 施術同意書・事前問診＆料金表（下部に料金表を内包） */}
        {(currentTab === 'consent' || currentTab === 'menu') && (
          <ConsentTab
            currentLang={currentLang}
            salonName={settings.salonName}
            selectedServiceIds={selectedServiceIds}
            onToggleService={handleToggleService}
            onClearServices={handleClearServices}
          />
        )}
      </main>

      {/* =========================================================================
          【要件4：免責・同意事項の追加（フッター付近）】
          「ご利用にあたって：AI画像は仕上がりイメージです。現在の髪質や履歴により実際の仕上がりと異なる場合があります。アップロードされた画像は保存されませんのでご安心ください。」
         ========================================================================= */}
      <footer className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800 mt-auto">
        {/* Prominent Customer Disclaimer Banner */}
        <div className="bg-slate-900 border-b border-slate-800/80 py-4 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex items-start sm:items-center gap-3 text-slate-300">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
            <p className="text-xs sm:text-sm leading-relaxed font-medium">
              {t.customerDisclaimer}
            </p>
          </div>
        </div>

        {/* Salon Branding & Info */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <p className="font-bold text-sm text-slate-200">
              {settings.salonName} • {settings.subtitle}
            </p>
            <p className="text-xs text-slate-400">
              {settings.address} • Tel: {settings.phone} • {settings.openHours}
            </p>
          </div>

          <div className="flex items-center gap-3 text-slate-400 text-xs">
            <span>{settings.instagram}</span>
            <span>•</span>
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="text-amber-400 hover:underline cursor-pointer"
            >
              店舗情報設定
            </button>
            <span>•</span>
            <button
              onClick={() => setCurrentTab('staff')}
              className="text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              従業員マニュアル
            </button>
            <span>•</span>
            <button
              onClick={() => setCurrentTab('consent')}
              className="text-slate-400 hover:text-slate-200 cursor-pointer"
            >
              施術同意書
            </button>
          </div>
        </div>
      </footer>

      {/* Settings Modal */}
      {isSettingsOpen && (
        <SettingsModal
          settings={settings}
          onSave={handleSaveSettings}
          onClose={() => setIsSettingsOpen(false)}
          currentLang={currentLang}
        />
      )}

      {/* Show to Stylist Consultation Modal */}
      {isConsultationOpen && (
        <ConsultationModal
          items={consultationItems}
          onRemoveItem={handleRemoveConsultationItem}
          onClearAll={handleClearAllConsultation}
          onClose={() => setIsConsultationOpen(false)}
          currentLang={currentLang}
          onNavigateToEstimate={() => setCurrentTab('menu')}
        />
      )}
    </div>
  );
}
