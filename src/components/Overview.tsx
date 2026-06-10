/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  FileText, 
  Gavel, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowUpRight, 
  Plus, 
  RotateCw, 
  Activity, 
  Search,
  Sliders,
  Compass,
  Briefcase
} from 'lucide-react';
import { ViolationDoc, SanctionDecision } from '../types';

interface OverviewProps {
  docs: ViolationDoc[];
  decisions: SanctionDecision[];
  onNavigate: (screen: string) => void;
  onSelectDoc: (docId: string) => void;
  onSelectDecision: (decId: string) => void;
}

export default function Overview({ docs, decisions, onNavigate, onSelectDoc, onSelectDecision }: OverviewProps) {
  // Aggregate statistics
  const totalDocs = docs.length;
  const draftDocsCount = docs.filter(d => d.status === 'draft').length;
  const completedDocsCount = docs.filter(d => d.status === 'completed').length;
  const totalFines = decisions.reduce((acc, current) => acc + current.fineAmount, 0);

  // Quick action triggers navigation
  const handleQuickNewDoc = () => {
    onNavigate('document');
  };

  return (
    <div className="space-y-6">
      
      {/* Brand Greeting Hero Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800">
        <div>
          <h1 className="text-xl font-black text-white flex items-center gap-2">
            Hệ thống Tổng quan Kiểm tra &amp; Xử phạt
          </h1>
          <p className="text-xs text-slate-300 mt-1 max-w-xl leading-relaxed">
            Chào mừng Cán bộ chỉ huy quay trở lại cổng nghiệp vụ. Hệ thống đã lưu trữ các hồ sơ lập biên bản hành chính bảo mật toàn diện.
          </p>
        </div>
        
        <button
          onClick={handleQuickNewDoc}
          className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow cursor-pointer uppercase tracking-tight"
        >
          <Plus className="w-4 h-4" /> Lập biên bản mới
        </button>
      </div>

      {/* Aggregate stats summary visual grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Stat 1: Total Docs */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-slate-100 text-slate-700 rounded-lg">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Tổng số biên bản</p>
            <p className="text-lg font-bold text-slate-900 mt-0.5">{totalDocs.toString().padStart(2, '0')}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">
              <span className="text-red-600 font-bold">{draftDocsCount} bản nháp</span> · {completedDocsCount} hoàn tất
            </p>
          </div>
        </div>

        {/* Stat 2: Total Fines accrued */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-red-50 text-red-700 rounded-lg">
            <Gavel className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Ước tính Phạt nộp</p>
            <p className="text-lg font-bold text-red-700 mt-0.5">{totalFines.toLocaleString('vi-VN')} đ</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Tính theo hạn tống đạt</p>
          </div>
        </div>

        {/* Stat 3: App Status */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-700 rounded-lg">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Máy chủ đồng bộ</p>
            <p className="text-lg font-bold text-emerald-700 mt-0.5">Trực tuyến</p>
            <p className="text-[10px] text-slate-500 mt-0.5">ISO 27001 Bảo mật</p>
          </div>
        </div>

        {/* Stat 4: System Integration code */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-700 rounded-lg">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase">Trình phản hồi</p>
            <p className="text-lg font-bold text-amber-700 mt-0.5">0.12 ms</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Độ ổn định tối ưu</p>
          </div>
        </div>

      </div>

      {/* Main Structural Grid split widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Recent Reports table list */}
        <section className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100">
            <div>
              <h3 className="text-base font-bold text-slate-900">Danh sách Biên bản gần đây</h3>
              <p className="text-xs text-slate-500 mt-0.5">Bao gồm nháp thực địa và biểu mẫu hoàn chỉnh chờ phê duyệt.</p>
            </div>
            
            <button 
              onClick={() => onNavigate('document')}
              className="text-red-700 hover:text-red-900 text-xs font-bold flex items-center gap-0.5"
            >
              Xem tất cả <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto border border-slate-150 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">Số biên bản</th>
                  <th className="px-4 py-3">Đối tượng</th>
                  <th className="px-4 py-3">Địa điểm / Ngày lập</th>
                  <th className="px-4 py-3">Trạng thái</th>
                  <th className="px-4 py-3 text-right">Xem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                {docs.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-mono font-bold text-slate-900 block pt-4">{doc.id}</td>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-slate-800">{doc.violator.fullName}</p>
                      <p className="text-[10px] text-slate-400 capitalize mt-0.5">Pháp nhân: {doc.violator.type === 'individual' ? "Cá nhân" : "Tổ chức"}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-slate-600 font-medium truncate max-w-[200px]">{doc.location}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{new Date(doc.createdAt).toLocaleString('vi-VN')}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span 
                        className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                          doc.status === 'draft'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {doc.status === 'draft' ? "Dự thảo nháp" : "Hoàn tất"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {/* Navigates directly to screen and preloads to edit */}
                      <button
                        onClick={() => {
                          onSelectDoc(doc.id);
                          onNavigate('document');
                        }}
                        className="p-1 px-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded text-[10px] font-extrabold cursor-pointer"
                      >
                        Mở
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Right Side: Quick Compliance audits & stats */}
        <section className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-5">
          <div className="pb-2 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Danh mục Nghị định áp chế</h3>
            <p className="text-xs text-slate-500 mt-0.5">Phân tổ tỷ trọng chế tài xử luật kỳ này.</p>
          </div>

          <div className="space-y-4">
            
            {/* Decree range 1 */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800">Nghị định 45/2022/NĐ-CP (Môi trường)</span>
                <span className="text-slate-500 font-semibold">65%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[65%] bg-red-600 rounded-full" />
              </div>
            </div>

            {/* Decree range 2 */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800">Nghị định 71/2019/NĐ-CP (Vật liệu nổ)</span>
                <span className="text-slate-500 font-semibold">20%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[20%] bg-slate-900 rounded-full" />
              </div>
            </div>

            {/* Decree range 3 */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800">Nghị định 144/2021/NĐ-CP (PCCC)</span>
                <span className="text-slate-500 font-semibold">10%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[10%] bg-amber-500 rounded-full" />
              </div>
            </div>

            {/* Decree range 4 */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800">Nghị định 100/2019/NĐ-CP (Giao thông)</span>
                <span className="text-slate-500 font-semibold">5%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full w-[5%] bg-slate-500 rounded-full" />
              </div>
            </div>

          </div>

          {/* Quick link tool tips */}
          <div className="pt-4 border-t border-slate-100">
            <div className="p-3 bg-red-50 text-red-800 border border-red-200/50 rounded-xl flex items-start gap-2 text-[11px] leading-relaxed">
              <AlertTriangle className="w-4 h-4 text-red-650 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-red-800">Cổng an ninh công vụ lưu ý:</p>
                <p className="text-red-700 mt-1 leading-normal text-[10.5px]">
                  Mọi hồ sơ tống đạt đã được mã hóa trực tiếp và truyền tệp đồng bộ theo chuẩn an toàn quốc gia. Vui lòng kiểm tra kỹ lưỡng danh mục trước khi phê duyệt.
                </p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
