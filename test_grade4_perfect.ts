import { ClassRoom, Subject, Teacher, ScheduleSlot } from './src/types';
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

// Complete Schedule Generator
function buildAll29Classes(): ScheduleSlot[] {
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

  const scheduleClass = (classId: string, plan: { [day: number]: { [period: number]: { s: string; t?: string } } }) => {
    for (let day = 2; day <= 6; day++) {
      if (!plan[day]) continue;
      for (let p = 1; p <= 8; p++) {
        if (plan[day][p]) {
          add(classId, day, p, plan[day][p].s, plan[day][p].t);
        }
      }
    }
  };

  // =========================================================================
  // KHỐI 4 (4.1 -> 4.6): 39 tiết/lớp
  // Cô Phượng (t_ta_phuong) - 24 tiết:
  // 4.1: T2 P3,4; T5 P3,4
  // 4.2: T3 P1,2; T6 P1,2
  // 4.3: T3 P3,4; T6 P3,4
  // 4.4: T4 P1,2; T2 P1,2* (T2 P1 là Chào cờ -> T4 P1,2 & T5 P1,2)
  // 4.5: T4 P3,4; T2 P7,8
  // 4.6: T5 P7,8; T3 P7,8
  // =========================================================================

  // 4.1 (GVCN: t_gvcn_41)
  scheduleClass('cls_41', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_41' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_tv', t: 't_gvcn_41' }, 6: { s: 'sub_tv', t: 't_gvcn_41' }, 7: { s: 'sub_lsdl', t: 't_gvcn_41' }, 8: { s: 'sub_stem', t: 't_stem_1' } },
    3: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_41' }, 2: { s: 'sub_toan', t: 't_gvcn_41' }, 3: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 4: { s: 'sub_tv', t: 't_gvcn_41' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_th', t: 't_th_thai' }, 8: { s: 'sub_kns', t: 't_kns_1' } },
    4: { 1: { s: 'sub_toan', t: 't_gvcn_41' }, 2: { s: 'sub_tv', t: 't_gvcn_41' }, 3: { s: 'sub_kh', t: 't_gvcn_41' }, 4: { s: 'sub_daoduc', t: 't_gvcn_41' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_ic3', t: 't_ic3_1' }, 8: { s: 'sub_ic3', t: 't_ic3_1' } },
    5: { 1: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 2: { s: 'sub_toan', t: 't_gvcn_41' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_an', t: 't_an_chau' }, 6: { s: 'sub_kh', t: 't_gvcn_41' }, 7: { s: 'sub_toantd', t: 't_toantuduy_1' }, 8: { s: 'sub_clb', t: 't_gvcn_41' } },
    6: { 1: { s: 'sub_tv', t: 't_gvcn_41' }, 2: { s: 'sub_toan', t: 't_gvcn_41' }, 3: { s: 'sub_tv', t: 't_gvcn_41' }, 4: { s: 'sub_cn', t: 't_gvcn_41' }, 5: { s: 'sub_lsdl', t: 't_gvcn_41' }, 6: { s: 'sub_mt', t: 't_gvcn_41' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_41' } }
  });

  // 4.2 (GVCN: t_gvcn_42)
  scheduleClass('cls_42', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_42' }, 3: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 4: { s: 'sub_tv', t: 't_gvcn_42' }, 5: { s: 'sub_tv', t: 't_gvcn_42' }, 6: { s: 'sub_lsdl', t: 't_gvcn_42' }, 7: { s: 'sub_stem', t: 't_stem_1' }, 8: { s: 'sub_clb', t: 't_gvcn_42' } },
    3: { 1: { s: 'sub_ta', t: 't_ta_phuong' }, 2: { s: 'sub_ta', t: 't_ta_phuong' }, 3: { s: 'sub_hdtn_cd', t: 't_gvcn_42' }, 4: { s: 'sub_toan', t: 't_gvcn_42' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_kns', t: 't_kns_1' }, 8: { s: 'sub_cn', t: 't_gvcn_42' } },
    4: { 1: { s: 'sub_toan', t: 't_gvcn_42' }, 2: { s: 'sub_tv', t: 't_gvcn_42' }, 3: { s: 'sub_tv', t: 't_gvcn_42' }, 4: { s: 'sub_daoduc', t: 't_gvcn_42' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_th', t: 't_th_thai' }, 8: { s: 'sub_mt', t: 't_gvcn_42' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_42' }, 2: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 3: { s: 'sub_tv', t: 't_gvcn_42' }, 4: { s: 'sub_kh', t: 't_gvcn_42' }, 5: { s: 'sub_an', t: 't_an_chau' }, 6: { s: 'sub_toantd', t: 't_toantuduy_1' }, 7: { s: 'sub_ic3', t: 't_ic3_1' }, 8: { s: 'sub_ic3', t: 't_ic3_1' } },
    6: { 1: { s: 'sub_ta', t: 't_ta_phuong' }, 2: { s: 'sub_ta', t: 't_ta_phuong' }, 3: { s: 'sub_toan', t: 't_gvcn_42' }, 4: { s: 'sub_kh', t: 't_gvcn_42' }, 5: { s: 'sub_lsdl', t: 't_gvcn_42' }, 6: { s: 'sub_tv', t: 't_gvcn_42' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_42' } }
  });

  // 4.3 (GVCN: t_gvcn_43)
  scheduleClass('cls_43', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_43' }, 3: { s: 'sub_tv', t: 't_gvcn_43' }, 4: { s: 'sub_tv', t: 't_gvcn_43' }, 5: { s: 'sub_tabn', t: 't_tabn_2' }, 6: { s: 'sub_tabn', t: 't_tabn_2' }, 7: { s: 'sub_lsdl', t: 't_gvcn_43' }, 8: { s: 'sub_stem', t: 't_stem_2' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_43' }, 2: { s: 'sub_tv', t: 't_gvcn_43' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_cn', t: 't_gvcn_43' }, 6: { s: 'sub_daoduc', t: 't_gvcn_43' }, 7: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 8: { s: 'sub_kns', t: 't_kns_2' } },
    4: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_43' }, 2: { s: 'sub_toan', t: 't_gvcn_43' }, 3: { s: 'sub_tv', t: 't_gvcn_43' }, 4: { s: 'sub_kh', t: 't_gvcn_43' }, 5: { s: 'sub_tatk', t: 't_tatk_2' }, 6: { s: 'sub_tatk', t: 't_tatk_2' }, 7: { s: 'sub_mt', t: 't_gvcn_43' }, 8: { s: 'sub_th', t: 't_th_thai' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_43' }, 2: { s: 'sub_tv', t: 't_gvcn_43' }, 3: { s: 'sub_tv', t: 't_gvcn_43' }, 4: { s: 'sub_an', t: 't_an_chau' }, 5: { s: 'sub_ic3', t: 't_ic3_2' }, 6: { s: 'sub_ic3', t: 't_ic3_2' }, 7: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 8: { s: 'sub_toantd', t: 't_toantuduy_2' } },
    6: { 1: { s: 'sub_toan', t: 't_gvcn_43' }, 2: { s: 'sub_kh', t: 't_gvcn_43' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_lsdl', t: 't_gvcn_43' }, 6: { s: 'sub_clb', t: 't_gvcn_43' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_43' } }
  });

  // 4.4 (GVCN: t_gvcn_44)
  scheduleClass('cls_44', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_44' }, 3: { s: 'sub_tv', t: 't_gvcn_44' }, 4: { s: 'sub_tv', t: 't_gvcn_44' }, 5: { s: 'sub_tabn', t: 't_tabn_2' }, 6: { s: 'sub_tabn', t: 't_tabn_2' }, 7: { s: 'sub_lsdl', t: 't_gvcn_44' }, 8: { s: 'sub_stem', t: 't_stem_2' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_44' }, 2: { s: 'sub_tv', t: 't_gvcn_44' }, 3: { s: 'sub_kh', t: 't_gvcn_44' }, 4: { s: 'sub_cn', t: 't_gvcn_44' }, 5: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 6: { s: 'sub_daoduc', t: 't_gvcn_44' }, 7: { s: 'sub_kns', t: 't_kns_2' }, 8: { s: 'sub_th', t: 't_th_thai' } },
    4: { 1: { s: 'sub_ta', t: 't_ta_phuong' }, 2: { s: 'sub_ta', t: 't_ta_phuong' }, 3: { s: 'sub_hdtn_cd', t: 't_gvcn_44' }, 4: { s: 'sub_toan', t: 't_gvcn_44' }, 5: { s: 'sub_tatk', t: 't_tatk_2' }, 6: { s: 'sub_tatk', t: 't_tatk_2' }, 7: { s: 'sub_tv', t: 't_gvcn_44' }, 8: { s: 'sub_mt', t: 't_gvcn_44' } },
    5: { 1: { s: 'sub_ta', t: 't_ta_phuong' }, 2: { s: 'sub_ta', t: 't_ta_phuong' }, 3: { s: 'sub_toan', t: 't_gvcn_44' }, 4: { s: 'sub_tv', t: 't_gvcn_44' }, 5: { s: 'sub_ic3', t: 't_ic3_2' }, 6: { s: 'sub_ic3', t: 't_ic3_2' }, 7: { s: 'sub_gdtc', t: 't_gdtc_phong' }, 8: { s: 'sub_toantd', t: 't_toantuduy_2' } },
    6: { 1: { s: 'sub_tv', t: 't_gvcn_44' }, 2: { s: 'sub_toan', t: 't_gvcn_44' }, 3: { s: 'sub_kh', t: 't_gvcn_44' }, 4: { s: 'sub_an', t: 't_an_chau' }, 5: { s: 'sub_lsdl', t: 't_gvcn_44' }, 6: { s: 'sub_clb', t: 't_gvcn_44' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_44' } }
  });

  // 4.5 (GVCN: t_gvcn_45)
  scheduleClass('cls_45', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_45' }, 3: { s: 'sub_tv', t: 't_gvcn_45' }, 4: { s: 'sub_tv', t: 't_gvcn_45' }, 5: { s: 'sub_tabn', t: 't_tabn_3' }, 6: { s: 'sub_tabn', t: 't_tabn_3' }, 7: { s: 'sub_ta', t: 't_ta_phuong' }, 8: { s: 'sub_ta', t: 't_ta_phuong' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_45' }, 2: { s: 'sub_tv', t: 't_gvcn_45' }, 3: { s: 'sub_kh', t: 't_gvcn_45' }, 4: { s: 'sub_cn', t: 't_gvcn_45' }, 5: { s: 'sub_gdtc', t: 't_gvcn_45' }, 6: { s: 'sub_lsdl', t: 't_gvcn_45' }, 7: { s: 'sub_kns', t: 't_kns_3' }, 8: { s: 'sub_stem', t: 't_stem_3' } },
    4: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_45' }, 2: { s: 'sub_toan', t: 't_gvcn_45' }, 3: { s: 'sub_ta', t: 't_ta_phuong' }, 4: { s: 'sub_ta', t: 't_ta_phuong' }, 5: { s: 'sub_tatk', t: 't_tatk_3' }, 6: { s: 'sub_tatk', t: 't_tatk_3' }, 7: { s: 'sub_tv', t: 't_gvcn_45' }, 8: { s: 'sub_mt', t: 't_gvcn_45' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_45' }, 2: { s: 'sub_th', t: 't_th_thai' }, 3: { s: 'sub_tv', t: 't_gvcn_45' }, 4: { s: 'sub_kh', t: 't_gvcn_45' }, 5: { s: 'sub_gdtc', t: 't_gvcn_45' }, 6: { s: 'sub_daoduc', t: 't_gvcn_45' }, 7: { s: 'sub_toantd', t: 't_toantuduy_3' }, 8: { s: 'sub_clb', t: 't_gvcn_45' } },
    6: { 1: { s: 'sub_tv', t: 't_gvcn_45' }, 2: { s: 'sub_toan', t: 't_gvcn_45' }, 3: { s: 'sub_lsdl', t: 't_gvcn_45' }, 4: { s: 'sub_an', t: 't_gvcn_45' }, 5: { s: 'sub_ic3', t: 't_ic3_1' }, 6: { s: 'sub_ic3', t: 't_ic3_1' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_45' } }
  });

  // 4.6 (GVCN: t_gvcn_46)
  scheduleClass('cls_46', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_toan', t: 't_gvcn_46' }, 3: { s: 'sub_tv', t: 't_gvcn_46' }, 4: { s: 'sub_tv', t: 't_gvcn_46' }, 5: { s: 'sub_tabn', t: 't_tabn_3' }, 6: { s: 'sub_tabn', t: 't_tabn_3' }, 7: { s: 'sub_gdtc', t: 't_gvcn_46' }, 8: { s: 'sub_stem', t: 't_stem_3' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_46' }, 2: { s: 'sub_tv', t: 't_gvcn_46' }, 3: { s: 'sub_kh', t: 't_gvcn_46' }, 4: { s: 'sub_cn', t: 't_gvcn_46' }, 5: { s: 'sub_lsdl', t: 't_gvcn_46' }, 6: { s: 'sub_daoduc', t: 't_gvcn_46' }, 7: { s: 'sub_ta', t: 't_ta_phuong' }, 8: { s: 'sub_ta', t: 't_ta_phuong' } },
    4: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_46' }, 2: { s: 'sub_toan', t: 't_gvcn_46' }, 3: { s: 'sub_tv', t: 't_gvcn_46' }, 4: { s: 'sub_mt', t: 't_gvcn_46' }, 5: { s: 'sub_tatk', t: 't_tatk_3' }, 6: { s: 'sub_tatk', t: 't_tatk_3' }, 7: { s: 'sub_ic3', t: 't_ic3_1' }, 8: { s: 'sub_ic3', t: 't_ic3_1' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_46' }, 2: { s: 'sub_tv', t: 't_gvcn_46' }, 3: { s: 'sub_kh', t: 't_gvcn_46' }, 4: { s: 'sub_gdtc', t: 't_gvcn_46' }, 5: { s: 'sub_kns', t: 't_kns_3' }, 6: { s: 'sub_toantd', t: 't_toantuduy_3' }, 7: { s: 'sub_ta', t: 't_ta_phuong' }, 8: { s: 'sub_ta', t: 't_ta_phuong' } },
    6: { 1: { s: 'sub_tv', t: 't_gvcn_46' }, 2: { s: 'sub_th', t: 't_th_thai' }, 3: { s: 'sub_toan', t: 't_gvcn_46' }, 4: { s: 'sub_an', t: 't_gvcn_46' }, 5: { s: 'sub_lsdl', t: 't_gvcn_46' }, 6: { s: 'sub_clb', t: 't_gvcn_46' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_46' } }
  });

  return slots;
}

const res = buildAll29Classes();
const conflicts = validateSchedule(res, initialClasses, initialSubjects, initialTeachers);
console.log('Grade 4 full test conflicts count:', conflicts.length);
if (conflicts.length > 0) {
  console.log('Sample conflicts:', conflicts.slice(0, 10));
}
