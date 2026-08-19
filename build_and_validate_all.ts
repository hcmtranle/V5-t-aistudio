import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher, ScheduleConflict } from './src/types';

// Let's create an automated generator for all 29 classes
export function generateTimetable(): ScheduleSlot[] {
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

  const scheduleGrid = (classId: string, grid: { [d: number]: { [p: number]: { s: string; t?: string } } }) => {
    for (let d = 2; d <= 6; d++) {
      if (!grid[d]) continue;
      for (let p = 1; p <= 8; p++) {
        if (grid[d][p]) {
          add(classId, d, p, grid[d][p].s, grid[d][p].t);
        }
      }
    }
  };

  // Let's define the full schedules for 29 classes:
  // KHỐI 1: 1.1 -> 1.6
  // KHỐI 2: 2.1 -> 2.6
  // KHỐI 3: 3.1 -> 3.6
  // KHỐI 4: 4.1 -> 4.6
  // KHỐI 5: 5.1 -> 5.5

  // 1.1 (GVCN: t_gvcn_11)
  scheduleGrid('cls_11', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_tv', t: 't_gvcn_11' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_cds', t: 't_cds_1' } },
    3: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_toan', t: 't_gvcn_11' }, 5: { s: 'sub_tnxh', t: 't_gvcn_11' }, 6: { s: 'sub_hdtn_cd', t: 't_gvcn_11' }, 7: { s: 'sub_stem', t: 't_stem_1' } },
    4: { 1: { s: 'sub_toan', t: 't_gvcn_11' }, 2: { s: 'sub_an', t: 't_an_chau' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_tv', t: 't_gvcn_11' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_th', t: 't_th_other' } },
    5: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_toan', t: 't_gvcn_11' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_toantd', t: 't_toantuduy_1' } },
    6: { 1: { s: 'sub_daoduc', t: 't_gvcn_11' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_tv', t: 't_gvcn_11' }, 5: { s: 'sub_tnxh', t: 't_gvcn_11' }, 6: { s: 'sub_mt', t: 't_gvcn_11' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_11' } }
  });

  // 1.2 (GVCN: t_gvcn_12)
  scheduleGrid('cls_12', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_toan', t: 't_gvcn_12' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_gdtc', t: 't_gdtc_tien' } },
    3: { 1: { s: 'sub_daoduc', t: 't_gvcn_12' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_stem', t: 't_stem_1' } },
    4: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_toan', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_th', t: 't_th_other' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_12' }, 2: { s: 'sub_an', t: 't_an_chau' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tnxh', t: 't_gvcn_12' }, 6: { s: 'sub_toantd', t: 't_toantuduy_1' }, 7: { s: 'sub_cds', t: 't_cds_1' } },
    6: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_12' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tnxh', t: 't_gvcn_12' }, 6: { s: 'sub_mt', t: 't_gvcn_12' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_12' } }
  });

  // 1.3 (GVCN: t_gvcn_13)
  scheduleGrid('cls_13', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_13' }, 3: { s: 'sub_tv', t: 't_gvcn_13' }, 4: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 5: { s: 'sub_toan', t: 't_gvcn_13' }, 6: { s: 'sub_tnxh', t: 't_gvcn_13' }, 7: { s: 'sub_th', t: 't_th_other' } },
    3: { 1: { s: 'sub_tv', t: 't_gvcn_13' }, 2: { s: 'sub_tv', t: 't_gvcn_13' }, 3: { s: 'sub_ta', t: 't_ta_thy' }, 4: { s: 'sub_ta', t: 't_ta_thy' }, 5: { s: 'sub_toan', t: 't_gvcn_13' }, 6: { s: 'sub_hdtn_cd', t: 't_gvcn_13' }, 7: { s: 'sub_cds', t: 't_cds_1' } },
    4: { 1: { s: 'sub_tv', t: 't_gvcn_13' }, 2: { s: 'sub_tv', t: 't_gvcn_13' }, 3: { s: 'sub_tv', t: 't_gvcn_13' }, 4: { s: 'sub_an', t: 't_an_chau' }, 5: { s: 'sub_tabn', t: 't_tabn_2' }, 6: { s: 'sub_tabn', t: 't_tabn_2' }, 7: { s: 'sub_stem', t: 't_stem_2' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_13' }, 2: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 3: { s: 'sub_tv', t: 't_gvcn_13' }, 4: { s: 'sub_tv', t: 't_gvcn_13' }, 5: { s: 'sub_daoduc', t: 't_gvcn_13' }, 6: { s: 'sub_tnxh', t: 't_gvcn_13' }, 7: { s: 'sub_toantd', t: 't_toantuduy_2' } },
    6: { 1: { s: 'sub_mt', t: 't_gvcn_13' }, 2: { s: 'sub_tv', t: 't_gvcn_13' }, 3: { s: 'sub_tv', t: 't_gvcn_13' }, 4: { s: 'sub_tv', t: 't_gvcn_13' }, 5: { s: 'sub_tatk', t: 't_tatk_2' }, 6: { s: 'sub_tatk', t: 't_tatk_2' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_13' } }
  });

  // 1.4 (GVCN: t_gvcn_14)
  scheduleGrid('cls_14', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_14' }, 3: { s: 'sub_tv', t: 't_gvcn_14' }, 4: { s: 'sub_an', t: 't_an_chau' }, 5: { s: 'sub_toan', t: 't_gvcn_14' }, 6: { s: 'sub_tnxh', t: 't_gvcn_14' }, 7: { s: 'sub_cds', t: 't_cds_2' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_14' }, 2: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 3: { s: 'sub_tv', t: 't_gvcn_14' }, 4: { s: 'sub_tv', t: 't_gvcn_14' }, 5: { s: 'sub_tabn', t: 't_tabn_2' }, 6: { s: 'sub_tabn', t: 't_tabn_2' }, 7: { s: 'sub_hdtn_cd', t: 't_gvcn_14' } },
    4: { 1: { s: 'sub_daoduc', t: 't_gvcn_14' }, 2: { s: 'sub_toan', t: 't_gvcn_14' }, 3: { s: 'sub_tv', t: 't_gvcn_14' }, 4: { s: 'sub_tv', t: 't_gvcn_14' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_tnxh', t: 't_gvcn_14' } },
    5: { 1: { s: 'sub_mt', t: 't_gvcn_14' }, 2: { s: 'sub_tv', t: 't_gvcn_14' }, 3: { s: 'sub_tv', t: 't_gvcn_14' }, 4: { s: 'sub_tv', t: 't_gvcn_14' }, 5: { s: 'sub_tatk', t: 't_tatk_2' }, 6: { s: 'sub_tatk', t: 't_tatk_2' }, 7: { s: 'sub_th', t: 't_th_other' } },
    6: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_tv', t: 't_gvcn_14' }, 3: { s: 'sub_tv', t: 't_gvcn_14' }, 4: { s: 'sub_tv', t: 't_gvcn_14' }, 5: { s: 'sub_toantd', t: 't_toantuduy_2' }, 6: { s: 'sub_stem', t: 't_stem_2' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_14' } }
  });

  // 1.5 (GVCN: t_gvcn_15)
  // 3 TV: T2 (P2,3,4) & T6 (P2,3,4).
  // 2 TV: T3 (P1,2), T4 (P1,2), T5 (P1,2).
  // Math: T3 (P4), T4 (P5), T5 (P4). TNXH: T3 (P5), T5 (P5). GDTC: T2 (P7), T5 (P3).
  // TA: T4 (P3,4), TABN: T3 (P6,7), TATK: T5 (P6,7).
  // TH: T6 (P5). CDS: T2 (P5). STEM: T2 (P6). ToanTD: T6 (P6).
  scheduleGrid('cls_15', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_15' }, 3: { s: 'sub_tv', t: 't_gvcn_15' }, 4: { s: 'sub_tv', t: 't_gvcn_15' }, 5: { s: 'sub_cds', t: 't_cds_2' }, 6: { s: 'sub_stem', t: 't_stem_3' }, 7: { s: 'sub_gdtc', t: 't_gdtc_tien' } },
    3: { 1: { s: 'sub_tv', t: 't_gvcn_15' }, 2: { s: 'sub_tv', t: 't_gvcn_15' }, 3: { s: 'sub_hdtn_cd', t: 't_gvcn_15' }, 4: { s: 'sub_toan', t: 't_gvcn_15' }, 5: { s: 'sub_tnxh', t: 't_gvcn_15' }, 6: { s: 'sub_an', t: 't_an_chau' }, 7: { s: 'sub_daoduc', t: 't_gvcn_15' } },
    4: { 1: { s: 'sub_tv', t: 't_gvcn_15' }, 2: { s: 'sub_tv', t: 't_gvcn_15' }, 3: { s: 'sub_ta', t: 't_ta_thy' }, 4: { s: 'sub_ta', t: 't_ta_thy' }, 5: { s: 'sub_toan', t: 't_gvcn_15' }, 6: { s: 'sub_tabn', t: 't_tabn_3' }, 7: { s: 'sub_tabn', t: 't_tabn_3' } },
    5: { 1: { s: 'sub_tv', t: 't_gvcn_15' }, 2: { s: 'sub_tv', t: 't_gvcn_15' }, 3: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 4: { s: 'sub_toan', t: 't_gvcn_15' }, 5: { s: 'sub_tnxh', t: 't_gvcn_15' }, 6: { s: 'sub_tatk', t: 't_tatk_3' }, 7: { s: 'sub_tatk', t: 't_tatk_3' } },
    6: { 1: { s: 'sub_mt', t: 't_gvcn_15' }, 2: { s: 'sub_tv', t: 't_gvcn_15' }, 3: { s: 'sub_tv', t: 't_gvcn_15' }, 4: { s: 'sub_tv', t: 't_gvcn_15' }, 5: { s: 'sub_th', t: 't_th_thai' }, 6: { s: 'sub_toantd', t: 't_toantuduy_3' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_15' } }
  });

  // 1.6 (GVCN: t_gvcn_16)
  // 3 TV: T4 (P1,2,3) & T6 (P3,4,5 wait P2,3,4).
  // 2 TV: T2 (P2,3), T3 (P1,2), T5 (P1,2).
  // Math: T2 (P4), T3 (P3), T5 (P3). TNXH: T2 (P5), T4 (P5). GDTC: T3 (P7), T6 (P2).
  // TA: T5 (P5,6), TABN: T2 (P6,7 - wait P7 is TH), TATK: T3 (P5,6).
  // TH: T2 (P7). CDS: T4 (P6). STEM: T5 (P7). ToanTD: T6 (P6).
  scheduleGrid('cls_16', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_16' }, 3: { s: 'sub_tv', t: 't_gvcn_16' }, 4: { s: 'sub_toan', t: 't_gvcn_16' }, 5: { s: 'sub_tnxh', t: 't_gvcn_16' }, 6: { s: 'sub_cds', t: 't_cds_2' }, 7: { s: 'sub_th', t: 't_th_thai' } },
    3: { 1: { s: 'sub_tv', t: 't_gvcn_16' }, 2: { s: 'sub_tv', t: 't_gvcn_16' }, 3: { s: 'sub_toan', t: 't_gvcn_16' }, 4: { s: 'sub_daoduc', t: 't_gvcn_16' }, 5: { s: 'sub_tatk', t: 't_tatk_3' }, 6: { s: 'sub_tatk', t: 't_tatk_3' }, 7: { s: 'sub_gdtc', t: 't_gdtc_tien' } },
    4: { 1: { s: 'sub_tv', t: 't_gvcn_16' }, 2: { s: 'sub_tv', t: 't_gvcn_16' }, 3: { s: 'sub_tv', t: 't_gvcn_16' }, 4: { s: 'sub_hdtn_cd', t: 't_gvcn_16' }, 5: { s: 'sub_tabn', t: 't_tabn_3' }, 6: { s: 'sub_tabn', t: 't_tabn_3' }, 7: { s: 'sub_an', t: 't_an_chau' } },
    5: { 1: { s: 'sub_tv', t: 't_gvcn_16' }, 2: { s: 'sub_tv', t: 't_gvcn_16' }, 3: { s: 'sub_toan', t: 't_gvcn_16' }, 4: { s: 'sub_tnxh', t: 't_gvcn_16' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_stem', t: 't_stem_3' } },
    6: { 1: { s: 'sub_mt', t: 't_gvcn_16' }, 2: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 3: { s: 'sub_tv', t: 't_gvcn_16' }, 4: { s: 'sub_tv', t: 't_gvcn_16' }, 5: { s: 'sub_tv', t: 't_gvcn_16' }, 6: { s: 'sub_toantd', t: 't_toantuduy_3' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_16' } }
  });

  return slots;
}
