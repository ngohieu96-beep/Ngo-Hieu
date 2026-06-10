/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ViolatorType = 'individual' | 'organization';

export interface ViolatorInfo {
  type: ViolatorType;
  fullName: string;
  dob?: string;
  idNumber: string; // CCCD/MST/Hộ chiếu
  jobOrRepresentative: string; // Nghề nghiệp / Người đại diện pháp luật
  address: string; // Địa chỉ thường trú / Trụ sở chính
}

export interface LegalBasis {
  id: string;
  clause: string; // e.g., Điểm a, Khoản 1, Điều 5
  decree: string; // e.g., NĐ 71/2019
}

export interface ViolationDetails {
  decreeApplied: string;
  fieldOfSanction: string;
  maxFineLimit: string;
  detailedDescription: string;
  legalBases: LegalBasis[];
}

export interface EvidenceItem {
  id: string;
  name: string;
  quantity: string;
  reasonAndTerm: string;
}

export interface LicenseItem {
  id: string;
  type: string;
  serialNumber: string;
  reason: string;
}

export interface InvolvedParty {
  witnessName: string;
  witnessContact: string;
  officerName: string;
  officerRole: string;
  officerUnit: string;
  approvalAuthority: string; // Trưởng Phòng Nghiệp vụ / Giám đốc Công an...
}

export interface ViolationDoc {
  id: string; // Số biên bản VPHC
  createdAt: string;
  location: string;
  violator: ViolatorInfo;
  details: ViolationDetails;
  evidences: EvidenceItem[];
  licenses: LicenseItem[];
  parties: InvolvedParty;
  status: 'draft' | 'completed' | 'synced';
  images: string[];
}

export interface SanctionDecision {
  id: string; // #QDXP-2024-0892
  docId: string; // References ViolationDoc.id
  issuingAuthority: string; // Cơ quan ban hành
  department: string; // Phòng ban trực thuộc
  approverName: string; // Người ký phê duyệt
  approverRole: string; // Chức vụ người ký
  violator: ViolatorInfo;
  decreeApplied: string;
  violationBehavior: string;
  evidences: {
    name: string;
    quantity: string;
    status: string;
    treatment: string; // Tạm giữ / Tịch thu tiêu hủy
  }[];
  fineAmount: number; // 45000000
  fineAmountWords: string; // Bốn mươi lăm triệu đồng chẵn
  termDays: number; // 10 ngày
  treasuryName: string; // KBNN Quận 1
  accountNumber: string; // 7111.x.1023456
  additionalSanctions: string[];
  remedialMeasures: string;
  remedyTermDays: number;
  workflowStep: 'draw' | 'approve' | 'issue' | 'comply';
}
