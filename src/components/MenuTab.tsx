import React, { useState } from 'react';
import { serviceMenuItems } from '../data/menuData';
import { Language, MenuItem } from '../types';
import { translations } from '../data/translations';
import { Check, Plus, Trash2, Printer, Clock, Sparkles } from 'lucide-react';

interface MenuTabProps {
  currentLang: Language;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onClearServices: () => void;
  salonName: string;
}

export const MenuTab: React.FC<MenuTabProps> = ({
  currentLang,
  selectedServiceIds,
  onToggleService,
  onClearServices,
  salonName
}) => {
  const t = translations[currentLang];
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [applyFirstTimeDiscount, setApplyFirstTimeDiscount] = useState<boolean>(true);

  const filteredItems = serviceMenuItems.filter((item) =>
    activeCategory === 'all' ? true : item.category === activeCategory
  );

  const selectedItems = serviceMenuItems.filter((item) =>
    selectedServiceIds.includes(item.id)
  );

  // Calculations
  const rawSubtotal = selectedItems.reduce((acc, curr) => acc + curr.priceYen, 0);
  const discountMultiplier = applyFirstTimeDiscount ? 0.9 : 1.0;
  const finalTotal = Math.round(rawSubtotal * discountMultiplier);
  const totalDurationMin = selectedItems.reduce((acc, curr) => acc + curr.durationMin, 0);

  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    if (hours === 0) return `${m} min`;
    if (m === 0) return `${hours} hr`;
    return `${hours} hr ${m} min`;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="pb-3 border-b border-slate-200">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {t.menuTitle.replace('Hair Studio 10', salonName)}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-1">
          {t.menuSubtitle}
        </p>
      </div>

      {/* Main Grid: Left Services Table, Right Live Estimate Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Services Section */}
        <div className="lg:col-span-8 space-y-4">
          {/* Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {[
              { id: 'all', label: t.filterAll },
              { id: 'cut', label: t.filterCut },
              { id: 'kitsuke', label: t.filterKitsuke },
              { id: 'makeup', label: t.filterMakeup },
              { id: 'color', label: t.filterColor },
              { id: 'perm', label: t.filterPerm },
              { id: 'treatment', label: t.filterTreatment },
              { id: 'spa', label: 'Head Spa & Care' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  activeCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-4 w-12 text-center">Select</th>
                    <th className="py-3.5 px-4">{t.menuNameHeader}</th>
                    <th className="py-3.5 px-4 hidden sm:table-cell">{t.menuDurationHeader}</th>
                    <th className="py-3.5 px-4 text-right">{t.menuPriceHeader}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredItems.map((item: MenuItem) => {
                    const isSelected = selectedServiceIds.includes(item.id);
                    return (
                      <tr
                        key={item.id}
                        onClick={() => onToggleService(item.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-amber-50/70 hover:bg-amber-50'
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-4 px-4 text-center">
                          <div
                            className={`w-5 h-5 mx-auto rounded-md border flex items-center justify-center transition ${
                              isSelected
                                ? 'bg-amber-500 border-amber-600 text-slate-950 font-bold'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">
                              {item.name[currentLang]}
                            </span>
                            {item.isPopular && (
                              <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                                POPULAR
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-1 max-w-xl">
                            {item.desc[currentLang]}
                          </p>
                          <span className="sm:hidden text-[11px] text-slate-400 mt-1 inline-block">
                            ⏱ {item.durationMin} min
                          </span>
                        </td>
                        <td className="py-4 px-4 text-slate-500 font-medium whitespace-nowrap hidden sm:table-cell">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{item.durationMin} min</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right font-extrabold text-slate-900 whitespace-nowrap">
                          ¥{item.priceYen.toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right: Live Interactive Estimate Card */}
        <div className="lg:col-span-4 sticky top-28">
          <div className="bg-slate-900 text-white rounded-2xl shadow-xl border border-slate-800 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <h3 className="font-bold text-sm tracking-tight text-white">
                  {t.estimateCartTitle}
                </h3>
              </div>
              {selectedItems.length > 0 && (
                <button
                  onClick={onClearServices}
                  className="text-xs text-slate-400 hover:text-red-400 flex items-center gap-1 transition"
                >
                  <Trash2 className="w-3 h-3" />
                  {t.clearCart}
                </button>
              )}
            </div>

            {/* Selected Items List */}
            {selectedItems.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs px-2 leading-relaxed">
                <p>{t.noServicesSelected}</p>
                <p className="mt-2 text-slate-500 text-[11px]">
                  💡 タップしてメニューをお選びください
                </p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                {selectedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-xs bg-slate-800/80 p-2.5 rounded-xl border border-slate-700"
                  >
                    <div className="truncate pr-2">
                      <p className="font-medium text-slate-100 truncate">
                        {item.name[currentLang]}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {item.durationMin} min
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-bold text-amber-300">
                        ¥{item.priceYen.toLocaleString()}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleService(item.id);
                        }}
                        className="text-slate-500 hover:text-red-400 p-1"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Total Duration & Discount toggle */}
            {selectedItems.length > 0 && (
              <div className="pt-3 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    {t.estTime}:
                  </span>
                  <span className="font-bold text-white">
                    {formatDuration(totalDurationMin)}
                  </span>
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none bg-slate-800/50 p-2 rounded-lg border border-slate-700/60">
                  <input
                    type="checkbox"
                    checked={applyFirstTimeDiscount}
                    onChange={(e) => setApplyFirstTimeDiscount(e.target.checked)}
                    className="rounded text-amber-500 focus:ring-0 accent-amber-500 w-4 h-4 cursor-pointer"
                  />
                  <span>{t.firstTimeDiscount}</span>
                </label>

                {/* Pricing Summary */}
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Subtotal:</span>
                    <span>¥{rawSubtotal.toLocaleString()}</span>
                  </div>
                  {applyFirstTimeDiscount && (
                    <div className="flex justify-between text-xs text-emerald-400 font-semibold">
                      <span>10% First Visit:</span>
                      <span>-¥{(rawSubtotal - finalTotal).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between pt-2 border-t border-slate-800">
                    <div>
                      <p className="text-xs font-bold text-slate-300">{t.totalEstimate}</p>
                      <p className="text-[10px] text-slate-500">{t.taxIncluded}</p>
                    </div>
                    <span className="text-2xl font-black text-amber-400 tracking-tight">
                      ¥{finalTotal.toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Print button */}
                <button
                  onClick={handlePrint}
                  className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition shadow-md"
                >
                  <Printer className="w-4 h-4" />
                  {t.printEstimate}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
