import React from 'react';
import { HairStyle, Language } from '../types';
import { translations } from '../data/translations';
import { X, Sparkles, Clock, UserCheck, Scissors, Plus, Check, CheckCircle2 } from 'lucide-react';
import { serviceMenuItems } from '../data/menuData';

interface StyleDetailModalProps {
  style: HairStyle | null;
  currentLang: Language;
  onClose: () => void;
  onOpenColorSim: (style: HairStyle) => void;
  onAddServicesToEstimate: (serviceIds: string[]) => void;
  selectedServiceIds: string[];
}

export const StyleDetailModal: React.FC<StyleDetailModalProps> = ({
  style,
  currentLang,
  onClose,
  onOpenColorSim,
  onAddServicesToEstimate,
  selectedServiceIds
}) => {
  if (!style) return null;

  const t = translations[currentLang];
  const matchingServices = serviceMenuItems.filter((item) =>
    style.recommendedServiceIds.includes(item.id)
  );
  const areAllAdded = matchingServices.every((s) => selectedServiceIds.includes(s.id));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
              {style.tag[currentLang]}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              {style.title[currentLang]}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center text-sm font-bold transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-7 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Image Section */}
            <div className="space-y-3">
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-inner bg-slate-100">
                <img
                  src={style.image}
                  alt={style.title[currentLang]}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-slate-900/85 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-xl border border-white/20">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/50"
                    style={{ backgroundColor: style.toneColor }}
                  />
                  <span>{style.toneName[currentLang]}</span>
                </div>
              </div>

              {/* Try on button */}
              <button
                onClick={() => {
                  onClose();
                  onOpenColorSim(style);
                }}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>このスタイルでカラー試着シミュレーターを開く</span>
              </button>
            </div>

            {/* Information Section */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  スタイルの特徴・仕上がり
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">
                  {style.description[currentLang]}
                </p>
              </div>

              {/* Customer Benefits */}
              {style.customerBenefits?.[currentLang] && (
                <div className="bg-amber-50/70 p-3.5 rounded-2xl border border-amber-200/80 space-y-1.5 text-xs">
                  <p className="font-bold text-amber-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>このスタイルで実感できるメリット</span>
                  </p>
                  <ul className="space-y-1 text-slate-800 font-medium">
                    {style.customerBenefits[currentLang].map((b, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Attributes (Care, Face shape, Styling) */}
              <div className="space-y-2.5 pt-1">
                <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <UserCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">{t.recommendedFace}</p>
                    <p className="text-slate-600 mt-0.5">{style.faceMatch[currentLang]}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">{t.maintenanceLevel}</p>
                    <p className="text-slate-600 mt-0.5">{style.maintenanceLevel[currentLang]}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                  <Scissors className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-bold text-slate-800">{t.stylingAdvice}</p>
                    <p className="text-slate-600 mt-0.5">{style.stylingAdvice[currentLang]}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Salon Menu Bundle */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <span>このスタイルを再現するおすすめ施術メニュー</span>
              </h4>
              <button
                onClick={() => onAddServicesToEstimate(style.recommendedServiceIds)}
                className={`text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1.5 transition cursor-pointer border ${
                  areAllAdded
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {areAllAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>見積に追加済み</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-3.5 h-3.5 text-amber-400" />
                    <span>まとめて見積に追加 ({matchingServices.length})</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {matchingServices.map((service) => (
                <div
                  key={service.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                >
                  <div className="truncate pr-2">
                    <p className="font-semibold text-slate-900 truncate">
                      {service.name[currentLang]}
                    </p>
                    <p className="text-slate-500 text-[11px] mt-0.5">約{service.durationMin}分</p>
                  </div>
                  <span className="font-black text-slate-900 shrink-0">
                    ¥{service.priceYen.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
