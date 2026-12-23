import React, { useState, useEffect } from 'react';
import { Language, StaffAiManual } from '../types';
import { translations } from '../data/translations';
import { staffRecipes, salonDeveloperGuidelines, officialAiManuals } from '../data/staffData';
import {
  Lock,
  Unlock,
  Play,
  Pause,
  RotateCcw,
  BookOpen,
  Clock,
  FilePlus2,
  Check,
  Scissors,
  Sparkles,
  Printer,
  ChevronRight,
  ShieldCheck,
  Layers,
  Wand2,
  Palette
} from 'lucide-react';

interface StaffTabProps {
  currentLang: Language;
  salonName: string;
}

export const StaffTab: React.FC<StaffTabProps> = ({
  currentLang,
  salonName
}) => {
  const t = translations[currentLang];
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('hairstudio10_staff_auth') === 'true';
  });
  const [passcode, setPasscode] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');

  // Selected Manual Tab: 'all' | 1 | 2 | 3 | 4 | 5 | 'recipes'
  const [selectedManualId, setSelectedManualId] = useState<string>('manual-1-cut');

  // Processing Timer State
  const [timerSeconds, setTimerSeconds] = useState<number>(900); // default 15 min
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [timerInitial, setTimerInitial] = useState<number>(900);

  // Stylist Client Formula Notepad State
  const [clientNotes, setClientNotes] = useState<string>('');
  const [savedNoteStatus, setSavedNoteStatus] = useState<string>('');

  useEffect(() => {
    let interval: any = null;
    if (timerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && timerRunning) {
      setTimerRunning(false);
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = 880;
        osc.start();
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
        setTimeout(() => osc.stop(), 1200);
      } catch (e) {
        console.error(e);
      }
      alert(t.timerFinished);
    }
    return () => clearInterval(interval);
  }, [timerRunning, timerSeconds, t.timerFinished]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === '1234') {
      setIsAuthenticated(true);
      sessionStorage.setItem('hairstudio10_staff_auth', 'true');
      setAuthError('');
    } else {
      setAuthError(t.staffInvalidPass);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('hairstudio10_staff_auth');
    setPasscode('');
  };

  const setTimerPreset = (minutes: number) => {
    setTimerRunning(false);
    setTimerSeconds(minutes * 60);
    setTimerInitial(minutes * 60);
  };

  const formatTimerTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSaveNotes = () => {
    localStorage.setItem('hairstudio10_stylist_scratchpad', clientNotes);
    setSavedNoteStatus('保存完了 (Saved)');
    setTimeout(() => setSavedNoteStatus(''), 2000);
  };

  useEffect(() => {
    const saved = localStorage.getItem('hairstudio10_stylist_scratchpad');
    if (saved) setClientNotes(saved);
  }, []);

  const handlePrintManual = () => {
    window.print();
  };

  const activeManual = officialAiManuals.find((m) => m.id === selectedManualId);

  return (
    <div className="space-y-6">
      {/* Staff Header Banner */}
      <div className="p-3.5 rounded-xl bg-slate-900 text-amber-400 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm text-center border border-slate-800">
        <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
        <span>{t.staffBanner.replace('Hair Studio 10', salonName)}</span>
      </div>

      {!isAuthenticated ? (
        /* Password Gate */
        <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 shadow-md text-center space-y-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shadow-inner">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900">{t.staffLoginTitle}</h3>
            <p className="text-xs text-slate-500 mt-1">{t.staffLoginDesc}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder={t.staffPassPlaceholder}
              className="w-full px-4 py-3 text-center tracking-widest text-lg font-bold rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500"
              autoFocus
            />

            {authError && (
              <p className="text-xs font-semibold text-red-600 animate-shake">
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-sm shadow-md transition"
            >
              {t.staffLoginBtn}
            </button>
          </form>

          <p className="text-[11px] text-slate-400">
            Demo Access PIN: <span className="font-mono font-bold text-slate-700">1234</span>
          </p>
        </div>
      ) : (
        /* Authenticated Staff Technical Portal */
        <div className="space-y-6">
          {/* Top Bar with Logout & Print */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-900 text-white p-4 rounded-2xl shadow-md border border-slate-800">
            <div className="flex items-center gap-2.5">
              <span className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <h3 className="text-sm sm:text-base font-bold">
                  {salonName} 生成AI技術再現 5大マニュアル体系
                </h3>
                <p className="text-[11px] text-slate-400">
                  カット・着付け・メイク・カラー・パーマ 工程定義 &amp; 技術基準書
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrintManual}
                className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition shadow-xs"
                title="マニュアルを提出用画像/PDFとして印刷・キャプチャ"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>マニュアル印刷・画像提出用表示</span>
              </button>

              <button
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 border border-slate-700 flex items-center gap-1.5 transition"
              >
                <Unlock className="w-3.5 h-3.5 text-amber-400" />
                <span>{t.staffLogout}</span>
              </button>
            </div>
          </div>

          {/* 5大AIマニュアル 切り替えタブバー */}
          <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
                <Wand2 className="w-3.5 h-3.5 text-amber-600" />
                AI再現技術マニュアル選択（全5種）:
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                提出用キャプチャ対象項目
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
              {officialAiManuals.map((manual) => {
                const isSelected = selectedManualId === manual.id;
                return (
                  <button
                    key={manual.id}
                    onClick={() => setSelectedManualId(manual.id)}
                    className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border ${
                      isSelected
                        ? 'bg-slate-900 text-amber-300 border-slate-900 shadow-md ring-2 ring-amber-400/30'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-black ${
                        isSelected
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {manual.manualNumber}
                    </span>
                    <span>
                      {manual.manualNumber === 1 && 'デザインカットマニュアル'}
                      {manual.manualNumber === 2 && '着付け・和装マニュアル'}
                      {manual.manualNumber === 3 && 'ヘアメイクマニュアル'}
                      {manual.manualNumber === 4 && '毛染め（サンディブラウン等）'}
                      {manual.manualNumber === 5 && 'パーマ（形状記憶・質感）'}
                    </span>
                  </button>
                );
              })}

              <button
                onClick={() => setSelectedManualId('all')}
                className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border ${
                  selectedManualId === 'all'
                    ? 'bg-amber-100 text-amber-900 border-amber-400 shadow-xs ring-1 ring-amber-400'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>全5種 一括表示</span>
              </button>

              <button
                onClick={() => setSelectedManualId('recipes')}
                className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap shrink-0 border ${
                  selectedManualId === 'recipes'
                    ? 'bg-amber-100 text-amber-900 border-amber-400 shadow-xs ring-1 ring-amber-400'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>カラー配合表 &amp; オキシ基準</span>
              </button>
            </div>
          </div>

          {/* Main Manual Content Display Area */}
          {selectedManualId !== 'recipes' && (
            <div className="space-y-8">
              {(selectedManualId === 'all'
                ? officialAiManuals
                : officialAiManuals.filter((m) => m.id === selectedManualId)
              ).map((manual) => (
                <div
                  key={manual.id}
                  className="bg-white rounded-2xl border-2 border-slate-200 shadow-md p-6 sm:p-8 space-y-6 relative overflow-hidden"
                >
                  {/* Submission Header Stamp Block */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b-2 border-slate-100">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-black bg-amber-100 text-amber-900 border border-amber-300">
                          {manual.categoryTag}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 font-semibold">
                          DOC-ID: HS10-AI-MN0{manual.manualNumber}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                        {manual.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1.5 font-medium leading-relaxed">
                        <strong className="text-slate-900">【策定目的】: </strong>
                        {manual.objective}
                      </p>
                    </div>

                    {/* Inspection Sign-off Stamps (for official submission screenshots) */}
                    <div className="flex items-center gap-1 shrink-0 bg-slate-50 p-2 rounded-xl border border-slate-200 text-center">
                      <div className="border border-slate-300 rounded-lg p-1.5 w-16 bg-white">
                        <span className="text-[9px] text-slate-400 block font-semibold">承認印</span>
                        <div className="h-8 flex items-center justify-center font-bold text-xs text-red-600 border border-dashed border-red-300 rounded mt-0.5">
                          承認済
                        </div>
                      </div>
                      <div className="border border-slate-300 rounded-lg p-1.5 w-20 bg-white">
                        <span className="text-[9px] text-slate-400 block font-semibold">技術責任者</span>
                        <div className="h-8 flex items-center justify-center text-[10px] font-bold text-slate-800 mt-0.5 leading-tight">
                          渡辺 聡<br />指導員
                        </div>
                      </div>
                      <div className="border border-slate-300 rounded-lg p-1.5 w-20 bg-white">
                        <span className="text-[9px] text-slate-400 block font-semibold">策定拠点</span>
                        <div className="h-8 flex items-center justify-center text-[10px] font-bold text-slate-700 mt-0.5 leading-tight">
                          岡山美作<br />本店サロン
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Target AI Visual & Required Tools Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-amber-50/70 p-4 rounded-xl border border-amber-200/80 space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                        <Wand2 className="w-3.5 h-3.5 text-amber-600" />
                        AI生成ビジュアル再現ターゲット &amp; 対象顧客
                      </h4>
                      <p className="text-xs text-slate-800 leading-relaxed font-semibold">
                        {manual.targetVisual}
                      </p>
                      <p className="text-xs text-slate-600 pt-1 border-t border-amber-200/50">
                        <strong>対象シーン・顧客: </strong>{manual.targetCustomer}
                      </p>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <Scissors className="w-3.5 h-3.5 text-slate-600" />
                        使用専用機材・薬剤・和装小道具
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 text-xs text-slate-700 font-medium">
                        {manual.requiredTools.map((tool, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            <span>{tool}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Formulation or Structural Parameters Table (if defined) */}
                  {manual.formulationTable && (
                    <div className="bg-slate-900 text-white p-4 rounded-xl shadow-inner space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        再現仕様・薬剤配合 &amp; 構造パラメータ基準値
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {manual.formulationTable.map((item, idx) => (
                          <div
                            key={idx}
                            className="bg-slate-800/80 p-2.5 rounded-lg border border-slate-700 flex flex-col justify-center"
                          >
                            <span className="text-[10px] text-slate-400 font-bold block">
                              {item.label}
                            </span>
                            <span className="font-semibold text-slate-100 mt-0.5">
                              {item.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 5-Step Process Procedure Definition Table (工程定義) */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-extrabold text-slate-900 flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-amber-600" />
                        施術工程定義（全5工程標準作業手順）
                      </h4>
                      <span className="text-xs text-slate-500 font-semibold">
                        標準工程 1 〜 5 順次遂行
                      </span>
                    </div>

                    <div className="border border-slate-200 rounded-xl overflow-hidden shadow-xs">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <tr>
                            <th className="py-2.5 px-3 w-16 text-center">工程</th>
                            <th className="py-2.5 px-3 w-44">工程名・項目</th>
                            <th className="py-2.5 px-3">具体的施術手順 &amp; 再現技術基準</th>
                            <th className="py-2.5 px-3 w-32 hidden sm:table-cell">基準時間 / 比率</th>
                            <th className="py-2.5 px-3 w-48 hidden md:table-cell">重要注意事項・安全管理</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {manual.steps.map((step) => (
                            <tr key={step.stepNumber} className="hover:bg-slate-50/70">
                              <td className="py-3 px-3 text-center align-top">
                                <span className="inline-flex w-6 h-6 items-center justify-center rounded-full bg-slate-900 text-amber-300 font-black text-xs">
                                  {step.stepNumber}
                                </span>
                              </td>
                              <td className="py-3 px-3 font-bold text-slate-900 align-top">
                                {step.stepTitle}
                              </td>
                              <td className="py-3 px-3 text-slate-700 leading-relaxed align-top font-medium">
                                {step.procedure}
                                <div className="sm:hidden text-[10px] text-amber-800 mt-1 font-semibold">
                                  ⏱ 目安: {step.durationOrRatio}
                                </div>
                                <div className="md:hidden text-[10px] text-slate-500 mt-1">
                                  ⚠️ 注意: {step.precautions}
                                </div>
                              </td>
                              <td className="py-3 px-3 font-semibold text-slate-900 align-top whitespace-nowrap hidden sm:table-cell">
                                {step.durationOrRatio}
                              </td>
                              <td className="py-3 px-3 text-slate-600 align-top text-[11px] leading-relaxed hidden md:table-cell">
                                <span className="text-amber-800 font-semibold">⚠️ </span>
                                {step.precautions}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Troubleshooting & Quality Assurance Standards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                      <span className="font-bold text-slate-900 flex items-center gap-1 text-[11px]">
                        💡 プロの技術ポイント &amp; トラブルシューティング
                      </span>
                      <p className="text-slate-600 leading-relaxed font-medium">
                        {manual.troubleshootingTip}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200 text-xs space-y-1">
                      <span className="font-bold text-emerald-900 flex items-center gap-1 text-[11px]">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        仕上がり合格判定基準（クオリティチェック）
                      </span>
                      <p className="text-emerald-800 leading-relaxed font-medium">
                        {manual.qualityStandard}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Color Recipe Table & OX Matrix (when 'recipes' or for supplementary reference) */}
          {(selectedManualId === 'recipes' || selectedManualId === 'all') && (
            <div className="space-y-6 pt-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <h3 className="font-extrabold text-lg text-slate-900">
                      ④ カラー配合レシピ詳細一覧（特殊色サンディブラウン含む）
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      1剤・2剤のグラム単位配合比率および放置時間マニュアル
                    </p>
                  </div>
                  <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                    全6レシピ登録済
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {staffRecipes.map((recipe) => (
                    <div
                      key={recipe.id}
                      className={`p-5 rounded-xl border space-y-3 transition ${
                        recipe.id === 'r2'
                          ? 'border-amber-400 bg-amber-50/40 shadow-xs'
                          : 'border-slate-200 bg-slate-50/70 hover:border-amber-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-white">
                          {recipe.category}
                        </span>
                        <span className="text-xs font-bold text-amber-700">
                          ⏱ {recipe.processingTime}
                        </span>
                      </div>

                      <h4 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                        <span>{recipe.title}</span>
                        {recipe.id === 'r2' && (
                          <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded">
                            注目特殊色
                          </span>
                        )}
                      </h4>

                      <div className="space-y-1.5 text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200 font-medium">
                        <p>
                          <strong className="text-slate-900">{t.recipeBaseLevel}:</strong> {recipe.targetBase}
                        </p>
                        <p>
                          <strong className="text-slate-900">{t.recipeFinishLevel}:</strong> {recipe.targetResult}
                        </p>
                        <p className="text-amber-900 font-bold bg-amber-50 p-1.5 rounded">
                          🧪 {t.recipeFormula}: {recipe.formula}
                        </p>
                        <p>
                          <strong className="text-slate-900">{t.recipeOx}:</strong> {recipe.oxDeveloper} ({recipe.ratio})
                        </p>
                      </div>

                      <div className="text-xs text-slate-600 space-y-1">
                        <p>
                          <span className="font-bold text-slate-800">塗布手順:</span> {recipe.applicationGuide}
                        </p>
                        <p className="text-amber-800">
                          <span className="font-bold">⚠️ {t.recipeTip}:</span> {recipe.troubleshootingTip}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Developer OX Reference Table */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h4 className="text-sm font-bold text-slate-900 mb-3">
                  ■ サロン標準 オキシ（2剤）選定マトリックス
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  {salonDeveloperGuidelines.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="font-bold text-slate-900 block mb-1 text-sm text-amber-700">
                        {item.ox}
                      </span>
                      <p className="text-slate-600 leading-relaxed">{item.usage}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Salon Timer & Stylist Scratchpad Grid (Preserved) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
            {/* Salon Processing Timer */}
            <div className="md:col-span-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-amber-600" />
                  {t.timerSection}
                </span>
                <span className="text-xs text-slate-400">
                  {timerRunning ? '計測中 (Running)' : '停止中 (Idle)'}
                </span>
              </div>

              {/* Big Digital Display */}
              <div className="py-4 text-center bg-slate-950 text-amber-400 font-mono text-5xl font-black rounded-xl border border-slate-800 shadow-inner">
                {formatTimerTime(timerSeconds)}
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex items-center justify-between gap-1.5">
                {[10, 15, 20, 25, 30].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => setTimerPreset(mins)}
                    className="flex-1 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
                  >
                    {mins}m
                  </button>
                ))}
              </div>

              {/* Timer Controls */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  onClick={() => setTimerRunning(!timerRunning)}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                    timerRunning
                      ? 'bg-amber-500 hover:bg-amber-600 text-slate-950'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  {timerRunning ? (
                    <>
                      <Pause className="w-4 h-4" />
                      {t.pauseTimer}
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      {t.startTimer}
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSeconds(timerInitial);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center gap-1.5 transition"
                >
                  <RotateCcw className="w-4 h-4" />
                  {t.resetTimer}
                </button>
              </div>
            </div>

            {/* Quick Stylist Formula Scratchpad */}
            <div className="md:col-span-6 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <FilePlus2 className="w-4 h-4 text-amber-600" />
                  スタッフ用 顧客施術調合メモ
                </span>
                {savedNoteStatus && (
                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    {savedNoteStatus}
                  </span>
                )}
              </div>

              <textarea
                value={clientNotes}
                onChange={(e) => setClientNotes(e.target.value)}
                placeholder="例: 山田様: 根元 9-SandyBrown 30g + 8-Beige 10g + Clear 4g (OX 4.5% 44g)。毛先ドライ塗布、20分放置チェック良好。"
                className="w-full h-32 p-3 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-amber-500 font-mono text-slate-800 resize-none"
              />

              <button
                onClick={handleSaveNotes}
                className="w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition"
              >
                メモを端末に一時保存
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
