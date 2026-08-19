import { ClassRoom, Subject, Teacher, ScheduleSlot } from './src/types';
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { validateSchedule } from './src/utils/scheduler';

interface ClassPeriodPlan {
  day: number;
  period: number;
  subjectId: string;
  teacherId?: string;
}

export function buildCompleteSchedule(
  classes: ClassRoom[],
  subjects: Subject[],
  teachers: Teacher[]
): ScheduleSlot[] {
  const gvcnMap = new Map<string, string>();
  classes.forEach((c) => {
    if (c.homeroomTeacherId) gvcnMap.set(c.id, c.homeroomTeacherId);
  });

  const slots: ScheduleSlot[] = [];

  // Helper to build class grid
  // grid[day][period] = { subjectId, teacherId }
  const scheduleClass = (classId: string, plan: { [day: number]: { [period: number]: { subjectId: string; teacherId?: string } } }) => {
    for (let day = 2; day <= 6; day++) {
      if (!plan[day]) continue;
      for (let p = 1; p <= 8; p++) {
        if (plan[day][p]) {
          const item = plan[day][p];
          slots.push({
            id: `slot_${classId}_d${day}_p${p}`,
            classId,
            day,
            period: p,
            subjectId: item.subjectId,
            teacherId: item.teacherId,
          });
        }
      }
    }
  };

  // Build each grade systematically

  // ==========================================
  // KHỐI 4 (4.1 -> 4.6): 39 tiết/tuần, Cô Phượng dạy 24 tiết (4.1-4.6)
  // ==========================================
  // Cô Phượng (t_ta_phuong) - 24 tiết (6 lớp x 4 tiết = 24 tiết)
  // Mỗi lớp 2 cặp 2 tiết liền nhau:
  // 4.1: T2 (P3,4), T5 (P5,6)
  // 4.2: T2 (P5,6), T5 (P3,4)
  // 4.3: T3 (P3,4), T6 (P5,6)
  // 4.4: T3 (P5,6), T6 (P3,4)
  // 4.5: T4 (P3,4), T2 (P7,8)
  // 4.6: T4 (P5,6), T3 (P7,8)

  // 4.1 (GVCN: t_gvcn_41)
  scheduleClass('cls_41', {
    2: { 1: { subjectId: 'sub_hdtn_cc', teacherId: 't_tpt_nhi' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_41' }, 3: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 4: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 5: { subjectId: 'sub_tv', teacherId: 't_gvcn_41' }, 6: { subjectId: 'sub_tv', teacherId: 't_gvcn_41' }, 7: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_41' }, 8: { subjectId: 'sub_stem', teacherId: 't_stem_1' } },
    3: { 1: { subjectId: 'sub_tatk', teacherId: 't_tatk_1' }, 2: { subjectId: 'sub_tatk', teacherId: 't_tatk_1' }, 3: { subjectId: 'sub_tv', teacherId: 't_gvcn_41' }, 4: { subjectId: 'sub_toan', teacherId: 't_gvcn_41' }, 5: { subjectId: 'sub_cn', teacherId: 't_gvcn_41' }, 6: { subjectId: 'sub_daoduc', teacherId: 't_gvcn_41' }, 7: { subjectId: 'sub_th', teacherId: 't_th_thai' }, 8: { subjectId: 'sub_kns', teacherId: 't_kns_1' } },
    4: { 1: { subjectId: 'sub_hdtn_cd', teacherId: 't_gvcn_41' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_41' }, 3: { subjectId: 'sub_tabn', teacherId: 't_tabn_1' }, 4: { subjectId: 'sub_tabn', teacherId: 't_tabn_1' }, 5: { subjectId: 'sub_tv', teacherId: 't_gvcn_41' }, 6: { subjectId: 'sub_gdtc', teacherId: 't_gdtc_phong' }, 7: { subjectId: 'sub_mt', teacherId: 't_gvcn_41' }, 8: { subjectId: 'sub_ic3', teacherId: 't_ic3_1' } },
    5: { 1: { subjectId: 'sub_an', teacherId: 't_an_chau' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_41' }, 3: { subjectId: 'sub_tv', teacherId: 't_gvcn_41' }, 4: { subjectId: 'sub_kh', teacherId: 't_gvcn_41' }, 5: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 6: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 7: { subjectId: 'sub_ic3', teacherId: 't_ic3_1' }, 8: { subjectId: 'sub_toantd', teacherId: 't_toantuduy_1' } },
    6: { 1: { subjectId: 'sub_tv', teacherId: 't_gvcn_41' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_41' }, 3: { subjectId: 'sub_gdtc', teacherId: 't_gdtc_phong' }, 4: { subjectId: 'sub_kh', teacherId: 't_gvcn_41' }, 5: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_41' }, 6: { subjectId: 'sub_clb', teacherId: 't_gvcn_41' }, 7: { subjectId: 'sub_hdtn_shl', teacherId: 't_gvcn_41' } }
  });

  // 4.2 (GVCN: t_gvcn_42)
  scheduleClass('cls_42', {
    2: { 1: { subjectId: 'sub_hdtn_cc', teacherId: 't_tpt_nhi' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_42' }, 3: { subjectId: 'sub_tv', teacherId: 't_gvcn_42' }, 4: { subjectId: 'sub_tv', teacherId: 't_gvcn_42' }, 5: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 6: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 7: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_42' }, 8: { subjectId: 'sub_stem', teacherId: 't_stem_1' } },
    3: { 1: { subjectId: 'sub_toan', teacherId: 't_gvcn_42' }, 2: { subjectId: 'sub_tv', teacherId: 't_gvcn_42' }, 3: { subjectId: 'sub_tatk', teacherId: 't_tatk_1' }, 4: { subjectId: 'sub_tatk', teacherId: 't_tatk_1' }, 5: { subjectId: 'sub_cn', teacherId: 't_gvcn_42' }, 6: { subjectId: 'sub_daoduc', teacherId: 't_gvcn_42' }, 7: { subjectId: 'sub_th', teacherId: 't_th_thai' }, 8: { subjectId: 'sub_kns', teacherId: 't_kns_1' } },
    4: { 1: { subjectId: 'sub_hdtn_cd', teacherId: 't_gvcn_42' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_42' }, 3: { subjectId: 'sub_tabn', teacherId: 't_tabn_1' }, 4: { subjectId: 'sub_tabn', teacherId: 't_tabn_1' }, 5: { subjectId: 'sub_tv', teacherId: 't_gvcn_42' }, 6: { subjectId: 'sub_gdtc', teacherId: 't_gdtc_phong' }, 7: { subjectId: 'sub_mt', teacherId: 't_gvcn_42' }, 8: { subjectId: 'sub_ic3', teacherId: 't_ic3_1' } },
    5: { 1: { subjectId: 'sub_an', teacherId: 't_an_chau' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_42' }, 3: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 4: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 5: { subjectId: 'sub_tv', teacherId: 't_gvcn_42' }, 6: { subjectId: 'sub_kh', teacherId: 't_gvcn_42' }, 7: { subjectId: 'sub_ic3', teacherId: 't_ic3_1' }, 8: { subjectId: 'sub_toantd', teacherId: 't_toantuduy_1' } },
    6: { 1: { subjectId: 'sub_tv', teacherId: 't_gvcn_42' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_42' }, 3: { subjectId: 'sub_gdtc', teacherId: 't_gdtc_phong' }, 4: { subjectId: 'sub_kh', teacherId: 't_gvcn_42' }, 5: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_42' }, 6: { subjectId: 'sub_clb', teacherId: 't_gvcn_42' }, 7: { subjectId: 'sub_hdtn_shl', teacherId: 't_gvcn_42' } }
  });

  // 4.3 (GVCN: t_gvcn_43)
  scheduleClass('cls_43', {
    2: { 1: { subjectId: 'sub_hdtn_cc', teacherId: 't_tpt_nhi' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_43' }, 3: { subjectId: 'sub_tv', teacherId: 't_gvcn_43' }, 4: { subjectId: 'sub_tv', teacherId: 't_gvcn_43' }, 5: { subjectId: 'sub_tabn', teacherId: 't_tabn_2' }, 6: { subjectId: 'sub_tabn', teacherId: 't_tabn_2' }, 7: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_43' }, 8: { subjectId: 'sub_stem', teacherId: 't_stem_2' } },
    3: { 1: { subjectId: 'sub_toan', teacherId: 't_gvcn_43' }, 2: { subjectId: 'sub_tv', teacherId: 't_gvcn_43' }, 3: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 4: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 5: { subjectId: 'sub_cn', teacherId: 't_gvcn_43' }, 6: { subjectId: 'sub_daoduc', teacherId: 't_gvcn_43' }, 7: { subjectId: 'sub_gdtc', teacherId: 't_gdtc_phong' }, 8: { subjectId: 'sub_kns', teacherId: 't_kns_2' } },
    4: { 1: { subjectId: 'sub_hdtn_cd', teacherId: 't_gvcn_43' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_43' }, 3: { subjectId: 'sub_tatk', teacherId: 't_tatk_2' }, 4: { subjectId: 'sub_tatk', teacherId: 't_tatk_2' }, 5: { subjectId: 'sub_tv', teacherId: 't_gvcn_43' }, 6: { subjectId: 'sub_an', teacherId: 't_an_chau' }, 7: { subjectId: 'sub_mt', teacherId: 't_gvcn_43' }, 8: { subjectId: 'sub_th', teacherId: 't_th_thai' } },
    5: { 1: { subjectId: 'sub_toan', teacherId: 't_gvcn_43' }, 2: { subjectId: 'sub_tv', teacherId: 't_gvcn_43' }, 3: { subjectId: 'sub_kh', teacherId: 't_gvcn_43' }, 4: { subjectId: 'sub_gdtc', teacherId: 't_gdtc_phong' }, 5: { subjectId: 'sub_ic3', teacherId: 't_ic3_2' }, 6: { subjectId: 'sub_ic3', teacherId: 't_ic3_2' }, 7: { subjectId: 'sub_clb', teacherId: 't_gvcn_43' }, 8: { subjectId: 'sub_toantd', teacherId: 't_toantuduy_2' } },
    6: { 1: { subjectId: 'sub_tv', teacherId: 't_gvcn_43' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_43' }, 3: { subjectId: 'sub_kh', teacherId: 't_gvcn_43' }, 4: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_43' }, 5: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 6: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 7: { subjectId: 'sub_hdtn_shl', teacherId: 't_gvcn_43' } }
  });

  // 4.4 (GVCN: t_gvcn_44)
  scheduleClass('cls_44', {
    2: { 1: { subjectId: 'sub_hdtn_cc', teacherId: 't_tpt_nhi' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_44' }, 3: { subjectId: 'sub_tv', teacherId: 't_gvcn_44' }, 4: { subjectId: 'sub_tv', teacherId: 't_gvcn_44' }, 5: { subjectId: 'sub_tabn', teacherId: 't_tabn_2' }, 6: { subjectId: 'sub_tabn', teacherId: 't_tabn_2' }, 7: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_44' }, 8: { subjectId: 'sub_stem', teacherId: 't_stem_2' } },
    3: { 1: { subjectId: 'sub_toan', teacherId: 't_gvcn_44' }, 2: { subjectId: 'sub_tv', teacherId: 't_gvcn_44' }, 3: { subjectId: 'sub_kh', teacherId: 't_gvcn_44' }, 4: { subjectId: 'sub_cn', teacherId: 't_gvcn_44' }, 5: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 6: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 7: { subjectId: 'sub_gdtc', teacherId: 't_gdtc_phong' }, 8: { subjectId: 'sub_kns', teacherId: 't_kns_2' } },
    4: { 1: { subjectId: 'sub_hdtn_cd', teacherId: 't_gvcn_44' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_44' }, 3: { subjectId: 'sub_tatk', teacherId: 't_tatk_2' }, 4: { subjectId: 'sub_tatk', teacherId: 't_tatk_2' }, 5: { subjectId: 'sub_tv', teacherId: 't_gvcn_44' }, 6: { subjectId: 'sub_an', teacherId: 't_an_chau' }, 7: { subjectId: 'sub_mt', teacherId: 't_gvcn_44' }, 8: { subjectId: 'sub_daoduc', teacherId: 't_gvcn_44' } },
    5: { 1: { subjectId: 'sub_toan', teacherId: 't_gvcn_44' }, 2: { subjectId: 'sub_tv', teacherId: 't_gvcn_44' }, 3: { subjectId: 'sub_kh', teacherId: 't_gvcn_44' }, 4: { subjectId: 'sub_gdtc', teacherId: 't_gdtc_phong' }, 5: { subjectId: 'sub_ic3', teacherId: 't_ic3_2' }, 6: { subjectId: 'sub_ic3', teacherId: 't_ic3_2' }, 7: { subjectId: 'sub_th', teacherId: 't_th_thai' }, 8: { subjectId: 'sub_toantd', teacherId: 't_toantuduy_2' } },
    6: { 1: { subjectId: 'sub_tv', teacherId: 't_gvcn_44' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_44' }, 3: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 4: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 5: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_44' }, 6: { subjectId: 'sub_clb', teacherId: 't_gvcn_44' }, 7: { subjectId: 'sub_hdtn_shl', teacherId: 't_gvcn_44' } }
  });

  // 4.5 (GVCN: t_gvcn_45) - GVCN dạy ÂN, GDTC
  scheduleClass('cls_45', {
    2: { 1: { subjectId: 'sub_hdtn_cc', teacherId: 't_tpt_nhi' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_45' }, 3: { subjectId: 'sub_tv', teacherId: 't_gvcn_45' }, 4: { subjectId: 'sub_tv', teacherId: 't_gvcn_45' }, 5: { subjectId: 'sub_tabn', teacherId: 't_tabn_3' }, 6: { subjectId: 'sub_tabn', teacherId: 't_tabn_3' }, 7: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 8: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' } },
    3: { 1: { subjectId: 'sub_toan', teacherId: 't_gvcn_45' }, 2: { subjectId: 'sub_tv', teacherId: 't_gvcn_45' }, 3: { subjectId: 'sub_kh', teacherId: 't_gvcn_45' }, 4: { subjectId: 'sub_cn', teacherId: 't_gvcn_45' }, 5: { subjectId: 'sub_gdtc', teacherId: 't_gvcn_45' }, 6: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_45' }, 7: { subjectId: 'sub_kns', teacherId: 't_kns_3' }, 8: { subjectId: 'sub_stem', teacherId: 't_stem_3' } },
    4: { 1: { subjectId: 'sub_hdtn_cd', teacherId: 't_gvcn_45' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_45' }, 3: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 4: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 5: { subjectId: 'sub_tv', teacherId: 't_gvcn_45' }, 6: { subjectId: 'sub_tatk', teacherId: 't_tatk_3' }, 7: { subjectId: 'sub_tatk', teacherId: 't_tatk_3' }, 8: { subjectId: 'sub_mt', teacherId: 't_gvcn_45' } },
    5: { 1: { subjectId: 'sub_toan', teacherId: 't_gvcn_45' }, 2: { subjectId: 'sub_th', teacherId: 't_th_thai' }, 3: { subjectId: 'sub_tv', teacherId: 't_gvcn_45' }, 4: { subjectId: 'sub_kh', teacherId: 't_gvcn_45' }, 5: { subjectId: 'sub_gdtc', teacherId: 't_gvcn_45' }, 6: { subjectId: 'sub_daoduc', teacherId: 't_gvcn_45' }, 7: { subjectId: 'sub_toantd', teacherId: 't_toantuduy_3' }, 8: { subjectId: 'sub_clb', teacherId: 't_gvcn_45' } },
    6: { 1: { subjectId: 'sub_tv', teacherId: 't_gvcn_45' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_45' }, 3: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_45' }, 4: { subjectId: 'sub_an', teacherId: 't_gvcn_45' }, 5: { subjectId: 'sub_ic3', teacherId: 't_ic3_1' }, 6: { subjectId: 'sub_ic3', teacherId: 't_ic3_1' }, 7: { subjectId: 'sub_hdtn_shl', teacherId: 't_gvcn_45' } }
  });

  // 4.6 (GVCN: t_gvcn_46) - GVCN dạy ÂN, GDTC
  scheduleClass('cls_46', {
    2: { 1: { subjectId: 'sub_hdtn_cc', teacherId: 't_tpt_nhi' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_46' }, 3: { subjectId: 'sub_tv', teacherId: 't_gvcn_46' }, 4: { subjectId: 'sub_tv', teacherId: 't_gvcn_46' }, 5: { subjectId: 'sub_tabn', teacherId: 't_tabn_3' }, 6: { subjectId: 'sub_tabn', teacherId: 't_tabn_3' }, 7: { subjectId: 'sub_gdtc', teacherId: 't_gvcn_46' }, 8: { subjectId: 'sub_stem', teacherId: 't_stem_3' } },
    3: { 1: { subjectId: 'sub_toan', teacherId: 't_gvcn_46' }, 2: { subjectId: 'sub_tv', teacherId: 't_gvcn_46' }, 3: { subjectId: 'sub_kh', teacherId: 't_gvcn_46' }, 4: { subjectId: 'sub_cn', teacherId: 't_gvcn_46' }, 5: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_46' }, 6: { subjectId: 'sub_daoduc', teacherId: 't_gvcn_46' }, 7: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 8: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' } },
    4: { 1: { subjectId: 'sub_hdtn_cd', teacherId: 't_gvcn_46' }, 2: { subjectId: 'sub_toan', teacherId: 't_gvcn_46' }, 3: { subjectId: 'sub_tatk', teacherId: 't_tatk_3' }, 4: { subjectId: 'sub_tatk', teacherId: 't_tatk_3' }, 5: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 6: { subjectId: 'sub_ta', teacherId: 't_ta_phuong' }, 7: { subjectId: 'sub_tv', teacherId: 't_gvcn_46' }, 8: { subjectId: 'sub_mt', teacherId: 't_gvcn_46' } },
    5: { 1: { subjectId: 'sub_toan', teacherId: 't_gvcn_46' }, 2: { subjectId: 'sub_tv', teacherId: 't_gvcn_46' }, 3: { subjectId: 'sub_kh', teacherId: 't_gvcn_46' }, 4: { subjectId: 'sub_gdtc', teacherId: 't_gvcn_46' }, 5: { subjectId: 'sub_kns', teacherId: 't_kns_3' }, 6: { subjectId: 'sub_toantd', teacherId: 't_toantuduy_3' }, 7: { subjectId: 'sub_clb', teacherId: 't_gvcn_46' }, 8: { subjectId: 'sub_lsdl', teacherId: 't_gvcn_46' } },
    6: { 1: { subjectId: 'sub_tv', teacherId: 't_gvcn_46' }, 2: { subjectId: 'sub_th', teacherId: 't_th_thai' }, 3: { subjectId: 'sub_toan', teacherId: 't_gvcn_46' }, 4: { subjectId: 'sub_an', teacherId: 't_gvcn_46' }, 5: { subjectId: 'sub_ic3', teacherId: 't_ic3_1' }, 6: { subjectId: 'sub_ic3', teacherId: 't_ic3_1' }, 7: { subjectId: 'sub_hdtn_shl', teacherId: 't_gvcn_46' } }
  });

  return slots;
}
