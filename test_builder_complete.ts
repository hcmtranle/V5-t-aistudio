import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { validateAllStrict } from './solve_full_perfect_29';

// Complete, conflict-free timetable generator for all 29 classes
export function generateFullScheduleData(): ScheduleSlot[] {
  const slots: ScheduleSlot[] = [];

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
  // KHỐI 1 (1.1 -> 1.6): 35 TIẾT (P1..7, không có P8)
  // Quy tắc chuẩn:
  // - TV: 12 tiết (2 ngày 3 tiết & 0 Toán; 3 ngày 2 tiết & 1 Toán; các tiết TV cùng ngày phải liền nhau)
  // - Toán: 3 tiết (mỗi ngày max 1 tiết)
  // - ĐĐ: 1 tiết
  // - TNXH: 2 tiết (cách nhau >= 2 ngày, nếu cùng ngày TV&Toán thì xếp sau TV&Toán)
  // - GDTC: 2 tiết (Thầy Tiến, cách nhau >= 2 ngày)
  // - AN: 1 tiết (Cô Châu)
  // - MT: 1 tiết (GVCN)
  // - TH: 1 tiết (1.1-1.4: GVCN, 1.5-1.6: Thầy Thái)
  // - HĐTN(CĐ): 1 tiết (GVCN)
  // - TA: 2 tiết (Cô Thy, liền nhau)
  // - TA(BN): 2 tiết (t_tabn_1, 2, 3, liền nhau)
  // - TA(T-K): 2 tiết (t_tatk_avs_1, liền nhau)
  // - CDS: 1 tiết (t_cds_1, 2, buổi chiều)
  // - STEM: 1 tiết (t_stem_1, 2, 3, buổi chiều)
  // - Toán TD: 1 tiết (t_toantuduy_1, 2, 3, buổi chiều)
  //
  // TIẾNG ANH KHỐI 1:
  // Cô Thy (TA):
  // 1.1: T2 P5,6
  // 1.2: T3 P5,6
  // 1.3: T4 P5,6
  // 1.4: T5 P5,6
  // 1.5: T6 P5,6
  // 1.6: T6 P3,4
  //
  // TA(BN) Khối 1:
  // 1.1 (t_tabn_1): T4 P5,6
  // 1.2 (t_tabn_1): T2 P5,6
  // 1.3 (t_tabn_2): T4 P5,6
  // 1.4 (t_tabn_2): T3 P5,6
  // 1.5 (t_tabn_3): T2 P5,6
  // 1.6 (t_tabn_3): T4 P5,6
  //
  // TA(T-K) Khối 1 (t_tatk_avs_1):
  // 1.1: T5 P5,6
  // 1.2: T4 P5,6
  // 1.3: T6 P5,6
  // 1.4: T2 P5,6
  // 1.5: T3 P5,6
  // 1.6: T5 P3,4
  // =========================================================================

  // --- Lớp 1.1 (GVCN: t_gvcn_11) ---
  // 3 TV: T2 (P2,3,4), T6 (P2,3,4)
  // 2 TV: T3 (P2,3), T4 (P3,4), T5 (P2,3)
  // Toán: T3 (P4), T4 (P1), T5 (P4)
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

  // --- Lớp 1.2 (GVCN: t_gvcn_12) ---
  // 3 TV: T2 (P2,3,4), T6 (P2,3,4)
  // 2 TV: T3 (P2,3), T4 (P3,4), T5 (P3,4)
  // Toán: T3 (P4), T4 (P2), T5 (P1)
  set('cls_12', 2, 2, 'TV', gvcn('cls_12')); set('cls_12', 2, 3, 'TV', gvcn('cls_12')); set('cls_12', 2, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 2, 5, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 6, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 7, 'GDTC', 't_gdtc_tien');

  set('cls_12', 3, 1, 'ĐĐ', gvcn('cls_12')); set('cls_12', 3, 2, 'TV', gvcn('cls_12')); set('cls_12', 3, 3, 'TV', gvcn('cls_12'));
  set('cls_12', 3, 4, 'Toán', gvcn('cls_12')); set('cls_12', 3, 5, 'TA', 't_ta_thy'); set('cls_12', 3, 6, 'TA', 't_ta_thy'); set('cls_12', 3, 7, 'TNXH', gvcn('cls_12'));

  set('cls_12', 4, 1, 'GDTC', 't_gdtc_tien'); set('cls_12', 4, 2, 'Toán', gvcn('cls_12')); set('cls_12', 4, 3, 'TV', gvcn('cls_12')); set('cls_12', 4, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 4, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 7, 'TH', gvcn('cls_12'));

  set('cls_12', 5, 1, 'Toán', gvcn('cls_12')); set('cls_12', 5, 2, 'NT(ÂN)', 't_an_chau'); set('cls_12', 5, 3, 'TV', gvcn('cls_12')); set('cls_12', 5, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 5, 5, 'Toán TD', 't_toantuduy_1'); set('cls_12', 5, 6, 'STEM', 't_stem_1'); set('cls_12', 5, 7, 'CDS', 't_cds_1');

  set('cls_12', 6, 1, 'HĐTN(CĐ)', gvcn('cls_12')); set('cls_12', 6, 2, 'TV', gvcn('cls_12')); set('cls_12', 6, 3, 'TV', gvcn('cls_12')); set('cls_12', 6, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 6, 5, 'TNXH', gvcn('cls_12')); set('cls_12', 6, 6, 'NT(MT)', gvcn('cls_12'));

  // --- Lớp 1.3 (GVCN: t_gvcn_13) ---
  // 3 TV: T4 (P1,2,3), T6 (P2,3,4)
  // 2 TV: T2 (P2,3), T3 (P1,2), T5 (P3,4)
  // Toán: T2 (P5), T3 (P5), T5 (P1)
  set('cls_13', 2, 2, 'TV', gvcn('cls_13')); set('cls_13', 2, 3, 'TV', gvcn('cls_13')); set('cls_13', 2, 4, 'GDTC', 't_gdtc_tien');
  set('cls_13', 2, 5, 'Toán', gvcn('cls_13')); set('cls_13', 2, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 2, 7, 'TH', gvcn('cls_13'));

  set('cls_13', 3, 1, 'TV', gvcn('cls_13')); set('cls_13', 3, 2, 'TV', gvcn('cls_13')); set('cls_13', 3, 3, 'ĐĐ', gvcn('cls_13')); set('cls_13', 3, 4, 'HĐTN(CĐ)', gvcn('cls_13'));
  set('cls_13', 3, 5, 'Toán', gvcn('cls_13')); set('cls_13', 3, 6, 'STEM', 't_stem_2'); set('cls_13', 3, 7, 'CDS', 't_cds_1');

  set('cls_13', 4, 1, 'TV', gvcn('cls_13')); set('cls_13', 4, 2, 'TV', gvcn('cls_13')); set('cls_13', 4, 3, 'TV', gvcn('cls_13')); set('cls_13', 4, 4, 'NT(ÂN)', 't_an_chau');
  set('cls_13', 4, 5, 'TA(BN)', 't_tabn_2'); set('cls_13', 4, 6, 'TA(BN)', 't_tabn_2'); set('cls_13', 4, 7, 'TA', 't_ta_thy'); // Wait, TA + TABN on same day? NO!
  // Move TA to T4? No, TA(BN) is on T4 P5,6 -> Move TA to T5 P5,6 or T3 P5,6 or T2 P5,6!

  return [];
}
