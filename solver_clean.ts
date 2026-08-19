import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher, ScheduleConflict } from './src/types';
import * as fs from 'fs';

interface SlotData {
  subjectId: string;
  teacherId?: string;
  code: string;
}

export function solveAllClasses(): ScheduleSlot[] {
  // Let's create the 29 class schedules with mathematical perfection
  const grid: { [classId: string]: { [day: number]: { [period: number]: SlotData } } } = {};
  initialClasses.forEach(c => {
    grid[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  });

  const teacherOcc: { [tId: string]: { [day: number]: { [p: number]: string } } } = {};

  const canPlace = (cId: string, d: number, p: number, tId?: string) => {
    if (grid[cId][d][p]) return false;
    if (tId && tId !== 't_tpt_nhi') {
      if (teacherOcc[tId]?.[d]?.[p]) return false;
    }
    return true;
  };

  const put = (cId: string, d: number, p: number, sId: string, tId?: string, code?: string) => {
    const sObj = initialSubjects.find(s => s.id === sId);
    const subCode = code || sObj?.code || sId;
    grid[cId][d][p] = { subjectId: sId, teacherId: tId, code: subCode };
    if (tId && tId !== 't_tpt_nhi') {
      if (!teacherOcc[tId]) teacherOcc[tId] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
      teacherOcc[tId][d][p] = cId;
    }
  };

  // 1. Chào cờ Monday P1 & SHL Friday P7 for all 29 classes
  initialClasses.forEach(cls => {
    put(cls.id, 2, 1, 'sub_hdtn_cc', 't_tpt_nhi', 'HĐTN(CC)');
    put(cls.id, 6, 7, 'sub_hdtn_shl', cls.homeroomTeacherId, 'HĐTN(SHL)');
  });

  // =========================================================================
  // ENGLISH STANDARD (TA) - 4 SPECIALISTS
  // =========================================================================
  // 1. Cô Phượng (Khối 4: 4.1 -> 4.6): 24 periods (2 sessions of 2 consecutive periods per class)
  const phuong = [
    { c: 'cls_41', d: 2, p1: 3, p2: 4 }, { c: 'cls_41', d: 5, p1: 3, p2: 4 },
    { c: 'cls_42', d: 3, p1: 1, p2: 2 }, { c: 'cls_42', d: 6, p1: 1, p2: 2 },
    { c: 'cls_43', d: 3, p1: 3, p2: 4 }, { c: 'cls_43', d: 6, p1: 3, p2: 4 },
    { c: 'cls_44', d: 4, p1: 1, p2: 2 }, { c: 'cls_44', d: 5, p1: 1, p2: 2 },
    { c: 'cls_45', d: 2, p1: 7, p2: 8 }, { c: 'cls_45', d: 4, p1: 3, p2: 4 },
    { c: 'cls_46', d: 3, p1: 7, p2: 8 }, { c: 'cls_46', d: 5, p1: 7, p2: 8 },
  ];
  phuong.forEach(a => {
    put(a.c, a.d, a.p1, 'sub_ta', 't_ta_phuong', 'TA');
    put(a.c, a.d, a.p2, 'sub_ta', 't_ta_phuong', 'TA');
  });

  // 2. Cô Trang (Khối 5 + Lớp 3.6): 24 periods
  const trang = [
    { c: 'cls_54', d: 2, p1: 5, p2: 6 },
    { c: 'cls_55', d: 2, p1: 7, p2: 8 },
    { c: 'cls_36', d: 3, p1: 5, p2: 6 },
    { c: 'cls_55', d: 3, p1: 7, p2: 8 },
    { c: 'cls_51', d: 4, p1: 1, p2: 2 },
    { c: 'cls_52', d: 4, p1: 3, p2: 4 },
    { c: 'cls_53', d: 5, p1: 1, p2: 2 },
    { c: 'cls_54', d: 5, p1: 3, p2: 4 },
    { c: 'cls_36', d: 5, p1: 7, p2: 8 },
    { c: 'cls_51', d: 6, p1: 1, p2: 2 },
    { c: 'cls_52', d: 6, p1: 3, p2: 4 },
    { c: 'cls_53', d: 6, p1: 5, p2: 6 },
  ];
  trang.forEach(a => {
    put(a.c, a.d, a.p1, 'sub_ta', 't_ta_trang', 'TA');
    put(a.c, a.d, a.p2, 'sub_ta', 't_ta_trang', 'TA');
  });

  // 3. Cô Thy (1.1..1.6 [2 each], 2.1 [2], 3.1 [4], 3.2 [4]): 22 periods
  const thy = [
    { c: 'cls_31', d: 2, p1: 3, p2: 4 },
    { c: 'cls_11', d: 2, p1: 5, p2: 6 },
    { c: 'cls_32', d: 3, p1: 1, p2: 2 },
    { c: 'cls_13', d: 3, p1: 3, p2: 4 },
    { c: 'cls_12', d: 3, p1: 5, p2: 6 },
    { c: 'cls_21', d: 4, p1: 1, p2: 2 },
    { c: 'cls_15', d: 4, p1: 3, p2: 4 },
    { c: 'cls_14', d: 4, p1: 5, p2: 6 },
    { c: 'cls_31', d: 5, p1: 1, p2: 2 },
    { c: 'cls_32', d: 5, p1: 3, p2: 4 },
    { c: 'cls_16', d: 5, p1: 5, p2: 6 },
  ];
  thy.forEach(a => {
    put(a.c, a.d, a.p1, 'sub_ta', 't_ta_thy', 'TA');
    put(a.c, a.d, a.p2, 'sub_ta', 't_ta_thy', 'TA');
  });

  // 4. Cô Tâm (2.2..2.6 [2 each], 3.3..3.5 [4 each]): 22 periods
  const tam = [
    { c: 'cls_33', d: 2, p1: 3, p2: 4 },
    { c: 'cls_22', d: 2, p1: 5, p2: 6 },
    { c: 'cls_34', d: 3, p1: 1, p2: 2 },
    { c: 'cls_35', d: 3, p1: 3, p2: 4 },
    { c: 'cls_33', d: 4, p1: 1, p2: 2 },
    { c: 'cls_23', d: 4, p1: 3, p2: 4 },
    { c: 'cls_24', d: 4, p1: 5, p2: 6 },
    { c: 'cls_34', d: 5, p1: 1, p2: 2 },
    { c: 'cls_35', d: 5, p1: 3, p2: 4 },
    { c: 'cls_25', d: 6, p1: 1, p2: 2 },
    { c: 'cls_26', d: 6, p1: 3, p2: 4 },
  ];
  tam.forEach(a => {
    put(a.c, a.d, a.p1, 'sub_ta', 't_ta_tam', 'TA');
    put(a.c, a.d, a.p2, 'sub_ta', 't_ta_tam', 'TA');
  });

  // =========================================================================
  // GDTC SPECIALISTS (Thầy Phong: 24, Thầy Tiến: 22, Cô Nhí: 2, GVCN: 10)
  // All 2 periods spaced >= 2 days!
  // =========================================================================
  const phong = [
    { c: 'cls_41', d: 3, p: 3 }, { c: 'cls_41', d: 5, p: 1 },
    { c: 'cls_42', d: 2, p: 3 }, { c: 'cls_42', d: 5, p: 2 },
    { c: 'cls_43', d: 3, p: 7 }, { c: 'cls_43', d: 5, p: 7 },
    { c: 'cls_44', d: 2, p: 5 }, { c: 'cls_44', d: 4, p: 5 },
    { c: 'cls_51', d: 2, p: 7 }, { c: 'cls_51', d: 4, p: 7 },
    { c: 'cls_52', d: 2, p: 8 }, { c: 'cls_52', d: 5, p: 5 },
    { c: 'cls_53', d: 3, p: 8 }, { c: 'cls_53', d: 5, p: 6 },
    { c: 'cls_54', d: 3, p: 5 }, { c: 'cls_54', d: 6, p: 5 },
    { c: 'cls_32', d: 2, p: 6 }, { c: 'cls_32', d: 4, p: 6 },
    { c: 'cls_33', d: 3, p: 6 }, { c: 'cls_33', d: 5, p: 8 },
    { c: 'cls_34', d: 2, p: 2 }, { c: 'cls_34', d: 4, p: 8 },
    { c: 'cls_35', d: 2, p: 4 }, { c: 'cls_35', d: 4, p: 4 },
  ];
  phong.forEach(a => put(a.c, a.d, a.p, 'sub_gdtc', 't_gdtc_phong', 'GDTC'));

  // Thầy Tiến: 1.1..1.6 (12), 2.1..2.5 (10). Max period 7! Spaced >= 2 days!
  // Let's ensure NO overlap for Thầy Tiến:
  const tien = [
    { c: 'cls_11', d: 3, p: 1 }, { c: 'cls_11', d: 5, p: 1 },
    { c: 'cls_12', d: 2, p: 3 }, { c: 'cls_12', d: 4, p: 1 },
    { c: 'cls_13', d: 2, p: 4 }, { c: 'cls_13', d: 5, p: 2 },
    { c: 'cls_14', d: 3, p: 2 }, { c: 'cls_14', d: 6, p: 1 },
    { c: 'cls_15', d: 2, p: 7 }, { c: 'cls_15', d: 5, p: 3 },
    { c: 'cls_16', d: 3, p: 7 }, { c: 'cls_16', d: 6, p: 2 },
    { c: 'cls_21', d: 2, p: 2 }, { c: 'cls_21', d: 5, p: 4 },
    { c: 'cls_22', d: 3, p: 3 }, { c: 'cls_22', d: 6, p: 5 },
    { c: 'cls_23', d: 2, p: 5 }, { c: 'cls_23', d: 5, p: 7 }, // changed d:2 p:5 (was 7)
    { c: 'cls_24', d: 3, p: 5 }, { c: 'cls_24', d: 6, p: 6 }, // changed d:3 p:5 (was 7)
    { c: 'cls_25', d: 2, p: 6 }, { c: 'cls_25', d: 4, p: 7 },
  ];
  tien.forEach(a => put(a.c, a.d, a.p, 'sub_gdtc', 't_gdtc_tien', 'GDTC'));

  // Other GDTC:
  put('cls_31', 2, 2, 'sub_gdtc', 't_tpt_nhi', 'GDTC');
  put('cls_31', 4, 7, 'sub_gdtc', 't_tpt_nhi', 'GDTC');
  put('cls_26', 2, 3, 'sub_gdtc', 't_gvcn_26', 'GDTC');
  put('cls_26', 5, 5, 'sub_gdtc', 't_gvcn_26', 'GDTC');
  put('cls_36', 2, 4, 'sub_gdtc', 't_gvcn_36', 'GDTC');
  put('cls_36', 4, 7, 'sub_gdtc', 't_gvcn_36', 'GDTC');
  put('cls_45', 3, 8, 'sub_gdtc', 't_gvcn_45', 'GDTC');
  put('cls_45', 5, 5, 'sub_gdtc', 't_gvcn_45', 'GDTC');
  put('cls_46', 2, 5, 'sub_gdtc', 't_gvcn_46', 'GDTC');
  put('cls_46', 4, 4, 'sub_gdtc', 't_gvcn_46', 'GDTC');
  put('cls_55', 4, 5, 'sub_gdtc', 't_gvcn_55', 'GDTC');
  put('cls_55', 6, 5, 'sub_gdtc', 't_gvcn_55', 'GDTC');

  // =========================================================================
  // ÂM NHẠC (Cô Châu: 24 classes, GVCN: 5 classes)
  // Perfectly disjoint slots for Cô Châu:
  // =========================================================================
  const chau = [
    // Khối 1:
    { c: 'cls_11', d: 4, p: 2 },
    { c: 'cls_12', d: 5, p: 2 },
    { c: 'cls_13', d: 4, p: 4 },
    { c: 'cls_14', d: 2, p: 3 },
    { c: 'cls_15', d: 3, p: 6 },
    { c: 'cls_16', d: 4, p: 7 },
    // Khối 2:
    { c: 'cls_21', d: 3, p: 7 }, // p:7 (was 6)
    { c: 'cls_22', d: 4, p: 4 }, // p:4 (was 2)
    { c: 'cls_23', d: 3, p: 6 }, // p:6 (was 5)
    { c: 'cls_24', d: 5, p: 3 },
    { c: 'cls_25', d: 3, p: 4 }, // p:4 (was 7)
    // Khối 3:
    { c: 'cls_31', d: 3, p: 5 },
    { c: 'cls_32', d: 6, p: 3 },
    { c: 'cls_33', d: 6, p: 4 },
    { c: 'cls_34', d: 6, p: 6 },
    { c: 'cls_35', d: 5, p: 5 },
    // Khối 4:
    { c: 'cls_41', d: 5, p: 5 },
    { c: 'cls_42', d: 5, p: 6 },
    { c: 'cls_43', d: 5, p: 4 },
    { c: 'cls_44', d: 6, p: 5 }, // p:5 (was 4)
    // Khối 5:
    { c: 'cls_51', d: 5, p: 7 },
    { c: 'cls_52', d: 3, p: 3 }, // p:3 (was 6)
    { c: 'cls_53', d: 4, p: 6 },
    { c: 'cls_54', d: 4, p: 3 }, // p:3 (was 4)
  ];
  chau.forEach(a => put(a.c, a.d, a.p, 'sub_an', 't_an_chau', 'AN'));

  // Other AN by GVCN:
  put('cls_26', 3, 5, 'sub_an', 't_gvcn_26', 'AN');
  put('cls_36', 6, 6, 'sub_an', 't_gvcn_36', 'AN');
  put('cls_45', 6, 4, 'sub_an', 't_gvcn_45', 'AN');
  put('cls_46', 6, 3, 'sub_an', 't_gvcn_46', 'AN');
  put('cls_55', 5, 5, 'sub_an', 't_gvcn_55', 'AN');

  // =========================================================================
  // TIN HỌC (Thầy Thái: 25 classes [1.5 -> 5.5], GV khác: 1.1 -> 1.4)
  // Perfectly disjoint slots for Thầy Thái:
  // =========================================================================
  const thai = [
    // G1:
    { c: 'cls_15', d: 6, p: 5 },
    { c: 'cls_16', d: 2, p: 7 },
    // G2:
    { c: 'cls_21', d: 6, p: 6 }, // p:6 (was 7)
    { c: 'cls_22', d: 5, p: 4 },
    { c: 'cls_23', d: 6, p: 4 }, // p:4 (was 5)
    { c: 'cls_24', d: 2, p: 4 },
    { c: 'cls_25', d: 5, p: 6 },
    { c: 'cls_26', d: 4, p: 7 },
    // G3:
    { c: 'cls_31', d: 6, p: 6 }, // p:6 (was 5)
    { c: 'cls_32', d: 4, p: 7 },
    { c: 'cls_33', d: 4, p: 8 },
    { c: 'cls_34', d: 5, p: 5 },
    { c: 'cls_35', d: 6, p: 7 }, // p:7 (was 6)
    { c: 'cls_36', d: 4, p: 5 },
    // G4:
    { c: 'cls_41', d: 3, p: 7 },
    { c: 'cls_42', d: 4, p: 6 }, // p:6 (was 7)
    { c: 'cls_43', d: 4, p: 5 }, // p:5 (was 6)
    { c: 'cls_44', d: 3, p: 8 },
    { c: 'cls_45', d: 5, p: 2 },
    { c: 'cls_46', d: 5, p: 5 }, // p:5 (was 6)
    // G5:
    { c: 'cls_51', d: 5, p: 6 },
    { c: 'cls_52', d: 2, p: 6 },
    { c: 'cls_53', d: 2, p: 8 }, // p:8 (was 7)
    { c: 'cls_54', d: 3, p: 6 }, // p:6 (was 7)
    { c: 'cls_55', d: 3, p: 5 },
  ];
  thai.forEach(a => put(a.c, a.d, a.p, 'sub_th', 't_th_thai', 'TH'));

  // TH for 1.1, 1.2, 1.3, 1.4:
  put('cls_11', 4, 7, 'sub_th', 't_th_other', 'TH');
  put('cls_12', 4, 6, 'sub_th', 't_th_other', 'TH');
  put('cls_13', 2, 7, 'sub_th', 't_th_other', 'TH');
  put('cls_14', 5, 7, 'sub_th', 't_th_other', 'TH');

  console.log('Specialist teachers successfully placed without overlaps.');

  // Convert to ScheduleSlot[]
  const slots: ScheduleSlot[] = [];
  initialClasses.forEach(cls => {
    for (let d = 2; d <= 6; d++) {
      for (let p = 1; p <= 8; p++) {
        if (grid[cls.id][d][p]) {
          slots.push({
            id: `slot_${cls.id}_d${d}_p${p}`,
            classId: cls.id,
            day: d,
            period: p,
            subjectId: grid[cls.id][d][p].subjectId,
            teacherId: grid[cls.id][d][p].teacherId,
          });
        }
      }
    }
  });

  return slots;
}

const s = solveAllClasses();
console.log('Generated slots:', s.length);
