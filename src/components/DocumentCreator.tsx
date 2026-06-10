/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Info, 
  User, 
  MapPin, 
  Gavel, 
  Trash2, 
  PlusCircle, 
  Search, 
  Plus, 
  FileText, 
  Camera, 
  FolderPlus,
  Compass,
  AlertTriangle,
  Printer,
  Sparkles,
  CheckCircle2,
  XCircle,
  FileSpreadsheet
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ViolationDoc, EvidenceItem, LicenseItem, ViolatorType } from '../types';
import { SystemConfig, decreesList } from '../data';

interface DocumentCreatorProps {
  onSaveDoc: (doc: ViolationDoc) => void;
  config: SystemConfig;
}

export default function DocumentCreator({ onSaveDoc, config }: DocumentCreatorProps) {
  // Navigation for tab subview (Biên bản vi phạm, Biên bản làm việc, Biên bản tạm giữ)
  const [subTab, setSubTab] = useState<'violation' | 'working' | 'retention'>('violation');
  
  // Violator type: Cá nhân vs Tổ chức
  const [violatorType, setViolatorType] = useState<ViolatorType>('individual');

  // Form states matching types
  const [docId, setDocId] = useState('BB-2024-00421');
  const [createdAt, setCreatedAt] = useState(() => {
    const now = new Date();
    // Return format suitable for datetime-local
    return now.toISOString().substring(0, 16);
  });
  const [location, setLocation] = useState('Khu vực Cầu Giấy, Hà Nội');

  // Violator core values
  const [fullName, setFullName] = useState('Nguyễn Văn B');
  const [dob, setDob] = useState('1988-10-15');
  const [idNumber, setIdNumber] = useState('001201007894');
  const [jobOrRep, setJobOrRep] = useState('Tự do');
  const [address, setAddress] = useState('Số 15 Ngõ 123 Đường Cầu Giấy, Hà Nội');

  // Violation behavior details
  const [decree, setDecree] = useState('71'); // default 71
  const [fieldOfSanction, setFieldOfSanction] = useState('Vật liệu nổ và tiền chất công nghiệp');
  const [maxFineText, setMaxFineText] = useState('5.000.000 – 10.000.000 VNĐ');
  const [detailedDescription, setDetailedDescription] = useState(
    'Không thực hiện đúng chế độ báo cáo định kỳ về việc quản lý, sử dụng vật liệu nổ công nghiệp theo quy định của pháp luật hiện hành.'
  );

  // Legal basis tags state
  const [legalBases, setLegalBases] = useState([
    { id: "basis_1", clause: "Điểm a, Khoản 1, Điều 5", decree: "Nghị định 71/2019/NĐ-CP" }
  ]);
  const [newBasisInput, setNewBasisInput] = useState('');

  // Tables State
  const [evidences, setEvidences] = useState<EvidenceItem[]>([
    {
      id: "ev_1",
      name: "Xe máy Honda Air Blade màu xanh đen (29A1-123.45)",
      quantity: "01 Chiếc",
      reasonAndTerm: "Tạm giữ đảm bảo thi hành QĐ - 07 ngày"
    }
  ]);

  const [licenses, setLicenses] = useState<LicenseItem[]>([
    {
      id: "lic_1",
      type: "Giấy phép lái xe hạng A1",
      serialNumber: "123456789012",
      reason: "Xác minh tình trạng pháp lý"
    }
  ]);

  // Witness details
  const [witnessName, setWitnessName] = useState('Nguyễn Hoàng Nam');
  const [witnessContact, setWitnessContact] = useState('0987654321 / Hoàn Kiếm, Hà Nội');
  const [approvalAuthority, setApprovalAuthority] = useState('phong');

  // Modal handlers
  const [showEvModal, setShowEvModal] = useState(false);
  const [showLicModal, setShowLicModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal input fields
  const [evName, setEvName] = useState('');
  const [evQty, setEvQty] = useState('');
  const [evReason, setEvReason] = useState('');

  const [licType, setLicType] = useState('');
  const [licSerial, setLicSerial] = useState('');
  const [licReason, setLicReason] = useState('');

  // Dynamically update decree details when changed
  useEffect(() => {
    if (decree === '71') {
      setFieldOfSanction('Vật liệu nổ và tiền chất công nghiệp');
      setMaxFineText('5.000.000 – 10.000.000 VNĐ');
      setDetailedDescription('Không thực hiện đúng chế độ báo cáo định kỳ về việc quản lý, sử dụng vật liệu nổ công nghiệp theo quy định của pháp luật hiện hành.');
      setLegalBases([{ id: "basis_1", clause: "Điểm a, Khoản 1, Điều 5", decree: "Nghị định 71/2019/NĐ-CP" }]);
    } else if (decree === '45') {
      setFieldOfSanction('Bảo vệ môi trường quốc gia');
      setMaxFineText('40.000.000 – 50.000.000 VNĐ');
      setDetailedDescription('Xả nước thải có chứa các thông số môi trường thông thường vào môi trường vượt quy chuẩn kỹ thuật về chất thải từ 10 lần trở lên đối với trường hợp lưu lượng nước thải từ 05 m3/ngày (24 giờ) đến dưới 10 m3/ngày (24 giờ).');
      setLegalBases([{ id: "basis_2", clause: "Điểm c, Khoản 3, Điều 18", decree: "Nghị định 45/2022/NĐ-CP" }]);
    } else if (decree === '144') {
      setFieldOfSanction('An ninh trật tự, an toàn xã hội, phòng cháy chữa cháy');
      setMaxFineText('10.000.000 – 20.000.000 VNĐ');
      setDetailedDescription('Không thực hiện đầy đủ các yêu cầu an toàn phòng cháy và chữa cháy đã được cơ quan thẩm quyền kiến nghị bằng văn bản.');
      setLegalBases([{ id: "basis_3", clause: "Khoản 2, Điều 36", decree: "Nghị định 144/2021/NĐ-CP" }]);
    } else if (decree === '100') {
      setFieldOfSanction('An toàn giao thông đường bộ & đường sắt');
      setMaxFineText('2.000.000 – 4.000.000 VNĐ');
      setDetailedDescription('Điều khiển phương tiện đi vào đường cấm, đi ngược chiều của đường một chiều hoặc đi ngược chiều trên đường có biển “Cấm đi ngược chiều”.');
      setLegalBases([{ id: "basis_4", clause: "Điểm c, Khoản 4, Điều 5", decree: "Nghị định 100/2019/NĐ-CP" }]);
    }
  }, [decree]);

  // Handle Toast notification
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Add Confiscated Item
  const handleAddEvidence = () => {
    if (!evName || !evQty) {
      triggerToast('Vui lòng điền tên và số lượng tang vật');
      return;
    }
    const newItem: EvidenceItem = {
      id: "ev_" + Date.now(),
      name: evName,
      quantity: evQty,
      reasonAndTerm: evReason || "Tạm giữ xác minh"
    };
    setEvidences([...evidences, newItem]);
    setEvName('');
    setEvQty('');
    setEvReason('');
    setShowEvModal(false);
    triggerToast('Đã thêm 01 vật chứng tạm giữ');
  };

  // Add License Item
  const handleAddLicense = () => {
    if (!licType || !licSerial) {
      triggerToast('Vui lòng điền loại giấy phép và số định danh');
      return;
    }
    const newItem: LicenseItem = {
      id: "lic_" + Date.now(),
      type: licType,
      serialNumber: licSerial,
      reason: licReason || "Xác minh pháp lý"
    };
    setLicenses([...licenses, newItem]);
    setLicType('');
    setLicSerial('');
    setLicReason('');
    setShowLicModal(false);
    triggerToast('Đã thêm 01 giấy tờ tạm giữ');
  };

  // Legal basis control
  const handleAddBasis = () => {
    if (!newBasisInput.trim()) return;
    const currentDecreeLabel = decreesList.find(d => d.id === decree)?.label || "Nghị định quy định";
    const newBasis = {
      id: "basis_" + Date.now(),
      clause: newBasisInput.trim(),
      decree: currentDecreeLabel.split(' ')[0] + " " + currentDecreeLabel.split(' ')[1] // e.g. "Nghị định 71/2019/NĐ-CP"
    };
    setLegalBases([...legalBases, newBasis]);
    setNewBasisInput('');
  };

  // Submit complete document
  const handleFinalSubmit = () => {
    const finalDoc: ViolationDoc = {
      id: docId,
      createdAt,
      location,
      violator: {
        type: violatorType,
        fullName,
        dob: violatorType === 'individual' ? dob : undefined,
        idNumber,
        jobOrRepresentative: jobOrRep,
        address
      },
      details: {
        decreeApplied: decree,
        fieldOfSanction,
        maxFineLimit: maxFineText,
        detailedDescription,
        legalBases
      },
      evidences,
      licenses,
      parties: {
        witnessName,
        witnessContact,
        officerName: config.officerName,
        officerRole: config.officerRank + " " + config.officerName,
        officerUnit: config.superiorAgency + " - " + config.subordinateUnit,
        approvalAuthority
      },
      status: "completed",
      images: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAkIHzo6mFSZzB_E6zEcR8-FMxxjlghIu_FB5vCA-Uvff5m8fcEs_QLmdYodn6Lu4n27bfptL3qHsV3JoTaFn722-WCz7abgBnJfOdbg3egulZ6iOc7BIBvNpG0xvAPue3h-S6hPDVeo4ZCeOGVvwfOsxJ8ikg4eLanQkNaDG0LbGt6djluahzcyqTdeYZrcqyUQyqMqUyUG2rCWB-3LfayasxWFtQAxBc1i0mE8VLd5Po_JKnjl63ytGbtELHVQN1Nb7Zet9N5UW8"
      ]
    };
    
    onSaveDoc(finalDoc);
    triggerToast(`Đã lưu hoàn tất biên bản ${docId}. Một Quyết định xử phạt tương ứng đã được khởi tạo dự thảo tự động!`);
  };

  // Draft Save Handler
  const handleSaveDraft = () => {
    const finalDoc: ViolationDoc = {
      id: docId,
      createdAt,
      location,
      violator: {
        type: violatorType,
        fullName,
        dob: violatorType === 'individual' ? dob : undefined,
        idNumber,
        jobOrRepresentative: jobOrRep,
        address
      },
      details: {
        decreeApplied: decree,
        fieldOfSanction,
        maxFineLimit: maxFineText,
        detailedDescription,
        legalBases
      },
      evidences,
      licenses,
      parties: {
        witnessName,
        witnessContact,
        officerName: config.officerName,
        officerRole: config.officerRank,
        officerUnit: config.subordinateUnit,
        approvalAuthority
      },
      status: "draft",
      images: [
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAkIHzo6mFSZzB_E6zEcR8-FMxxjlghIu_FB5vCA-Uvff5m8fcEs_QLmdYodn6Lu4n27bfptL3qHsV3JoTaFn722-WCz7abgBnJfOdbg3egulZ6iOc7BIBvNpG0xvAPue3h-S6hPDVeo4ZCeOGVvwfOsxJ8ikg4eLanQkNaDG0LbGt6djluahzcyqTdeYZrcqyUQyqMqUyUG2rCWB-3LfayasxWFtQAxBc1i0mE8VLd5Po_JKnjl63ytGbtELHVQN1Nb7Zet9N5UW8"
      ]
    };
    onSaveDoc(finalDoc);
    triggerToast(`Đã lưu nháp biên bản số ${docId} thành công.`);
  };

  // Mock Uploading
  const [isPhotoUploading, setIsPhotoUploading] = useState(false);
  const handleMockUpload = () => {
    setIsPhotoUploading(true);
    setTimeout(() => {
      setIsPhotoUploading(false);
      triggerToast('Đã tải lên tệp ảnh chứng cứ hiện trường thành công.');
    }, 1200);
  };

  // Estimate the fine dynamically based on the selected Decree
  const getFineAmountString = () => {
    if (decree === '71') return '5.000.000 VNĐ';
    if (decree === '45') return '45.000.000 VNĐ';
    if (decree === '144') return '15.000.000 VNĐ';
    return '3.000.000 VNĐ';
  };

  const getFineAmountWords = () => {
    if (decree === '71') return '(Năm triệu đồng chẵn)';
    if (decree === '45') return '(Bốn mươi lăm triệu đồng chẵn)';
    if (decree === '144') return '(Mười lăm triệu đồng chẵn)';
    return '(Ba triệu đồng chẵn)';
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 right-6 z-50 max-w-md p-4 bg-slate-900 border border-slate-800 rounded-xl shadow-2xl flex items-start gap-3.5 text-white"
          >
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-white">Xử lý thành công</h4>
              <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Lập Biên bản Mới</h1>
          <p className="text-sm text-slate-500 mt-1">
            Vui lòng nhập đầy đủ các căn cứ xử lý trực tiếp tại hiện trường tuần tra kiểm soát.
          </p>
        </div>
        <div className="flex gap-2.5 w-full md:w-auto">
          <button 
            type="button"
            onClick={handleSaveDraft}
            className="flex-1 md:flex-initial px-5 py-2.5 border border-slate-300 rounded-lg text-slate-700 bg-white text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm"
          >
            Lưu nháp
          </button>
          <button 
            type="button"
            onClick={handleFinalSubmit}
            className="flex-1 md:flex-initial px-5 py-2.5 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800 transition-colors shadow-md flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-slate-300" />
            Hoàn tất &amp; In biên bản
          </button>
        </div>
      </div>

      {/* Sub Tab Navigation */}
      <div className="flex border-b border-slate-200">
        <button
          onClick={() => setSubTab('violation')}
          className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-all relative ${
            subTab === 'violation'
              ? 'border-red-600 text-red-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Biên bản vi phạm hành chính
        </button>
        <button
          onClick={() => setSubTab('working')}
          className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-all relative ${
            subTab === 'working'
              ? 'border-red-600 text-red-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Biên bản làm việc
        </button>
        <button
          onClick={() => setSubTab('retention')}
          className={`px-6 py-3.5 text-sm font-semibold border-b-2 transition-all relative ${
            subTab === 'retention'
              ? 'border-red-600 text-red-600 font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Biên bản tạm giữ phương tiện
        </button>
      </div>

      {/* Main Structural Grid Container */}
      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Left Columns: Main Form fields */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          
          {/* Section 1: Thông tin chung & Căn cứ */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 mb-5 border-b border-slate-100">
              <Info className="w-5 h-5 text-slate-700" />
              <h2 className="text-base font-bold text-slate-900">Thông tin chung &amp; Căn cứ</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5 focus-within:z-10">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">SỐ BIÊN BẢN VPHC</label>
                <input
                  type="text"
                  value={docId}
                  onChange={(e) => setDocId(e.target.value)}
                  className="px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-800 font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NGÀY LẬP BIÊN BẢN</label>
                <input
                  type="datetime-local"
                  value={createdAt}
                  onChange={(e) => setCreatedAt(e.target.value)}
                  className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">ĐỊA ĐIỂM LẬP</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Nhập địa chỉ cụ thể làm biên bản..."
                    className="w-full pl-9 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Đối tượng vi phạm (Tabs for Individual vs Organization) */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center justify-between pb-3 mb-5 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-slate-700" />
                <h2 className="text-base font-bold text-slate-900">Đối tượng vi phạm</h2>
              </div>

              {/* Individual vs Organization selector toggle */}
              <div className="bg-slate-100 p-1 rounded-lg flex">
                <button
                  type="button"
                  onClick={() => setViolatorType('individual')}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
                    violatorType === 'individual'
                      ? 'bg-white text-slate-900 shadow'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Cá nhân
                </button>
                <button
                  type="button"
                  onClick={() => setViolatorType('organization')}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all ${
                    violatorType === 'organization'
                      ? 'bg-white text-slate-900 shadow'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  Tổ chức
                </button>
              </div>
            </div>

            {/* Individual input fields representation */}
            {violatorType === 'individual' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">HỌ VÀ TÊN</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Văn B"
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-850 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NGÀY SINH (DOB)</label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">SỐ CCCD / HỘ CHIẾU</label>
                  <input
                    type="text"
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    placeholder="001201007894"
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NGHỀ NGHIỆP / NƠI LÀM VIỆC</label>
                  <input
                    type="text"
                    value={jobOrRep}
                    onChange={(e) => setJobOrRep(e.target.value)}
                    placeholder="Tự do"
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">ĐỊA CHỈ THƯỜNG TRÚ</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Nhập địa chỉ tạm trú/thường trú..."
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
              </div>
            ) : (
              /* Organisation fields representation */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">TÊN TỔ CHỨC / DOANH NGHIỆP</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Công ty TNHH Giải Pháp Công Nghệ X"
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">MÃ SỐ DOANH NGHIỆP / MST</label>
                  <input
                    type="text"
                    value={idNumber}
                    onChange={(e) => setIdNumber(e.target.value)}
                    placeholder="0101234567"
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NGƯỜI ĐẠI DIỆN PHÁP LUẬT</label>
                  <input
                    type="text"
                    value={jobOrRep}
                    onChange={(e) => setJobOrRep(e.target.value)}
                    placeholder="Ông Trần Văn Thành"
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>

                <div className="col-span-1 md:col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">TRỤ SỞ CHÍNH / ĐỊA CHỈ ĐĂNG KÝ</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Nhập địa chỉ văn phòng..."
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  />
                </div>
              </div>
            )}
          </section>

          {/* Section 3: Hành vi vi phạm */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 mb-5 border-b border-slate-100">
              <Gavel className="w-5 h-5 text-slate-700" />
              <h2 className="text-base font-bold text-slate-900">Chi tiết hành vi &amp; Khung chế tài</h2>
            </div>

            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">NGHỊ ĐỊNH ÁP DỤNG</label>
                  <select
                    value={decree}
                    onChange={(e) => setDecree(e.target.value)}
                    className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 bg-white"
                  >
                    {decreesList.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">LĨNH VỰC XỬ PHẠT</label>
                  <div className="relative">
                    <input
                      type="text"
                      readOnly
                      value={fieldOfSanction}
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 focus:outline-none"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-100 text-red-700 font-bold border border-red-200 text-[10px] leading-none px-2 py-1 rounded inline-flex items-center gap-1 shadow-sm">
                      <AlertTriangle className="w-2.5 h-2.5" /> MỨC PHẠT TRẦN
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">MÔ TẢ CHI TIẾT HÀNH VI</label>
                <textarea
                  rows={4}
                  value={detailedDescription}
                  onChange={(e) => setDetailedDescription(e.target.value)}
                  placeholder="Mô tả cụ thể diễn xướng, hoàn cảnh, tang vật đi kèm sự việc vi phạm..."
                  className="px-4 py-2.5 border border-slate-300 rounded-lg text-sm text-slate-850 focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              {/* Legal basis tags section */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">CĂN CỨ PHÁP LÝ LIÊN QUAN</label>
                  <div className="flex gap-1">
                    <input
                      type="text"
                      placeholder="Tìm kiếm điểm, khoản, điều..."
                      value={newBasisInput}
                      onChange={(e) => setNewBasisInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddBasis();
                        }
                      }}
                      className="px-3 py-1 text-xs border border-slate-300 rounded-lg max-w-[200px]"
                    />
                    <button
                      type="button"
                      onClick={handleAddBasis}
                      className="p-1 bg-slate-950 text-white rounded hover:bg-slate-850"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                
                <div className="border border-slate-200 rounded-xl p-3 bg-slate-50 flex flex-wrap gap-2 min-h-[46px] items-center">
                  {legalBases.length === 0 ? (
                    <span className="text-xs text-slate-400 italic">Chưa nhập căn cứ áp dụng của nghị định</span>
                  ) : (
                    legalBases.map((basis) => (
                      <div
                        key={basis.id}
                        className="flex items-center gap-1.5 py-1 px-3 bg-red-50 text-red-800 border border-red-200 text-xs font-semibold rounded-full shadow-sm"
                      >
                        <span>{basis.clause} ({basis.decree})</span>
                        <button
                          type="button"
                          onClick={() => setLegalBases(legalBases.filter(b => b.id !== basis.id))}
                          className="hover:text-red-950 font-bold"
                        >
                          ×
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Confiscated Items and Vehicles */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col gap-6">
            
            {/* Table 1: Tang vật phương tiện */}
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-red-50 text-red-700 rounded-lg">
                    <Compass className="w-4 h-4" />
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">Tang vật, phương tiện tạm giữ</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowEvModal(true)}
                  className="text-red-700 hover:text-red-900 text-xs font-bold flex items-center gap-1"
                >
                  <PlusCircle className="w-4 h-4" /> Thêm tang vật
                </button>
              </div>

              <div className="overflow-x-auto border border-slate-150 rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-550 border-b border-slate-200 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-3">Tên tang vật / Phương tiện</th>
                      <th className="px-4 py-3">Số lượng</th>
                      <th className="px-4 py-3">Lý do &amp; Thời gian tạm giữ</th>
                      <th className="px-4 py-3 text-right">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150">
                    {evidences.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-4 text-center text-slate-400 italic">Chưa đăng kiểm tang vật tạm giữ</td>
                      </tr>
                    ) : (
                      evidences.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3.5 font-semibold text-slate-900">{item.name}</td>
                          <td className="px-4 py-3.5 text-slate-600 font-medium">{item.quantity}</td>
                          <td className="px-4 py-3.5 text-slate-500">{item.reasonAndTerm}</td>
                          <td className="px-4 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => setEvidences(evidences.filter(ev => ev.id !== item.id))}
                              className="text-slate-400 hover:text-red-600 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Table 2: Licensing and papers */}
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 bg-red-50 text-red-700 rounded-lg">
                    <FileSpreadsheet className="w-4 h-4" />
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">Giấy phép, chứng chỉ tạm giữ</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLicModal(true)}
                  className="text-red-700 hover:text-red-900 text-xs font-bold flex items-center gap-1"
                >
                  <PlusCircle className="w-4 h-4" /> Thêm giấy phép
                </button>
              </div>

              <div className="overflow-x-auto border border-slate-150 rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-550 border-b border-slate-200 font-semibold uppercase tracking-wider">
                    <tr>
                      <th className="px-4 py-3">Loại giấy tờ</th>
                      <th className="px-4 py-3">Số seri / Mã số</th>
                      <th className="px-4 py-3">Mục đích tạm giữ</th>
                      <th className="px-4 py-3 text-right">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-150">
                    {licenses.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-4 text-center text-slate-400 italic">Chưa lưu giữ giấy phép/chứng chỉ hành nghề</td>
                      </tr>
                    ) : (
                      licenses.map((lic) => (
                        <tr key={lic.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3.5 font-semibold text-slate-900">{lic.type}</td>
                          <td className="px-4 py-3.5 font-mono text-slate-600 font-medium">{lic.serialNumber}</td>
                          <td className="px-4 py-3.5 text-slate-500">{lic.reason}</td>
                          <td className="px-4 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => setLicenses(licenses.filter(l => l.id !== lic.id))}
                              className="text-slate-400 hover:text-red-600 p-1"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </section>
        </div>

        {/* Right sidebars/panel widgets */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          
          {/* Section: Authority Involved Panels */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 mb-5 border-b border-slate-100">
              <span className="text-slate-700">
                <Compass className="w-4 h-4" />
              </span>
              <h3 className="text-sm font-bold text-slate-900">Thành phần ban lập</h3>
            </div>

            <div className="space-y-5">
              {/* Officer details summary */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-150">
                <div className="flex items-center gap-2 mb-2 text-red-700">
                  <User className="w-4 h-4 fill-red-100" />
                  <p className="text-xs font-bold uppercase tracking-wider">CÁN BỘ THU LÝ CHÍNH</p>
                </div>
                <p className="text-sm font-bold text-slate-900">{config.officerName}</p>
                <p className="text-xs text-slate-500 mt-0.5">Chức vụ: Đội trưởng đội kiểm tra số 1</p>
                <p className="text-xs text-slate-600 font-medium mt-1">Đơn vị: {config.superiorAgency}</p>
                
                <div className="mt-4 pt-3 border-t border-slate-200 bg-red-50/40 p-2 text-xs rounded border border-red-100">
                  <p className="font-bold text-red-800 flex items-center gap-1 text-[11px]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-red-600" /> Thẩm quyền hoạt động:
                  </p>
                  <p className="text-red-700 mt-1 leading-normal text-[10.5px]">
                    Căn cứ pháp lý theo tuần tra kiểm soát trên địa bàn. Thẩm quyền lập biên bản tại chỗ bảo toàn nguyên vẹn tang vật.
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Thẩm quyền phê duyệt quyết định</label>
                  <select
                    value={approvalAuthority}
                    onChange={(e) => setApprovalAuthority(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-xs font-semibold focus:outline-none"
                  >
                    <option value="phong">Trưởng phòng Nghiệp vụ chuyên môn</option>
                    <option value="tp">Giám đốc Công an thành phố</option>
                    <option value="ubnd">Ủy ban nhân dân cấp Quận/Huyện/Thành phố</option>
                  </select>
                </div>
              </div>

              {/* Witness form fields */}
              <div className="flex flex-col gap-3 pt-3 border-t border-slate-100">
                <p className="text-[11.5px] font-bold text-slate-500 uppercase tracking-wide">Người chứng kiến (nếu có)</p>
                
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-semibold text-slate-400">Họ và tên người chứng kiến</span>
                  <input
                    type="text"
                    value={witnessName}
                    onChange={(e) => setWitnessName(e.target.value)}
                    placeholder="Nguyễn Hoàng Nam"
                    className="px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-semibold text-slate-400">Số CCCD / Địa chỉ liên hệ</span>
                  <input
                    type="text"
                    value={witnessContact}
                    onChange={(e) => setWitnessContact(e.target.value)}
                    placeholder="0987654321 / Hà Nội"
                    className="px-3 py-2 border border-slate-300 rounded-lg text-xs text-slate-800"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Section: Evidence Picture Previews */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-100">
              <Camera className="w-4 h-4 text-slate-700" />
              <h3 className="text-sm font-bold text-slate-900">Hình ảnh hiện trường</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-square bg-slate-100 rounded-xl overflow-hidden border border-slate-200 group">
                <img
                  alt="Patrol Car Lights Evidence"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkIHzo6mFSZzB_E6zEcR8-FMxxjlghIu_FB5vCA-Uvff5m8fcEs_QLmdYodn6Lu4n27bfptL3qHsV3JoTaFn722-WCz7abgBnJfOdbg3egulZ6iOc7BIBvNpG0xvAPue3h-S6hPDVeo4ZCeOGVvwfOsxJ8ikg4eLanQkNaDG0LbGt6djluahzcyqTdeYZrcqyUQyqMqUyUG2rCWB-3LfayasxWFtQAxBc1i0mE8VLd5Po_JKnjl63ytGbtELHVQN1Nb7Zet9N5UW8"
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <span className="text-[10px] font-bold text-white uppercase tracking-wider">Xem ảnh gốc</span>
                </div>
              </div>

              <button
                type="button"
                disabled={isPhotoUploading}
                onClick={handleMockUpload}
                className="aspect-square bg-slate-50 border-2 border-dashed border-slate-200 hover:bg-slate-100 hover:border-slate-300 rounded-xl flex flex-col items-center justify-center p-4 transition-colors cursor-pointer text-slate-500"
              >
                <Plus className="w-6 h-6 text-slate-400 mb-1" />
                <span className="text-[11px] font-bold text-slate-600 block">
                  {isPhotoUploading ? "Tải lên..." : "Thêm ảnh"}
                </span>
                <span className="text-[9px] text-slate-400 mt-0.5">JPG/PNG tối đa 10MB</span>
              </button>
            </div>
          </section>

          {/* Section: SanctionDetails Summary Card widget */}
          <section className="bg-slate-900 rounded-xl border border-slate-800 p-6 shadow-md text-white flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Tóm tắt &amp; Dự kiến mức phạt</h4>
            
            <div className="space-y-3 pt-1 text-sm">
              <div className="flex justify-between items-center text-slate-300">
                <span>Tổng số hành vi đăng ký:</span>
                <span className="font-bold text-white">01</span>
              </div>

              <div className="flex justify-between items-center text-slate-300">
                <span>Vật chứng / Giấy phép:</span>
                <span className="font-bold text-white">{(evidences.length + licenses.length).toString().padStart(2, '0')} mục</span>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-col gap-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">ƯỚC TÍNH PHẠT DỰ KIẾN (Trung bình):</span>
                <span className="text-2xl font-extrabold text-red-500">{getFineAmountString()}</span>
                <span className="text-xs font-medium italic text-slate-400 leading-none">{getFineAmountWords()}</span>
              </div>

              <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-tight">Trạng thái biên bản</span>
                <span className="px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold rounded uppercase tracking-wider">
                  ĐANG SOẠN THẢO
                </span>
              </div>
            </div>
          </section>

        </div>
      </div>

      {/* Floating Action Quick Action button */}
      <div className="fixed bottom-8 right-8 z-30">
        <button
          type="button"
          onClick={handleFinalSubmit}
          className="w-14 h-14 bg-red-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-red-700 hover:scale-105 active:scale-95 transition-all group"
          title="In biên bản ngay"
        >
          <Printer className="w-6 h-6 transition-transform group-hover:rotate-12" />
        </button>
      </div>

      {/* Confiscated Item Overlay Modal Popup */}
      {showEvModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 border border-slate-100 flex flex-col gap-4 text-slate-900"
          >
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Compass className="w-5 h-5 text-red-600" /> Đăng kiểm tang vật
              </h3>
              <button 
                type="button" 
                onClick={() => setShowEvModal(false)}
                className="p-1 hover:bg-slate-150 rounded text-slate-450"
              >
                ×
              </button>
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-550 uppercase">Tên tang vật / Phương tiện</span>
                <input
                  type="text"
                  placeholder="Thí dụ: Xe máy Yamaha Sirius, Điện thoại di động..."
                  value={evName}
                  onChange={(e) => setEvName(e.target.value)}
                  className="px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-550 uppercase">Số lượng / Mô tả</span>
                <input
                  type="text"
                  placeholder="Thí dụ: 01 chiếc, 03 Thùng..."
                  value={evQty}
                  onChange={(e) => setEvQty(e.target.value)}
                  className="px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-550 uppercase">Lý do &amp; Thời hạn tạm giữ</span>
                <input
                  type="text"
                  placeholder="Thí dụ: Đảm bảo thi hành quyết định - 07 ngày"
                  value={evReason}
                  onChange={(e) => setEvReason(e.target.value)}
                  className="px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-3 border-t border-slate-100 mt-2">
              <button
                type="button"
                onClick={() => setShowEvModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-700 bg-white rounded-lg text-xs font-semibold hover:bg-slate-55"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={handleAddEvidence}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800"
              >
                Xác nhận
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Confiscated License Overlay Modal Popup */}
      {showLicModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 border border-slate-100 flex flex-col gap-4 text-slate-900"
          >
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-red-600" /> Tạm giữ giấy tờ
              </h3>
              <button 
                type="button" 
                onClick={() => setShowLicModal(false)}
                className="p-1 hover:bg-slate-150 rounded text-slate-450"
              >
                ×
              </button>
            </div>

            <div className="flex flex-col gap-3 text-sm">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-550 uppercase">Tên loại giấy tờ</span>
                <input
                  type="text"
                  placeholder="Thí dụ: Giấy phép kinh doanh, Giấy phép lái xe..."
                  value={licType}
                  onChange={(e) => setLicType(e.target.value)}
                  className="px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-550 uppercase">Số seri / Mã số định danh</span>
                <input
                  type="text"
                  placeholder="Thí dụ: 123456789012, GPKD-8877..."
                  value={licSerial}
                  onChange={(e) => setLicSerial(e.target.value)}
                  className="px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-550 uppercase">Mục đích / Lý do thu giữ</span>
                <input
                  type="text"
                  placeholder="Thí dụ: Xác minh tình trạng pháp lý"
                  value={licReason}
                  onChange={(e) => setLicReason(e.target.value)}
                  className="px-3.5 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            <div className="flex gap-2 justify-end pt-3 border-t border-slate-100 mt-2">
              <button
                type="button"
                onClick={() => setShowLicModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-700 bg-white rounded-lg text-xs font-semibold hover:bg-slate-55"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={handleAddLicense}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-semibold hover:bg-slate-800"
              >
                Xác nhận
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
