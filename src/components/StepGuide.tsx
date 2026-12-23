import React from 'react';
import { ArrowRight } from 'lucide-react';

export interface GuideStep {
  stepNumber: number;
  badgeText?: string;
  title: string;
  desc: string;
  icon: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

interface StepGuideProps {
  title?: string;
  subtitle?: string;
  steps: GuideStep[];
  badgeColorClass?: 'amber' | 'red' | 'pink' | 'teal';
}

export const StepGuide: React.FC<StepGuideProps> = ({
  title = 'カンタン操作 4ステップガイド',
  subtitle = 'タブレットをタップするだけで、理想のスタイルがすぐに見つかります',
  steps,
  badgeColorClass = 'amber'
}) => {
  const badgeColors = {
    amber: 'bg-slate-900 text-amber-400',
    red: 'bg-slate-900 text-red-400',
    pink: 'bg-slate-900 text-pink-400',
    teal: 'bg-slate-900 text-teal-400'
  };

  const actionTextColors = {
    amber: 'text-amber-600',
    red: 'text-red-600',
    pink: 'text-pink-600',
    teal: 'text-teal-600'
  };

  return (
    <section className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-3 border-b border-slate-100">
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
            <span>{title}</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {subtitle}
          </p>
        </div>
        <span className="text-xs font-semibold text-slate-400 hidden sm:inline">
          ※各ステップをタップして直接操作できます
        </span>
      </div>

      {/* 4 Interactive Step Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map((step) => (
          <div
            key={step.stepNumber}
            onClick={step.onAction}
            className="group cursor-pointer rounded-2xl p-5 border-2 border-slate-200/90 hover:border-amber-400 bg-slate-50/70 hover:bg-amber-50/40 transition-all duration-200 flex flex-col justify-between space-y-3 shadow-2xs hover:shadow-md"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-xs font-black px-2.5 py-1 rounded-lg ${badgeColors[badgeColorClass]}`}>
                  {step.badgeText || `STEP ${step.stepNumber}`}
                </span>
                <div className="w-10 h-10 rounded-xl bg-white shadow-2xs border border-slate-200 flex items-center justify-center text-slate-700 group-hover:text-amber-600 transition">
                  {step.icon}
                </div>
              </div>

              <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                {step.title}
              </h4>

              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {step.desc}
              </p>
            </div>

            {step.actionLabel && (
              <span className={`text-[11px] font-bold ${actionTextColors[badgeColorClass]} group-hover:underline flex items-center gap-1 pt-2`}>
                {step.actionLabel} <ArrowRight className="w-3 h-3" />
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
