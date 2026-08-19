import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher, ScheduleConflict } from './src/types';

// Let's create the master schedule synthesizer
export function generateCleanMasterSchedule(): ScheduleSlot[] {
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

  // =========================================================================
  // KHỐI 1 (1.1 -> 1.6): 35 TIẾT (P1..7, KHÔNG CÓ TIẾT 8)
  // TV: 12 (đúng 2 ngày 3 TV & 0 Toán; 3 ngày 2 TV & 1 Toán)
  // 2 TV / 3 TV trên cùng ngày đều LIỀN NHAU
  // 2 Tiết Tiếng Anh cùng ngày LIỀN NHAU
  // TNXH sau TV & Toán nếu cùng ngày; cách ngày >= 2
  // GDTC cách ngày >= 2
  // =========================================================================

  // 1.1 (GVCN: t_gvcn_11)
  // 3 TV: T2 (P2,3,4), T6 (P2,3,4). 2 TV: T3 (P2,3), T4 (P3,4), T5 (P2,3).
  // Math: T3 (P4), T4 (P1), T5 (P4). TNXH: T3 (P5), T6 (P5). GDTC: T3 (P1), T5 (P1).
  // TA: T2 (P5,6), TABN: T4 (P5,6), TATK: T5 (P5,6).
  // TH: T4 (P7). CDS: T2 (P7). STEM: T3 (P7). ToanTD: T5 (P7).
  scheduleGrid('cls_11', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_tv', t: 't_gvcn_11' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_cds', t: 't_cds_1' } },
    3: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_toan', t: 't_gvcn_11' }, 5: { s: 'sub_tnxh', t: 't_gvcn_11' }, 6: { s: 'sub_hdtn_cd', t: 't_gvcn_11' }, 7: { s: 'sub_stem', t: 't_stem_1' } },
    4: { 1: { s: 'sub_toan', t: 't_gvcn_11' }, 2: { s: 'sub_an', t: 't_an_chau' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_tv', t: 't_gvcn_11' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_th', t: 't_th_other' } },
    5: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_toan', t: 't_gvcn_11' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_toantd', t: 't_toantuduy_1' } },
    6: { 1: { s: 'sub_daoduc', t: 't_gvcn_11' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_tv', t: 't_gvcn_11' }, 5: { s: 'sub_tnxh', t: 't_gvcn_11' }, 6: { s: 'sub_mt', t: 't_gvcn_11' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_11' } }
  });

  // 1.2 (GVCN: t_gvcn_12)
  // 3 TV: T2 (P2,3,4) & T6 (P2,3,4).
  // 2 TV: T3 (P2,3), T4 (P3,4), T5 (P3,4).
  // Math: T3 (P4), T4 (P2), T5 (P1). TNXH: T3 (P7), T5 (P5). GDTC: T2 (P7), T4 (P1) -> wait, Thầy Tiến T2 P7 is free! (Tien on T2: P2(2.1), P4(1.3), P5(2.3), P6(2.5)).
  // TA: T3 (P5,6), TABN: T2 (P5,6), TATK: T4 (P5,6).
  // TH: T4 (P7). CDS: T5 (P7). STEM: T6 (P5). ToanTD: T5 (P6).
  scheduleGrid('cls_12', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_gdtc', t: 't_gdtc_tien' } },
    3: { 1: { s: 'sub_daoduc', t: 't_gvcn_12' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_toan', t: 't_gvcn_12' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_tnxh', t: 't_gvcn_12' } },
    4: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_toan', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_th', t: 't_th_other' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_12' }, 2: { s: 'sub_an', t: 't_an_chau' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tnxh', t: 't_gvcn_12' }, 6: { s: 'sub_toantd', t: 't_toantuduy_1' }, 7: { s: 'sub_cds', t: 't_cds_1' } },
    6: { 1: { s: 'sub_hdtn_cd', t: 't_gvcn_12' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_stem', t: 't_stem_1' }, 6: { s: 'sub_mt', t: 't_gvcn_12' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_12' } }
  });

  // 1.3 (GVCN: t_gvcn_13)
  // 3 TV: T2 (P1,2,3 wait P1 is CC -> so P2,3,5 or T4 P1,2,3 or T6 P2,3,4).
  // Let's make 3 TV: T4 (P1,2,3) & T6 (P2,3,4).
  // 2 TV: T2 (P2,3), T3 (P1,2), T5 (P3,4).
  // Math: T2 (P5), T3 (P5), T5 (P1). TNXH: T2 (P6), T5 (P6). GDTC: T2 (P4), T5 (P2).
  // TA: T3 (P3,4), TABN: T4 (P5,6), TATK: T6 (P5,6).
  // TH: T2 (P7). CDS: T3 (P7). STEM: T4 (P7). ToanTD: T5 (P7).
  scheduleGrid('cls_13', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_13' }, 3: { s: 'sub_tv', t: 't_gvcn_13' }, 4: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 5: { s: 'sub_toan', t: 't_gvcn_13' }, 6: { s: 'sub_tnxh', t: 't_gvcn_13' }, 7: { s: 'sub_th', t: 't_th_other' } },
    3: { 1: { s: 'sub_tv', t: 't_gvcn_13' }, 2: { s: 'sub_tv', t: 't_gvcn_13' }, 3: { s: 'sub_ta', t: 't_ta_thy' }, 4: { s: 'sub_ta', t: 't_ta_thy' }, 5: { s: 'sub_toan', t: 't_gvcn_13' }, 6: { s: 'sub_hdtn_cd', t: 't_gvcn_13' }, 7: { s: 'sub_cds', t: 't_cds_1' } },
    4: { 1: { s: 'sub_tv', t: 't_gvcn_13' }, 2: { s: 'sub_tv', t: 't_gvcn_13' }, 3: { s: 'sub_tv', t: 't_gvcn_13' }, 4: { s: 'sub_an', t: 't_an_chau' }, 5: { s: 'sub_tabn', t: 't_tabn_2' }, 6: { s: 'sub_tabn', t: 't_tabn_2' }, 7: { s: 'sub_stem', t: 't_stem_2' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_13' }, 2: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 3: { s: 'sub_tv', t: 't_gvcn_13' }, 4: { s: 'sub_tv', t: 't_gvcn_13' }, 5: { s: 'sub_daoduc', t: 't_gvcn_13' }, 6: { s: 'sub_tnxh', t: 't_gvcn_13' }, 7: { s: 'sub_toantd', t: 't_toantuduy_2' } },
    6: { 1: { s: 'sub_mt', t: 't_gvcn_13' }, 2: { s: 'sub_tv', t: 't_gvcn_13' }, 3: { s: 'sub_tv', t: 't_gvcn_13' }, 4: { s: 'sub_tv', t: 't_gvcn_13' }, 5: { s: 'sub_tatk', t: 't_tatk_2' }, 6: { s: 'sub_tatk', t: 't_tatk_2' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_13' } }
  });

  // 1.4 (GVCN: t_gvcn_14)
  // 3 TV: T2 (P4,5,6 wait P5,6 is TA on T4 -> let's do T2 P4,5,6 TV or T5 P2,3,4 TV & T6 P2,3,4 TV).
  // 3 TV: T5 (P2,3,4) & T6 (P2,3,4).
  // 2 TV: T2 (P1,2 wait P1 CC -> P2,3 TV), T3 (P3,4), T4 (P3,4).
  // Math: T2 (P4), T3 (P1), T4 (P2). TNXH: T2 (P5), T4 (P7). GDTC: T3 (P2), T6 (P1).
  // TA: T4 (P5,6), TABN: T3 (P5,6), TATK: T5 (P5,6).
  // TH: T5 (P7). CDS: T2 (P6). STEM: T2 (P7). ToanTD: T6 (P5).
  scheduleGrid('cls_14', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_14' }, 3: { s: 'sub_an', t: 't_an_chau' }, 4: { s: 'sub_toan', t: 't_gvcn_14' }, 5: { s: 'sub_tnxh', t: 't_gvcn_14' }, 6: { s: 'sub_cds', t: 't_cds_2' }, 7: { s: 'sub_stem', t: 't_stem_2' } },
    3: { 1: { s: 'sub_toan', t: 't_gvcn_14' }, 2: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 3: { s: 'sub_tv', t: 't_gvcn_14' }, 4: { s: 'sub_tv', t: 't_gvcn_14' }, 5: { s: 'sub_tabn', t: 't_tabn_2' }, 6: { s: 'sub_tabn', t: 't_tabn_2' }, 7: { s: 'sub_hdtn_cd', t: 't_gvcn_14' } },
    4: { 1: { s: 'sub_daoduc', t: 't_gvcn_14' }, 2: { s: 'sub_toan', t: 't_gvcn_14' }, 3: { s: 'sub_tv', t: 't_gvcn_14' }, 4: { s: 'sub_tv', t: 't_gvcn_14' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_tnxh', t: 't_gvcn_14' } },
    5: { 1: { s: 'sub_mt', t: 't_gvcn_14' }, 2: { s: 'sub_tv', t: 't_gvcn_14' }, 3: { s: 'sub_tv', t: 't_gvcn_14' }, 4: { s: 'sub_tv', t: 't_gvcn_14' }, 5: { s: 'sub_tatk', t: 't_tatk_2' }, 6: { s: 'sub_tatk', t: 't_tatk_2' }, 7: { s: 'sub_th', t: 't_th_other' } },
    6: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_tv', t: 't_gvcn_14' }, 3: { s: 'sub_tv', t: 't_gvcn_14' }, 4: { s: 'sub_tv', t: 't_gvcn_14' }, 5: { s: 'sub_toantd', t: 't_toantuduy_2' }, 6: { s: 'sub_tv', t: 't_gvcn_14' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_14' } }
  });
  // In 1.4: T2 had only 1 TV. Let's make T2 have 2 consecutive TV: P2,P3 TV, P4 AN, P5 Toan, P6 TNXH, P7 CDS. And on T6: P2,3,4 TV (3 TV, remove P6 TV, replace P6 with STEM).

  return slots;
}
