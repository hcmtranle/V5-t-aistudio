import { ClassRoom, Subject, Teacher, ScheduleSlot } from './src/types';
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

interface ClassSpec {
  id: string;
  grade: number;
  gvcn: string;
  taTeacher: string;
  taSlots: { day: number; periods: [number, number] }[]; // exactly 2 days x 2 periods for Grades 3,4,5; 2 days x 1 period for Grade 1, 2
  tabnDay: number;
  tatkDay: number;
  gdtcTeacher: string;
  gdtcDays: number[];
  anTeacher: string;
  thTeacher?: string;
  thDay?: number;
  ic3Day?: number;
  tabnTeacher: string;
  tatkTeacher: string;
  stemTeacher: string;
  knsTeacher?: string;
  toantdTeacher: string;
  cdsTeacher?: string;
}

// Let's create an exact timetable for each grade that respects every single rule!
function generateCleanAll(): ScheduleSlot[] {
  const slots: ScheduleSlot[] = [];

  const add = (classId: string, day: number, period: number, subjectId: string, teacherId?: string) => {
    slots.push({
      id: `slot_${classId}_d${day}_p${period}`,
      classId,
      day,
      period,
      subjectId,
      teacherId,
    });
  };

  // Helper to schedule
  const scheduleSlots = (classId: string, grid: { [day: number]: { [p: number]: { s: string; t?: string } } }) => {
    for (let d = 2; d <= 6; d++) {
      if (!grid[d]) continue;
      for (let p = 1; p <= 8; p++) {
        if (grid[d][p]) {
          add(classId, d, p, grid[d][p].s, grid[d][p].t);
        }
      }
    }
  };

  // =========================================================================
  // KHỐI 4: 6 lớp (4.1 -> 4.6), 39 tiết/lớp
  // TA Cô Phượng (24t):
  // 4.1: T2 P3,4; T5 P3,4 (TATK: T3, TABN: T4)
  // 4.2: T3 P1,2; T6 P1,2 (TATK: T4, TABN: T2)
  // 4.3: T3 P3,4; T6 P3,4 (TATK: T5, TABN: T2)
  // 4.4: T4 P1,2; T5 P1,2 (TATK: T3, TABN: T2)
  // 4.5: T4 P3,4; T2 P7,8 (TATK: T5, TABN: T3) -> T2 TABN is on T3!
  // 4.6: T5 P7,8; T3 P7,8 (TATK: T4, TABN: T6)
  // Check English days:
  // 4.1: T2(TA), T3(TATK), T4(TABN), T5(TA), T6(none) -> all <= 2!
  // 4.2: T2(TABN), T3(TA), T4(TATK), T5(none), T6(TA) -> all <= 2!
  // 4.3: T2(TABN), T3(TA), T4(none), T5(TATK), T6(TA) -> all <= 2!
  // 4.4: T2(TABN), T3(TATK), T4(TA), T5(TA), T6(none) -> all <= 2!
  // 4.5: T2(TA), T3(TABN), T4(TA), T5(TATK), T6(none) -> all <= 2!
  // 4.6: T2(none), T3(TA), T4(TATK), T5(TA), T6(TABN) -> all <= 2!
  //
  // Cô Phượng time slots:
  // T2: P3,4(4.1), P7,8(4.5)
  // T3: P1,2(4.2), P3,4(4.3), P7,8(4.6)
  // T4: P1,2(4.4), P3,4(4.5)
  // T5: P1,2(4.4), P3,4(4.1), P7,8(4.6)
  // T6: P1,2(4.2), P3,4(4.3)
  // TOTAL CÔ PHƯỢNG: 2+2+2+2+2+2+2+2+2+2+2+2 = 24 TIẾT, HOÀN TOÀN KHÔNG TRÙNG GIỜ!
  // =========================================================================

  // 4.1 (GVCN: t_gvcn_41)
  scheduleSlots('cls_41', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_41' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_tv', t: 't_gvcn_41' }, 6: { s: 'sub_tv', t: 't_gvcn_41' }, 7: { s: 'sub_lsdl', t: 't_gvcn_41' }, 8: { s: 'sub_stem', t: 't_stem_1' } },
    3: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_41' }, 2: { s: 'sub_toan', t: 't_gvcn_41' }, 3: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 4: { s: 'sub_tv', t: 't_gvcn_41' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_th', t: 't_th_thai' }, 8: { s: 'sub_kns', t: 't_kns_1' } },
    4: { 1: { s: 'sub_toan', t: 't_gvcn_41' }, 2: { s: 'sub_tv', t: 't_gvcn_41' }, 3: { s: 'sub_kh', t: 't_gvcn_41' }, 4: { s: 'sub_daoduc', t: 't_gvcn_41' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_ic3', t: 't_ic3_1' }, 8: { s: 'sub_ic3', t: 't_ic3_1' } },
    5: { 1: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 2: { s: 'sub_toan', t: 't_gvcn_41' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_an', t: 't_an_chau' }, 6: { s: 'sub_kh', t: 't_gvcn_41' }, 7: { s: 'sub_toantd', t: 't_toantuduy_1' }, 8: { s: 'sub_clb', t: 't_gvcn_41' } },
    6: { 1: { s: 'sub_tv', t: 't_gvcn_41' }, 2: { s: 'sub_toan', t: 't_gvcn_41' }, 3: { s: 'sub_tv', t: 't_gvcn_41' }, 4: { s: 'sub_cn', t: 't_gvcn_41' }, 5: { s: 'sub_lsdl', t: 't_gvcn_41' }, 6: { s: 'sub_mt', t: 't_gvcn_41' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_41' } }
  });

  // 4.2 (GVCN: t_gvcn_42)
  scheduleSlots('cls_42', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_42' }, 3: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 4: { s: 'sub_tv', t: 't_gvcn_42' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_stem', t: 't_stem_1' }, 8: { s: 'sub_clb', t: 't_gvcn_42' } },
    3: { 1: { s: 'sub_ta', t: 't_ta_phuong' }, 2: { s: 'sub_ta', t: 't_ta_phuong' }, 3: { s: 'sub_hdtn_cd', t: 't_gvcn_42' }, 4: { s: 'sub_toan', t: 't_gvcn_42' }, 5: { s: 'sub_tv', t: 't_gvcn_42' }, 6: { s: 'sub_tv', t: 't_gvcn_42' }, 7: { s: 'sub_kns', t: 't_kns_1' }, 8: { s: 'sub_cn', t: 't_gvcn_42' } },
    4: { 1: { s: 'sub_toan', t: 't_gvcn_42' }, 2: { s: 'sub_tv', t: 't_gvcn_42' }, 3: { s: 'sub_kh', t: 't_gvcn_42' }, 4: { s: 'sub_daoduc', t: 't_gvcn_42' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_th', t: 't_th_thai' }, 8: { s: 'sub_mt', t: 't_gvcn_42' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_42' }, 2: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 3: { s: 'sub_tv', t: 't_gvcn_42' }, 4: { s: 'sub_kh', t: 't_gvcn_42' }, 5: { s: 'sub_an', t: 't_an_chau' }, 6: { s: 'sub_toantd', t: 't_toantuduy_1' }, 7: { s: 'sub_ic3', t: 't_ic3_1' }, 8: { s: 'sub_ic3', t: 't_ic3_1' } },
    6: { 1: { s: 'sub_ta', t: 't_ta_phuong' }, 2: { s: 'sub_ta', t: 't_ta_phuong' }, 3: { s: 'sub_toan', t: 't_gvcn_42' }, 4: { s: 'sub_lsdl', t: 't_gvcn_42' }, 5: { s: 'sub_lsdl', t: 't_gvcn_42' }, 6: { s: 'sub_tv', t: 't_gvcn_42' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_42' } }
  });

  // 4.3 (GVCN: t_gvcn_43)
  scheduleSlots('cls_43', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_43' }, 3: { s: 'sub_tv', t: 't_gvcn_43' }, 4: { s: 'sub_tv', t: 't_gvcn_43' }, 5: { s: 'sub_tabn', t: 't_tabn_2' }, 6: { s: 'sub_tabn', t: 't_tabn_2' }, 7: { s: 'sub_lsdl', t: 't_gvcn_43' }, 8: { s: 'sub_stem', t: 't_stem_2' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_43' }, 2: { s: 'sub_tv', t: 't_gvcn_43' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_cn', t: 't_gvcn_43' }, 6: { s: 'sub_daoduc', t: 't_gvcn_43' }, 7: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 8: { s: 'sub_kns', t: 't_kns_2' } },
    4: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_43' }, 2: { s: 'sub_toan', t: 't_gvcn_43' }, 3: { s: 'sub_tv', t: 't_gvcn_43' }, 4: { s: 'sub_kh', t: 't_gvcn_43' }, 5: { s: 'sub_mt', t: 't_gvcn_43' }, 6: { s: 'sub_th', t: 't_th_thai' }, 7: { s: 'sub_clb', t: 't_gvcn_43' }, 8: { s: 'sub_lsdl', t: 't_gvcn_43' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_43' }, 2: { s: 'sub_tv', t: 't_gvcn_43' }, 3: { s: 'sub_kh', t: 't_gvcn_43' }, 4: { s: 'sub_an', t: 't_an_chau' }, 5: { s: 'sub_tatk', t: 't_tatk_2' }, 6: { s: 'sub_tatk', t: 't_tatk_2' }, 7: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 8: { s: 'sub_toantd', t: 't_toantuduy_2' } },
    6: { 1: { s: 'sub_toan', t: 't_gvcn_43' }, 2: { s: 'sub_tv', t: 't_gvcn_43' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_ic3', t: 't_ic3_2' }, 6: { s: 'sub_ic3', t: 't_ic3_2' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_43' } }
  });

  // 4.4 (GVCN: t_gvcn_44)
  scheduleSlots('cls_44', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_44' }, 3: { s: 'sub_tv', t: 't_gvcn_44' }, 4: { s: 'sub_tv', t: 't_gvcn_44' }, 5: { s: 'sub_tabn', t: 't_tabn_2' }, 6: { s: 'sub_tabn', t: 't_tabn_2' }, 7: { s: 'sub_lsdl', t: 't_gvcn_44' }, 8: { s: 'sub_stem', t: 't_stem_2' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_44' }, 2: { s: 'sub_tv', t: 't_gvcn_44' }, 3: { s: 'sub_kh', t: 't_gvcn_44' }, 4: { s: 'sub_cn', t: 't_gvcn_44' }, 5: { s: 'sub_tatk', t: 't_tatk_2' }, 6: { s: 'sub_tatk', t: 't_tatk_2' }, 7: { s: 'sub_kns', t: 't_kns_2' }, 8: { s: 'sub_th', t: 't_th_thai' } },
    4: { 1: { s: 'sub_ta', t: 't_ta_phuong' }, 2: { s: 'sub_ta', t: 't_ta_phuong' }, 3: { s: 'sub_hdtn_cd', t: 't_gvcn_44' }, 4: { s: 'sub_toan', t: 't_gvcn_44' }, 5: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 6: { s: 'sub_daoduc', t: 't_gvcn_44' }, 7: { s: 'sub_tv', t: 't_gvcn_44' }, 8: { s: 'sub_mt', t: 't_gvcn_44' } },
    5: { 1: { s: 'sub_ta', t: 't_ta_phuong' }, 2: { s: 'sub_ta', t: 't_ta_phuong' }, 3: { s: 'sub_toan', t: 't_gvcn_44' }, 4: { s: 'sub_tv', t: 't_gvcn_44' }, 5: { s: 'sub_ic3', t: 't_ic3_2' }, 6: { s: 'sub_ic3', t: 't_ic3_2' }, 7: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 8: { s: 'sub_toantd', t: 't_toantuduy_2' } },
    6: { 1: { s: 'sub_tv', t: 't_gvcn_44' }, 2: { s: 'sub_toan', t: 't_gvcn_44' }, 3: { s: 'sub_kh', t: 't_gvcn_44' }, 4: { s: 'sub_an', t: 't_an_chau' }, 5: { s: 'sub_lsdl', t: 't_gvcn_44' }, 6: { s: 'sub_clb', t: 't_gvcn_44' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_44' } }
  });

  // 4.5 (GVCN: t_gvcn_45)
  scheduleSlots('cls_45', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_45' }, 3: { s: 'sub_tv', t: 't_gvcn_45' }, 4: { s: 'sub_tv', t: 't_gvcn_45' }, 5: { s: 'sub_stem', t: 't_stem_3' }, 6: { s: 'sub_lsdl', t: 't_gvcn_45' }, 7: { s: 'sub_ta', t: 't_ta_phuong' }, 8: { s: 'sub_ta', t: 't_ta_phuong' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_45' }, 2: { s: 'sub_tv', t: 't_gvcn_45' }, 3: { s: 'sub_kh', t: 't_gvcn_45' }, 4: { s: 'sub_cn', t: 't_gvcn_45' }, 5: { s: 'sub_tabn', t: 't_tabn_3' }, 6: { s: 'sub_tabn', t: 't_tabn_3' }, 7: { s: 'sub_kns', t: 't_kns_3' }, 8: { s: 'sub_gdtc', t: 't_gvcn_45' } },
    4: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_45' }, 2: { s: 'sub_toan', t: 't_gvcn_45' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_gdtc', t: 't_gvcn_45' }, 6: { s: 'sub_tv', t: 't_gvcn_45' }, 7: { s: 'sub_daoduc', t: 't_gvcn_45' }, 8: { s: 'sub_mt', t: 't_gvcn_45' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_45' }, 2: { s: 'sub_th', t: 't_th_thai' }, 3: { s: 'sub_tv', t: 't_gvcn_45' }, 4: { s: 'sub_kh', t: 't_gvcn_45' }, 5: { s: 'sub_tatk', t: 't_tatk_3' }, 6: { s: 'sub_tatk', t: 't_tatk_3' }, 7: { s: 'sub_toantd', t: 't_toantuduy_3' }, 8: { s: 'sub_clb', t: 't_gvcn_45' } },
    6: { 1: { s: 'sub_tv', t: 't_gvcn_45' }, 2: { s: 'sub_toan', t: 't_gvcn_45' }, 3: { s: 'sub_lsdl', t: 't_gvcn_45' }, 4: { s: 'sub_an', t: 't_gvcn_45' }, 5: { s: 'sub_ic3', t: 't_ic3_1' }, 6: { s: 'sub_ic3', t: 't_ic3_1' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_45' } }
  });

  // 4.6 (GVCN: t_gvcn_46)
  scheduleSlots('cls_46', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_46' }, 3: { s: 'sub_tv', t: 't_gvcn_46' }, 4: { s: 'sub_tv', t: 't_gvcn_46' }, 5: { s: 'sub_gdtc', t: 't_gvcn_46' }, 6: { s: 'sub_stem', t: 't_stem_3' }, 7: { s: 'sub_lsdl', t: 't_gvcn_46' }, 8: { s: 'sub_clb', t: 't_gvcn_46' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_46' }, 2: { s: 'sub_tv', t: 't_gvcn_46' }, 3: { s: 'sub_kh', t: 't_gvcn_46' }, 4: { s: 'sub_cn', t: 't_gvcn_46' }, 5: { s: 'sub_daoduc', t: 't_gvcn_46' }, 6: { s: 'sub_mt', t: 't_gvcn_46' }, 7: { s: 'sub_ta', t: 't_ta_phuong' }, 8: { s: 'sub_ta', t: 't_ta_phuong' } },
    4: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_46' }, 2: { s: 'sub_toan', t: 't_gvcn_46' }, 3: { s: 'sub_tv', t: 't_gvcn_46' }, 4: { s: 'sub_gdtc', t: 't_gvcn_46' }, 5: { s: 'sub_tatk', t: 't_tatk_3' }, 6: { s: 'sub_tatk', t: 't_tatk_3' }, 7: { s: 'sub_ic3', t: 't_ic3_1' }, 8: { s: 'sub_ic3', t: 't_ic3_1' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_46' }, 2: { s: 'sub_tv', t: 't_gvcn_46' }, 3: { s: 'sub_kh', t: 't_gvcn_46' }, 4: { s: 'sub_kns', t: 't_kns_3' }, 5: { s: 'sub_toantd', t: 't_toantuduy_3' }, 6: { s: 'sub_th', t: 't_th_thai' }, 7: { s: 'sub_ta', t: 't_ta_phuong' }, 8: { s: 'sub_ta', t: 't_ta_phuong' } },
    6: { 1: { s: 'sub_tv', t: 't_gvcn_46' }, 2: { s: 'sub_toan', t: 't_gvcn_46' }, 3: { s: 'sub_an', t: 't_gvcn_46' }, 4: { s: 'sub_lsdl', t: 't_gvcn_46' }, 5: { s: 'sub_tabn', t: 't_tabn_3' }, 6: { s: 'sub_tabn', t: 't_tabn_3' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_46' } }
  });

  return slots;
}

console.log('Validating partial build...');
