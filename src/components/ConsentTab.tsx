import React, { useState, useRef, useEffect } from 'react';
import { Language, ConsentRecord, MenuItem } from '../types';
import { translations } from '../data/translations';
import { serviceMenuItems } from '../data/menuData';
import { 
  ClipboardCheck, 
  Check, 
  RotateCcw, 
  AlertTriangle, 
  Search, 
  Trash2, 
  Printer, 
  ShieldCheck, 
  FileText,
  Clock,
  Sparkles,
  Info,
  Calendar,
  CheckCircle2,
  X
} from 'lucide-react';

interface ConsentTabProps {
  currentLang: Language;
  salonName: string;
  selectedServiceIds?: string[];
  onToggleService?: (serviceId: string) => void;
  onClearServices?: () => void;
}

export const ConsentTab: React.FC<ConsentTabProps> = ({
  currentLang,
  salonName,
  selectedServiceIds: externalSelectedIds,
  onToggleService: externalToggleService,
  onClearServices: externalClearServices
}) => {
  const t = translations[currentLang];
  const [activeSubTab, setActiveSubTab] = useState<'new' | 'records'>('new');

  // Internal selection state fallback if not supplied via props
  const [internalSelectedIds, setInternalSelectedIds] = useState<string[]>([]);
  const selectedServiceIds = externalSelectedIds ?? internalSelectedIds;

  const handleToggleService = (id: string) => {
    if (externalToggleService) {
      externalToggleService(id);
    } else {
      setInternalSelectedIds(prev =>
        prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
      );
    }
  };

  const handleClearServices = () => {
    if (externalClearServices) {
      externalClearServices();
    } else {
      setInternalSelectedIds([]);
    }
  };

  // Form State
  const [customerName, setCustomerName] = useState<string>('');
  const [furigana, setFurigana] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [ageGroup, setAgeGroup] = useState<string>('30代');
  const [visitType, setVisitType] = useState<string>('初めてのご来店');

  // Safety Screening State
  const [hasDiamineAllergy, setHasDiamineAllergy] = useState<boolean>(false);
  const [hasScalpSensitivity, setHasScalpSensitivity] = useState<boolean>(false);
  const [hasRecentBleach, setHasRecentBleach] = useState<boolean>(false);
  const [hasSkinInjury, setHasSkinInjury] = useState<boolean>(false);
  const [isPregnantOrNursing, setIsPregnantOrNursing] = useState<boolean>(false);
  const [hasMedication, setHasMedication] = useState<boolean>(false);
  const [patchTestAgreed, setPatchTestAgreed] = useState<boolean>(true);
  const [additionalNotes, setAdditionalNotes] = useState<string>('');

  // Agreement & Signature
  const [acceptedTerms, setAcceptedTerms] = useState<boolean>(false);
  const [hasSignature, setHasSignature] = useState<boolean>(false);
  const [savedSuccessMsg, setSavedSuccessMsg] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [savedRecords, setSavedRecords] = useState<ConsentRecord[]>([]);
  const [viewingRecord, setViewingRecord] = useState<ConsentRecord | null>(null);

  // Price List (料金表) State
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [applyFirstTimeDiscount, setApplyFirstTimeDiscount] = useState<boolean>(true);

  // Canvas Reference for Signature
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawing = useRef<boolean>(false);

  // Load saved records from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('hairstudio10_consent_records');
      if (stored) {
        setSavedRecords(JSON.parse(stored));
      }
    } catch {
      // fallback
    }
  }, []);

  // Initialize Canvas
  const setupCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const ratio = Math.max(window.devicePixelRatio || 1, 1);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    ctx.scale(ratio, ratio);

    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  };

  useEffect(() => {
    if (activeSubTab === 'new') {
      const timer = setTimeout(setupCanvas, 120);
      return () => clearTimeout(timer);
    }
  }, [activeSubTab]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    isDrawing.current = true;
    setHasSignature(true);

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const handleSaveConsent = () => {
    if (!customerName.trim()) {
      alert(currentLang === 'ja' ? 'お客様のお名前をご入力ください' : 'Please enter customer name');
      return;
    }
    if (!acceptedTerms) {
      alert(currentLang === 'ja' ? '重要事項への同意チェックをお願いいたします' : 'Please agree to terms');
      return;
    }

    const canvas = canvasRef.current;
    const signatureDataUrl = canvas ? canvas.toDataURL('image/png') : '';

    const newRecord: ConsentRecord = {
      id: 'CR-' + Date.now().toString(36).toUpperCase(),
      createdAt: new Date().toLocaleString(),
      customerName: customerName.trim(),
      furigana: furigana.trim(),
      phone: phone.trim(),
      ageGroup,
      visitType,
      hasDiamineAllergy,
      hasScalpSensitivity,
      hasRecentBleach,
      hasSkinInjury,
      isPregnantOrNursing,
      hasMedication,
      patchTestAgreed,
      additionalNotes: additionalNotes.trim(),
      acceptedTerms,
      signatureDataUrl,
      verifiedByStaff: 'Staff Verified'
    };

    const updated = [newRecord, ...savedRecords];
    setSavedRecords(updated);
    try {
      localStorage.setItem('hairstudio10_consent_records', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }

    setSavedSuccessMsg(t.consentSavedSuccess + ` (同意書番号: ${newRecord.id})`);
    setTimeout(() => {
      setSavedSuccessMsg('');
      setActiveSubTab('records');
    }, 1600);
  };

  const handleDeleteRecord = (id: string) => {
    if (confirm(currentLang === 'ja' ? 'この同意書レコードを削除しますか？' : 'Delete this consent record?')) {
      const updated = savedRecords.filter((r) => r.id !== id);
      setSavedRecords(updated);
      localStorage.setItem('hairstudio10_consent_records', JSON.stringify(updated));
    }
  };

  const filteredRecords = savedRecords.filter((r) =>
    r.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Price List Calculations
  const filteredMenuItems = serviceMenuItems.filter((item) =>
    activeCategory === 'all' ? true : item.category === activeCategory
  );

  const selectedItems = serviceMenuItems.filter((item) =>
    selectedServiceIds.includes(item.id)
  );

  const rawSubtotal = selectedItems.reduce((acc, curr) => acc + curr.priceYen, 0);
  const discountMultiplier = applyFirstTimeDiscount ? 0.9 : 1.0;
  const finalTotal = Math.round(rawSubtotal * discountMultiplier);
  const totalDurationMin = selectedItems.reduce((acc, curr) => acc + curr.durationMin, 0);

  const formatDuration = (mins: number) => {
    const hours = Math.floor(mins / 60);
    const m = mins % 60;
    if (hours === 0) return `${m}分`;
    if (m === 0) return `${hours}時間`;
    return `${hours}時間${m}分`;
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-700/60 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-400 text-slate-950 tracking-wider flex items-center gap-1.5">
              <ClipboardCheck className="w-3.5 h-3.5" />
              施術同意書・安全確認
            </span>
            <span className="text-xs text-emerald-300 font-semibold">
              安心・安全なサロンワークのための事前同意
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            {salonName} 施術同意書・安全確認事項
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            お客様に安心・安全な施術をご提供するため、施術前の確認事項および同意書へのご署名をお願いしております。
            本ページの下部には、当サロンの「施術料金表＆お見積りシミュレーター」も掲載しておりますので、あわせてご確認いただけます。
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
            <div className="flex items-center gap-1.5 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-emerald-400/30 text-emerald-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>事前問診＆アレルギー保護</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-emerald-400/30 text-emerald-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>10日間無料技術保証制度</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-emerald-400/30 text-emerald-300">
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>ページ下部に料金表を常時掲載</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtab Switcher (新規同意書作成 vs 保存済み同意書一覧) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-600" />
          <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
            施術前カウンセリング＆同意書入力
          </h2>
        </div>

        <div className="flex items-center gap-1.5 bg-slate-200/80 p-1.5 rounded-2xl text-xs font-bold shrink-0">
          <button
            onClick={() => setActiveSubTab('new')}
            className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'new'
                ? 'bg-slate-900 text-white shadow-md font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <ClipboardCheck className="w-4 h-4 text-emerald-400" />
            <span>新規同意書作成</span>
          </button>
          <button
            onClick={() => setActiveSubTab('records')}
            className={`px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
              activeSubTab === 'records'
                ? 'bg-slate-900 text-white shadow-md font-extrabold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>保存済み同意書一覧</span>
            <span className="w-5 h-5 rounded-full bg-emerald-500 text-slate-950 font-black text-[11px] flex items-center justify-center">
              {savedRecords.length}
            </span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          SECTION 1: 施術同意書フォーム (新規作成 or 保存一覧)
         ========================================================================= */}
      {activeSubTab === 'new' ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-9 shadow-sm space-y-8">
          {savedSuccessMsg && (
            <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl flex items-center gap-3 text-emerald-900 text-sm font-bold animate-fade-in shadow-xs">
              <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0" />
              <span>{savedSuccessMsg}</span>
            </div>
          )}

          {/* 1. お客様基本情報 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center">
                1
              </span>
              <h3 className="font-extrabold text-base text-slate-900">
                お客様基本情報
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  お客様氏名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="例: 山田 花子"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  フリガナ
                </label>
                <input
                  type="text"
                  value={furigana}
                  onChange={(e) => setFurigana(e.target.value)}
                  placeholder="例: ヤマダ ハナコ"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  お電話番号
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="例: 090-1234-5678"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    年代
                  </label>
                  <select
                    value={ageGroup}
                    onChange={(e) => setAgeGroup(e.target.value)}
                    className="w-full px-2.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium bg-white"
                  >
                    <option value="10代">10代</option>
                    <option value="20代">20代</option>
                    <option value="30代">30代</option>
                    <option value="40代">40代</option>
                    <option value="50代">50代</option>
                    <option value="60代以上">60代以上</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    ご来店区分
                  </label>
                  <select
                    value={visitType}
                    onChange={(e) => setVisitType(e.target.value)}
                    className="w-full px-2.5 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium bg-white"
                  >
                    <option value="初めてのご来店">初めて</option>
                    <option value="再来（リピート）">再来</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* 2. 施術前セーフティ問診（アレルギー・頭皮・毛髪履歴） */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center">
                  2
                </span>
                <h3 className="font-extrabold text-base text-slate-900">
                  施術前セーフティ問診（アレルギー・頭皮・毛髪状態の確認）
                </h3>
              </div>
              <span className="text-xs text-slate-500 hidden sm:inline">
                安全な薬剤選定のためにご協力をお願いいたします
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {[
                {
                  id: 'diamine',
                  title: '1. ジアミンアレルギー・過去のヘアカラーでの皮膚トラブル',
                  desc: '過去にヘアカラーや白髪染めで、かゆみ・赤み・腫れ・ジアミンアレルギー等を経験されたことはありますか？',
                  state: hasDiamineAllergy,
                  setter: setHasDiamineAllergy,
                  critical: true,
                  warning: '要頭皮保護オイル塗布・ノンジアミンカラーまたはマニキュアをご提案いたします'
                },
                {
                  id: 'scalp',
                  title: '2. 現在の頭皮状態（傷・湿疹・日焼け・ヒリつき）',
                  desc: '現在、頭皮にしみ・傷・湿疹・日焼け・かゆみなど気になる皮膚トラブルはありますか？',
                  state: hasScalpSensitivity,
                  setter: setHasScalpSensitivity,
                  warning: '保護スプレーの塗布や根元を空けたゼロテク塗布で対応いたします'
                },
                {
                  id: 'bleach',
                  title: '3. 過去1年以内のケミカル履歴（ブリーチ・黒染め・縮毛矯正・ヘナ）',
                  desc: '過去1年以内にブリーチ・黒染め・縮毛矯正・パーマ・セルフカラー・ヘナ等の履歴はありますか？',
                  state: hasRecentBleach,
                  setter: setHasRecentBleach,
                  warning: 'ダメージ度合いと履歴に応じた薬剤強度（プレックス補修）を慎重に選定します'
                },
                {
                  id: 'skin',
                  title: '4. お肌の敏感度・アルコール消毒過敏体質',
                  desc: 'アルコール消毒やエタノール等でお肌が赤くなったり、化粧品や金属等で刺激を感じやすい体質ですか？',
                  state: hasSkinInjury,
                  setter: setHasSkinInjury,
                  warning: '低刺激処方およびイヤーキャップ・フェイスガーゼ等で保護いたします'
                },
                {
                  id: 'pregnancy',
                  title: '5. ご妊娠中または授乳中',
                  desc: '現在、ご妊娠中または授乳中ですか？（ホルモンバランス変化や薬剤のにおいへの配慮を行います）',
                  state: isPregnantOrNursing,
                  setter: setIsPregnantOrNursing,
                  warning: 'においの少ない薬剤を選定し、体調や姿勢に常に配慮しながら進めます'
                },
                {
                  id: 'medication',
                  title: '6. 服用中のお薬（皮膚科処方薬・ステロイド等）',
                  desc: '現在、皮膚科等の処方薬や抗ヒスタミン剤、ステロイド軟膏等をご使用中ですか？',
                  state: hasMedication,
                  setter: setHasMedication,
                  warning: 'お肌のバリア機能に配慮したマイルドな施術工程を適用します'
                },
                {
                  id: 'patchtest',
                  title: '7. パッチテスト（48時間前皮膚試験）の説明確認',
                  desc: '染毛剤のパッチテスト説明を理解し、当日の即日施術を希望されますか？',
                  state: patchTestAgreed,
                  setter: setPatchTestAgreed,
                  isAgreement: true
                }
              ].map((item) => (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition ${
                    item.state && item.critical
                      ? 'bg-red-50/80 border-red-300'
                      : item.state && !item.isAgreement
                      ? 'bg-amber-50/70 border-amber-300'
                      : 'bg-slate-50/80 border-slate-200'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900">
                          {item.title}
                        </span>
                        {item.critical && item.state && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black text-red-700 bg-red-100 px-2 py-0.5 rounded-full">
                            <AlertTriangle className="w-3 h-3" />
                            最重要確認
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {item.desc}
                      </p>
                      {item.state && item.warning && (
                        <p className="text-xs font-bold text-amber-800 flex items-center gap-1.5 pt-1">
                          <Info className="w-3.5 h-3.5 shrink-0" />
                          <span>当店の対応方針: {item.warning}</span>
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => item.setter(false)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer border ${
                          !item.state
                            ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                            : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-300'
                        }`}
                      >
                        いいえ
                      </button>
                      <button
                        type="button"
                        onClick={() => item.setter(true)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer border ${
                          item.state
                            ? item.critical
                              ? 'bg-red-600 text-white border-red-700 shadow-xs'
                              : 'bg-emerald-600 text-white border-emerald-700 shadow-xs'
                            : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-300'
                        }`}
                      >
                        はい
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* 追加のご要望・気になる点 */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  スタイリストへ伝えておきたいご要望・髪のお悩み・不安な点（任意）
                </label>
                <textarea
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="例: 首元に薬剤が触れるのが苦手です / 耳まわりを丁寧に保護してほしい / 過去にパーマがかかりにくかった 等"
                  className="w-full p-3 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium h-20 resize-none"
                />
              </div>
            </div>
          </div>

          {/* 3. 施術重要説明および同意事項（詳細約款8条） */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center">
                3
              </span>
              <h3 className="font-extrabold text-base text-slate-900">
                施術に関する重要説明および同意約款（全8条）
              </h3>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 max-h-72 overflow-y-auto text-xs text-slate-700 leading-relaxed space-y-3 shadow-inner">
              <div className="font-bold text-slate-900 text-sm pb-1 border-b border-slate-200">
                【{salonName} 施術同意約款・安全ガイドライン】
              </div>
              <p className="font-medium text-slate-600">
                当サロンでは、お客様の美しさと安心・安全を何よりも大切にしております。施術にあたり、以下の各条項をご確認いただきますようお願いいたします。
              </p>

              <div className="space-y-2.5">
                <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1">
                    第1条【事前カウンセリングと説明確認】
                  </span>
                  当サロンではお客様の安全と理想の仕上がりを第一に考え、施術工程・使用薬剤・期待される効果について事前の丁寧な説明を行い、ご納得の上で施術を開始いたします。
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1">
                    第2条【毛髪履歴と仕上がりに関する確認】
                  </span>
                  過去のブリーチ、縮毛矯正、黒染め、セルフカラー等の履歴や毛髪のダメージレベルにより、1回の施術でご希望の明度・発色・質感が難しい場合があり、毛髪保護を最優先した施術工程をご案内いたします。
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1">
                    第3条【アレルギー既往歴の申告義務】
                  </span>
                  過去にカラー剤等で皮膚異常を感じられた経験がある場合は必ず事前にお申し出ください。頭皮保護オイルの塗布やノンジアミン薬剤への変更など適切な安全対策を講じます。
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1">
                    第4条【パッチテスト及び即日施術への同意】
                  </span>
                  皮膚アレルギー試験（パッチテスト）の事前案内を理解した上で、即日施術を希望される場合は、事前カウンセリングに基づき自己の判断と同意のもとで施術を受けることとします。
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1">
                    第5条【施術中の違和感と中断申告】
                  </span>
                  施術中に頭皮の熱感・かゆみ・痛みなど少しでも異常やご気分の変化を感じられた際は、遠慮なくスタッフにお知らせください。速やかに薬剤の水洗・冷却・施術中断等の処置を行います。
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1">
                    第6条【貴重品・お召し物の管理】
                  </span>
                  薬剤の飛散防止に万全の配慮をしておりますが、万が一の付着を防ぐため貴金属類はお外しいただき、貴重品はお手元または専用ロッカーにて自己管理をお願いいたします。
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1">
                    第7条【技術保証・無料お直し制度（10日間）】
                  </span>
                  万が一仕上がりにご不都合（カラーの色むら、パーマの落ち、カットライン等）が生じた場合は、施術日より10日以内にご連絡いただくことで無料にてお直し施術を承ります。
                </div>

                <div className="bg-white p-3 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-900 block mb-1">
                    第8条【個人情報の適正管理】
                  </span>
                  ご記入いただいた氏名、連絡先、同意内容は安全な施術履歴の管理のみに使用し、法令に基づく場合を除き第三者に提供することはございません。
                </div>
              </div>
            </div>

            {/* 同意チェックボックス */}
            <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl">
              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="mt-1 rounded text-emerald-600 focus:ring-0 accent-emerald-600 w-5 h-5 cursor-pointer shrink-0"
                />
                <span className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                  上記すべての施術同意事項および注意事項を確認し、十分理解した上で施術に同意いたします。
                </span>
              </label>
            </div>
          </div>

          {/* 4. 電子ご署名（サイン） */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 font-black text-xs flex items-center justify-center">
                  4
                </span>
                <div>
                  <h3 className="font-extrabold text-base text-slate-900">
                    お客様 電子ご署名 (サイン)
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    枠内を指またはタッチペン等でなぞってご署名ください
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={clearCanvas}
                className="text-xs text-slate-600 hover:text-slate-900 flex items-center gap-1.5 font-bold px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>書き直す</span>
              </button>
            </div>

            <div className="border-2 border-dashed border-slate-300 rounded-2xl overflow-hidden bg-slate-50 hover:bg-white transition relative shadow-inner">
              <canvas
                ref={canvasRef}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="w-full h-40 cursor-crosshair touch-none"
              />
              {!hasSignature && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-slate-400 text-xs sm:text-sm font-medium">
                  ✍️ ここに指またはペンでご署名ください
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span>署名日時: {new Date().toLocaleDateString()} {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              <span className="text-emerald-700 font-semibold">🔒 SSL暗号化セキュア記録</span>
            </div>
          </div>

          {/* 送信・保存ボタン */}
          <button
            onClick={handleSaveConsent}
            className="w-full py-4 px-6 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-base flex items-center justify-center gap-3 shadow-xl hover:shadow-2xl transition cursor-pointer"
          >
            <ClipboardCheck className="w-5 h-5 text-emerald-400" />
            <span>同意して施術同意書を保存する</span>
          </button>
        </div>
      ) : (
        /* 保存済み同意書一覧 */
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-extrabold text-lg text-slate-900">
                保存済み施術同意書一覧 ({filteredRecords.length}件)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                店舗の端末に保存された同意書の確認・印刷が行えます
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="お客様氏名または同意書IDで検索..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>
          </div>

          {filteredRecords.length === 0 ? (
            <div className="py-16 text-center text-slate-400 space-y-2">
              <ClipboardCheck className="w-10 h-10 mx-auto text-slate-300" />
              <p className="text-sm font-semibold">保存された同意書はありません</p>
              <p className="text-xs text-slate-400">「新規同意書作成」タブから登録いただけます</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRecords.map((record) => (
                <div
                  key={record.id}
                  className="p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3 relative hover:bg-slate-50 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md">
                          {record.id}
                        </span>
                        {record.visitType && (
                          <span className="text-[10px] font-semibold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-md">
                            {record.visitType}
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-extrabold text-slate-900 mt-1">
                        {record.customerName}
                        {record.furigana && (
                          <span className="text-xs font-normal text-slate-500 ml-2">
                            ({record.furigana})
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-slate-500">
                        {record.phone || '電話番号なし'} • {record.createdAt}
                      </p>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setViewingRecord(record)}
                        className="p-2 text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-200 transition"
                        title="詳細を表示"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => window.print()}
                        className="p-2 text-slate-500 hover:text-slate-900 rounded-xl hover:bg-slate-200 transition"
                        title="印刷"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteRecord(record.id)}
                        className="p-2 text-slate-400 hover:text-red-600 rounded-xl hover:bg-red-50 transition"
                        title="削除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Allergy Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {record.hasDiamineAllergy ? (
                      <span className="text-[10px] font-bold bg-red-100 text-red-700 px-2 py-0.5 rounded flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        ジアミン過敏歴あり
                      </span>
                    ) : (
                      <span className="text-[10px] font-medium bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                        ジアミン歴なし
                      </span>
                    )}

                    {record.hasScalpSensitivity && (
                      <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded">
                        頭皮刺激注意
                      </span>
                    )}
                    {record.hasRecentBleach && (
                      <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                        ブリーチ・履歴あり
                      </span>
                    )}
                  </div>

                  {/* Signature Thumbnail */}
                  {record.signatureDataUrl && (
                    <div className="pt-2 border-t border-slate-200">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                        電子署名:
                      </p>
                      <div className="h-16 bg-white rounded-xl border border-slate-200 p-1 flex items-center justify-center">
                        <img
                          src={record.signatureDataUrl}
                          alt="Customer Signature"
                          className="max-h-full object-contain"
                        />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Record Details Modal */}
      {viewingRecord && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl border border-slate-200 animate-scale-up">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <span className="text-[10px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                  {viewingRecord.id}
                </span>
                <h3 className="text-lg font-black text-slate-900 mt-1">
                  施術同意書 詳細情報
                </h3>
              </div>
              <button
                onClick={() => setViewingRecord(null)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl">
                <div>
                  <span className="text-slate-400 block">氏名</span>
                  <span className="font-bold text-sm text-slate-900">{viewingRecord.customerName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">電話番号</span>
                  <span className="font-bold text-sm text-slate-900">{viewingRecord.phone || '未登録'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">年代</span>
                  <span className="font-semibold text-slate-800">{viewingRecord.ageGroup || '-'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">来店区分</span>
                  <span className="font-semibold text-slate-800">{viewingRecord.visitType || '-'}</span>
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <span className="font-bold text-slate-900 block">問診回答内容:</span>
                <ul className="space-y-1 text-slate-600">
                  <li>• ジアミンアレルギー: {viewingRecord.hasDiamineAllergy ? '⚠️ あり' : 'なし'}</li>
                  <li>• 頭皮トラブル・刺激: {viewingRecord.hasScalpSensitivity ? '⚠️ あり' : 'なし'}</li>
                  <li>• 過去1年のブリーチ/縮毛矯正: {viewingRecord.hasRecentBleach ? '⚠️ あり' : 'なし'}</li>
                  <li>• お肌の敏感度/アルコール過敏: {viewingRecord.hasSkinInjury ? '⚠️ あり' : 'なし'}</li>
                  <li>• 妊娠中/授乳中: {viewingRecord.isPregnantOrNursing ? 'はい' : 'いいえ'}</li>
                </ul>
              </div>

              {viewingRecord.additionalNotes && (
                <div className="bg-slate-50 p-3 rounded-xl">
                  <span className="font-bold text-slate-900 block mb-1">お客様からのご要望:</span>
                  <p className="text-slate-600">{viewingRecord.additionalNotes}</p>
                </div>
              )}

              {viewingRecord.signatureDataUrl && (
                <div className="pt-2">
                  <span className="font-bold text-slate-900 block mb-1">電子署名:</span>
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-200 flex items-center justify-center h-28">
                    <img src={viewingRecord.signatureDataUrl} alt="Signature" className="max-h-full object-contain" />
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => setViewingRecord(null)}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs"
            >
              閉じる
            </button>
          </div>
        </div>
      )}

      {/* =========================================================================
          SECTION 2: 施術料金表＆お見積りシミュレーター (下部へ配置)
         ========================================================================= */}
      <div className="pt-6 border-t-2 border-slate-200/80 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-slate-950">
                料金表・お見積り
              </span>
              <span className="text-xs text-slate-500 font-semibold">
                すべて消費税込み・明朗会計
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
              {salonName} 施術メニュー＆料金表
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              お好みのメニューをタップすると、合計概算料金と目安施術時間がその場ですぐに計算されます。
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handlePrint}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>料金表を印刷</span>
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {[
            { id: 'all', label: 'すべてのメニュー' },
            { id: 'cut', label: 'カット' },
            { id: 'color', label: 'カラー・毛染め' },
            { id: 'perm', label: 'パーマ' },
            { id: 'treatment', label: 'トリートメント' },
            { id: 'kitsuke', label: '着付け・和装' },
            { id: 'makeup', label: 'ヘアメイク' },
            { id: 'spa', label: 'ヘッドスパ' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-extrabold whitespace-nowrap transition cursor-pointer border ${
                activeCategory === cat.id
                  ? 'bg-slate-900 text-amber-300 border-slate-900 shadow-sm'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Pricing Layout: Left Menu List, Right Sticky Estimate Cart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Table */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 text-xs font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-4 w-12 text-center">選択</th>
                    <th className="py-3.5 px-4">メニュー名＆お客様メリット</th>
                    <th className="py-3.5 px-4 hidden sm:table-cell">目安時間</th>
                    <th className="py-3.5 px-4 text-right">料金 (税込)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredMenuItems.map((item: MenuItem) => {
                    const isSelected = selectedServiceIds.includes(item.id);
                    return (
                      <tr
                        key={item.id}
                        onClick={() => handleToggleService(item.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? 'bg-amber-50/70 hover:bg-amber-50'
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <td className="py-4 px-4 text-center">
                          <div
                            className={`w-5 h-5 mx-auto rounded-lg border flex items-center justify-center transition ${
                              isSelected
                                ? 'bg-amber-500 border-amber-600 text-slate-950 font-black'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-slate-900 text-sm">
                              {item.name[currentLang] || item.name.ja}
                            </span>
                            {item.isPopular && (
                              <span className="text-[10px] font-black bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                                人気
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-500 mt-1 max-w-xl leading-relaxed">
                            {item.desc[currentLang] || item.desc.ja}
                          </p>
                          {item.customerBenefits && (
                            <p className="text-[11px] font-semibold text-emerald-700 mt-1 flex items-center gap-1">
                              ✨ {item.customerBenefits[currentLang] || item.customerBenefits.ja}
                            </p>
                          )}
                          <span className="sm:hidden text-[11px] text-slate-400 mt-1 inline-block">
                            ⏱ 目安 {item.durationMin}分
                          </span>
                        </td>
                        <td className="py-4 px-4 text-slate-500 font-medium whitespace-nowrap hidden sm:table-cell">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            <span>{item.durationMin}分</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right font-black text-slate-900 whitespace-nowrap text-base">
                          ¥{item.priceYen.toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Live Estimate Cart */}
          <div className="lg:col-span-4 sticky top-28">
            <div className="bg-slate-900 text-white rounded-3xl shadow-xl border border-slate-800 p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <h3 className="font-extrabold text-sm tracking-tight text-white">
                    本日のお見積り・合計シミュレーション
                  </h3>
                </div>
                {selectedItems.length > 0 && (
                  <button
                    onClick={handleClearServices}
                    className="text-xs text-slate-400 hover:text-red-400 flex items-center gap-1 transition cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>クリア</span>
                  </button>
                )}
              </div>

              {/* Selected items list */}
              {selectedItems.length === 0 ? (
                <div className="py-8 text-center text-slate-400 text-xs px-2 leading-relaxed space-y-2">
                  <p>左側のメニュー表をタップすると、合計金額とお時間がすぐに分かります</p>
                  <p className="text-amber-400/90 text-[11px] font-semibold">
                    💡 複数メニューの組み合わせも自由にお試しいただけます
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
                          {item.name[currentLang] || item.name.ja}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {item.durationMin}分
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-bold text-amber-300">
                          ¥{item.priceYen.toLocaleString()}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleService(item.id);
                          }}
                          className="text-slate-500 hover:text-red-400 p-1 cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Estimate Calculations */}
              {selectedItems.length > 0 && (
                <div className="pt-3 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      目安所要時間:
                    </span>
                    <span className="font-black text-white">
                      {formatDuration(totalDurationMin)}
                    </span>
                  </div>

                  <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer select-none bg-slate-800/60 p-2.5 rounded-xl border border-slate-700">
                    <input
                      type="checkbox"
                      checked={applyFirstTimeDiscount}
                      onChange={(e) => setApplyFirstTimeDiscount(e.target.checked)}
                      className="rounded text-amber-500 focus:ring-0 accent-amber-500 w-4 h-4 cursor-pointer"
                    />
                    <span className="font-semibold">初回ご来店 10%OFF を適用</span>
                  </label>

                  {/* Pricing Total */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>メニュー小計:</span>
                      <span>¥{rawSubtotal.toLocaleString()}</span>
                    </div>
                    {applyFirstTimeDiscount && (
                      <div className="flex justify-between text-xs text-emerald-400 font-semibold">
                        <span>初回ご優待 (10%OFF):</span>
                        <span>-¥{(rawSubtotal - finalTotal).toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex items-baseline justify-between pt-2 border-t border-slate-800">
                      <div>
                        <p className="text-xs font-bold text-slate-300">概算お見積り合計</p>
                        <p className="text-[10px] text-slate-500">消費税込み</p>
                      </div>
                      <span className="text-2xl font-black text-amber-400 tracking-tight">
                        ¥{finalTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handlePrint}
                    className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 transition shadow-md cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>お見積りを保存・印刷する</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
