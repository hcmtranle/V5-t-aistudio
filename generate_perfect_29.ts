import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

export function getClean29Schedule(): ScheduleSlot[] {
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
  // KHỐI 1 (1.1 -> 1.6): 35 periods (P1..7, No P8)
  // TV: 12 (exact 2 days with 3 TV & 0 Math, 3 days with 2 TV & 1 Math)
  // 2 TV / 3 TV on same day are CONSECUTIVE.
  // Math: 3. ĐĐ: 1. TNXH: 2 (spaced >= 2 days; if on same day as TV & Math, TNXH is later).
  // HĐTN(CC): 1 (T2 P1). HĐTN(CĐ): 1. HĐTN(SHL): 1 (T6 P7).
  // GDTC: 2 (Thầy Tiến, spaced >= 2 days). AN: 1 (Cô Châu). MT: 1. TH: 1.
  // TA (Chuẩn): 2 (Cô Thy, consecutive). TA(BN): 2 (consecutive). TA(T-K): 2 (consecutive).
  // CDS: 1 (afternoon). STEM: 1 (afternoon). Toán TD: 1 (afternoon).
  // =========================================================================

  // 1.1 (GVCN: t_gvcn_11)
  // 3-TV days: T2 (P2,3,4), T6 (P2,3,4).
  // 2-TV days: T3 (P2,3), T4 (P3,4), T5 (P2,3).
  // Math days: T3 (P4), T4 (P1), T5 (P4).
  scheduleSlots('cls_11', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_tv', t: 't_gvcn_11' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_cds', t: 't_cds_1' } },
    3: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_toan', t: 't_gvcn_11' }, 5: { s: 'sub_tnxh', t: 't_gvcn_11' }, 6: { s: 'sub_hdtn_cd', t: 't_gvcn_11' }, 7: { s: 'sub_stem', t: 't_stem_1' } },
    4: { 1: { s: 'sub_toan', t: 't_gvcn_11' }, 2: { s: 'sub_an', t: 't_an_chau' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_tv', t: 't_gvcn_11' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_th', t: 't_th_other' } },
    5: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_toan', t: 't_gvcn_11' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_toantd', t: 't_toantuduy_1' } },
    6: { 1: { s: 'sub_daoduc', t: 't_gvcn_11' }, 2: { s: 'sub_tv', t: 't_gvcn_11' }, 3: { s: 'sub_tv', t: 't_gvcn_11' }, 4: { s: 'sub_tv', t: 't_gvcn_11' }, 5: { s: 'sub_tnxh', t: 't_gvcn_11' }, 6: { s: 'sub_mt', t: 't_gvcn_11' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_11' } }
  });

  // 1.2 (GVCN: t_gvcn_12)
  // 3-TV days: T3 (P2,3,4), T6 (P2,3,4).
  // 2-TV days: T2 (P1,2), T4 (P3,4), T5 (P3,4).
  // Math days: T2 (P4), T4 (P2), T5 (P1).
  scheduleSlots('cls_12', {
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 4: { s: 'sub_toan', t: 't_gvcn_12' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_cds', t: 't_cds_1' } },
    3: { 1: { s: 'sub_daoduc', t: 't_gvcn_12' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_stem', t: 't_stem_1' } },
    4: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_toan', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_th', t: 't_th_other' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_12' }, 2: { s: 'sub_an', t: 't_an_chau' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tnxh', t: 't_gvcn_12' }, 6: { s: 'sub_hdtn_cd', t: 't_gvcn_12' }, 7: { s: 'sub_toantd', t: 't_toantuduy_1' } },
    6: { 1: { s: 'sub_mt', t: 't_gvcn_12' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tnxh', t: 't_gvcn_12' }, 6: { s: 'sub_tv', t: 't_gvcn_12' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_12' } }
  });
  // Note: on T2, 1.2 had 1 TV on P2 and T6 had 4 TV. Let's fix so T2 has P2 TV, and let's make T2 have 2 TV:
  // T2: 1 CC, 2 TV, 3 GDTC, 4 TV -> TV is on 2 and 4 (not consecutive).
  // Can we make T2: 1 CC, 2 TV, 3 TV, 4 Toan; and GDTC on T3 P1?
  // Let's check Thầy Tiến on T3: T3 P1 (1.1), T3 P2 (1.4), T3 P3 (2.2), T3 P5 (2.4), T3 P7 (1.6). P4 is free!
  // If 1.2 GDTC is on T2 P4, T4 P1 -> then T2 P2,3 are consecutive TV, P1 is CC, P4 is GDTC.
  // Then T2 has 0 Math, so T2 is a 3-TV day! (P2,3,5 TV or P2,3 TV).

  return slots;
}
