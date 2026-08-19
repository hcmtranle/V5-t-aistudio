/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SchoolInfo {
  headerOrg: string; // "UỶ BAN NHÂN DÂN PHƯỜNG ĐÔNG HƯNG THUẬN"
  name: string;      // "TRƯỜNG TIỂU HỌC NGUYỄN AN KHƯƠNG"
  year: string;      // "2026-2027"
  title: string;     // "THỜI KHOÁ BIỂU"
  description?: string;
  principalName?: string; // "Hồ Thị Ngọc Diễm"
}

export type GradeLevel = 1 | 2 | 3 | 4 | 5;

export interface Subject {
  id: string;
  name: string;             // e.g. "Tiếng Việt"
  shortName: string;        // e.g. "TV"
  code: string;             // e.g. "TV"
  color: string;            // Tailwind color classes
  badgeColor?: string;
  isLinkedSubject?: boolean;// Môn liên kết (CDS, Toán TD, KNS, TA BN, TA T-K, STEM, IC3)
  isSpecialRoom?: boolean;  // Phân bổ phòng học riêng (Tin học, Sân GDTC...)
  isHdTnSubtype?: 'chao_co' | 'chu_de' | 'shl';
  defaultPeriodsByGrade: Record<GradeLevel, number>; // Số tiết/tuần cho mỗi khối 1..5
}

export interface Teacher {
  id: string;
  name: string;             // e.g. "Nguyễn Thị Mai"
  shortName: string;        // e.g. "Cô Mai"
  role: 'homeroom' | 'specialist' | 'total_leader';
  subjectIds: string[];     // Các môn phụ trách
  assignedClassIds?: string[]; // Lớp phụ trách
  homeroomClassId?: string;    // Lớp chủ nhiệm (nếu có)
  maxPeriodsPerDay?: number;
}

export interface ClassRoom {
  id: string;
  name: string;             // e.g. "1.1", "1.2"... "5.5"
  grade: GradeLevel;        // 1, 2, 3, 4, 5
  homeroomTeacherId?: string;
  studentCount?: number;
}

export interface ScheduleSlot {
  id?: string;
  classId: string;
  day: number;              // 2: Thứ 2, 3: Thứ 3, 4: Thứ 4, 5: Thứ 5, 6: Thứ 6
  period: number;           // 1..4 (Sáng), 5..7 (Chiều), 8 (CLB)
  subjectId: string;
  teacherId?: string;
  isLocked?: boolean;       // Khóa tiết không cho tự động thay đổi
  note?: string;
}

export interface TimeSlotDef {
  period: number;           // 1 to 8
  session: 'morning' | 'afternoon';
  sessionPeriod: number;    // 1..4 sáng, 1..4 chiều
  label: string;            // "Tiết 1", "Tiết 2"
  time: string;             // "7:45 - 8:20"
}

export type ConflictType = 
  | 'linked_subject_morning'    // Môn liên kết bị xếp buổi sáng (Vi phạm nghiêm trọng)
  | 'too_many_english_per_day'  // Xếp 3 tiết Tiếng Anh trong 1 ngày
  | 'grade12_over_7_periods'    // Khối 1, 2 quá 7 tiết/ngày
  | 'grade1_tv_math_rule'       // Ngày xếp 3 tiết TV ở Khối 1 bị dính môn Toán
  | 'teacher_double_booked'     // Giáo viên bị trùng giờ dạy ở 2 lớp khác nhau
  | 'missing_subject_quota'     // Thiếu hoặc thừa số tiết theo phân phối chương trình
  | 'specialist_teacher_overload';

export interface ScheduleConflict {
  id: string;
  type: ConflictType;
  ruleCode?: string;        // 'R01', 'R02', ... 'R20'
  severity: 'error' | 'warning';
  message: string;
  classId?: string;
  day?: number;
  period?: number;
  teacherId?: string;
  subjectId?: string;
}

export interface RuleEvaluation {
  code: string;             // 'R01' .. 'R20'
  name: string;
  category: 'hard' | 'soft';// 'hard': Nhóm A - Cứng tuyệt đối, 'soft': Nhóm B - Ưu tiên sư phạm
  description: string;
  status: 'passed' | 'failed' | 'warning';
  violationCount: number;
  violations: ScheduleConflict[];
}

export type ActiveTab = 'master' | 'sheet_tab' | 'class' | 'teacher' | 'conflicts' | 'manage' | 'apps_script' | 'manual_edit';
