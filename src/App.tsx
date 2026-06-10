/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  HelpCircle, 
  Bell, 
  FileText, 
  Scale, 
  Settings, 
  Info,
  CheckCircle2,
  Calendar,
  AlertTriangle,
  LineChart,
  BookOpen,
  MapPin,
  ClipboardList
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import DocumentCreator from './components/DocumentCreator';
import SystemSync from './components/SystemSync';
import SanctionDetailView from './components/SanctionDetailView';

import { ViolationDoc, SanctionDecision } from './types';
import { initialDocs, initialDecisions, initialConfig, SystemConfig } from './data';

export default function App() {
  // Application data lists loaded in memory with persistence local for reactive saves
  const [docs, setDocs] = useState<ViolationDoc[]>(() => {
    const saved = localStorage.getItem('vms_docs');
    return saved ? JSON.parse(saved) : initialDocs;
  });

  const [decisions, setDecisions] = useState<SanctionDecision[]>(() => {
    const saved = localStorage.getItem('vms_decisions');
    return saved ? JSON.parse(saved) : initialDecisions;
  });

  const [config, setConfig] = useState<SystemConfig>(() => {
    const saved = localStorage.getItem('vms_config');
    return saved ? JSON.parse(saved) : initialConfig;
  });

  // Current active navigation tab item: overview, check, document, sanction, report, settings
  const [activeScreen, setActiveScreen] = useState<string>('document');

  // Currently focused selection id indicators
  const [selectedDocId, setSelectedDocId] = useState<string>('BB-2024-00421');
  const [selectedDecisionId, setSelectedDecisionId] = useState<string>('#QDXP-2024-0892');

  // Search filter box
  const [searchQuery, setSearchQuery] = useState('');

  // Persist state updates
  useEffect(() => {
    localStorage.setItem('vms_docs', JSON.stringify(docs));
  }, [docs]);

  useEffect(() => {
    localStorage.setItem('vms_decisions', JSON.stringify(decisions));
  }, [decisions]);

  useEffect(() => {
    localStorage.setItem('vms_config', JSON.stringify(config));
  }, [config]);

  // Handle document updates from DocumentCreator
  const handleSaveDoc = (newDoc: ViolationDoc) => {
    // Check if exists, update or append
    const exists = docs.some(d => d.id === newDoc.id);
    let updatedDocs: ViolationDoc[];
    if (exists) {
      updatedDocs = docs.map(d => d.id === newDoc.id ? newDoc : d);
    } else {
      updatedDocs = [newDoc, ...docs];
    }
    setDocs(updatedDocs);

    // If completed, let's auto-generate/sync a corresponding SanctionDecision block
    if (newDoc.status === 'completed') {
      const generatedDecisionId = `#QDXP-${newDoc.id.split('-').pop()}`;
      const defaultFineMap: Record<string, number> = { '71': 5000000, '45': 45000000, '144': 15000000, '100': 3000000 };
      const defaultWordsMap: Record<string, string> = {
        '71': 'Năm triệu đồng chẵn',
        '45': 'Bốn mươi lăm triệu đồng chẵn',
        '144': 'Mười lăm triệu đồng chẵn',
        '100': 'Ba triệu đồng chẵn'
      };
      
      const fine = defaultFineMap[newDoc.details.decreeApplied] || 3000000;
      const fineWords = defaultWordsMap[newDoc.details.decreeApplied] || 'Ba triệu đồng chẵn';

      const generatedDecision: SanctionDecision = {
        id: generatedDecisionId,
        docId: newDoc.id,
        issuingAuthority: "Công an Thành phố X",
        department: "Đội kiểm soát và xử phạt chuyên trách",
        approverName: config.approverName || "Thiếu tướng Nguyễn Văn B",
        approverRole: config.approverTitle || "Giám đốc Công an TP",
        violator: newDoc.violator,
        decreeApplied: `Nghị định ${newDoc.details.decreeApplied === '71' ? '71/2019' : newDoc.details.decreeApplied === '45' ? '45/2022' : '100/2019'}/NĐ-CP`,
        violationBehavior: newDoc.details.detailedDescription,
        evidences: newDoc.evidences.map(e => ({
          name: e.name,
          quantity: e.quantity,
          status: "Vật chứng niêm phong tại hiện trường",
          treatment: "Tạm giữ"
        })),
        fineAmount: fine,
        fineAmountWords: fineWords,
        termDays: 10,
        treasuryName: "KBNN Quận 1, TP. Hồ Chí Minh",
        accountNumber: "7111.x.1023456",
        additionalSanctions: [
          "Tước quyền sử dụng giấy tờ hành nghề có thời hạn",
          "Dừng lưu thông phương tiện lỗi"
        ],
        remedialMeasures: "Buộc khôi phục lại hiện trạng tự nhiên ban đầu đối với tất cả tác nhân sai lệch.",
        remedyTermDays: 30,
        workflowStep: "draw"
      };

      // Upsert decision list
      const hasDecision = decisions.some(dec => dec.docId === newDoc.id);
      if (hasDecision) {
        setDecisions(decisions.map(dec => dec.docId === newDoc.id ? { ...generatedDecision, id: dec.id } : dec));
      } else {
        setDecisions([generatedDecision, ...decisions]);
      }
      setSelectedDecisionId(generatedDecisionId);
    }
  };

  // Handle workflow steps in decision
  const handleUpdateDecisionStep = (step: 'draw' | 'approve' | 'issue' | 'comply') => {
    setDecisions(decisions.map(dec => 
      dec.id === selectedDecisionId 
        ? { ...dec, workflowStep: step } 
        : dec
    ));
  };

  // Helper properties to fetch loaded case structures
  const currentDoc = docs.find(d => d.id === selectedDocId) || docs[0];
  const currentDecision = decisions.find(d => d.id === selectedDecisionId) || decisions[0];

  return (
    <div className="min-h-screen text-slate-900 bg-[#f8f9ff] font-sans antialiased">
      
      {/* Visual Navigation Sidebar */}
      <Sidebar 
        activeScreen={activeScreen} 
        setActiveScreen={setActiveScreen} 
        config={config} 
      />

      {/* Primary Area Container Frame */}
      <div className="ml-[280px] min-h-screen flex flex-col">
        
        {/* Upper Top App bar */}
        <header className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200 h-16 px-8 flex justify-between items-center z-20 shadow-xs">
          
          {/* Context view names */}
          <div className="flex items-center gap-3">
            <h2 className="text-base font-extrabold text-slate-900 uppercase tracking-tight">HỆ THỐNG AN NINH CÔNG VỤ</h2>
            
            {/* Visual breadcrumbs badges */}
            <span className="h-4 w-[1.5px] bg-slate-350" />
            <p className="text-xs font-semibold text-slate-500 capitalize">
              Phân hệ: {activeScreen === 'overview' ? "Bảng điều khiển" : activeScreen === 'document' ? "Tập biên bản" : activeScreen === 'sanction' ? "Ban quyết định" : activeScreen === 'settings' ? "Cấu hình" : activeScreen === 'check' ? "Kiểm tra thực địa" : "Thống kê cáo trình"}
            </p>
          </div>

          {/* Quick global tools */}
          <div className="flex items-center gap-4 text-slate-705">
            <div className="hidden md:flex flex-col items-end pr-5 border-r border-slate-200">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Cơ quan thụ lý chính</span>
              <span className="text-xs font-black text-slate-900 mt-1 uppercase leading-none">{config.subordinateUnit}</span>
            </div>
            
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors relative">
              <Bell className="w-5 h-5 text-slate-600" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-600 rounded-full border border-white" />
            </button>
            
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <HelpCircle className="w-5 h-5 text-slate-600" />
            </button>
          </div>

        </header>

        {/* Dynamic Inner views container */}
        <main className="flex-1 p-8 max-w-7xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScreen}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
            >
              {activeScreen === 'overview' && (
                <Overview 
                  docs={docs} 
                  decisions={decisions} 
                  onNavigate={setActiveScreen} 
                  onSelectDoc={setSelectedDocId}
                  onSelectDecision={setSelectedDecisionId}
                />
              )}

              {activeScreen === 'document' && (
                <DocumentCreator 
                  onSaveDoc={handleSaveDoc} 
                  config={config} 
                />
              )}

              {activeScreen === 'settings' && (
                <SystemSync 
                  config={config} 
                  onChangeConfig={setConfig} 
                />
              )}

              {activeScreen === 'sanction' && (
                <SanctionDetailView 
                  decision={currentDecision} 
                  onUpdateStep={handleUpdateDecisionStep}
                />
              )}

              {/* High-fidelity custom placeholders for 'check' (Kiểm tra thực địa) */}
              {activeScreen === 'check' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Giám sát &amp; Kiểm tra thực địa</h1>
                    <p className="text-sm text-slate-500 mt-1">Định vụ tuần tra vệ tinh, điều phối lực lượng liên quân phòng ngự giao thông.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm h-[400px] overflow-hidden relative group">
                      {/* Stylized vector map lines mockup */}
                      <div className="absolute inset-0 bg-slate-50 flex items-center justify-center opacity-30 select-none">
                        <div className="w-full h-full relative" style={{ backgroundImage: 'radial-gradient(#1e293b 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}>
                          {/* Simulated cross roads lines */}
                          <div className="absolute left-[30%] top-0 bottom-0 w-8 bg-slate-200 rotate-12" />
                          <div className="absolute left-0 right-0 top-[40%] h-10 bg-slate-200 -rotate-6" />
                        </div>
                      </div>

                      {/* Map Pins */}
                      <div className="absolute left-[35%] top-[25%] p-2 bg-red-600 text-white rounded-full shadow-lg animate-pulse" title="Tổ tuần tra số 1">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div className="absolute left-[54%] top-[58%] p-2 bg-slate-900 text-white rounded-full shadow-lg" title="Điểm bắn tốc độ">
                        <MapPin className="w-5 h-5" />
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-md border border-slate-100 text-xs">
                        <p className="font-bold flex items-center gap-1.5"><ClipboardList className="w-4 h-4 text-slate-700" /> Báo cáo định vụ thiết bị thực địa</p>
                        <p className="text-slate-500 mt-1">Sóng GPS liên bộ đạt cường độ lý tưởng 99%. Đang quan sát tống trình 02 tổ tuần tra công vụ hoạt động ngoại vi.</p>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
                      <h3 className="font-bold text-sm text-slate-900 border-b pb-2">Trạng thái Tổ công tác</h3>
                      <div className="space-y-3.5 text-xs">
                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-slate-900">Liên đội Tuần tra số 01</p>
                            <p className="text-[10px] text-slate-400 mt-1">Địa bàn: Cầu Giấy - Hà Nội</p>
                          </div>
                          <span className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 text-[10px] font-bold rounded">ĐANG TRỰC CHIẾN</span>
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-slate-900">Đội Thường Chiếu Công sản</p>
                            <p className="text-[10px] text-slate-400 mt-1">Đường cao tốc trên cao</p>
                          </div>
                          <span className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 text-[10px] font-bold rounded font-semibold">ONLINE</span>
                        </div>

                        <div className="p-3 bg-slate-50 rounded-xl border border-slate-150 flex justify-between items-center">
                          <div>
                            <p className="font-semibold text-slate-900">Đội Giám sát Độ ồn Công trình</p>
                            <p className="text-[10px] text-slate-400 mt-1">Trụ sở Quận 1 - TP. HCM</p>
                          </div>
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold rounded font-medium">BÀN GIAO CA</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* High-fidelity placeholder for 'report' (Báo cáo cáo trình) */}
              {activeScreen === 'report' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-200 pb-4">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Trung tâm Cáo trình &amp; Thống kê</h1>
                    <p className="text-sm text-slate-500 mt-1">Tổng hợp báo cáo xử phạt tài chính biên niên, tỷ tệ thi hành cưỡng chế và ngân sách thu nộp quốc gia.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                      <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5"><LineChart className="w-4 h-4 text-slate-600" /> Doanh Thu Thu Nộp Lũy Kế</h3>
                      <p className="text-xs text-slate-500">Mô phỏng đới tiến triển ngân sách thu nộp hàng tháng (đơn vị: VNĐ chẵn).</p>
                      
                      {/* Stylized vector histogram graph */}
                      <div className="h-44 flex items-end gap-3 pt-6 px-4 border-b border-slate-150 border-l">
                        <div className="bg-slate-900 hover:bg-slate-800 transition-all rounded-t-md flex-1 h-[25%] relative group shadow-sm" title="Tháng 3">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-slate-900 text-white text-[9px] px-1 py-0.5 rounded transition-opacity">12M</span>
                        </div>
                        <div className="bg-slate-900 hover:bg-slate-800 transition-all rounded-t-md flex-1 h-[45%] relative group shadow-sm" title="Tháng 4">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-slate-900 text-white text-[9px] px-1 py-0.5 rounded transition-opacity">25M</span>
                        </div>
                        <div className="bg-slate-900 hover:bg-slate-800 transition-all rounded-t-md flex-1 h-[65%] relative group shadow-sm" title="Tháng 5">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-slate-900 text-white text-[9px] px-1 py-0.5 rounded transition-opacity">38M</span>
                        </div>
                        <div className="bg-red-650 hover:bg-red-700 transition-all rounded-t-md flex-1 h-[90%] relative group shadow-lg" title="Tháng 6">
                          <span className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-slate-900 text-white text-[9px] px-1 py-0.5 rounded transition-opacity">50M</span>
                        </div>
                      </div>
                      <div className="flex justify-between text-[11px] text-slate-400 font-semibold px-2">
                        <span>Tháng 3</span>
                        <span>Tháng 4</span>
                        <span>Tháng 5</span>
                        <span>Tháng 6 (Dự tính)</span>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
                      <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5"><BookOpen className="w-4 h-4 text-slate-600" /> Tỷ lệ Tuân Thủ Pháp Luật</h3>
                      <p className="text-xs text-slate-500">Thống kê tỷ lệ chấp hành đóng phạt đúng hạn định lượng 10 ngày đầu năm.</p>

                      <div className="space-y-4 pt-2">
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span>Chấp hành hoàn toàn tự nguyện</span>
                            <span className="text-slate-500">88%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-slate-900 rounded-full" style={{ width: '88%' }} />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span>Cần nhắc nhở / Gửi tống đạt lần 2</span>
                            <span className="text-slate-500">9%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500 rounded-full" style={{ width: '9%' }} />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold">
                            <span>Quá hạn buộc áp dụng cưỡng chế tài chính</span>
                            <span className="text-slate-550">3%</span>
                          </div>
                          <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-red-600 rounded-full" style={{ width: '3%' }} />
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Global Footer info attribution matches standard design rules */}
        <footer className="bg-white py-6 border-t border-slate-200 text-center text-xs text-slate-450 mt-auto font-medium">
          <p>© 2026 Hệ thống Quản trị Luật Pháp Việt Nam. Kiến tạo bảo vệ an ninh công nghệ cao và hành chính chuẩn mực.</p>
        </footer>

      </div>
    </div>
  );
}
