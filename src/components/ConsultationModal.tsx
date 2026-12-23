import React from 'react';
import { X, BookmarkCheck, Trash2, Scissors, Sparkles, Check, ArrowRight } from 'lucide-react';
import { StylistConsultationItem, Language } from '../types';
import { translations } from '../data/translations';

interface ConsultationModalProps {
  items: StylistConsultationItem[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onClose: () => void;
  currentLang: Language;
  onNavigateToEstimate: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  items,
  onRemoveItem,
  onClearAll,
  onClose,
  currentLang,
  onNavigateToEstimate
}) => {
  const t = translations[currentLang];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-950 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
              <BookmarkCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-black text-white">
                スタイリストに見せる「なりたい」スタイルメモ
              </h3>
              <p className="text-xs text-amber-300">
                お席に担当美容師が参りましたら、こちらの画面をそのままお見せください
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center text-sm font-bold transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1">
          {items.length === 0 ? (
            <div className="py-16 text-center text-slate-400 space-y-3">
              <BookmarkCheck className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="font-bold text-slate-700 text-sm">
                まだ保存されたスタイルはありません
              </p>
              <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
                ヘアカタログやシミュレーターで「★ 美容師に見せるリストに保存」を押すと、こちらに保存されスタイリストに一目で伝わります。
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-bold text-slate-800">
                  保存済みスタイル: {items.length}件
                </span>
                <button
                  onClick={onClearAll}
                  className="text-slate-400 hover:text-red-500 flex items-center gap-1 font-semibold cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>すべてクリア</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl border-2 border-amber-300/80 bg-amber-50/40 space-y-3 flex flex-col justify-between shadow-2xs relative"
                  >
                    <div className="space-y-2">
                      <div className="relative h-44 rounded-xl overflow-hidden bg-slate-900 shadow-inner">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        {item.toneName && (
                          <div className="absolute bottom-2 left-2 bg-slate-950/85 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-lg border border-white/20 flex items-center gap-1.5">
                            {item.toneColor && (
                              <span
                                className="w-3 h-3 rounded-full border border-white/60"
                                style={{ backgroundColor: item.toneColor }}
                              />
                            )}
                            <span>{item.toneName}</span>
                          </div>
                        )}
                        <span className="absolute top-2 right-2 bg-slate-950/80 text-white text-[10px] font-medium px-2 py-0.5 rounded">
                          {item.addedAt} 保存
                        </span>
                      </div>

                      <h4 className="font-extrabold text-sm text-slate-900 leading-snug">
                        {item.title}
                      </h4>

                      {item.notes && (
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                          {item.notes}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 border-t border-amber-200/60 flex items-center justify-between">
                      <span className="text-[11px] font-bold text-amber-900 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-amber-600" />
                        <span>相談候補</span>
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-xs text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                        title="削除"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            ご希望の長さやお悩みについて、担当スタイリストが丁寧にご相談に応じます。
          </p>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              閉じる
            </button>
            <button
              onClick={() => {
                onClose();
                onNavigateToEstimate();
              }}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span>料金とお見積りを確認する</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
