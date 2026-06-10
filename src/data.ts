/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ViolationDoc, SanctionDecision } from './types';

export const initialDocs: ViolationDoc[] = [
  {
    id: "BB-2024-00421",
    createdAt: "2026-06-10T10:15",
    location: "Khu vực Cầu Giấy, Hà Nội",
    violator: {
      type: "individual",
      fullName: "Nguyễn Văn B",
      dob: "1988-10-15",
      idNumber: "001201007894",
      jobOrRepresentative: "Tự do",
      address: "Số 15 Ngõ 123 Đường Cầu Giấy, Hà Nội"
    },
    details: {
      decreeApplied: "71", // Decree 71/2019/NĐ-CP
      fieldOfSanction: "Ngành nghề kinh doanh vật liệu nổ công nghiệp & tiền chất thuốc nổ",
      maxFineLimit: "5.000.000 – 10.000.000 VNĐ",
      detailedDescription: "Không thực hiện đúng chế độ báo cáo định kỳ về việc quản lý, sử dụng vật liệu nổ công nghiệp theo quy định của pháp luật hiện hành.",
      legalBases: [
        {
          id: "basis_1",
          clause: "Điểm a, Khoản 1, Điều 5",
          decree: "Nghị định 71/2019/NĐ-CP"
        }
      ]
    },
    evidences: [
      {
        id: "ev_1",
        name: "Xe máy Honda Air Blade màu xanh đen (29A1-123.45)",
        quantity: "01 Chiếc",
        reasonAndTerm: "Vi phạm lập biên bản tại chỗ, tạm giữ để thi hành quyết định - 07 ngày"
      }
    ],
    licenses: [
      {
        id: "lic_1",
        type: "Giấy phép lái xe hạng A1",
        serialNumber: "123456789012",
        reason: "Xác minh tình trạng pháp lý và giấy tờ liên quan"
      }
    ],
    parties: {
      witnessName: "Nguyễn Hoàng Nam",
      witnessContact: "0987654321 / Hoàn Kiếm, Hà Nội",
      officerName: "Nguyễn Văn A",
      officerRole: "Đội trưởng đội kiểm tra số 1",
      officerUnit: "Phòng CSGT - Công an TP. Hà Nội",
      approvalAuthority: "phong" // Trưởng Phòng Nghiệp vụ
    },
    status: "draft",
    images: [
      "https://images.unsplash.com/photo-1615215682869-70bdcabf1559?auto=format&fit=crop&w=400&q=80"
    ]
  },
  {
    id: "BB-2024-00422",
    createdAt: "2026-06-09T14:30",
    location: "Tầng 10, Tòa nhà Alpha, số 123 đường ABC, Quận 1, TP. Hồ Chí Minh",
    violator: {
      type: "organization",
      fullName: "CÔNG TY TNHH GIẢI PHÁP CÔNG NGHỆ X",
      dob: "",
      idNumber: "0102345678",
      jobOrRepresentative: "Ông Trần Văn Thành",
      address: "Tầng 10, Tòa nhà Alpha, số 123 đường ABC, Quận 1, TP. Hồ Chí Minh"
    },
    details: {
      decreeApplied: "45", // Decree 45/2022
      fieldOfSanction: "Bảo vệ môi trường",
      maxFineLimit: "40.000.000 – 50.000.000 VNĐ",
      detailedDescription: "Xả nước thải có chứa các thông số môi trường thông thường vào môi trường vượt quy chuẩn kỹ thuật về chất thải từ 10 lần trở lên đối với trường hợp lưu lượng nước thải từ 05 m3/ngày (24 giờ) đến dưới 10 m3/ngày (24 giờ). Direct discharge observed from factory pipeline.",
      legalBases: [
        {
          id: "basis_2",
          clause: "Điểm c, Khoản 3, Điều 18",
          decree: "Nghị định 45/2022/NĐ-CP"
        }
      ]
    },
    evidences: [
      {
        id: "ev_2_1",
        name: "Máy bơm công nghiệp công suất lớn",
        quantity: "02 Chiếc",
        reasonAndTerm: "Nhãn hiệu KSB, đã qua sử dụng, tạm giữ để làm tang vật"
      },
      {
        id: "ev_2_2",
        name: "Hệ thống ống dẫn nhựa PVC ø110",
        quantity: "15 Mét",
        reasonAndTerm: "Đã lắp đặt kết nối trực tiếp hệ thống xả, tịch thu tiêu hủy theo quy chuẩn"
      }
    ],
    licenses: [
      {
        id: "lic_2_1",
        type: "Giấy phép kinh doanh dịch vụ",
        serialNumber: "GPKD-998827A",
        reason: "Đình chỉ phục vụ công tác xác minh và dừng hoạt động xả thải"
      }
    ],
    parties: {
      witnessName: "Phùng Gia Bảo",
      witnessContact: "0912345678 / Quận 1, TP. HCM",
      officerName: "Lê Minh Quốc",
      officerRole: "Thanh tra viên kiểm soát môi trường",
      officerUnit: "Đội Thanh tra Giao thông & Đô thị số 03, TP. HCM",
      approvalAuthority: "tp" // Giám đốc Công an TP
    },
    status: "completed",
    images: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80"
    ]
  }
];

export const initialDecisions: SanctionDecision[] = [
  {
    id: "#QDXP-2024-0892",
    docId: "BB-2024-00422",
    issuingAuthority: "Công an Thành phố X",
    department: "Phòng Cảnh sát Phòng cháy, chữa cháy và Cứu nạn, cứu hộ",
    approverName: "Thiếu tướng Nguyễn Văn B",
    approverRole: "Giám đốc Công an TP",
    violator: {
      type: "organization",
      fullName: "CÔNG TY TNHH GIẢI PHÁP CÔNG NGHỆ X",
      dob: "",
      idNumber: "0102345678",
      jobOrRepresentative: "Ông Trần Văn Thành",
      address: "Tầng 10, Tòa nhà Alpha, số 123 đường ABC, Quận 1, TP. Hồ Chí Minh"
    },
    decreeApplied: "Nghị định 45/2022/NĐ-CP",
    violationBehavior: "Xả nước thải có chứa các thông số môi trường thông thường vào môi trường vượt quy chuẩn kỹ thuật về chất thải từ 10 lần trở lên đối với trường hợp lưu lượng nước thải từ 05 m3/ngày (24 giờ) đến dưới 10 m3/ngày (24 giờ).",
    evidences: [
      {
        name: "Máy bơm công nghiệp công suất lớn",
        quantity: "02 Chiếc",
        status: "Nhãn hiệu KSB, đã qua sử dụng",
        treatment: "Tạm giữ"
      },
      {
        name: "Hệ thống ống dẫn nhựa PVC ø110",
        quantity: "15 Mét",
        status: "Đã lắp đặt kết nối hệ thống xả",
        treatment: "Tịch thu tiêu hủy"
      }
    ],
    fineAmount: 45000000,
    fineAmountWords: "Bốn mươi lăm triệu đồng chẵn",
    termDays: 10,
    treasuryName: "KBNN Quận 1, TP. Hồ Chí Minh",
    accountNumber: "7111.x.1023456",
    additionalSanctions: [
      "Tước quyền sử dụng Giấy phép kinh doanh (03 tháng)",
      "Đình chỉ hoạt động dây chuyền xả thải số 02"
    ],
    remedialMeasures: "Buộc khôi phục lại tình trạng ban đầu của môi trường đã bị thay đổi do hành vi vi phạm gây ra.",
    remedyTermDays: 30,
    workflowStep: "draw"
  }
];

export interface SystemConfig {
  superiorAgency: string; // Sở Giao thông Vận tải / Công an...
  subordinateUnit: string; // Đội Thanh tra / Đội CSGT...
  officerName: string;
  officerRank: string; // Trung tá, Đại úy, Đội trưởng...
  approverName: string;
  approverTitle: string; // Trưởng phòng nghiệp vụ...
  activeSyncId: string;
  syncDocCount: number;
  syncAccuracy: number;
}

export const initialConfig: SystemConfig = {
  superiorAgency: "Sở Giao thông Vận tải TP. Hồ Chí Minh",
  subordinateUnit: "Đội Thanh tra Giao thông số 03",
  officerName: "Nguyễn Văn A",
  officerRank: "Trung tá",
  approverName: "Trần Minh Quân",
  approverTitle: "Trưởng phòng Nghiệp vụ",
  activeSyncId: "SCHEMA_V2.4",
  syncDocCount: 2840,
  syncAccuracy: 99.8
};

export const decreesList = [
  { id: "71", label: "Nghị định 71/2019/NĐ-CP (Vật liệu nổ)" },
  { id: "45", label: "Nghị định 45/2022/NĐ-CP (Bảo vệ môi trường)" },
  { id: "144", label: "Nghị định 144/2021/NĐ-CP (AN-TT & PCCC)" },
  { id: "100", label: "Nghị định 100/2019/NĐ-CP (Giao thông)" }
];
