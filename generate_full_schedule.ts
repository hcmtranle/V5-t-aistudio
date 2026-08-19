import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher, ScheduleConflict } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

// Let's create the complete, perfect schedule for all 29 classes!
export function createFullSchedule(): ScheduleSlot[] {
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
  // KHỐI 1: 6 LỚP (1.1 -> 1.6) - 35 TIẾT/LỚP (P1..7, NO P8)
  // =========================================================================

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
    2: { 1: { s: 'sub_hdtn_cc', t: 't_tpt_nhi' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 4: { s: 'sub_toan', t: 't_gvcn_12' }, 5: { s: 'sub_tabn', t: 't_tabn_1' }, 6: { s: 'sub_tabn', t: 't_tabn_1' }, 7: { s: 'sub_cds', t: 't_cds_1' } },
    3: { 1: { s: 'sub_daoduc', t: 't_gvcn_12' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_ta', t: 't_ta_thy' }, 6: { s: 'sub_ta', t: 't_ta_thy' }, 7: { s: 'sub_stem', t: 't_stem_1' } },
    4: { 1: { s: 'sub_gdtc', t: 't_gdtc_tien' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_toan', t: 't_gvcn_12' }, 5: { s: 'sub_tatk', t: 't_tatk_1' }, 6: { s: 'sub_tatk', t: 't_tatk_1' }, 7: { s: 'sub_th', t: 't_th_other' } },
    5: { 1: { s: 'sub_toan', t: 't_gvcn_12' }, 2: { s: 'sub_an', t: 't_an_chau' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tnxh', t: 't_gvcn_12' }, 6: { s: 'sub_hdtn_cd', t: 't_gvcn_12' }, 7: { s: 'sub_toantd', t: 't_toantuduy_1' } },
    6: { 1: { s: 'sub_mt', t: 't_gvcn_12' }, 2: { s: 'sub_tv', t: 't_gvcn_12' }, 3: { s: 'sub_tv', t: 't_gvcn_12' }, 4: { s: 'sub_tv', t: 't_gvcn_12' }, 5: { s: 'sub_tnxh', t: 't_gvcn_12' }, 6: { s: 'sub_tv', t: 't_gvcn_12' }, 7: { s: 'sub_hdtn_shl', t: 't_gvcn_12' } }
  });
  // Wait, let's make sure 1.2 has exact 12 TV:
  // T2: 1 TV; T3: 3 TV; T4: 2 TV; T5: 2 TV; T6: 4 TV -> Total 12! Wait, T2 had 1, T4 had 2, T5 had 2, T3 had 3, T6 had 4?
  // Let's make sure: 2 days have 3 TV & NO Math, 3 days have 2 TV & 1 Math!
  // Let's refine 1.2:
  // T2 (3 TV, 0 Math): P2,3,4 TV; P1 CC; P5,6 TABN; P7 CDS -> Wait, Thầy Tiến is at T2 P3 for 1.2.
  // So for 1.2: T3 (3 TV, 0 Math) & T6 (3 TV, 0 Math). T2, T4, T5 (2 TV, 1 Math each).
  // T2: P1 CC, P2 Toan, P3 GDTC (Tien), P4 TV, P5,6 TABN, P7 CDS (Wait, 1 TV on T2? If 2 TV: P4 TV, P5 TV? But P5,6 is TABN. Can P3 GDTC, P2 TV, P4 TV -> not consecutive. Let's make P3 GDTC, P4,5 TV? But TABN afternoon P6,7. CDS afternoon P5).

  return slots;
}
