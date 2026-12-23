import React from 'react';
import { Settings, Scissors, Globe } from 'lucide-react';
import { Language, SalonSettings, TabType } from '../types';
import { translations } from '../data/translations';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  settings: SalonSettings;
  onOpenSettings: () => void;
  onSelectTab: (tab: TabType) => void;
  currentTab: TabType;
}

export const Header: React.FC<HeaderProps> = ({
  currentLang,
  onLanguageChange,
  settings,
  onOpenSettings,
  onSelectTab,
}) => {
  const t = translations[currentLang];

  return (
    <header className="sticky top-0 z-50 bg-slate-950 text-white border-b border-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Salon Branding */}
        <div 
          onClick={() => onSelectTab('hairstyle')}
          className="flex items-center gap-3 cursor-pointer shrink-0"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20 shrink-0">
            <Scissors className="w-5 h-5 text-slate-950 rotate-90" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-xl tracking-tight text-white">
                {settings.salonName || t.appName}
              </span>
            </div>
            <p className="text-xs text-amber-300 font-medium hidden sm:block">
              AI ヘアスタイル・シミュレーター（お客様専用タブレット）
            </p>
          </div>
        </div>

        {/* Right Controls (Settings & Language Switcher) */}
        <div className="flex items-center gap-2 shrink-0">

          {/* Settings Trigger */}
          <button
            onClick={onOpenSettings}
            className="p-2 sm:px-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition cursor-pointer"
            title={t.settings}
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* Language Switcher */}
          <div className="relative flex items-center">
            <div className="pointer-events-none absolute left-2 text-slate-400">
              <Globe className="w-3.5 h-3.5" />
            </div>
            <select
              value={currentLang}
              onChange={(e) => onLanguageChange(e.target.value as Language)}
              className="appearance-none bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold pl-7 pr-6 py-1.5 sm:py-2 rounded-xl border border-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500 cursor-pointer"
            >
              <option value="ja">JP</option>
              <option value="en">EN</option>
              <option value="zh">ZH</option>
              <option value="ko">KO</option>
              <option value="fr">FR</option>
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};
