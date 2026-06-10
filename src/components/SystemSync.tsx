/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  RefreshCcw, 
  Terminal, 
  ArrowDown, 
  User, 
  ShieldCheck, 
  Flame, 
  Layers, 
  Search, 
  History, 
  HeartHandshake, 
  CloudLightning,
  Workflow,
  CheckCircle,
  HelpCircle,
  FileCode2,
  Lock,
  ExternalLink,
  Sliders,
  Sparkles,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SystemConfig } from '../data';

interface SystemSyncProps {
  config: SystemConfig;
  onChangeConfig: (newConfig: SystemConfig) => void;
}

export default function SystemSync({ config, onChangeConfig }: SystemSyncProps) {
  // Navigation tabs for center content
  const [activeTab, setActiveTab] = useState<'schema' | 'templates'>('schema');

  // Input Simulator text
  const [simulatorInputName, setSimulatorInputName] = useState('Nguyễn Hoàng Nam');

  // Syncing states
  const [isSyncing, setIsSyncing] = useState(false);
  const [isQuickEditing, setIsQuickEditing] = useState(false);
  const [runAudit, setRunAudit] = useState(false);
  const [auditProgress, setAuditProgress] = useState(0);

  // Edit fields matching config
  const [supAgency, setSupAgency] = useState(config.superiorAgency);
  const [subUnit, setSubUnit] = useState(config.subordinateUnit);
  const [offName, setOffName] = useState(config.officerName);
  const [offRank, setOffRank] = useState(config.officerRank);
  const [apprName, setApprName] = useState(config.approverName);
  const [apprRole, setApprTitle] = useState(config.approverTitle);

  // Success state notification
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 4000);
  };

  // Sync animation simulation
  const handleDatabaseSync = () => {
    setIsSyncing(true);
    showToast('Đang kết nối trung tâm lưu trữ dữ liệu quốc gia...');
    setTimeout(() => {
      setIsSyncing(false);
      showToast('Đã đồng bộ hóa 2.840 biểu mẫu pháp luật và cập nhật danh chỉ số!');
    }, 2000);
  };

  // Save quick editor fields to main config state
  const handleSaveQuickEdit = () => {
    const updated: SystemConfig = {
      superiorAgency: supAgency,
      subordinateUnit: subUnit,
      officerName: offName,
      officerRank: offRank,
      approverName: apprName,
      approverTitle: apprRole,
      activeSyncId: config.activeSyncId,
      syncDocCount: config.syncDocCount,
      syncAccuracy: config.syncAccuracy
    };
    onChangeConfig(updated);
    setIsQuickEditing(false);
    showToast('Đã lưu cấu hình cơ quan ban hành mới.');
  };

  // Run comprehensive checker
  const triggerSimulationCheck = () => {
    setRunAudit(true);
    setAuditProgress(10);
    const interval = setInterval(() => {
      setAuditProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setRunAudit(false);
            showToast('Chương trình kiểm tra toàn bộ dữ liệu hoàn tất! Đạt chuẩn ISO 27001.');
          }, 800);
          return 100;
        }
        return prev + 15;
      });
    }, 150.5);
  };

  return (
    <div className="space-y-6">
      
      {/* Toast alert popup */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 p-4 bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-800 flex items-center gap-3"
          >
            <div className="p-1.5 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <CheckCircle className="w-5 h-5" />
            </div>
            <p className="text-xs font-semibold">{toastMsg}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header bar and sync status */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Cấu hình Hệ thống &amp; Đồng bộ Dữ liệu</h1>
          <p className="text-sm text-slate-500 mt-1">
            Quản trị luồng truyền nhận, mã hóa sơ đồ dữ liệu và ánh xạ biểu mẫu điện tử.
          </p>
        </div>
        
        {/* State status tag with dynamic flashing light */}
        <div className="flex items-center gap-2 px-3.5 py-2 bg-emerald-50 text-emerald-800 border border-emerald-250 rounded-full shadow-sm text-xs font-semibold">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>Dịch vụ liên bộ đã sẵn sàng kết nối</span>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-12 gap-6 items-start">
        
        {/* Left column sidebar for Authority settings */}
        <section className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-slate-900" />
            
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" /> Cơ quan ban hành
              </h3>
              
              {!isQuickEditing ? (
                <button 
                  onClick={() => setIsQuickEditing(true)}
                  className="text-slate-900 hover:text-red-700 text-[11px] font-bold underline"
                >
                  Sửa nhanh
                </button>
              ) : (
                <button 
                  onClick={handleSaveQuickEdit}
                  className="text-emerald-700 hover:text-emerald-900 text-[11px] font-bold"
                >
                  Xác nhận
                </button>
              )}
            </div>

            {/* View vs Edit toggle blocks */}
            {!isQuickEditing ? (
              <div className="space-y-4 text-sm leading-relaxed text-slate-800">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-450 tracking-wider block">Cơ quan cấp trên</span>
                  <p className="font-semibold text-slate-900 mt-0.5">{config.superiorAgency}</p>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-450 tracking-wider block">Phòng / Đội trực thuộc</span>
                  <p className="text-slate-700 font-medium mt-0.5">{config.subordinateUnit}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-450 tracking-wider block">Cán bộ thụ lý</span>
                    <p className="text-slate-700 font-medium mt-0.5">{config.officerName}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-450 tracking-wider block">Cấp bậc</span>
                    <p className="text-slate-700 font-medium mt-0.5">{config.officerRank}</p>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-450 tracking-wider block">Người phê duyệt quyết định</span>
                  <p className="font-semibold text-slate-900 mt-0.5">{config.approverName}</p>
                  <p className="text-xs text-slate-500 italic mt-0.5">{config.approverTitle}</p>
                </div>
              </div>
            ) : (
              /* Inside Quick Editor overlay settings */
              <div className="space-y-3.5">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-bold text-slate-450">Cơ quan cấp trên</span>
                  <input
                    type="text"
                    value={supAgency}
                    onChange={(e) => setSupAgency(e.target.value)}
                    className="px-2.5 py-1.5 border border-slate-300 rounded text-xs text-slate-800"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-bold text-slate-450">Phòng / Đội trực thuộc</span>
                  <input
                    type="text"
                    value={subUnit}
                    onChange={(e) => setSubUnit(e.target.value)}
                    className="px-2.5 py-1.5 border border-slate-300 rounded text-xs text-slate-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase font-bold text-slate-450">Họ tên cán bộ</span>
                    <input
                      type="text"
                      value={offName}
                      onChange={(e) => setOffName(e.target.value)}
                      className="px-2.5 py-1.5 border border-slate-300 rounded text-xs text-slate-800"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase font-bold text-slate-450">Cấp quân cấp</span>
                    <input
                      type="text"
                      value={offRank}
                      onChange={(e) => setOffRank(e.target.value)}
                      className="px-2.5 py-1.5 border border-slate-300 rounded text-xs text-slate-800"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-bold text-slate-450">Người phê duyệt</span>
                  <input
                    type="text"
                    value={apprName}
                    onChange={(e) => setApprName(e.target.value)}
                    className="px-2.5 py-1.5 border border-slate-300 rounded text-xs text-slate-800"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-bold text-slate-450">Chức vụ người duyệt</span>
                  <input
                    type="text"
                    value={apprRole}
                    onChange={(e) => setApprTitle(e.target.value)}
                    className="px-2.5 py-1.5 border border-slate-300 rounded text-xs text-slate-800"
                  />
                </div>

                <div className="flex gap-2 justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => setIsQuickEditing(false)}
                    className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-[11px] font-semibold"
                  >
                    Bỏ
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveQuickEdit}
                    className="px-3 py-1 bg-slate-900 text-white rounded text-[11px] font-semibold"
                  >
                    Lưu
                  </button>
                </div>
              </div>
            )}

            {/* Sync local DB trigger action */}
            <div className="mt-6 pt-4 border-t border-slate-150">
              <button
                onClick={handleDatabaseSync}
                disabled={isSyncing}
                className="w-full py-2 bg-slate-50 border border-slate-200 hover:bg-slate-100 disabled:opacity-50 text-slate-700 font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 text-slate-500 ${isSyncing ? 'animate-spin' : ''}`} />
                {isSyncing ? "Đang xử lý..." : "Cập nhật từ Bộ Công An"}
              </button>
            </div>
          </div>

          {/* System stats card panel widget */}
          <div className="bg-slate-900 text-white rounded-xl p-5 shadow-sm border border-slate-800">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3.5">Thông số tích hợp</h4>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xl font-bold text-white">{config.syncDocCount}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Biểu mẫu lưu hành</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-red-400">{config.syncAccuracy}%</p>
                <p className="text-[10px] text-slate-400 mt-0.5">Tuyệt đối chuẩn xác</p>
              </div>
            </div>
          </div>
        </section>

        {/* Center Panel: flow schematic or Template library list */}
        <section className="col-span-12 lg:col-span-6 space-y-6">
          {/* Section Navigation Tabs */}
          <div className="bg-white border border-slate-200 rounded-xl p-1.5 flex gap-2 shadow-sm">
            <button
              onClick={() => setActiveTab('schema')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                activeTab === 'schema'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-500 hover:bg-slate-55 hover:text-slate-800'
              }`}
            >
              Cấu trúc Dữ liệu Tập trung
            </button>
            <button
              onClick={() => setActiveTab('templates')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                activeTab === 'templates'
                  ? 'bg-slate-900 text-white shadow-sm font-bold'
                  : 'text-slate-500 hover:bg-slate-55 hover:text-slate-800'
              }`}
            >
              Thư viện Biểu mẫu Pháp điển
            </button>
          </div>

          {/* Sub Content View 1: Flow Schema map */}
          {activeTab === 'schema' ? (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6 pb-2 border-b border-slate-100">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Luồng Dữ liệu Đồng bộ</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Quy trình đóng vai trò kiểm soát an toàn trạng thái thông tin.</p>
                </div>
                <span className="px-2 py-1 bg-slate-150 text-slate-700 text-[10px] font-mono font-bold rounded shadow-inner">
                  ID: SCHEMA_V2.4
                </span>
              </div>

              {/* Graphical vertical steps flowchart */}
              <div className="relative flex flex-col items-center gap-5 py-4">
                {/* SVG connection lines representing data transmission */}
                <svg className="absolute inset-x-0 top-0 bottom-0 h-full w-full pointer-events-none" style={{ zIndex: 0 }}>
                  <line x1="50%" y1="65" x2="50%" y2="120" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="3,3" />
                  <line x1="50%" y1="180" x2="50%" y2="235" stroke="#E2E8F0" strokeWidth="2" />
                  <line x1="50%" y1="295" x2="50%" y2="350" stroke="#E2E8F0" strokeWidth="2" />
                </svg>

                {/* Node 1: ViolatorInfo with Hover interaction */}
                <div className="z-10 w-full max-w-sm bg-slate-50 border border-slate-200 hover:border-slate-800 rounded-xl p-3.5 transition-all text-slate-800">
                  <div className="flex items-center gap-3 mb-1.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center">
                      <User className="w-4 h-4 fill-slate-300" />
                    </div>
                    <span className="font-bold text-xs text-slate-900">ViolatorInfo</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal">
                    Thông tin cá nhân, định danh căn cước, mã số thuế doanh nghiệp, địa chỉ thường trú hoặc trụ sở.
                  </p>
                </div>

                {/* Node 2: ViolationDetails */}
                <div className="z-10 w-full max-w-sm bg-slate-50 border border-slate-200 hover:border-slate-800 rounded-xl p-3.5 transition-all text-slate-800">
                  <div className="flex items-center gap-3 mb-1.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-xs text-slate-900">ViolationDetails</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal">
                    Hội đồng hành vi, ngày giờ lập biên bản, mô tả sự việc và căn cứ điều khoản của nghị định pháp luật.
                  </p>
                </div>

                {/* Node 3: EvidenceInfo */}
                <div className="z-10 w-full max-w-sm bg-slate-50 border border-slate-200 hover:border-slate-800 rounded-xl p-3.5 transition-all text-slate-800">
                  <div className="flex items-center gap-3 mb-1.5">
                    <div className="w-8 h-8 rounded-lg bg-slate-200 text-slate-700 flex items-center justify-center">
                      <Layers className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-xs text-slate-900">EvidenceInfo</span>
                  </div>
                  <p className="text-xs text-slate-500 leading-normal">
                    Hình ảnh hiện trường chứng minh vi phạm, tài liệu lưu giữ vật chứng và các giấy phép bị đóng tạm thời.
                  </p>
                </div>

                {/* Node 4: SanctionDetails (Highlighted in slate-900 matching picture) */}
                <div className="z-10 w-full max-w-sm bg-slate-900 text-white rounded-xl p-3.5 shadow-md border border-slate-800 relative overflow-hidden">
                  <div className="absolute right-3 top-3">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                  </div>
                  <div className="flex items-center gap-3 mb-1.5">
                    <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center">
                      <Workflow className="w-4 h-4" />
                    </div>
                    <span className="font-extrabold text-xs">SanctionDetails (Đầu ra quyết định)</span>
                  </div>
                  <p className="text-xs text-slate-350 leading-normal">
                    Tổng mức phạt tiền, kho bạc thụ lý tiền phạt, hình thức xử phạt phụ trợ và các kiến nghị biện pháp khắc phục hậu quả.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Sub Content View 2: Form Templates Grid matches guidelines */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              {/* Card 1: Quyết định xử phạt */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-red-100 text-red-850 text-[10px] font-extrabold px-2.5 py-0.5 rounded border border-red-200">MQĐ01</span>
                  <Sliders className="w-4 h-4 text-slate-400" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Quyết định Xử phạt</h4>
                  <p className="text-xs text-slate-500 mt-1 pb-4 leading-normal">
                    Mẫu quyết định áp dụng xử phạt hành chính chính thức trong mọi lĩnh vực của pháp luật bảo hộ.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => showToast('Đang mô tả cấu trúc mẫu dữ liệu MQĐ01...')} className="flex-1 py-1.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-50">Xem cấu trúc</button>
                  <button onClick={() => showToast('Mở tài liệu in PDF dự thảo...')} className="flex-1 py-1.5 bg-slate-950 text-white text-xs font-bold rounded-lg hover:bg-slate-850">Xem bản in</button>
                </div>
              </div>

              {/* Card 2: Biên bản vi phạm */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-red-100 text-red-850 text-[10px] font-extrabold px-2.5 py-0.5 rounded border border-red-200">MBB01</span>
                  <Sliders className="w-4 h-4 text-slate-400" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Biên bản Vi phạm</h4>
                  <p className="text-xs text-slate-500 mt-1 pb-4 leading-normal">
                    Tài liệu sơ bộ lập tại chỗ của sĩ quan hành pháp ghi nhận vật chứng và nội dung vụ việc thực địa.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => showToast('Đang mô tả cấu trúc mẫu dữ liệu MBB01...')} className="flex-1 py-1.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-50">Xem cấu trúc</button>
                  <button onClick={() => showToast('Mở tài liệu in PDF dự thảo...')} className="flex-1 py-1.5 bg-slate-950 text-white text-xs font-bold rounded-lg hover:bg-slate-850">Xem bản in</button>
                </div>
              </div>

              {/* Card 3: Biên bản tạm giữ */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-red-100 text-red-850 text-[10px] font-extrabold px-2.5 py-0.5 rounded border border-red-200">MBB05</span>
                  <Sliders className="w-4 h-4 text-slate-400" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Biên bản Tạm giữ</h4>
                  <p className="text-xs text-slate-500 mt-1 pb-4 leading-normal">
                    Mẫu biên bản niêm phong tang vật, chứng chỉ kinh doanh, thu giữ phương tiện tịch tài tạm thời.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => showToast('Đang mô tả cấu trúc tạm lưu MBB05...')} className="flex-1 py-1.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-50">Xem cấu trúc</button>
                  <button onClick={() => showToast('Mở tài liệu in PDF dự thảo...')} className="flex-1 py-1.5 bg-slate-950 text-white text-xs font-bold rounded-lg hover:bg-slate-850">Xem bản in</button>
                </div>
              </div>

              {/* Card 4: Quyết định cưỡng chế */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
                <div className="flex justify-between items-start mb-3">
                  <span className="bg-red-100 text-red-850 text-[10px] font-extrabold px-2.5 py-0.5 rounded border border-red-200 font-mono">QĐCC02</span>
                  <Sliders className="w-4 h-4 text-slate-400" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">Thông báo cưỡng chế</h4>
                  <p className="text-xs text-slate-500 mt-1 pb-4 leading-normal">
                    Văn bản áp dụng trong trường hợp quá hạn nộp phạt tiền, đề nghị áp chế tài tài khoản ngân hàng.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => showToast('Mô tả cấu trúc QĐCC02...')} className="flex-1 py-1.5 border border-slate-300 text-slate-700 text-xs font-bold rounded-lg hover:bg-slate-50">Xem cấu trúc</button>
                  <button onClick={() => showToast('Mở tài liệu in PDF cưỡng chế...')} className="flex-1 py-1.5 bg-slate-950 text-white text-xs font-bold rounded-lg hover:bg-slate-850">Xem bản in</button>
                </div>
              </div>

            </div>
          )}
        </section>

        {/* Right Panel: Sync Terminal Inspector simulator with interactive typing! */}
        <section className="col-span-12 lg:col-span-3 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl flex flex-col shadow-sm overflow-hidden text-slate-900">
            
            {/* Panel terminal header */}
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-slate-900" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide">Trình kiểm tra Đồng bộ</h3>
            </div>

            {/* Simulated Inspector terminal flow log */}
            <div className="p-4 flex-1 space-y-5">
              
              {/* Step 1: Input text simulator */}
              <div>
                <p className="text-[10px] text-slate-400 font-bold mb-2">GIẢ LẬP LUỒNG DỮ LIỆU ĐẦU VÀO</p>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-150">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-slate-800" />
                    <span className="text-[11px] font-bold text-slate-700">Input: ViolatorInfo</span>
                  </div>
                  
                  {/* Interactive typing input in simulator */}
                  <div className="bg-white rounded border border-slate-200 p-2 font-mono text-[11px] text-slate-700 relative">
                    <span className="text-slate-400 block pb-1">{"{"} "FullName":</span>
                    <input
                      type="text"
                      value={simulatorInputName}
                      onChange={(e) => setSimulatorInputName(e.target.value)}
                      className="w-full bg-slate-50 px-2 py-1 font-mono text-[11px] text-slate-800 border border-slate-150 rounded"
                    />
                    <span className="text-slate-400 block pt-1">{"}"}</span>
                  </div>
                </div>
              </div>

              {/* Arrow downwards */}
              <div className="flex justify-center">
                <ArrowDown className="w-4 h-4 text-slate-300 animate-bounce" />
              </div>

              {/* Step 2: Mapping transform matches picture */}
              <div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-150 relative">
                  <div className="flex items-center gap-1.5 mb-1.5 text-slate-500">
                    <span className="w-2 h-2 rounded-full bg-slate-400" />
                    <span className="text-[11px] font-bold">Mapping: MBB01 (Biên bản)</span>
                  </div>
                  
                  {/* Shows converted output dynamically */}
                  <div className="bg-white rounded border border-slate-200 p-2.5 font-mono text-[11.5px] text-slate-500">
                    <p className="font-medium text-slate-400">"Field_Họ_tên":</p>
                    <p className="font-semibold text-slate-700">"{simulatorInputName}"</p>
                  </div>
                </div>
              </div>

              {/* Arrow downwards */}
              <div className="flex justify-center pt-1">
                <ArrowDown className="w-4 h-4 text-slate-300" />
              </div>

              {/* Step 3: Converted output MQĐ02 mapping */}
              <div>
                <div className="bg-slate-900 text-white p-3.5 rounded-lg shadow-sm border border-slate-800">
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-2 h-2 rounded-full bg-white" />
                    <span className="text-[11px] font-bold text-slate-300">Output: MQĐ02 (Quyết định)</span>
                  </div>
                  
                  <div className="bg-white/10 rounded p-2.5 font-mono text-[11.5px]">
                    <span className="text-slate-400">"Tên_đối_tượng":</span>
                    <p className="font-bold text-white mt-0.5">"{simulatorInputName}"</p>
                  </div>
                </div>
              </div>

              {/* Tech notes matches screenshot */}
              <div className="pt-2">
                <div className="p-3 bg-red-50 border border-red-200/60 rounded-xl text-xs text-red-800 leading-normal">
                  <p className="font-bold flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5" /> Ghi chú Kỹ thuật:
                  </p>
                  <p className="mt-1 leading-normal text-[10.5px]">
                    Dữ liệu tự động kế thừa từ gốc ViolatorInfo giúp giảm 80% sai sót nhập liệu hành chính liên hành lang pháp chế.
                  </p>
                </div>
              </div>

            </div>

            {/* Audit runner button triggers progress bar */}
            <div className="p-4 border-t border-slate-150">
              <button
                type="button"
                onClick={triggerSimulationCheck}
                disabled={runAudit}
                className="w-full py-2.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 active:scale-95 transition-all shadow cursor-pointer"
              >
                <RefreshCcw className={`w-4.5 h-4.5 text-slate-400 ${runAudit ? 'animate-spin' : ''}`} />
                {runAudit ? `Kiểm tra (${auditProgress}%)` : "Chạy Kiểm tra Toàn diện"}
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
