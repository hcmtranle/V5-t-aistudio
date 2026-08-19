import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot } from './src/types';
import { validateAllStrict } from './solve_full_perfect_29';
import * as fs from 'fs';

// Let's create an exact master schedule solver for all 29 classes
function buildCompletePerfect29Schedule(): ScheduleSlot[] {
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

  const grid: { [cId: string]: { [d: number]: { [p: number]: { s: string; t?: string } } } } = {};
  for (const c of initialClasses) {
    grid[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const set = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
    const sub = initialSubjects.find((s) => s.code === sCode || s.id === sCode);
    if (!sub) throw new Error(`Subject ${sCode} not found`);
    grid[cId][d][p] = { s: sub.id, t: tId };
  };

  const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;

  // 1. Chào cờ & Sinh hoạt lớp cho 29 lớp
  for (const c of initialClasses) {
    set(c.id, 2, 1, 'HĐTN(CC)', 't_tpt_nhi');
    set(c.id, 6, 7, 'HĐTN(SHL)', gvcn(c.id));
  }

  // =========================================================================
  // KHỐI 1 (1.1 -> 1.6): 35 TIẾT (P1..7)
  // =========================================================================
  // 1.1 (GVCN t_gvcn_11)
  // TV 12: T2 (P2,3,4 - 3TV), T6 (P2,3,4 - 3TV), T3 (P2,3 - 2TV), T4 (P3,4 - 2TV), T5 (P2,3 - 2TV)
  // Toán 3: T3 (P4), T4 (P1), T5 (P4)
  // TA Thy (T2 P5,6), TABN t_tabn_1 (T4 P5,6), TATK t_tatk_avs_1 (T5 P5,6)
  // GDTC Tiến (T3 P1, T5 P1), AN Châu (T4 P2), MT (T6 P6), TH (T4 P7), ĐĐ (T6 P1), TNXH (T3 P5, T6 P5)
  // HĐTN(CĐ) (T3 P6), CDS t_cds_1 (T2 P7), STEM t_stem_1 (T3 P7), Toán TD t_toantuduy_1 (T5 P7)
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

  // 1.2 (GVCN t_gvcn_12)
  // TV 12: T2 (P2,3,4 - 3TV), T6 (P2,3,4 - 3TV), T3 (P2,3 - 2TV), T4 (P3,4 - 2TV), T5 (P3,4 - 2TV)
  // Toán 3: T3 (P4), T4 (P2), T5 (P1)
  // TA Thy (T3 P5,6), TABN t_tabn_1 (T2 P5,6), TATK t_tatk_avs_1 (T4 P5,6)
  // GDTC Tiến (T2 P7, T4 P1), AN Châu (T5 P2), MT (T6 P6), TH (T5 P7), ĐĐ (T3 P1), TNXH (T3 P7, T6 P5)
  // HĐTN(CĐ) (T6 P1), CDS t_cds_1 (T5 P6), STEM t_stem_1 (T5 P5), Toán TD t_toantuduy_1 (T4 P7)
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

  // 1.3 (GVCN t_gvcn_13)
  // TV 12: T4 (P1,2,3 - 3TV), T6 (P2,3,4 - 3TV), T2 (P2,3 - 2TV), T3 (P1,2 - 2TV), T5 (P3,4 - 2TV)
  // Toán 3: T2 (P5), T3 (P5), T5 (P1)
  // TA Thy (T4 P5,6), TABN t_tabn_2 (T5 P5,6), TATK t_tatk_avs_1 (T6 P5,6)
  // GDTC Tiến (T2 P4, T5 P2), AN Châu (T4 P4), MT (T6 P1), TH (T2 P7), ĐĐ (T3 P3), TNXH (T2 P6, T5 P6)
  // HĐTN(CĐ) (T3 P4), CDS t_cds_1 (T3 P7), STEM t_stem_2 (T4 P7), Toán TD t_toantuduy_2 (T5 P7)
  set('cls_13', 2, 2, 'TV', gvcn('cls_13')); set('cls_13', 2, 3, 'TV', gvcn('cls_13')); set('cls_13', 2, 4, 'GDTC', 't_gdtc_tien');
  set('cls_13', 2, 5, 'Toán', gvcn('cls_13')); set('cls_13', 2, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 2, 7, 'TH', gvcn('cls_13'));

  set('cls_13', 3, 1, 'TV', gvcn('cls_13')); set('cls_13', 3, 2, 'TV', gvcn('cls_13')); set('cls_13', 3, 3, 'ĐĐ', gvcn('cls_13')); set('cls_13', 3, 4, 'HĐTN(CĐ)', gvcn('cls_13'));
  set('cls_13', 3, 5, 'Toán', gvcn('cls_13')); set('cls_13', 3, 6, 'STEM', 't_stem_2'); set('cls_13', 3, 7, 'CDS', 't_cds_1');

  set('cls_13', 4, 1, 'TV', gvcn('cls_13')); set('cls_13', 4, 2, 'TV', gvcn('cls_13')); set('cls_13', 4, 3, 'TV', gvcn('cls_13')); set('cls_13', 4, 4, 'NT(ÂN)', 't_an_chau');
  set('cls_13', 4, 5, 'TA', 't_ta_thy'); set('cls_13', 4, 6, 'TA', 't_ta_thy'); set('cls_13', 4, 7, 'STEM', 't_stem_2');

  set('cls_13', 5, 1, 'Toán', gvcn('cls_13')); set('cls_13', 5, 2, 'GDTC', 't_gdtc_tien'); set('cls_13', 5, 3, 'TV', gvcn('cls_13')); set('cls_13', 5, 4, 'TV', gvcn('cls_13'));
  set('cls_13', 5, 5, 'TA(BN)', 't_tabn_2'); set('cls_13', 5, 6, 'TA(BN)', 't_tabn_2'); set('cls_13', 5, 7, 'Toán TD', 't_toantuduy_2');

  set('cls_13', 6, 1, 'NT(MT)', gvcn('cls_13')); set('cls_13', 6, 2, 'TV', gvcn('cls_13')); set('cls_13', 6, 3, 'TV', gvcn('cls_13')); set('cls_13', 6, 4, 'TV', gvcn('cls_13'));
  set('cls_13', 6, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_13', 6, 6, 'TA(T-K)', 't_tatk_avs_1');

  // Let's test by generating full matrix and checking with tsx!

  return [];
}
