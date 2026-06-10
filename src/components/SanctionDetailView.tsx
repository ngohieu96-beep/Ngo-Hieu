/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Check, 
  FileText, 
  Scale, 
  Printer, 
  Send, 
  Share2, 
  ZoomIn, 
  Maximize2, 
  TrendingUp, 
  Info, 
  Building2, 
  ExternalLink,
  ShieldCheck,
  AlertOctagon,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SanctionDecision } from '../types';

interface SanctionDetailViewProps {
  decision: SanctionDecision;
  onUpdateStep: (step: 'draw' | 'approve' | 'issue' | 'comply') => void;
}

export default function SanctionDetailView({ decision, onUpdateStep }: SanctionDetailViewProps) {
  // Mock zoom index or fullscreen toggle for the preview
  const [isFullscreenPreview, setIsFullscreenPreview] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Convert step to readable Vietnamese name
  const stepsList = [
    { id: 'draw', label: 'Trình ký', icon: FileText },
    { id: 'approve', label: 'Phê duyệt', icon: ShieldCheck },
    { id: 'issue', label: 'Ban hành', icon: Send },
    { id: 'comply', label: 'Thi hành', icon: UserCheck }
  ];

  // Helper function to check step progression
  const getStepStatus = (stepId: string) => {
    const order = ['draw', 'approve', 'issue', 'comply'];
    const currentIndex = order.indexOf(decision.workflowStep);
    const targetIndex = order.indexOf(stepId);

    if (currentIndex > targetIndex) return 'completed';
    if (currentIndex === targetIndex) return 'active';
    return 'upcoming';
  };

  // Advance the workflow logic
  const handleAdvanceWorkflow = () => {
    if (decision.workflowStep === 'draw') {
      onUpdateStep('approve');
      triggerToast('Đã gửi trình thẩm định báo cáo trình phê duyệt đến Thiếu tướng Nguyễn Văn B thành công.');
    } else if (decision.workflowStep === 'approve') {
      onUpdateStep('issue');
      triggerToast('Thiếu tướng đã phê duyệt hoàn tất. Chuyển hồ sơ sang giai đoạn Ban hành văn bản chính thức.');
    } else if (decision.workflowStep === 'issue') {
      onUpdateStep('comply');
      triggerToast('Đã ban hành quyết định hành chính số quyết định #QDXP. Gửi thông báo đến Kho bạc và Doanh nghiệp vi phạm.');
    } else {
      triggerToast('Hồ sơ xử lý này đã hoàn thành toàn vẹn tất cả thủ tục thi hành pháp chế.');
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Toast Alert pop-up popup */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 max-w-sm p-4 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-800 flex items-start gap-3"
          >
            <div className="p-1.5 bg-red-600/10 text-red-500 rounded-lg">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-tight">Cập Nhật Trạng Thái</h4>
              <p className="text-[12px] text-slate-350 mt-1 leading-normal">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Header and quick Search bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Chi tiết Quyết định Xử phạt</h1>
          <p className="text-sm text-slate-500 mt-1">
            Theo dõi tiến trình ban hành quyết định xử lý vi phạm hành chính và quản lý thu nộp ngân sách.
          </p>
        </div>
        
        {/* Sync search bar mock */}
        <div className="relative w-full md:w-64">
          <input
            type="text"
            readOnly
            value={decision.id}
            className="w-full pl-3 pr-10 py-2 border border-slate-300 rounded-lg text-sm text-slate-800 font-mono font-bold bg-slate-50 text-slate-600"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] uppercase font-bold text-slate-400">Cases</span>
        </div>
      </div>

      {/* Workflow Progress block */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm relative overflow-hidden">
        {/* Background line behind steps */}
        <div className="absolute top-[42px] left-12 right-12 h-0.5 bg-slate-100 -z-0 hidden md:block" />
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          {stepsList.map((step) => {
            const status = getStepStatus(step.id);
            const StepIcon = step.icon;

            return (
              <div 
                key={step.id} 
                onClick={() => onUpdateStep(step.id as any)}
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                {/* Visual node style changes depending on status */}
                <div 
                  className={`w-11 h-11 rounded-full flex items-center justify-center transition-all shadow-sm ${
                    status === 'completed'
                      ? 'bg-slate-900 text-white border-2 border-slate-900'
                      : status === 'active'
                        ? 'bg-red-650 text-white ring-4 ring-red-100 border-2 border-red-700'
                        : 'bg-white text-slate-400 border-2 border-slate-200 hover:border-slate-350'
                  }`}
                >
                  {status === 'completed' ? (
                    <Check className="w-5 h-5 text-red-200" />
                  ) : (
                    <StepIcon className="w-[18px] h-[18px]" />
                  )}
                </div>
                
                <span 
                  className={`text-xs font-bold ${
                    status === 'active' 
                      ? 'text-slate-900' 
                      : 'text-slate-500 group-hover:text-slate-700'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Grid: Form Left and Paper Document Right */}
      <div className="grid grid-cols-12 gap-6 items-start">
        
        {/* Left column decision details form */}
        <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
          
          {/* Authority Info banner block */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex flex-col md:flex-row justify-between items-start gap-4">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cơ quan ban hành biểu</p>
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-slate-500" /> {decision.issuingAuthority}
                </h3>
                <p className="text-xs text-slate-500">{decision.department}</p>
              </div>

              <div className="text-left md:text-right flex flex-col items-start md:items-end">
                <span className="bg-slate-100 text-slate-900 border border-slate-150 px-3 py-1 font-mono text-[11px] font-extrabold rounded-full block mb-2 shadow-inner">
                  {decision.id}
                </span>
                <div>
                  <p className="text-[9.5px] uppercase font-bold text-slate-400">Người ký phê duyệt</p>
                  <p className="text-xs font-extrabold text-slate-900">{decision.approverName}</p>
                  <p className="text-[10.5px] text-slate-500 italic">{decision.approverRole}</p>
                </div>
              </div>
            </div>
          </section>

          {/* Violator detailed info card */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
              <span className="p-1.5 bg-red-50 text-red-700 rounded-lg">
                <Building2 className="w-4 h-4" />
              </span>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Thông tin Đối tượng vi phạm</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1 md:col-span-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Doanh nghiệp / Cá nhân vi phạm</span>
                <p className="text-sm font-bold text-slate-900 mt-0.5">{decision.violator.fullName}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Mã số thuế / Số định danh</span>
                <p className="text-xs font-mono font-bold text-slate-700 mt-0.5">{decision.violator.idNumber}</p>
              </div>

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">Người đại diện pháp luật</span>
                <p className="text-xs font-bold text-slate-700 mt-0.5">{decision.violator.jobOrRepresentative}</p>
              </div>

              <div className="col-span-1 md:col-span-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Địa chỉ văn phòng chính thức</span>
                <p className="text-xs text-slate-650 mt-0.5">{decision.violator.address}</p>
              </div>
            </div>
          </section>

          {/* Violator action and legal basis rules matches screenshot layout */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-red-50 text-red-700 rounded-lg">
                  <Scale className="w-4 h-4" />
                </span>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Căn cứ pháp lý &amp; Hành vi</h3>
              </div>
              
              {/* Linked record references to original report doc */}
              <button 
                onClick={() => triggerToast(`Đang chuyển hướng xem nguyên bản biên bản gốc ${decision.docId}...`)}
                className="text-slate-900 hover:text-slate-600 text-[11px] font-extrabold flex items-center gap-1 hover:underline"
              >
                BB số {decision.docId}
                <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-start gap-3">
                <div className="p-2 bg-red-100 text-red-800 rounded-lg mt-0.5">
                  <Scale className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{decision.decreeApplied}</h4>
                  <p className="text-[11px] text-slate-500 leading-normal mt-0.5">
                    Hội đồng chế tài quy định về xử phạt vi phạm hành chính trong lĩnh vực bảo vệ tài nguyên môi trường quốc gia.
                  </p>
                </div>
              </div>

              <div className="p-4 border border-slate-150 bg-slate-50/50 rounded-xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">MÔ TẢ HÀNH VI VI PHẠM PHÁP CHẾ CLST</span>
                <p className="text-xs font-medium italic text-slate-700 leading-relaxed">
                  "{decision.violationBehavior}"
                </p>
              </div>
            </div>
          </section>

          {/* Section D: Confiscated Items details list */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
              <span className="p-1.5 bg-red-50 text-red-700 rounded-lg">
                <Scale className="w-4 h-4" />
              </span>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Biện pháp tịch thu, giữ tang vật</h3>
            </div>

            <div className="overflow-x-auto border border-slate-150 rounded-lg">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-semibold uppercase border-b border-slate-250">
                  <tr>
                    <th className="px-4 py-2.5">STT</th>
                    <th className="px-4 py-2.5">Tên tang vật / Phương tiện</th>
                    <th className="px-4 py-2.5">Số lượng</th>
                    <th className="px-4 py-2.5">Tình trạng thực chứng</th>
                    <th className="px-4 py-2.5 text-right">Giải quyết</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150 font-medium text-slate-700">
                  {decision.evidences.map((ev, index) => (
                    <tr key={ev.name} className="hover:bg-slate-50">
                      <td className="px-4 py-3">{String(index + 1).padStart(2, '0')}</td>
                      <td className="px-4 py-3 font-semibold text-slate-900">{ev.name}</td>
                      <td className="px-4 py-3 text-slate-650">{ev.quantity}</td>
                      <td className="px-4 py-3 text-slate-500">{ev.status}</td>
                      <td className="px-4 py-3 text-right">
                        <span 
                          className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                            ev.treatment.includes('Tạm giữ')
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-red-100 text-red-800 border-red-200/50 border'
                          }`}
                        >
                          {ev.treatment}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section E: Sanctions payments totals with red highlighted callout */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-2">
              <span className="p-1.5 bg-red-50 text-red-700 rounded-lg">
                <Scale className="w-4 h-4" />
              </span>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Nội dung phạt &amp; Địa điểm nộp</h3>
            </div>

            <div className="space-y-4">
              
              {/* Financial fines total highlighted block */}
              <div className="bg-red-50/50 border-l-4 border-red-700 rounded-r-xl p-4 flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold text-red-800 uppercase tracking-wider block mb-1">Tổng tiền phạt (Số &amp; Chữ)</span>
                  <p className="text-2xl font-black text-red-700 font-mono tracking-tight">
                    {decision.fineAmount.toLocaleString('vi-VN')} VNĐ
                  </p>
                  <p className="text-xs font-semibold italic text-slate-500 mt-1">({decision.fineAmountWords})</p>
                </div>
                
                <div className="text-left md:text-right">
                  <span className="text-[10px] font-bold text-slate-450 uppercase block">Thời hạn chấp hành</span>
                  <p className="text-base font-extrabold text-slate-900 mt-0.5">{decision.termDays} ngày</p>
                  <p className="text-[9px] text-slate-400 mt-1 italic">Kể từ ngày nhận tống đạt quyết định</p>
                </div>
              </div>

              {/* National treasury account info card */}
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-start gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                  <div>
                    <span className="text-[10px] font-bold text-slate-450 uppercase block">Nộp trực tiếp tại Kho bạc</span>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">{decision.treasuryName}</p>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-450 uppercase block">Số tài khoản nộp ngân sách nhà nước</span>
                    <p className="text-sm font-mono font-bold text-red-700 mt-0.5">{decision.accountNumber}</p>
                  </div>
                </div>
              </div>

              {/* Supplementary rules and actions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-450 uppercase block mb-1.5">Phạt bổ sung</span>
                  <ul className="list-disc list-inside text-xs font-medium text-slate-700 space-y-1">
                    {decision.additionalSanctions.map((san) => (
                      <li key={san}>{san}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl">
                  <span className="text-[10px] font-bold text-slate-450 uppercase block mb-1.5">Biện pháp khắc phục hậu quả</span>
                  <p className="text-xs text-slate-600 font-medium italic">
                    {decision.remedialMeasures}
                  </p>
                  <p className="text-[10px] font-bold text-slate-900 underline mt-2">
                    Hạn thời thực thi: {decision.remedyTermDays} ngày
                  </p>
                </div>
              </div>

            </div>
          </section>

          {/* Form Action triggers at bottom */}
          <div className="flex flex-wrap items-center justify-end gap-3.5 mb-6">
            <button
              onClick={() => triggerToast('Đang gửi dữ liệu dự thảo sang máy in PDF...')}
              className="px-5 py-3 border border-slate-300 rounded-lg text-slate-700 bg-white font-semibold text-sm hover:bg-slate-50 transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Printer className="w-4 h-4 text-slate-500" /> In dự thảo
            </button>
            <button
              onClick={() => triggerToast('Đã gửi thông báo số quyết định đến các bên có quyền và nghĩa vụ liên quan.')}
              className="px-5 py-3 border border-slate-300 rounded-lg text-slate-700 bg-white font-semibold text-sm hover:bg-slate-50 transition-colors flex items-center gap-2 cursor-pointer shadow-sm"
            >
              <Share2 className="w-4 h-4 text-slate-500" /> Gửi thông báo
            </button>
            <button
              onClick={handleAdvanceWorkflow}
              className="px-7 py-3 bg-slate-900 border border-slate-800 text-white rounded-lg font-bold text-sm hover:bg-slate-850 transition-all flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4 text-red-400 rotate-45" /> 
              {decision.workflowStep === 'draw' 
                ? 'Trình ký Quyết định' 
                : decision.workflowStep === 'approve'
                  ? 'Ban hành quyết định'
                  : decision.workflowStep === 'issue'
                    ? 'Chuyển trạng thái thi hành'
                    : 'Đã thi hành xong'}
            </button>
          </div>

        </div>

        {/* Right side panel containing the Paper Decision Preview (PDF look) */}
        <section className="col-span-12 lg:col-span-5 sticky top-24">
          <div className="bg-slate-100 border border-slate-200 rounded-xl p-4">
            
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-1.5">
                <FileText className="w-4.5 h-4.5 text-slate-500" />
                <p className="text-xs font-bold text-slate-600 uppercase">Xem trước văn bản gốc</p>
              </div>

              {/* PDF zoom lightbox triggers */}
              <div className="flex gap-1.5">
                <button 
                  onClick={() => setIsFullscreenPreview(true)}
                  className="p-1.5 bg-white border border-slate-250 hover:bg-slate-50 rounded-lg shadow-sm"
                  title="Xem phóng lớn"
                >
                  <ZoomIn className="w-4 h-4 text-slate-500" />
                </button>
                <button 
                  onClick={() => setIsFullscreenPreview(true)}
                  className="p-1.5 bg-white border border-slate-250 hover:bg-slate-50 rounded-lg shadow-sm"
                  title="Toàn màn hình"
                >
                  <Maximize2 className="w-4 h-4 text-slate-500" />
                </button>
              </div>
            </div>

            {/* Paper Document Representation matching guidelines and screenshots */}
            <div className="bg-white aspect-[1/1.414] w-full p-6 shadow-xl border border-slate-200 text-[#1a1a1a] text-[8.5px] leading-relaxed relative font-serif select-none overflow-hidden">
              
              {/* Draft Watermark */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] select-none pointer-events-none rotate-[-40deg]">
                <p className="text-[44px] font-bold tracking-widest uppercase">DỰ THẢO KHỞI TẠO</p>
              </div>

              {/* Letterhead Header */}
              <div className="flex justify-between items-start mb-4">
                <div className="text-center w-[45%]">
                  <p className="font-bold text-[8px] uppercase tracking-wide">ỦY BAN NHÂN DÂN</p>
                  <p className="font-bold text-[8.5px] uppercase tracking-wider">THÀNH PHỐ HỒ CHÍ MINH</p>
                  <p className="font-bold text-[8px] border-b border-slate-900 inline-block px-1 mt-0.5 pb-0.5 uppercase">CÔNG AN THÀNH PHỐ</p>
                  <p className="mt-1 font-sans text-[7.5px] text-slate-500">Số: 892 /QĐ-XPHC</p>
                </div>

                <div className="text-center w-[52%]">
                  <p className="font-bold text-[8.5px] uppercase tracking-wide text-stone-900">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
                  <p className="font-bold text-[8px] mt-0.5">Độc lập - Tự do - Hạnh phúc</p>
                  <p className="border-b border-stone-800 w-20 mx-auto mt-1"></p>
                  <p className="mt-1 text-[7.5px] italic text-stone-550">TP. Hồ Chí Minh, ngày 10 tháng 06 năm 2026</p>
                </div>
              </div>

              {/* Decree Title style */}
              <div className="text-center font-bold text-[10px] my-4 uppercase leading-relaxed text-stone-900">
                <p>QUYẾT ĐỊNH</p>
                <p className="text-[9.5px]">Xử phạt vi phạm hành chính trong lĩnh vực bảo vệ tài nguyên môi trường</p>
              </div>

              {/* Pre justifications bases references */}
              <div className="space-y-1 text-justify text-[8px] italic leading-relaxed text-stone-750 mb-3.5 font-serif">
                <p>Căn cứ Luật Xử lý vi phạm hành chính Việt Nam ngày 20 tháng 6 năm 2012;</p>
                <p>Căn cứ quy định xử phạt của Nghị định số 45/2022/NĐ-CP của Chính phủ quy định về điều tra, xử lý vi phạm hành chính lĩnh vực môi trường;</p>
                <p>Căn cứ Biên bản vi phạm hành chính số 124/BB-VPHC thực hiện kiểm tra hiện trường ngày 15/05/2024;</p>
                <p>Theo đề nghị của Trưởng phòng Cảnh sát phòng chống tội phạm về Môi trường,</p>
              </div>

              <p className="font-bold text-center text-[9px] uppercase tracking-widest mb-1.5">QUYẾT ĐỊNH:</p>

              {/* Decision paragraphs matching state */}
              <div className="space-y-1.5 text-stone-850 text-[8px] leading-relaxed text-justify">
                <p>
                  <span className="font-bold">Điều 1.</span> Áp dụng biện pháp xử phạt vi phạm hành chính đối với đối tượng: <span className="font-bold uppercase">{decision.violator.fullName}</span>.
                </p>
                <p>
                  Mã số thuế: {decision.violator.idNumber}. Đại diện pháp nhân bởi: {decision.violator.jobOrRepresentative}.
                </p>
                
                <p>
                  <span className="font-bold">Điều 2.</span> Các hình thức xử phạt bổ trợ và khắc phục hậu quả đi kèm:
                </p>
                <p>
                  1. Phạt nộp ngân sách số tiền: <span className="font-bold">{decision.fineAmount.toLocaleString('vi-VN')} VNĐ</span> {decision.fineAmountWords}. Đóng phạt tại {decision.treasuryName}.
                </p>
                <p>
                  2. Chế tài khác: Tước quyền sử dụng Giấy phép vận hành 03 tháng. Đình chỉ dây chuyền xả lỗi.
                </p>
                <p>
                  3. Khắc phục: {decision.remedialMeasures}
                </p>
                <p>
                  <span className="font-bold">Điều 3.</span> Quyết định này có hiệu lực kể từ ngày ký biên bản...
                </p>
              </div>

              {/* Footer Sign areas */}
              <div className="mt-6 pt-2 border-t border-slate-100 grid grid-cols-2 text-[7.5px] items-start text-stone-700">
                <div className="space-y-0.5">
                  <p className="font-bold italic underline">Nơi nhận biểu:</p>
                  <p>- Như Điều 1 (để thi hành);</p>
                  <p>- Kho bạc nhà nước Q1;</p>
                  <p>- Lưu trữ hồ sơ VP.</p>
                </div>

                <div className="text-center flex flex-col items-center">
                  <p className="font-bold uppercase tracking-wider text-[8px]">GIÁM ĐỐC CÔNG AN THÀNH PHỐ</p>
                  <p className="font-bold uppercase mt-0.5">NGƯỜI KÝ PHÊ DUYỆT CHÍNH</p>
                  <div className="h-10 flex items-center justify-center text-slate-400 italic text-[7px] select-none">
                    (Chữ ký công vụ, đóng dấu điện tử CA)
                  </div>
                  <p className="font-bold uppercase text-[8px] text-stone-900">{decision.approverName}</p>
                </div>
              </div>

            </div>

            {/* Sync notation indicator bar */}
            <div className="mt-4 flex justify-center text-xs text-slate-500 font-semibold gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-900 inline-block align-middle mt-1" />
              <span>Dữ liệu đồng bộ trực tiếp từ biên bản MBB01</span>
            </div>

          </div>
        </section>

      </div>

      {/* Fullscreen A4 zoom preview modal dialog */}
      {isFullscreenPreview && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-6 z-50 overflow-y-auto">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 relativ max-h-[96vh] overflow-y-auto relative text-slate-900">
            <button
              onClick={() => setIsFullscreenPreview(false)}
              className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full font-bold shadow transition-all text-slate-650"
              title="Đóng bản phóng to"
            >
              ×
            </button>
            
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-slate-250">
              <h3 className="text-sm font-extrabold flex items-center gap-1.5">
                <FileText className="w-5 h-5 text-red-700" /> VĂN BẢN QUYẾT ĐỊNH PHÁP ĐIỂN CHÍNH THỨC
              </h3>
              <button 
                onClick={() => {
                  window.print();
                }} 
                className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold flex items-center gap-1"
              >
                <Printer className="w-4 h-4" /> Gửi lệnh In văn bản
              </button>
            </div>

            {/* Scale-up high-resolution content paper */}
            <div className="p-8 font-serif leading-loose text-justify text-xs text-[#0a0a0a] min-h-[800px] border border-slate-100">
              {/* Header */}
              <div className="flex justify-between mb-8 text-[11px]">
                <div className="text-center w-[45%]">
                  <p className="font-bold">ỦY BAN NHÂN DÂN</p>
                  <p className="font-bold">THÀNH PHỐ HỒ CHÍ MINH</p>
                  <p className="font-bold border-b border-black inline-block px-3 pb-0.5">CÔNG AN THÀNH PHỐ</p>
                  <p className="mt-1 font-sans">Số: 892 /QĐ-XPHC</p>
                </div>
                <div className="text-center w-[50%]">
                  <p className="font-bold">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
                  <p className="font-semibold">Độc lập - Tự do - Hạnh phúc</p>
                  <p className="border-b border-black w-24 mx-auto pb-0.5 mt-0.5"></p>
                  <p className="mt-1 italic">TP. Hồ Chí Minh, ngày 10 tháng 06 năm 2026</p>
                </div>
              </div>

              {/* Title */}
              <div className="text-center font-bold text-sm my-6 uppercase">
                <p>QUYẾT ĐỊNH</p>
                <p className="text-[12px]">Xử phạt vi phạm hành chính trong lĩnh vực bảo vệ tài nguyên môi trường</p>
              </div>

              {/* Body legal justifications */}
              <div className="space-y-2 text-stone-850 mb-6 italic">
                <p>- Căn cứ Luật Xử lý vi phạm hành chính Việt Nam ngày 20 tháng 6 năm 2012;</p>
                <p>- Căn cứ quy định xử phạt chính quy của Nghị định số 45/2022/NĐ-CP của Chính phủ về phòng kiểm tra và lập chứng cứ bảo vệ môi trường;</p>
                <p>- Căn cứ theo Biên bản vi phạm hành chính số 124/BB-VPHC chính trực ban chuyên viên cấp huyện;</p>
                <p>- Xét tính chất mức độ sai sót và đề nghị của Phòng CSGT TP. Hồ Chí Minh,</p>
              </div>

              <p className="font-bold text-center uppercase tracking-widest my-4">QUYẾT ĐỊNH:</p>

              {/* Main content detailed clauses */}
              <div className="space-y-4">
                <p>
                  <span className="font-bold">Điều 1.</span> Áp dụng khung hình thức kỷ luật xử lý vi phạm đối với: <span className="font-bold uppercase text-red-700">{decision.violator.fullName}</span>.
                </p>
                <p>
                  Mã số doanh nghiệp và MST hành chính: {decision.violator.idNumber}. Đại diện diện pháp luật: {decision.violator.jobOrRepresentative}. Địa chỉ trụ sở ghi nhận: {decision.violator.address}.
                </p>

                <p>
                  <span className="font-bold">Điều 2.</span> Nội dung chi tiết xử phạt tài chính và các nghĩa vụ đi kèm của đối tượng vi phạm:
                </p>
                
                <div className="pl-4 space-y-2">
                  <p>1. Tổng hạn đóng phạt tiền: <span className="font-bold text-red-600">{decision.fineAmount.toLocaleString('vi-VN')} VNĐ</span> ({decision.fineAmountWords} nộp vào kho bạc công vụ).</p>
                  <p>2. Nơi thực hiện thụ lý nộp ngân sách kiểm duyệt: {decision.treasuryName}. Tài khoản nộp phạt: {decision.accountNumber}. Thời gian: {decision.termDays} ngày.</p>
                  <p>3. Hình phạt bổ trợ: {decision.additionalSanctions.join(', ')}.</p>
                  <p>4. Hành động sửa chữa: {decision.remedialMeasures}</p>
                </div>

                <p>
                  <span className="font-bold">Điều 3.</span> Quyết định này có hiệu lực công văn bắt đầu từ ngày ký ban hành. Toàn thể cơ quan, ban hành công an cấp quận trực tiếp làm nhiệm vụ đôn đốc và đối tượng có tên tại Điều 1 chịu nghĩa vụ thi hành đúng pháp chế của Nhà nước giao phó.
                </p>
              </div>

              {/* Signatures */}
              <div className="mt-12 grid grid-cols-2 text-xs">
                <div>
                  <p className="font-bold underline italic">Nơi nhận tống đạt:</p>
                  <p>- Như Điều 1 (để chấp hành);</p>
                  <p>- Kho bạc quận Quận 1;</p>
                  <p>- Lưu Văn thư hành chính.</p>
                </div>

                <div className="text-center font-bold flex flex-col items-center">
                  <p className="uppercase text-[10px]">GIÁM ĐỐC CÔNG AN THÀNH PHỐ</p>
                  <p className="uppercase">NGƯỜI KÝ PHÊ DUYỆT CHÍNH</p>
                  <div className="h-20 flex items-center justify-center text-slate-300 italic text-[10px]">
                    [ ĐÃ DUYỆT KÝ SỐ CA TOÀN DIỆN ]
                  </div>
                  <p className="uppercase text-stone-900 font-extrabold text-[11px]">{decision.approverName}</p>
                  <p className="text-[10px] text-slate-500 font-normal">Thiếu tướng</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
