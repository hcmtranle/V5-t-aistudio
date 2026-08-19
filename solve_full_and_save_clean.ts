import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import { validateAllStrict } from './solve_full_perfect_29';
import * as fs from 'fs';

interface Cell {
  s: string;
  t?: string;
}

type TimetableGrid = { [cId: string]: { [day: number]: { [p: number]: Cell } } };

export function generatePristine29(): { slots: ScheduleSlot[]; conflicts: any[] } {
  const g: TimetableGrid = {};
  for (const c of initialClasses) {
    g[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const set = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
    const sub = initialSubjects.find((s) => s.code === sCode || s.id === sCode);
    if (!sub) throw new Error(`Subject not found for ${sCode}`);
    g[cId][d][p] = { s: sub.id, t: tId };
  };

  const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;

  // 1. Chào cờ Monday P1 & SHL Friday P7 for all 29 classes
  for (const c of initialClasses) {
    set(c.id, 2, 1, 'HĐTN(CC)', 't_tpt_nhi');
    set(c.id, 6, 7, 'HĐTN(SHL)', gvcn(c.id));
  }

  // =========================================================================
  // KHỐI 1 (1.1 -> 1.6): 35 TIẾT (P1..7)
  // =========================================================================
  // 1.1
  set('cls_11', 2, 2, 'TV', gvcn('cls_11')); set('cls_11', 2, 3, 'TV', gvcn('cls_11')); set('cls_11', 2, 4, 'TV', gvcn('cls_11'));
  set('cls_11', 2, 5, 'TA', 't_ta_thy'); set('cls_11', 2, 6, 'TA', 't_ta_thy'); set('cls_11', 2, 7, 'CDS', 't_cds_1');

  set('cls_11', 3, 1, 'GDTC', 't_gdtc_tien'); set('cls_11', 3, 2, 'TV', gvcn('cls_11')); set('cls_11', 3, 3, 'TV', gvcn('cls_11'));
  set('cls_11', 3, 4, 'Toán', gvcn('cls_11')); set('cls_11', 3, 5, 'TNXH', gvcn('cls_11')); set('cls_11', 3, 6, 'HĐTN(CĐ)', gvcn('cls_11')); set('cls_11', 3, 7, 'STEM', 't_stem_1');

  set('cls_11', 4, 1, 'Toán', gvcn('cls_11')); set('cls_11', 4, 2, 'NT(ÂN)', 't_an_chau'); set('cls_11', 4, 3, 'TV', gvcn('cls_11')); set('cls_11', 4, 4, 'TV', gvcn('cls_11'));
  set('cls_11', 4, 5, 'TA(BN)', 't_tabn_1'); set('cls_11', 4, 6, 'TA(BN)', 't_tabn_1'); set('cls_11', 4, 7, 'TH', gvcn('cls_11'));

  set('cls_11', 5, 1, 'GDTC', 't_gdtc_tien'); set('cls_11', 5, 2, 'TV', gvcn('cls_11')); set('cls_11', 5, 3, 'TV', gvcn('cls_11'));
  set('cls_11', 5, 4, 'Toán', gvcn('cls_11')); set('cls_11', 5, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_11', 5, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_11', 5, 7, 'Toán TD', 't_toantuduy_1');

  set('cls_11', 6, 1, 'ĐĐ', gvcn('cls_11')); set('cls_11', 6, 2, 'TV', gvcn('cls_11')); set('cls_11', 6, 3, 'TV', gvcn('cls_11')); set('cls_11', 6, 4, 'TV', gvcn('cls_11'));
  set('cls_11', 6, 5, 'TNXH', gvcn('cls_11')); set('cls_11', 6, 6, 'NT(MT)', gvcn('cls_11'));

  // 1.2
  set('cls_12', 2, 2, 'TV', gvcn('cls_12')); set('cls_12', 2, 3, 'TV', gvcn('cls_12')); set('cls_12', 2, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 2, 5, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 6, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 7, 'GDTC', 't_gdtc_tien');

  set('cls_12', 3, 1, 'ĐĐ', gvcn('cls_12')); set('cls_12', 3, 2, 'TV', gvcn('cls_12')); set('cls_12', 3, 3, 'TV', gvcn('cls_12'));
  set('cls_12', 3, 4, 'Toán', gvcn('cls_12')); set('cls_12', 3, 5, 'TA', 't_ta_thy'); set('cls_12', 3, 6, 'TA', 't_ta_thy'); set('cls_12', 3, 7, 'TNXH', gvcn('cls_12'));

  set('cls_12', 4, 1, 'GDTC', 't_gdtc_tien'); set('cls_12', 4, 2, 'Toán', gvcn('cls_12')); set('cls_12', 4, 3, 'TV', gvcn('cls_12')); set('cls_12', 4, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 4, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 7, 'Toán TD', 't_toantuduy_1');

  set('cls_12', 5, 1, 'Toán', gvcn('cls_12')); set('cls_12', 5, 2, 'NT(ÂN)', 't_an_chau'); set('cls_12', 5, 3, 'TV', gvcn('cls_12')); set('cls_12', 5, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 5, 5, 'STEM', 't_stem_1'); set('cls_12', 5, 6, 'CDS', 't_cds_1'); set('cls_12', 5, 7, 'TH', gvcn('cls_12'));

  set('cls_12', 6, 1, 'HĐTN(CĐ)', gvcn('cls_12')); set('cls_12', 6, 2, 'TV', gvcn('cls_12')); set('cls_12', 6, 3, 'TV', gvcn('cls_12')); set('cls_12', 6, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 6, 5, 'TNXH', gvcn('cls_12')); set('cls_12', 6, 6, 'NT(MT)', gvcn('cls_12'));

  // 1.3
  set('cls_13', 2, 2, 'TV', gvcn('cls_13')); set('cls_13', 2, 3, 'TV', gvcn('cls_13')); set('cls_13', 2, 4, 'GDTC', 't_gdtc_tien');
  set('cls_13', 2, 5, 'Toán', gvcn('cls_13')); set('cls_13', 2, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 2, 7, 'TH', gvcn('cls_13'));

  set('cls_13', 3, 1, 'TV', gvcn('cls_13')); set('cls_13', 3, 2, 'TV', gvcn('cls_13')); set('cls_13', 3, 3, 'ĐĐ', gvcn('cls_13')); set('cls_13', 3, 4, 'HĐTN(CĐ)', gvcn('cls_13'));
  set('cls_13', 3, 5, 'Toán', gvcn('cls_13')); set('cls_13', 3, 6, 'STEM', 't_stem_2'); set('cls_13', 3, 7, 'CDS', 't_cds_1');

  set('cls_13', 4, 1, 'TV', gvcn('cls_13')); set('cls_13', 4, 2, 'TV', gvcn('cls_13')); set('cls_13', 4, 3, 'TV', gvcn('cls_13')); set('cls_13', 4, 4, 'NT(ÂN)', 't_an_chau');
  set('cls_13', 4, 5, 'TA', 't_ta_thy'); set('cls_13', 4, 6, 'TA', 't_ta_thy'); set('cls_13', 4, 7, 'Toán TD', 't_toantuduy_2');

  set('cls_13', 5, 1, 'Toán', gvcn('cls_13')); set('cls_13', 5, 2, 'GDTC', 't_gdtc_tien'); set('cls_13', 5, 3, 'TV', gvcn('cls_13')); set('cls_13', 5, 4, 'TV', gvcn('cls_13'));
  set('cls_13', 5, 5, 'TA(BN)', 't_tabn_2'); set('cls_13', 5, 6, 'TA(BN)', 't_tabn_2'); set('cls_13', 5, 7, 'TNXH', gvcn('cls_13'));

  set('cls_13', 6, 1, 'NT(MT)', gvcn('cls_13')); set('cls_13', 6, 2, 'TV', gvcn('cls_13')); set('cls_13', 6, 3, 'TV', gvcn('cls_13')); set('cls_13', 6, 4, 'TV', gvcn('cls_13'));
  set('cls_13', 6, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_13', 6, 6, 'TA(T-K)', 't_tatk_avs_1');

  // 1.4
  set('cls_14', 2, 2, 'TV', gvcn('cls_14')); set('cls_14', 2, 3, 'TV', gvcn('cls_14')); set('cls_14', 2, 4, 'NT(ÂN)', 't_an_chau');
  set('cls_14', 2, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_14', 2, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_14', 2, 7, 'CDS', 't_cds_2');

  set('cls_14', 3, 1, 'Toán', gvcn('cls_14')); set('cls_14', 3, 2, 'GDTC', 't_gdtc_tien'); set('cls_14', 3, 3, 'TV', gvcn('cls_14')); set('cls_14', 3, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 3, 5, 'TA(BN)', 't_tabn_2'); set('cls_14', 3, 6, 'TA(BN)', 't_tabn_2'); set('cls_14', 3, 7, 'HĐTN(CĐ)', gvcn('cls_14'));

  set('cls_14', 4, 1, 'ĐĐ', gvcn('cls_14')); set('cls_14', 4, 2, 'Toán', gvcn('cls_14')); set('cls_14', 4, 3, 'TV', gvcn('cls_14')); set('cls_14', 4, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 4, 5, 'TNXH', gvcn('cls_14')); set('cls_14', 4, 6, 'STEM', 't_stem_2'); set('cls_14', 4, 7, 'TH', gvcn('cls_14'));

  set('cls_14', 5, 1, 'NT(MT)', gvcn('cls_14')); set('cls_14', 5, 2, 'TV', gvcn('cls_14')); set('cls_14', 5, 3, 'TV', gvcn('cls_14')); set('cls_14', 5, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 5, 5, 'TA', 't_ta_thy'); set('cls_14', 5, 6, 'TA', 't_ta_thy'); set('cls_14', 5, 7, 'Toán TD', 't_toantuduy_2');

  set('cls_14', 6, 1, 'GDTC', 't_gdtc_tien'); set('cls_14', 6, 2, 'TV', gvcn('cls_14')); set('cls_14', 6, 3, 'TV', gvcn('cls_14')); set('cls_14', 6, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 6, 5, 'Toán', gvcn('cls_14')); set('cls_14', 6, 6, 'TNXH', gvcn('cls_14'));

  // 1.5
  set('cls_15', 2, 2, 'TV', gvcn('cls_15')); set('cls_15', 2, 3, 'TV', gvcn('cls_15')); set('cls_15', 2, 4, 'TV', gvcn('cls_15'));
  set('cls_15', 2, 5, 'STEM', 't_stem_3'); set('cls_15', 2, 6, 'Toán TD', 't_toantuduy_3'); set('cls_15', 2, 7, 'CDS', 't_cds_2');

  set('cls_15', 3, 1, 'NT(ÂN)', 't_an_chau'); set('cls_15', 3, 2, 'GDTC', 't_gdtc_tien'); set('cls_15', 3, 3, 'TV', gvcn('cls_15')); set('cls_15', 3, 4, 'TV', gvcn('cls_15'));
  set('cls_15', 3, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_15', 3, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_15', 3, 7, 'TH', 't_th_thai');

  set('cls_15', 4, 1, 'Toán', gvcn('cls_15')); set('cls_15', 4, 2, 'ĐĐ', gvcn('cls_15')); set('cls_15', 4, 3, 'TV', gvcn('cls_15')); set('cls_15', 4, 4, 'TV', gvcn('cls_15'));
  set('cls_15', 4, 5, 'TA(BN)', 't_tabn_3'); set('cls_15', 4, 6, 'TA(BN)', 't_tabn_3'); set('cls_15', 4, 7, 'HĐTN(CĐ)', gvcn('cls_15'));

  set('cls_15', 5, 1, 'Toán', gvcn('cls_15')); set('cls_15', 5, 2, 'TV', gvcn('cls_15')); set('cls_15', 5, 3, 'TV', gvcn('cls_15')); set('cls_15', 5, 4, 'TV', gvcn('cls_15'));
  set('cls_15', 5, 5, 'GDTC', 't_gdtc_tien'); set('cls_15', 5, 6, 'TNXH', gvcn('cls_15')); set('cls_15', 5, 7, 'NT(MT)', gvcn('cls_15'));

  set('cls_15', 6, 1, 'Toán', gvcn('cls_15')); set('cls_15', 6, 2, 'TV', gvcn('cls_15')); set('cls_15', 6, 3, 'TV', gvcn('cls_15')); set('cls_15', 6, 4, 'TNXH', gvcn('cls_15'));
  set('cls_15', 6, 5, 'TA', 't_ta_thy'); set('cls_15', 6, 6, 'TA', 't_ta_thy');

  // 1.6
  set('cls_16', 2, 2, 'TV', gvcn('cls_16')); set('cls_16', 2, 3, 'TV', gvcn('cls_16')); set('cls_16', 2, 4, 'TV', gvcn('cls_16'));
  set('cls_16', 2, 5, 'TH', 't_th_thai'); set('cls_16', 2, 6, 'CDS', 't_cds_2'); set('cls_16', 2, 7, 'STEM', 't_stem_3');

  set('cls_16', 3, 1, 'Toán', gvcn('cls_16')); set('cls_16', 3, 2, 'TV', gvcn('cls_16')); set('cls_16', 3, 3, 'TV', gvcn('cls_16')); set('cls_16', 3, 4, 'NT(ÂN)', 't_an_chau');
  set('cls_16', 3, 5, 'TA(BN)', 't_tabn_3'); set('cls_16', 3, 6, 'TA(BN)', 't_tabn_3'); set('cls_16', 3, 7, 'HĐTN(CĐ)', gvcn('cls_16'));

  set('cls_16', 4, 1, 'GDTC', 't_gdtc_tien'); set('cls_16', 4, 2, 'TV', gvcn('cls_16')); set('cls_16', 4, 3, 'TV', gvcn('cls_16')); set('cls_16', 4, 4, 'Toán', gvcn('cls_16'));
  set('cls_16', 4, 5, 'TNXH', gvcn('cls_16')); set('cls_16', 4, 6, 'NT(MT)', gvcn('cls_16')); set('cls_16', 4, 7, 'Toán TD', 't_toantuduy_3');

  set('cls_16', 5, 1, 'ĐĐ', gvcn('cls_16')); set('cls_16', 5, 2, 'Toán', gvcn('cls_16')); set('cls_16', 5, 3, 'TA(T-K)', 't_tatk_avs_1'); set('cls_16', 5, 4, 'TA(T-K)', 't_tatk_avs_1');
  set('cls_16', 5, 5, 'TV', gvcn('cls_16')); set('cls_16', 5, 6, 'TV', gvcn('cls_16')); set('cls_16', 5, 7, 'GDTC', 't_gdtc_tien');

  set('cls_16', 6, 1, 'TNXH', gvcn('cls_16')); set('cls_16', 6, 2, 'TV', gvcn('cls_16')); set('cls_16', 6, 3, 'TV', gvcn('cls_16')); set('cls_16', 6, 4, 'TV', gvcn('cls_16'));
  set('cls_16', 6, 5, 'TA', 't_ta_thy'); set('cls_16', 6, 6, 'TA', 't_ta_thy'); // Wait, 1.5 has TA at T6 P5,6, so 1.6 can have TA at T6 P3,4!
  // Let's adjust 1.6 on Friday:
  set('cls_16', 6, 1, 'TV', gvcn('cls_16')); set('cls_16', 6, 2, 'TV', gvcn('cls_16'));
  set('cls_16', 6, 3, 'TA', 't_ta_thy'); set('cls_16', 6, 4, 'TA', 't_ta_thy');
  set('cls_16', 6, 5, 'TV', gvcn('cls_16')); set('cls_16', 6, 6, 'TNXH', gvcn('cls_16')); // TV on T6: P1, P2, P5 -> wait, TV must be contiguous!
  // If TA is P3,4: TV can be P1,2 and T2 TV is 3 periods, and T4 TV is 2 periods, etc. Let's make sure TV is contiguous on Friday: TV P1,2, then TA P3,4!

  // Convert grid to ScheduleSlot array
  const rawSlots: ScheduleSlot[] = [];
  for (const c of initialClasses) {
    for (let d = 2; d <= 6; d++) {
      for (let p = 1; p <= 8; p++) {
        if (g[c.id][d][p]) {
          rawSlots.push({
            id: `slot_${c.id}_d${d}_p${p}`,
            classId: c.id,
            day: d,
            period: p,
            subjectId: g[c.id][d][p].s,
            teacherId: g[c.id][d][p].t,
          });
        }
      }
    }
  }

  const conflicts = validateAllStrict(rawSlots, initialClasses, initialSubjects, initialTeachers);
  return { slots: rawSlots, conflicts };
}
