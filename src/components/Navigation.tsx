import React from 'react';
import { 
  Sparkles, 
  Crown, 
  Palette, 
  Waves, 
  Lock, 
  ClipboardCheck, 
  HeartHandshake
} from 'lucide-react';
import { Language, TabType } from '../types';
import { translations } from '../data/translations';

interface NavigationProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  currentLang: Language;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentTab,
  onSelectTab,
  currentLang
}) => {
  const t = translations[currentLang];

  // The exact menu items: 1 to 5, 施術同意書, 従業員マニュアル
  const navItems: { id: TabType; numberBadge?: string; label: string; icon: React.ReactNode; isStaff?: boolean; isConsent?: boolean }[] = [
    {
      id: 'hairstyle',
      numberBadge: '1',
      label: 'ヘアスタイルAI生成',
      icon: <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
    },
    {
      id: 'kitsuke',
      numberBadge: '2',
      label: '着付け、和装AIスタイル',
      icon: <Crown className="w-4 h-4 text-red-500 shrink-0" />
    },
    {
      id: 'totalbeauty',
      numberBadge: '3',
      label: 'ヘアメイクトータルビューティ',
      icon: <HeartHandshake className="w-4 h-4 text-pink-500 shrink-0" />
    },
    {
      id: 'color',
      numberBadge: '4',
      label: '毛染め生成AI',
      icon: <Palette className="w-4 h-4 text-amber-600 shrink-0" />
    },
    {
      id: 'perm',
      numberBadge: '5',
      label: 'パーマ生成AIシミュレーション',
      icon: <Waves className="w-4 h-4 text-teal-500 shrink-0" />
    },
    {
      id: 'consent',
      label: '施術同意書',
      icon: <ClipboardCheck className="w-4 h-4 text-emerald-600 shrink-0" />,
      isConsent: true
    },
    {
      id: 'staff',
      label: '従業員マニュアル',
      icon: <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />,
      isStaff: true
    }
  ];

  return (
    <div className="sticky top-16 z-40 bg-white border-b border-slate-200/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-1.5 sm:gap-2 py-2.5 overflow-x-auto scrollbar-none">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;

            if (item.isStaff) {
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer border shrink-0 ${
                    isActive
                      ? 'bg-slate-900 text-amber-300 border-slate-900 shadow-md ring-2 ring-amber-400/40'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                  title="スタッフ専用技術マニュアル（暗証番号認証）"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            }

            if (item.isConsent) {
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer border shrink-0 ${
                    isActive
                      ? 'bg-slate-900 text-emerald-300 border-slate-900 shadow-md ring-2 ring-emerald-400/40'
                      : 'bg-emerald-50/70 hover:bg-emerald-100/70 text-emerald-950 border-emerald-200'
                  }`}
                  title="施術同意書（下部に料金表を掲載）"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-2 px-3 sm:px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold transition-all whitespace-nowrap cursor-pointer border shrink-0 ${
                  isActive
                    ? 'bg-slate-900 text-amber-300 border-slate-900 shadow-md ring-2 ring-amber-400/40'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-950 border-slate-200 hover:border-slate-300'
                }`}
              >
                {item.numberBadge && (
                  <span
                    className={`w-5 h-5 rounded-lg flex items-center justify-center text-[11px] font-black shrink-0 ${
                      isActive
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    {item.numberBadge}
                  </span>
                )}
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
