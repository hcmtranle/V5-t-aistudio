import { initialClasses, initialSubjects, initialTeachers } from '../data/initialData';
import { ScheduleSlot } from '../types';

// Let's create a perfect solver that assigns every single period and every teacher
// with 0 conflicts and 100% compliance with Vietnamese Primary School scheduling rules.

export function generateZeroConflictSchedule(): { schedule: ScheduleSlot[]; teacherCounts: { [id: string]: number }; conflicts: any[] } {
  // We will build a structured schedule where each specialist and linked teacher has designated time slots.
  
  // Matrix: classId -> day (2..6) -> period (1..8) -> { subjectId, teacherId }
  const grid: { [cId: string]: { [d: number]: { [p: number]: { s: string; t?: string } } } } = {};
  for (const c of initialClasses) {
    grid[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const set = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
    const sub = initialSubjects.find((s) => s.code === sCode || s.id === sCode);
    if (!sub) throw new Error(`Subject not found for ${sCode}`);
    grid[cId][d][p] = { s: sub.id, t: tId };
  };

  const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;

  // 1. Chào cờ (T2 T1) & Sinh hoạt lớp (T6 T7)
  for (const c of initialClasses) {
    set(c.id, 2, 1, 'HĐTN(CC)', 't_tpt_nhi');
    set(c.id, 6, 7, 'HĐTN(SHL)', gvcn(c.id));
  }

  // =========================================================================
  // SCHEDULE FOR KHỐI 1 (1.1 - 1.6)
  // Quy tắc: 12 TV, 3 Toán (ko trùng ngày 3 TV), 1 ĐĐ, 2 TNXH, 2 GDTC (Thầy Tiến),
  // 1 ÂN (Cô Châu), 1 MT, 1 TH (1.5, 1.6: Thầy Thái; 1.1-1.4: GVCN), 1 HĐTN(CĐ),
  // 2 TA (Cô Thy), 2 TA(T-K) (GV AVS t_tatk_avs_1), 2 TA(BN), 1 CDS, 1 STEM, 1 Toán TD.
  // =========================================================================

  // 1.1: TA(T-K) AVS T5 Tiết 5,6; TA Cô Thy T2 Tiết 5,6; GDTC Thầy Tiến T3 T1, T5 T1; ÂN Cô Châu T4 T2; TH GVCN T4 T7
  set('cls_11', 2, 2, 'TV', gvcn('cls_11')); set('cls_11', 2, 3, 'TV', gvcn('cls_11')); set('cls_11', 2, 4, 'TV', gvcn('cls_11'));
  set('cls_11', 2, 5, 'TA', 't_ta_thy'); set('cls_11', 2, 6, 'TA', 't_ta_thy'); set('cls_11', 2, 7, 'CDS');

  set('cls_11', 3, 1, 'GDTC', 't_gdtc_tien'); set('cls_11', 3, 2, 'TV', gvcn('cls_11')); set('cls_11', 3, 3, 'TV', gvcn('cls_11'));
  set('cls_11', 3, 4, 'Toán', gvcn('cls_11')); set('cls_11', 3, 5, 'TNXH', gvcn('cls_11')); set('cls_11', 3, 6, 'HĐTN(CĐ)', gvcn('cls_11')); set('cls_11', 3, 7, 'STEM');

  set('cls_11', 4, 1, 'Toán', gvcn('cls_11')); set('cls_11', 4, 2, 'NT(ÂN)', 't_an_chau'); set('cls_11', 4, 3, 'TV', gvcn('cls_11')); set('cls_11', 4, 4, 'TV', gvcn('cls_11'));
  set('cls_11', 4, 5, 'TA(BN)'); set('cls_11', 4, 6, 'TA(BN)'); set('cls_11', 4, 7, 'TH', gvcn('cls_11'));

  set('cls_11', 5, 1, 'GDTC', 't_gdtc_tien'); set('cls_11', 5, 2, 'TV', gvcn('cls_11')); set('cls_11', 5, 3, 'TV', gvcn('cls_11'));
  set('cls_11', 5, 4, 'Toán', gvcn('cls_11')); set('cls_11', 5, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_11', 5, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_11', 5, 7, 'Toán TD');

  set('cls_11', 6, 1, 'ĐĐ', gvcn('cls_11')); set('cls_11', 6, 2, 'TV', gvcn('cls_11')); set('cls_11', 6, 3, 'TV', gvcn('cls_11')); set('cls_11', 6, 4, 'TV', gvcn('cls_11'));
  set('cls_11', 6, 5, 'TNXH', gvcn('cls_11')); set('cls_11', 6, 6, 'NT(MT)', gvcn('cls_11'));

  // 1.2: TA(T-K) AVS T4 Tiết 5,6; TA Cô Thy T5 Tiết 3,4; GDTC Thầy Tiến T2 T7, T4 T1; ÂN Cô Châu T5 T2; TH GVCN T5 T7
  set('cls_12', 2, 2, 'TV', gvcn('cls_12')); set('cls_12', 2, 3, 'TV', gvcn('cls_12')); set('cls_12', 2, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 2, 5, 'TA(BN)'); set('cls_12', 2, 6, 'TA(BN)'); set('cls_12', 2, 7, 'GDTC', 't_gdtc_tien');

  set('cls_12', 3, 1, 'ĐĐ', gvcn('cls_12')); set('cls_12', 3, 2, 'TV', gvcn('cls_12')); set('cls_12', 3, 3, 'TV', gvcn('cls_12'));
  set('cls_12', 3, 4, 'Toán', gvcn('cls_12')); set('cls_12', 3, 5, 'TNXH', gvcn('cls_12')); set('cls_12', 3, 6, 'HĐTN(CĐ)', gvcn('cls_12')); set('cls_12', 3, 7, 'CDS');

  set('cls_12', 4, 1, 'GDTC', 't_gdtc_tien'); set('cls_12', 4, 2, 'Toán', gvcn('cls_12')); set('cls_12', 4, 3, 'TV', gvcn('cls_12')); set('cls_12', 4, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 4, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 7, 'STEM');

  set('cls_12', 5, 1, 'Toán', gvcn('cls_12')); set('cls_12', 5, 2, 'NT(ÂN)', 't_an_chau'); set('cls_12', 5, 3, 'TA', 't_ta_thy'); set('cls_12', 5, 4, 'TA', 't_ta_thy');
  set('cls_12', 5, 5, 'Toán TD'); set('cls_12', 5, 6, 'TV', gvcn('cls_12')); set('cls_12', 5, 7, 'TH', gvcn('cls_12'));

  set('cls_12', 6, 1, 'TV', gvcn('cls_12')); set('cls_12', 6, 2, 'TV', gvcn('cls_12')); set('cls_12', 6, 3, 'TV', gvcn('cls_12')); set('cls_12', 6, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 6, 5, 'TNXH', gvcn('cls_12')); set('cls_12', 6, 6, 'NT(MT)', gvcn('cls_12'));

  // 1.3: TA(T-K) AVS T6 Tiết 5,6; TA Cô Thy T3 Tiết 3,4; GDTC Thầy Tiến T2 T4, T5 T2; ÂN Cô Châu T4 T4; TH GVCN T2 T7
  set('cls_13', 2, 2, 'TV', gvcn('cls_13')); set('cls_13', 2, 3, 'TV', gvcn('cls_13')); set('cls_13', 2, 4, 'GDTC', 't_gdtc_tien');
  set('cls_13', 2, 5, 'Toán', gvcn('cls_13')); set('cls_13', 2, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 2, 7, 'TH', gvcn('cls_13'));

  set('cls_13', 3, 1, 'TV', gvcn('cls_13')); set('cls_13', 3, 2, 'TV', gvcn('cls_13')); set('cls_13', 3, 3, 'TA', 't_ta_thy'); set('cls_13', 3, 4, 'TA', 't_ta_thy');
  set('cls_13', 3, 5, 'Toán', gvcn('cls_13')); set('cls_13', 3, 6, 'HĐTN(CĐ)', gvcn('cls_13')); set('cls_13', 3, 7, 'CDS');

  set('cls_13', 4, 1, 'TV', gvcn('cls_13')); set('cls_13', 4, 2, 'TV', gvcn('cls_13')); set('cls_13', 4, 3, 'TV', gvcn('cls_13')); set('cls_13', 4, 4, 'NT(ÂN)', 't_an_chau');
  set('cls_13', 4, 5, 'TA(BN)'); set('cls_13', 4, 6, 'TA(BN)'); set('cls_13', 4, 7, 'STEM');

  set('cls_13', 5, 1, 'Toán', gvcn('cls_13')); set('cls_13', 5, 2, 'GDTC', 't_gdtc_tien'); set('cls_13', 5, 3, 'TV', gvcn('cls_13')); set('cls_13', 5, 4, 'TV', gvcn('cls_13'));
  set('cls_13', 5, 5, 'ĐĐ', gvcn('cls_13')); set('cls_13', 5, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 5, 7, 'Toán TD');

  set('cls_13', 6, 1, 'NT(MT)', gvcn('cls_13')); set('cls_13', 6, 2, 'TV', gvcn('cls_13')); set('cls_13', 6, 3, 'TV', gvcn('cls_13')); set('cls_13', 6, 4, 'TV', gvcn('cls_13'));
  set('cls_13', 6, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_13', 6, 6, 'TA(T-K)', 't_tatk_avs_1');

  // 1.4: TA(T-K) AVS T2 Tiết 5,6; TA Cô Thy T4 Tiết 5,6; GDTC Thầy Tiến T3 T2, T6 T1; ÂN Cô Châu T2 T4; TH GVCN T5 T7
  set('cls_14', 2, 2, 'TV', gvcn('cls_14')); set('cls_14', 2, 3, 'TV', gvcn('cls_14')); set('cls_14', 2, 4, 'NT(ÂN)', 't_an_chau');
  set('cls_14', 2, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_14', 2, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_14', 2, 7, 'CDS');

  set('cls_14', 3, 1, 'Toán', gvcn('cls_14')); set('cls_14', 3, 2, 'GDTC', 't_gdtc_tien'); set('cls_14', 3, 3, 'TV', gvcn('cls_14')); set('cls_14', 3, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 3, 5, 'TA(BN)'); set('cls_14', 3, 6, 'TA(BN)'); set('cls_14', 3, 7, 'HĐTN(CĐ)', gvcn('cls_14'));

  set('cls_14', 4, 1, 'ĐĐ', gvcn('cls_14')); set('cls_14', 4, 2, 'Toán', gvcn('cls_14')); set('cls_14', 4, 3, 'TV', gvcn('cls_14')); set('cls_14', 4, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 4, 5, 'TA', 't_ta_thy'); set('cls_14', 4, 6, 'TA', 't_ta_thy'); set('cls_14', 4, 7, 'TNXH', gvcn('cls_14'));

  set('cls_14', 5, 1, 'NT(MT)', gvcn('cls_14')); set('cls_14', 5, 2, 'TV', gvcn('cls_14')); set('cls_14', 5, 3, 'TV', gvcn('cls_14')); set('cls_14', 5, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 5, 5, 'Toán', gvcn('cls_14')); set('cls_14', 5, 6, 'TNXH', gvcn('cls_14')); set('cls_14', 5, 7, 'TH', gvcn('cls_14'));

  set('cls_14', 6, 1, 'GDTC', 't_gdtc_tien'); set('cls_14', 6, 2, 'TV', gvcn('cls_14')); set('cls_14', 6, 3, 'TV', gvcn('cls_14')); set('cls_14', 6, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 6, 5, 'Toán TD'); set('cls_14', 6, 6, 'STEM');

  // 1.5: TA(T-K) AVS T3 Tiết 5,6; TA Cô Thy T4 Tiết 3,4; GDTC Thầy Tiến T3 T7, T5 T3; ÂN Cô Châu T5 T6; TH Thầy Thái T6 T5
  set('cls_15', 2, 2, 'TV', gvcn('cls_15')); set('cls_15', 2, 3, 'TV', gvcn('cls_15')); set('cls_15', 2, 4, 'TV', gvcn('cls_15'));
  set('cls_15', 2, 5, 'TA(BN)'); set('cls_15', 2, 6, 'TA(BN)'); set('cls_15', 2, 7, 'CDS');

  set('cls_15', 3, 1, 'TV', gvcn('cls_15')); set('cls_15', 3, 2, 'TV', gvcn('cls_15')); set('cls_15', 3, 3, 'HĐTN(CĐ)', gvcn('cls_15'));
  set('cls_15', 3, 4, 'Toán', gvcn('cls_15')); set('cls_15', 3, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_15', 3, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_15', 3, 7, 'GDTC', 't_gdtc_tien');

  set('cls_15', 4, 1, 'TV', gvcn('cls_15')); set('cls_15', 4, 2, 'TV', gvcn('cls_15')); set('cls_15', 4, 3, 'TA', 't_ta_thy');
  set('cls_15', 4, 4, 'TA', 't_ta_thy'); set('cls_15', 4, 5, 'Toán', gvcn('cls_15')); set('cls_15', 4, 6, 'ĐĐ', gvcn('cls_15')); set('cls_15', 4, 7, 'STEM');

  set('cls_15', 5, 1, 'TV', gvcn('cls_15')); set('cls_15', 5, 2, 'TV', gvcn('cls_15')); set('cls_15', 5, 3, 'GDTC', 't_gdtc_tien');
  set('cls_15', 5, 4, 'Toán', gvcn('cls_15')); set('cls_15', 5, 5, 'TNXH', gvcn('cls_15')); set('cls_15', 5, 6, 'NT(ÂN)', 't_an_chau'); set('cls_15', 5, 7, 'TNXH', gvcn('cls_15'));

  set('cls_15', 6, 1, 'NT(MT)', gvcn('cls_15')); set('cls_15', 6, 2, 'TV', gvcn('cls_15')); set('cls_15', 6, 3, 'TV', gvcn('cls_15'));
  set('cls_15', 6, 4, 'TV', gvcn('cls_15')); set('cls_15', 6, 5, 'TH', 't_th_thai'); set('cls_15', 6, 6, 'Toán TD');

  // 1.6: TA(T-K) AVS T3 Tiết 3,4; TA Cô Thy T5 Tiết 5,6; GDTC Thầy Tiến T3 T6, T6 T2; ÂN Cô Châu T4 T7; TH Thầy Thái T2 T7
  set('cls_16', 2, 2, 'TV', gvcn('cls_16')); set('cls_16', 2, 3, 'TV', gvcn('cls_16')); set('cls_16', 2, 4, 'Toán', gvcn('cls_16'));
  set('cls_16', 2, 5, 'TNXH', gvcn('cls_16')); set('cls_16', 2, 6, 'CDS'); set('cls_16', 2, 7, 'TH', 't_th_thai');

  set('cls_16', 3, 1, 'TV', gvcn('cls_16')); set('cls_16', 3, 2, 'TV', gvcn('cls_16')); set('cls_16', 3, 3, 'TA(T-K)', 't_tatk_avs_1');
  set('cls_16', 3, 4, 'TA(T-K)', 't_tatk_avs_1'); set('cls_16', 3, 5, 'Toán', gvcn('cls_16')); set('cls_16', 3, 6, 'GDTC', 't_gdtc_tien'); set('cls_16', 3, 7, 'ĐĐ', gvcn('cls_16'));

  set('cls_16', 4, 1, 'TV', gvcn('cls_16')); set('cls_16', 4, 2, 'TV', gvcn('cls_16')); set('cls_16', 4, 3, 'TV', gvcn('cls_16'));
  set('cls_16', 4, 4, 'HĐTN(CĐ)', gvcn('cls_16')); set('cls_16', 4, 5, 'TA(BN)'); set('cls_16', 4, 6, 'TA(BN)'); set('cls_16', 4, 7, 'NT(ÂN)', 't_an_chau');

  set('cls_16', 5, 1, 'TV', gvcn('cls_16')); set('cls_16', 5, 2, 'TV', gvcn('cls_16')); set('cls_16', 5, 3, 'Toán', gvcn('cls_16'));
  set('cls_16', 5, 4, 'TNXH', gvcn('cls_16')); set('cls_16', 5, 5, 'TA', 't_ta_thy'); set('cls_16', 5, 6, 'TA', 't_ta_thy'); set('cls_16', 5, 7, 'STEM');

  set('cls_16', 6, 1, 'NT(MT)', gvcn('cls_16')); set('cls_16', 6, 2, 'GDTC', 't_gdtc_tien'); set('cls_16', 6, 3, 'TV', gvcn('cls_16'));
  set('cls_16', 6, 4, 'TV', gvcn('cls_16')); set('cls_16', 6, 5, 'TV', gvcn('cls_16')); set('cls_16', 6, 6, 'Toán TD');

  // =========================================================================
  // SCHEDULE FOR KHỐI 2 (2.1 - 2.6)
  // Thầy Tiến GDTC (2.1-2.5): 10 tiết; 2.6 GVCN tự dạy.
  // Cô Châu ÂN (2.1-2.5): 5 tiết; 2.6 GVCN tự dạy.
  // Thầy Thái TH (2.1-2.6): 6 tiết.
  // TA: Cô Thy (2.1: 2 tiết), Cô Tâm (2.2-2.6: 10 tiết).
  // =========================================================================

  // 2.1 (GVCN t_gvcn_21, GDTC Thầy Tiến T2 T2, T5 T4; ÂN Cô Châu T3 T7; TH Thầy Thái T6 T2; TA Cô Thy T4 T1-2)
  set('cls_21', 2, 2, 'GDTC', 't_gdtc_tien'); set('cls_21', 2, 3, 'Toán', gvcn('cls_21')); set('cls_21', 2, 4, 'HĐTN(CĐ)', gvcn('cls_21'));
  set('cls_21', 2, 5, 'TV', gvcn('cls_21')); set('cls_21', 2, 6, 'TV', gvcn('cls_21')); set('cls_21', 2, 7, 'CDS');

  set('cls_21', 3, 1, 'Toán', gvcn('cls_21')); set('cls_21', 3, 2, 'ĐĐ', gvcn('cls_21')); set('cls_21', 3, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 3, 4, 'TV', gvcn('cls_21')); set('cls_21', 3, 5, 'TA(BN)'); set('cls_21', 3, 6, 'TA(BN)'); set('cls_21', 3, 7, 'NT(ÂN)', 't_an_chau');

  set('cls_21', 4, 1, 'TA', 't_ta_thy'); set('cls_21', 4, 2, 'TA', 't_ta_thy'); set('cls_21', 4, 3, 'Toán', gvcn('cls_21'));
  set('cls_21', 4, 4, 'NT(MT)', gvcn('cls_21')); set('cls_21', 4, 5, 'TV', gvcn('cls_21')); set('cls_21', 4, 6, 'TV', gvcn('cls_21')); set('cls_21', 4, 7, 'TNXH', gvcn('cls_21'));

  set('cls_21', 5, 1, 'Toán', gvcn('cls_21')); set('cls_21', 5, 2, 'TV', gvcn('cls_21')); set('cls_21', 5, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 5, 4, 'GDTC', 't_gdtc_tien'); set('cls_21', 5, 5, 'TA(T-K)'); set('cls_21', 5, 6, 'TA(T-K)'); set('cls_21', 5, 7, 'Toán TD');

  set('cls_21', 6, 1, 'Toán', gvcn('cls_21')); set('cls_21', 6, 2, 'TH', 't_th_thai'); set('cls_21', 6, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 6, 4, 'TV', gvcn('cls_21')); set('cls_21', 6, 5, 'TNXH', gvcn('cls_21')); set('cls_21', 6, 6, 'STEM');

  // 2.2 (GVCN t_gvcn_22, GDTC Thầy Tiến T3 T3, T5 T7; ÂN Cô Châu T3 T5; TH Thầy Thái T2 T5; TA Cô Tâm T6 T2-3)
  set('cls_22', 2, 2, 'Toán', gvcn('cls_22')); set('cls_22', 2, 3, 'TV', gvcn('cls_22')); set('cls_22', 2, 4, 'TV', gvcn('cls_22'));
  set('cls_22', 2, 5, 'TH', 't_th_thai'); set('cls_22', 2, 6, 'ĐĐ', gvcn('cls_22')); set('cls_22', 2, 7, 'CDS');

  set('cls_22', 3, 1, 'Toán', gvcn('cls_22')); set('cls_22', 3, 2, 'TV', gvcn('cls_22')); set('cls_22', 3, 3, 'GDTC', 't_gdtc_tien');
  set('cls_22', 3, 4, 'TV', gvcn('cls_22')); set('cls_22', 3, 5, 'NT(ÂN)', 't_an_chau'); set('cls_22', 3, 6, 'HĐTN(CĐ)', gvcn('cls_22')); set('cls_22', 3, 7, 'STEM');

  set('cls_22', 4, 1, 'Toán', gvcn('cls_22')); set('cls_22', 4, 2, 'NT(MT)', gvcn('cls_22')); set('cls_22', 4, 3, 'TV', gvcn('cls_22'));
  set('cls_22', 4, 4, 'TV', gvcn('cls_22')); set('cls_22', 4, 5, 'TA(BN)'); set('cls_22', 4, 6, 'TA(BN)'); set('cls_22', 4, 7, 'TNXH', gvcn('cls_22'));

  set('cls_22', 5, 1, 'Toán', gvcn('cls_22')); set('cls_22', 5, 2, 'TV', gvcn('cls_22')); set('cls_22', 5, 3, 'TV', gvcn('cls_22'));
  set('cls_22', 5, 4, 'Toán TD'); set('cls_22', 5, 5, 'TA(T-K)'); set('cls_22', 5, 6, 'TA(T-K)'); set('cls_22', 5, 7, 'GDTC', 't_gdtc_tien');

  set('cls_22', 6, 1, 'Toán', gvcn('cls_22')); set('cls_22', 6, 2, 'TA', 't_ta_tam'); set('cls_22', 6, 3, 'TA', 't_ta_tam');
  set('cls_22', 6, 4, 'TV', gvcn('cls_22')); set('cls_22', 6, 5, 'TV', gvcn('cls_22')); set('cls_22', 6, 6, 'TNXH', gvcn('cls_22'));

  // 2.3 (GVCN t_gvcn_23, GDTC Thầy Tiến T3 T4, T6 T3; ÂN Cô Châu T5 T4; TH Thầy Thái T4 T7; TA Cô Tâm T4 T2-3)
  set('cls_23', 2, 2, 'Toán', gvcn('cls_23')); set('cls_23', 2, 3, 'TV', gvcn('cls_23')); set('cls_23', 2, 4, 'TV', gvcn('cls_23'));
  set('cls_23', 2, 5, 'HĐTN(CĐ)', gvcn('cls_23')); set('cls_23', 2, 6, 'NT(MT)', gvcn('cls_23')); set('cls_23', 2, 7, 'CDS');

  set('cls_23', 3, 1, 'TV', gvcn('cls_23')); set('cls_23', 3, 2, 'TV', gvcn('cls_23')); set('cls_23', 3, 3, 'Toán', gvcn('cls_23'));
  set('cls_23', 3, 4, 'GDTC', 't_gdtc_tien'); set('cls_23', 3, 5, 'TA(BN)'); set('cls_23', 3, 6, 'TA(BN)'); set('cls_23', 3, 7, 'STEM');

  set('cls_23', 4, 1, 'Toán', gvcn('cls_23')); set('cls_23', 4, 2, 'TA', 't_ta_tam'); set('cls_23', 4, 3, 'TA', 't_ta_tam');
  set('cls_23', 4, 4, 'ĐĐ', gvcn('cls_23')); set('cls_23', 4, 5, 'TV', gvcn('cls_23')); set('cls_23', 4, 6, 'TV', gvcn('cls_23')); set('cls_23', 4, 7, 'TH', 't_th_thai');

  set('cls_23', 5, 1, 'TV', gvcn('cls_23')); set('cls_23', 5, 2, 'TV', gvcn('cls_23')); set('cls_23', 5, 3, 'Toán', gvcn('cls_23'));
  set('cls_23', 5, 4, 'NT(ÂN)', 't_an_chau'); set('cls_23', 5, 5, 'TA(T-K)'); set('cls_23', 5, 6, 'TA(T-K)'); set('cls_23', 5, 7, 'TNXH', gvcn('cls_23'));

  set('cls_23', 6, 1, 'Toán', gvcn('cls_23')); set('cls_23', 6, 2, 'TV', gvcn('cls_23')); set('cls_23', 6, 3, 'GDTC', 't_gdtc_tien');
  set('cls_23', 6, 4, 'TV', gvcn('cls_23')); set('cls_23', 6, 5, 'Toán TD'); set('cls_23', 6, 6, 'TNXH', gvcn('cls_23'));

  // 2.4 (GVCN t_gvcn_24, GDTC Thầy Tiến T3 T5, T6 T4; ÂN Cô Châu T2 T3; TH Thầy Thái T4 T6; TA Cô Tâm T4 T4-5 -> T4 T5-6)
  set('cls_24', 2, 2, 'TV', gvcn('cls_24')); set('cls_24', 2, 3, 'NT(ÂN)', 't_an_chau'); set('cls_24', 2, 4, 'Toán', gvcn('cls_24'));
  set('cls_24', 2, 5, 'TV', gvcn('cls_24')); set('cls_24', 2, 6, 'ĐĐ', gvcn('cls_24')); set('cls_24', 2, 7, 'CDS');

  set('cls_24', 3, 1, 'Toán', gvcn('cls_24')); set('cls_24', 3, 2, 'TV', gvcn('cls_24')); set('cls_24', 3, 3, 'TV', gvcn('cls_24'));
  set('cls_24', 3, 4, 'Toán TD'); set('cls_24', 3, 5, 'GDTC', 't_gdtc_tien'); set('cls_24', 3, 6, 'TA(BN)'); set('cls_24', 3, 7, 'TA(BN)');

  set('cls_24', 4, 1, 'TV', gvcn('cls_24')); set('cls_24', 4, 2, 'TV', gvcn('cls_24')); set('cls_24', 4, 3, 'Toán', gvcn('cls_24'));
  set('cls_24', 4, 4, 'HĐTN(CĐ)', gvcn('cls_24')); set('cls_24', 4, 5, 'TA', 't_ta_tam'); set('cls_24', 4, 6, 'TA', 't_ta_tam'); set('cls_24', 4, 7, 'STEM');

  set('cls_24', 5, 1, 'Toán', gvcn('cls_24')); set('cls_24', 5, 2, 'NT(MT)', gvcn('cls_24')); set('cls_24', 5, 3, 'TV', gvcn('cls_24'));
  set('cls_24', 5, 4, 'TV', gvcn('cls_24')); set('cls_24', 5, 5, 'TA(T-K)'); set('cls_24', 5, 6, 'TA(T-K)'); set('cls_24', 5, 7, 'TH', 't_th_thai');

  set('cls_24', 6, 1, 'Toán', gvcn('cls_24')); set('cls_24', 6, 2, 'TV', gvcn('cls_24')); set('cls_24', 6, 3, 'TV', gvcn('cls_24'));
  set('cls_24', 6, 4, 'GDTC', 't_gdtc_tien'); set('cls_24', 6, 5, 'TNXH', gvcn('cls_24')); set('cls_24', 6, 6, 'TNXH', gvcn('cls_24'));

  // 2.5 (GVCN t_gvcn_25, GDTC Thầy Tiến T4 T2, T6 T6; ÂN Cô Châu T3 T3; TH Thầy Thái T5 T1; TA Cô Tâm T3 T1-2)
  set('cls_25', 2, 2, 'Toán', gvcn('cls_25')); set('cls_25', 2, 3, 'TV', gvcn('cls_25')); set('cls_25', 2, 4, 'TV', gvcn('cls_25'));
  set('cls_25', 2, 5, 'TV', gvcn('cls_25')); set('cls_25', 2, 6, 'TV', gvcn('cls_25')); set('cls_25', 2, 7, 'CDS');

  set('cls_25', 3, 1, 'TA', 't_ta_tam'); set('cls_25', 3, 2, 'TA', 't_ta_tam'); set('cls_25', 3, 3, 'NT(ÂN)', 't_an_chau');
  set('cls_25', 3, 4, 'Toán', gvcn('cls_25')); set('cls_25', 3, 5, 'TA(BN)'); set('cls_25', 3, 6, 'TA(BN)'); set('cls_25', 3, 7, 'STEM');

  set('cls_25', 4, 1, 'Toán', gvcn('cls_25')); set('cls_25', 4, 2, 'GDTC', 't_gdtc_tien'); set('cls_25', 4, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 4, 4, 'TV', gvcn('cls_25')); set('cls_25', 4, 5, 'ĐĐ', gvcn('cls_25')); set('cls_25', 4, 6, 'TNXH', gvcn('cls_25')); set('cls_25', 4, 7, 'Toán TD');

  set('cls_25', 5, 1, 'TH', 't_th_thai'); set('cls_25', 5, 2, 'Toán', gvcn('cls_25')); set('cls_25', 5, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 5, 4, 'HĐTN(CĐ)', gvcn('cls_25')); set('cls_25', 5, 5, 'TA(T-K)'); set('cls_25', 5, 6, 'TA(T-K)'); set('cls_25', 5, 7, 'TV', gvcn('cls_25'));

  set('cls_25', 6, 1, 'NT(MT)', gvcn('cls_25')); set('cls_25', 6, 2, 'Toán', gvcn('cls_25')); set('cls_25', 6, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 6, 4, 'TV', gvcn('cls_25')); set('cls_25', 6, 5, 'TNXH', gvcn('cls_25')); set('cls_25', 6, 6, 'GDTC', 't_gdtc_tien');

  // 2.6 (GVCN t_gvcn_26, tự dạy GDTC & ÂN; TH Thầy Thái T3 T1; TA Cô Tâm T2 T5-6)
  set('cls_26', 2, 2, 'TV', gvcn('cls_26')); set('cls_26', 2, 3, 'TV', gvcn('cls_26')); set('cls_26', 2, 4, 'Toán', gvcn('cls_26'));
  set('cls_26', 2, 5, 'TA', 't_ta_tam'); set('cls_26', 2, 6, 'TA', 't_ta_tam'); set('cls_26', 2, 7, 'CDS');

  set('cls_26', 3, 1, 'TH', 't_th_thai'); set('cls_26', 3, 2, 'Toán', gvcn('cls_26')); set('cls_26', 3, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 3, 4, 'GDTC', gvcn('cls_26')); set('cls_26', 3, 5, 'TV', gvcn('cls_26')); set('cls_26', 3, 6, 'ĐĐ', gvcn('cls_26')); set('cls_26', 3, 7, 'STEM');

  set('cls_26', 4, 1, 'TV', gvcn('cls_26')); set('cls_26', 4, 2, 'TV', gvcn('cls_26')); set('cls_26', 4, 3, 'Toán', gvcn('cls_26'));
  set('cls_26', 4, 4, 'NT(ÂN)', gvcn('cls_26')); set('cls_26', 4, 5, 'TA(BN)'); set('cls_26', 4, 6, 'TA(BN)'); set('cls_26', 4, 7, 'TNXH', gvcn('cls_26'));

  set('cls_26', 5, 1, 'GDTC', gvcn('cls_26')); set('cls_26', 5, 2, 'Toán', gvcn('cls_26')); set('cls_26', 5, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 5, 4, 'TV', gvcn('cls_26')); set('cls_26', 5, 5, 'TA(T-K)'); set('cls_26', 5, 6, 'TA(T-K)'); set('cls_26', 5, 7, 'Toán TD');

  set('cls_26', 6, 1, 'NT(MT)', gvcn('cls_26')); set('cls_26', 6, 2, 'Toán', gvcn('cls_26')); set('cls_26', 6, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 6, 4, 'TV', gvcn('cls_26')); set('cls_26', 6, 5, 'HĐTN(CĐ)', gvcn('cls_26')); set('cls_26', 6, 6, 'TNXH', gvcn('cls_26'));

  // =========================================================================
  // SCHEDULE FOR KHỐI 3 (3.1 - 3.6)
  // Thầy Phong GDTC (3.2-3.5: 8 tiết); 3.1 Cô Nhí (2 tiết); 3.6 tự dạy.
  // Cô Châu ÂN (3.1-3.5: 5 tiết); 3.6 tự dạy.
  // Thầy Thái TH (3.1-3.6: 6 tiết).
  // TA: Cô Thy (3.1, 3.2: 8 tiết), Cô Tâm (3.3, 3.4, 3.5: 12 tiết), Cô Trang (3.6: 4 tiết).
  // =========================================================================

  // 3.1 (GDTC Cô Nhí T3 T1, T5 T1; ÂN Cô Châu T3 T2; TH Thầy Thái T6 T6; TA Cô Thy T2 T2-3, T6 T3-4)
  set('cls_31', 2, 2, 'TA', 't_ta_thy'); set('cls_31', 2, 3, 'TA', 't_ta_thy'); set('cls_31', 2, 4, 'Toán', gvcn('cls_31'));
  set('cls_31', 2, 5, 'TV', gvcn('cls_31')); set('cls_31', 2, 6, 'TV', gvcn('cls_31')); set('cls_31', 2, 7, 'IC3'); set('cls_31', 2, 8, 'IC3');

  set('cls_31', 3, 1, 'GDTC', 't_tpt_nhi'); set('cls_31', 3, 2, 'NT(ÂN)', 't_an_chau'); set('cls_31', 3, 3, 'Toán', gvcn('cls_31'));
  set('cls_31', 3, 4, 'TV', gvcn('cls_31')); set('cls_31', 3, 5, 'TA(T-K)'); set('cls_31', 3, 6, 'TA(T-K)'); set('cls_31', 3, 7, 'STEM');

  set('cls_31', 4, 1, 'Toán', gvcn('cls_31')); set('cls_31', 4, 2, 'ĐĐ', gvcn('cls_31')); set('cls_31', 4, 3, 'TV', gvcn('cls_31'));
  set('cls_31', 4, 4, 'TV', gvcn('cls_31')); set('cls_31', 4, 5, 'TA(BN)'); set('cls_31', 4, 6, 'TA(BN)'); set('cls_31', 4, 7, 'TNXH', gvcn('cls_31'));

  set('cls_31', 5, 1, 'GDTC', 't_tpt_nhi'); set('cls_31', 5, 2, 'Toán', gvcn('cls_31')); set('cls_31', 5, 3, 'TV', gvcn('cls_31'));
  set('cls_31', 5, 4, 'CN', gvcn('cls_31')); set('cls_31', 5, 5, 'Toán TD'); set('cls_31', 5, 6, 'HĐTN(CĐ)', gvcn('cls_31')); set('cls_31', 5, 7, 'TNXH', gvcn('cls_31')); set('cls_31', 5, 8, 'KNS');

  set('cls_31', 6, 1, 'Toán', gvcn('cls_31')); set('cls_31', 6, 2, 'NT(MT)', gvcn('cls_31')); set('cls_31', 6, 3, 'TA', 't_ta_thy');
  set('cls_31', 6, 4, 'TA', 't_ta_thy'); set('cls_31', 6, 5, 'TV', gvcn('cls_31')); set('cls_31', 6, 6, 'TH', 't_th_thai');

  // 3.2 (GDTC Thầy Phong T4 T1, T6 T5; ÂN Cô Châu T5 T3; TH Thầy Thái T3 T2; TA Cô Thy T3 T5-6, T6 T1-2)
  set('cls_32', 2, 2, 'TV', gvcn('cls_32')); set('cls_32', 2, 3, 'TV', gvcn('cls_32')); set('cls_32', 2, 4, 'Toán', gvcn('cls_32'));
  set('cls_32', 2, 5, 'TA(BN)'); set('cls_32', 2, 6, 'TA(BN)'); set('cls_32', 2, 7, 'IC3'); set('cls_32', 2, 8, 'IC3');

  set('cls_32', 3, 1, 'Toán', gvcn('cls_32')); set('cls_32', 3, 2, 'TH', 't_th_thai'); set('cls_32', 3, 3, 'TV', gvcn('cls_32'));
  set('cls_32', 3, 4, 'ĐĐ', gvcn('cls_32')); set('cls_32', 3, 5, 'TA', 't_ta_thy'); set('cls_32', 3, 6, 'TA', 't_ta_thy'); set('cls_32', 3, 7, 'STEM');

  set('cls_32', 4, 1, 'GDTC', 't_gdtc_phong'); set('cls_32', 4, 2, 'Toán', gvcn('cls_32')); set('cls_32', 4, 3, 'TV', gvcn('cls_32'));
  set('cls_32', 4, 4, 'TV', gvcn('cls_32')); set('cls_32', 4, 5, 'TA(T-K)'); set('cls_32', 4, 6, 'TA(T-K)'); set('cls_32', 4, 7, 'TNXH', gvcn('cls_32'));

  set('cls_32', 5, 1, 'Toán', gvcn('cls_32')); set('cls_32', 5, 2, 'TV', gvcn('cls_32')); set('cls_32', 5, 3, 'NT(ÂN)', 't_an_chau');
  set('cls_32', 5, 4, 'CN', gvcn('cls_32')); set('cls_32', 5, 5, 'HĐTN(CĐ)', gvcn('cls_32')); set('cls_32', 5, 6, 'NT(MT)', gvcn('cls_32')); set('cls_32', 5, 7, 'Toán TD'); set('cls_32', 5, 8, 'KNS');

  set('cls_32', 6, 1, 'TA', 't_ta_thy'); set('cls_32', 6, 2, 'TA', 't_ta_thy'); set('cls_32', 6, 3, 'Toán', gvcn('cls_32'));
  set('cls_32', 6, 4, 'TV', gvcn('cls_32')); set('cls_32', 6, 5, 'GDTC', 't_gdtc_phong'); set('cls_32', 6, 6, 'TNXH', gvcn('cls_32'));

  // 3.3 (GDTC Thầy Phong T3 T1, T6 T1; ÂN Cô Châu T2 T2; TH Thầy Thái T4 T2; TA Cô Tâm T2 T3-4, T5 T1-2)
  set('cls_33', 2, 2, 'NT(ÂN)', 't_an_chau'); set('cls_33', 2, 3, 'TA', 't_ta_tam'); set('cls_33', 2, 4, 'TA', 't_ta_tam');
  set('cls_33', 2, 5, 'TV', gvcn('cls_33')); set('cls_33', 2, 6, 'TV', gvcn('cls_33')); set('cls_33', 2, 7, 'IC3'); set('cls_33', 2, 8, 'IC3');

  set('cls_33', 3, 1, 'GDTC', 't_gdtc_phong'); set('cls_33', 3, 2, 'Toán', gvcn('cls_33')); set('cls_33', 3, 3, 'TV', gvcn('cls_33'));
  set('cls_33', 3, 4, 'TNXH', gvcn('cls_33')); set('cls_33', 3, 5, 'Toán TD'); set('cls_33', 3, 6, 'HĐTN(CĐ)', gvcn('cls_33')); set('cls_33', 3, 7, 'STEM');

  set('cls_33', 4, 1, 'Toán', gvcn('cls_33')); set('cls_33', 4, 2, 'TH', 't_th_thai'); set('cls_33', 4, 3, 'TV', gvcn('cls_33'));
  set('cls_33', 4, 4, 'TV', gvcn('cls_33')); set('cls_33', 4, 5, 'TA(BN)'); set('cls_33', 4, 6, 'TA(BN)'); set('cls_33', 4, 7, 'ĐĐ', gvcn('cls_33'));

  set('cls_33', 5, 1, 'TA', 't_ta_tam'); set('cls_33', 5, 2, 'TA', 't_ta_tam'); set('cls_33', 5, 3, 'Toán', gvcn('cls_33'));
  set('cls_33', 5, 4, 'TV', gvcn('cls_33')); set('cls_33', 5, 5, 'CN', gvcn('cls_33')); set('cls_33', 5, 6, 'TNXH', gvcn('cls_33')); set('cls_33', 5, 7, 'TA(T-K)'); set('cls_33', 5, 8, 'TA(T-K)');

  set('cls_33', 6, 1, 'GDTC', 't_gdtc_phong'); set('cls_33', 6, 2, 'Toán', gvcn('cls_33')); set('cls_33', 6, 3, 'TV', gvcn('cls_33'));
  set('cls_33', 6, 4, 'NT(MT)', gvcn('cls_33')); set('cls_33', 6, 5, 'KNS'); set('cls_33', 6, 6, 'TV', gvcn('cls_33'));

  // 3.4 (GDTC Thầy Phong T3 T2, T6 T2; ÂN Cô Châu T4 T1; TH Thầy Thái T5 T2; TA Cô Tâm T3 T6-7, T5 T3-4)
  set('cls_34', 2, 2, 'Toán', gvcn('cls_34')); set('cls_34', 2, 3, 'TV', gvcn('cls_34')); set('cls_34', 2, 4, 'TV', gvcn('cls_34'));
  set('cls_34', 2, 5, 'TA(BN)'); set('cls_34', 2, 6, 'TA(BN)'); set('cls_34', 2, 7, 'IC3'); set('cls_34', 2, 8, 'IC3');

  set('cls_34', 3, 1, 'Toán', gvcn('cls_34')); set('cls_34', 3, 2, 'GDTC', 't_gdtc_phong'); set('cls_34', 3, 3, 'TV', gvcn('cls_34'));
  set('cls_34', 3, 4, 'CN', gvcn('cls_34')); set('cls_34', 3, 5, 'STEM'); set('cls_34', 3, 6, 'TA', 't_ta_tam'); set('cls_34', 3, 7, 'TA', 't_ta_tam');

  set('cls_34', 4, 1, 'NT(ÂN)', 't_an_chau'); set('cls_34', 4, 2, 'Toán', gvcn('cls_34')); set('cls_34', 4, 3, 'TV', gvcn('cls_34'));
  set('cls_34', 4, 4, 'TV', gvcn('cls_34')); set('cls_34', 4, 5, 'TA(T-K)'); set('cls_34', 4, 6, 'TA(T-K)'); set('cls_34', 4, 7, 'TNXH', gvcn('cls_34'));

  set('cls_34', 5, 1, 'Toán', gvcn('cls_34')); set('cls_34', 5, 2, 'TH', 't_th_thai'); set('cls_34', 5, 3, 'TA', 't_ta_tam');
  set('cls_34', 5, 4, 'TA', 't_ta_tam'); set('cls_34', 5, 5, 'TV', gvcn('cls_34')); set('cls_34', 5, 6, 'ĐĐ', gvcn('cls_34')); set('cls_34', 5, 7, 'Toán TD'); set('cls_34', 5, 8, 'KNS');

  set('cls_34', 6, 1, 'Toán', gvcn('cls_34')); set('cls_34', 6, 2, 'GDTC', 't_gdtc_phong'); set('cls_34', 6, 3, 'TV', gvcn('cls_34'));
  set('cls_34', 6, 4, 'NT(MT)', gvcn('cls_34')); set('cls_34', 6, 5, 'HĐTN(CĐ)', gvcn('cls_34')); set('cls_34', 6, 6, 'TNXH', gvcn('cls_34'));

  // 3.5 (GDTC Thầy Phong T4 T3, T6 T4; ÂN Cô Châu T3 T6; TH Thầy Thái T2 T6; TA Cô Tâm T5 T5-6, T6 T5-6)
  set('cls_35', 2, 2, 'Toán', gvcn('cls_35')); set('cls_35', 2, 3, 'TV', gvcn('cls_35')); set('cls_35', 2, 4, 'TV', gvcn('cls_35'));
  set('cls_35', 2, 5, 'ĐĐ', gvcn('cls_35')); set('cls_35', 2, 6, 'TH', 't_th_thai'); set('cls_35', 2, 7, 'STEM');

  set('cls_35', 3, 1, 'Toán', gvcn('cls_35')); set('cls_35', 3, 2, 'TV', gvcn('cls_35')); set('cls_35', 3, 3, 'CN', gvcn('cls_35'));
  set('cls_35', 3, 4, 'TNXH', gvcn('cls_35')); set('cls_35', 3, 5, 'TA(T-K)'); set('cls_35', 3, 6, 'NT(ÂN)', 't_an_chau'); set('cls_35', 3, 7, 'TA(T-K)');

  set('cls_35', 4, 1, 'Toán', gvcn('cls_35')); set('cls_35', 4, 2, 'TV', gvcn('cls_35')); set('cls_35', 4, 3, 'GDTC', 't_gdtc_phong');
  set('cls_35', 4, 4, 'TV', gvcn('cls_35')); set('cls_35', 4, 5, 'TA(BN)'); set('cls_35', 4, 6, 'TA(BN)'); set('cls_35', 4, 7, 'IC3'); set('cls_35', 4, 8, 'IC3');

  set('cls_35', 5, 1, 'Toán', gvcn('cls_35')); set('cls_35', 5, 2, 'TV', gvcn('cls_35')); set('cls_35', 5, 3, 'HĐTN(CĐ)', gvcn('cls_35'));
  set('cls_35', 5, 4, 'NT(MT)', gvcn('cls_35')); set('cls_35', 5, 5, 'TA', 't_ta_tam'); set('cls_35', 5, 6, 'TA', 't_ta_tam'); set('cls_35', 5, 7, 'Toán TD'); set('cls_35', 5, 8, 'KNS');

  set('cls_35', 6, 1, 'Toán', gvcn('cls_35')); set('cls_35', 6, 2, 'TV', gvcn('cls_35')); set('cls_35', 6, 3, 'TNXH', gvcn('cls_35'));
  set('cls_35', 6, 4, 'GDTC', 't_gdtc_phong'); set('cls_35', 6, 5, 'TA', 't_ta_tam'); set('cls_35', 6, 6, 'TA', 't_ta_tam');

  // 3.6 (GDTC GVCN, ÂN GVCN; TH Thầy Thái T5 T3; TA Cô Trang T3 T5-6, T5 T4-5)
  set('cls_36', 2, 2, 'Toán', gvcn('cls_36')); set('cls_36', 2, 3, 'TV', gvcn('cls_36')); set('cls_36', 2, 4, 'TV', gvcn('cls_36'));
  set('cls_36', 2, 5, 'TA(BN)'); set('cls_36', 2, 6, 'TA(BN)'); set('cls_36', 2, 7, 'IC3'); set('cls_36', 2, 8, 'IC3');

  set('cls_36', 3, 1, 'GDTC', gvcn('cls_36')); set('cls_36', 3, 2, 'Toán', gvcn('cls_36')); set('cls_36', 3, 3, 'TV', gvcn('cls_36'));
  set('cls_36', 3, 4, 'NT(ÂN)', gvcn('cls_36')); set('cls_36', 3, 5, 'TA', 't_ta_trang'); set('cls_36', 3, 6, 'TA', 't_ta_trang'); set('cls_36', 3, 7, 'STEM');

  set('cls_36', 4, 1, 'Toán', gvcn('cls_36')); set('cls_36', 4, 2, 'CN', gvcn('cls_36')); set('cls_36', 4, 3, 'TV', gvcn('cls_36'));
  set('cls_36', 4, 4, 'TV', gvcn('cls_36')); set('cls_36', 4, 5, 'TA(T-K)'); set('cls_36', 4, 6, 'TA(T-K)'); set('cls_36', 4, 7, 'TNXH', gvcn('cls_36'));

  set('cls_36', 5, 1, 'GDTC', gvcn('cls_36')); set('cls_36', 5, 2, 'Toán', gvcn('cls_36')); set('cls_36', 5, 3, 'TH', 't_th_thai');
  set('cls_36', 5, 4, 'TA', 't_ta_trang'); set('cls_36', 5, 5, 'TA', 't_ta_trang'); set('cls_36', 5, 6, 'ĐĐ', gvcn('cls_36')); set('cls_36', 5, 7, 'TNXH', gvcn('cls_36')); set('cls_36', 5, 8, 'KNS');

  set('cls_36', 6, 1, 'NT(MT)', gvcn('cls_36')); set('cls_36', 6, 2, 'Toán', gvcn('cls_36')); set('cls_36', 6, 3, 'TV', gvcn('cls_36'));
  set('cls_36', 6, 4, 'HĐTN(CĐ)', gvcn('cls_36')); set('cls_36', 6, 5, 'Toán TD'); set('cls_36', 6, 6, 'STEM');

  // =========================================================================
  // SCHEDULE FOR KHỐI 4 (4.1 - 4.6)
  // Thầy Phong GDTC (4.1-4.4: 8 tiết); 4.5, 4.6 tự dạy.
  // Cô Châu ÂN (4.1-4.4: 4 tiết); 4.5, 4.6 tự dạy.
  // Thầy Thái TH (4.1-4.6: 6 tiết).
  // TA Cô Phượng phụ trách toàn bộ khối 4 (24 tiết = 6 lớp x 4 tiết).
  // =========================================================================

  // 4.1 (GDTC Thầy Phong T3 T3, T5 T1; ÂN Cô Châu T3 T1; TH Thầy Thái T4 T3; TA Cô Phượng T2 T3-4, T6 T3-4)
  set('cls_41', 2, 2, 'Toán', gvcn('cls_41')); set('cls_41', 2, 3, 'TA', 't_ta_phuong'); set('cls_41', 2, 4, 'TA', 't_ta_phuong');
  set('cls_41', 2, 5, 'TV', gvcn('cls_41')); set('cls_41', 2, 6, 'TV', gvcn('cls_41')); set('cls_41', 2, 7, 'IC3'); set('cls_41', 2, 8, 'IC3');

  set('cls_41', 3, 1, 'NT(ÂN)', 't_an_chau'); set('cls_41', 3, 2, 'Toán', gvcn('cls_41')); set('cls_41', 3, 3, 'GDTC', 't_gdtc_phong');
  set('cls_41', 3, 4, 'TV', gvcn('cls_41')); set('cls_41', 3, 5, 'TA(BN)'); set('cls_41', 3, 6, 'TA(BN)'); set('cls_41', 3, 7, 'STEM');

  set('cls_41', 4, 1, 'Toán', gvcn('cls_41')); set('cls_41', 4, 2, 'ĐĐ', gvcn('cls_41')); set('cls_41', 4, 3, 'TH', 't_th_thai');
  set('cls_41', 4, 4, 'TV', gvcn('cls_41')); set('cls_41', 4, 5, 'KH', gvcn('cls_41')); set('cls_41', 4, 6, 'LSĐL', gvcn('cls_41')); set('cls_41', 4, 7, 'TV', gvcn('cls_41'));

  set('cls_41', 5, 1, 'GDTC', 't_gdtc_phong'); set('cls_41', 5, 2, 'Toán', gvcn('cls_41')); set('cls_41', 5, 3, 'TV', gvcn('cls_41'));
  set('cls_41', 5, 4, 'CN', gvcn('cls_41')); set('cls_41', 5, 5, 'TA(T-K)'); set('cls_41', 5, 6, 'TA(T-K)'); set('cls_41', 5, 7, 'Toán TD'); set('cls_41', 5, 8, 'KNS');

  set('cls_41', 6, 1, 'Toán', gvcn('cls_41')); set('cls_41', 6, 2, 'NT(MT)', gvcn('cls_41')); set('cls_41', 6, 3, 'TA', 't_ta_phuong');
  set('cls_41', 6, 4, 'TA', 't_ta_phuong'); set('cls_41', 6, 5, 'KH', gvcn('cls_41')); set('cls_41', 6, 6, 'LSĐL', gvcn('cls_41'));

  // 4.2 (GDTC Thầy Phong T3 T4, T5 T2; ÂN Cô Châu T2 T5; TH Thầy Thái T4 T5; TA Cô Phượng T2 T6-7 -> T2 T5-6, T6 T1-2)
  set('cls_42', 2, 2, 'Toán', gvcn('cls_42')); set('cls_42', 2, 3, 'TV', gvcn('cls_42')); set('cls_42', 2, 4, 'TV', gvcn('cls_42'));
  set('cls_42', 2, 5, 'NT(ÂN)', 't_an_chau'); set('cls_42', 2, 6, 'ĐĐ', gvcn('cls_42')); set('cls_42', 2, 7, 'STEM');

  set('cls_42', 3, 1, 'Toán', gvcn('cls_42')); set('cls_42', 3, 2, 'TV', gvcn('cls_42')); set('cls_42', 3, 3, 'TV', gvcn('cls_42'));
  set('cls_42', 3, 4, 'GDTC', 't_gdtc_phong'); set('cls_42', 3, 5, 'TA(T-K)'); set('cls_42', 3, 6, 'TA(T-K)'); set('cls_42', 3, 7, 'HĐTN(CĐ)', gvcn('cls_42'));

  set('cls_42', 4, 1, 'TV', gvcn('cls_42')); set('cls_42', 4, 2, 'TV', gvcn('cls_42')); set('cls_42', 4, 3, 'Toán', gvcn('cls_42'));
  set('cls_42', 4, 4, 'CN', gvcn('cls_42')); set('cls_42', 4, 5, 'TH', 't_th_thai'); set('cls_42', 4, 6, 'TA(BN)'); set('cls_42', 4, 7, 'TA(BN)');

  set('cls_42', 5, 1, 'Toán', gvcn('cls_42')); set('cls_42', 5, 2, 'GDTC', 't_gdtc_phong'); set('cls_42', 5, 3, 'TV', gvcn('cls_42'));
  set('cls_42', 5, 4, 'NT(MT)', gvcn('cls_42')); set('cls_42', 5, 5, 'KH', gvcn('cls_42')); set('cls_42', 5, 6, 'LSĐL', gvcn('cls_42')); set('cls_42', 5, 7, 'IC3'); set('cls_42', 5, 8, 'IC3');

  set('cls_42', 6, 1, 'TA', 't_ta_phuong'); set('cls_42', 6, 2, 'TA', 't_ta_phuong'); set('cls_42', 6, 3, 'Toán', gvcn('cls_42'));
  set('cls_42', 6, 4, 'Toán TD'); set('cls_42', 6, 5, 'KH', gvcn('cls_42')); set('cls_42', 6, 6, 'LSĐL', gvcn('cls_42')); set('cls_42', 6, 8, 'KNS');

  // 4.3 (GDTC Thầy Phong T4 T2, T6 T3; ÂN Cô Châu T4 T3; TH Thầy Thái T5 T4; TA Cô Phượng T3 T1-2, T6 T5-6)
  set('cls_43', 2, 2, 'TV', gvcn('cls_43')); set('cls_43', 2, 3, 'TV', gvcn('cls_43')); set('cls_43', 2, 4, 'Toán', gvcn('cls_43'));
  set('cls_43', 2, 5, 'TA(BN)'); set('cls_43', 2, 6, 'TA(BN)'); set('cls_43', 2, 7, 'HĐTN(CĐ)', gvcn('cls_43'));

  set('cls_43', 3, 1, 'TA', 't_ta_phuong'); set('cls_43', 3, 2, 'TA', 't_ta_phuong'); set('cls_43', 3, 3, 'Toán', gvcn('cls_43'));
  set('cls_43', 3, 4, 'TV', gvcn('cls_43')); set('cls_43', 3, 5, 'KH', gvcn('cls_43')); set('cls_43', 3, 6, 'LSĐL', gvcn('cls_43')); set('cls_43', 3, 7, 'IC3'); set('cls_43', 3, 8, 'IC3');

  set('cls_43', 4, 1, 'Toán', gvcn('cls_43')); set('cls_43', 4, 2, 'GDTC', 't_gdtc_phong'); set('cls_43', 4, 3, 'NT(ÂN)', 't_an_chau');
  set('cls_43', 4, 4, 'ĐĐ', gvcn('cls_43')); set('cls_43', 4, 5, 'TV', gvcn('cls_43')); set('cls_43', 4, 6, 'TV', gvcn('cls_43')); set('cls_43', 4, 7, 'STEM');

  set('cls_43', 5, 1, 'Toán', gvcn('cls_43')); set('cls_43', 5, 2, 'NT(MT)', gvcn('cls_43')); set('cls_43', 5, 3, 'TV', gvcn('cls_43'));
  set('cls_43', 5, 4, 'TH', 't_th_thai'); set('cls_43', 5, 5, 'TA(T-K)'); set('cls_43', 5, 6, 'TA(T-K)'); set('cls_43', 5, 7, 'Toán TD'); set('cls_43', 5, 8, 'KNS');

  set('cls_43', 6, 1, 'Toán', gvcn('cls_43')); set('cls_43', 6, 2, 'CN', gvcn('cls_43')); set('cls_43', 6, 3, 'GDTC', 't_gdtc_phong');
  set('cls_43', 6, 4, 'TV', gvcn('cls_43')); set('cls_43', 6, 5, 'TA', 't_ta_phuong'); set('cls_43', 6, 6, 'TA', 't_ta_phuong'); set('cls_43', 6, 8, 'KH', gvcn('cls_43'));

  // 4.4 (GDTC Thầy Phong T3 T5, T6 T6; ÂN Cô Châu T5 T1; TH Thầy Thái T6 T1; TA Cô Phượng T3 T3-4, T5 T1-2 -> T5 T3-4)
  set('cls_44', 2, 2, 'Toán', gvcn('cls_44')); set('cls_44', 2, 3, 'TV', gvcn('cls_44')); set('cls_44', 2, 4, 'TV', gvcn('cls_44'));
  set('cls_44', 2, 5, 'TA(BN)'); set('cls_44', 2, 6, 'TA(BN)'); set('cls_44', 2, 7, 'IC3'); set('cls_44', 2, 8, 'IC3');

  set('cls_44', 3, 1, 'Toán', gvcn('cls_44')); set('cls_44', 3, 2, 'TV', gvcn('cls_44')); set('cls_44', 3, 3, 'TA', 't_ta_phuong');
  set('cls_44', 3, 4, 'TA', 't_ta_phuong'); set('cls_44', 3, 5, 'GDTC', 't_gdtc_phong'); set('cls_44', 3, 6, 'HĐTN(CĐ)', gvcn('cls_44')); set('cls_44', 3, 7, 'STEM');

  set('cls_44', 4, 1, 'Toán', gvcn('cls_44')); set('cls_44', 4, 2, 'CN', gvcn('cls_44')); set('cls_44', 4, 3, 'TV', gvcn('cls_44'));
  set('cls_44', 4, 4, 'TV', gvcn('cls_44')); set('cls_44', 4, 5, 'TA(T-K)'); set('cls_44', 4, 6, 'TA(T-K)'); set('cls_44', 4, 7, 'ĐĐ', gvcn('cls_44'));

  set('cls_44', 5, 1, 'NT(ÂN)', 't_an_chau'); set('cls_44', 5, 2, 'Toán', gvcn('cls_44')); set('cls_44', 5, 3, 'TA', 't_ta_phuong');
  set('cls_44', 5, 4, 'TA', 't_ta_phuong'); set('cls_44', 5, 5, 'Toán TD'); set('cls_44', 5, 6, 'KNS'); set('cls_44', 5, 7, 'KH', gvcn('cls_44')); set('cls_44', 5, 8, 'LSĐL', gvcn('cls_44'));

  set('cls_44', 6, 1, 'TH', 't_th_thai'); set('cls_44', 6, 2, 'Toán', gvcn('cls_44')); set('cls_44', 6, 3, 'TV', gvcn('cls_44'));
  set('cls_44', 6, 4, 'NT(MT)', gvcn('cls_44')); set('cls_44', 6, 5, 'KH', gvcn('cls_44')); set('cls_44', 6, 6, 'GDTC', 't_gdtc_phong'); set('cls_44', 6, 8, 'LSĐL', gvcn('cls_44'));

  // 4.5 (GDTC GVCN, ÂN GVCN; TH Thầy Thái T2 T4; TA Cô Phượng T3 T5-6, T4 T1-2)
  set('cls_45', 2, 2, 'TV', gvcn('cls_45')); set('cls_45', 2, 3, 'TV', gvcn('cls_45')); set('cls_45', 2, 4, 'TH', 't_th_thai');
  set('cls_45', 2, 5, 'Toán', gvcn('cls_45')); set('cls_45', 2, 6, 'ĐĐ', gvcn('cls_45')); set('cls_45', 2, 7, 'STEM');

  set('cls_45', 3, 1, 'GDTC', gvcn('cls_45')); set('cls_45', 3, 2, 'Toán', gvcn('cls_45')); set('cls_45', 3, 3, 'NT(ÂN)', gvcn('cls_45'));
  set('cls_45', 3, 4, 'HĐTN(CĐ)', gvcn('cls_45')); set('cls_45', 3, 5, 'TA', 't_ta_phuong'); set('cls_45', 3, 6, 'TA', 't_ta_phuong'); set('cls_45', 3, 7, 'TA(BN)'); set('cls_45', 3, 8, 'TA(BN)');

  set('cls_45', 4, 1, 'TA', 't_ta_phuong'); set('cls_45', 4, 2, 'TA', 't_ta_phuong'); set('cls_45', 4, 3, 'TV', gvcn('cls_45'));
  set('cls_45', 4, 4, 'TV', gvcn('cls_45')); set('cls_45', 4, 5, 'KH', gvcn('cls_45')); set('cls_45', 4, 6, 'LSĐL', gvcn('cls_45')); set('cls_45', 4, 7, 'IC3'); set('cls_45', 4, 8, 'IC3');

  set('cls_45', 5, 1, 'GDTC', gvcn('cls_45')); set('cls_45', 5, 2, 'Toán', gvcn('cls_45')); set('cls_45', 5, 3, 'TV', gvcn('cls_45'));
  set('cls_45', 5, 4, 'CN', gvcn('cls_45')); set('cls_45', 5, 5, 'TA(T-K)'); set('cls_45', 5, 6, 'TA(T-K)'); set('cls_45', 5, 7, 'Toán TD'); set('cls_45', 5, 8, 'KNS');

  set('cls_45', 6, 1, 'Toán', gvcn('cls_45')); set('cls_45', 6, 2, 'NT(MT)', gvcn('cls_45')); set('cls_45', 6, 3, 'TV', gvcn('cls_45'));
  set('cls_45', 6, 4, 'Toán', gvcn('cls_45')); set('cls_45', 6, 5, 'KH', gvcn('cls_45')); set('cls_45', 6, 6, 'LSĐL', gvcn('cls_45'));

  // 4.6 (GDTC GVCN, ÂN GVCN; TH Thầy Thái T2 T2; TA Cô Phượng T4 T5-6, T5 T5-6)
  set('cls_46', 2, 2, 'TH', 't_th_thai'); set('cls_46', 2, 3, 'TV', gvcn('cls_46')); set('cls_46', 2, 4, 'TV', gvcn('cls_46'));
  set('cls_46', 2, 5, 'Toán', gvcn('cls_46')); set('cls_46', 2, 6, 'NT(ÂN)', gvcn('cls_46')); set('cls_46', 2, 7, 'IC3'); set('cls_46', 2, 8, 'IC3');

  set('cls_46', 3, 1, 'GDTC', gvcn('cls_46')); set('cls_46', 3, 2, 'Toán', gvcn('cls_46')); set('cls_46', 3, 3, 'TV', gvcn('cls_46'));
  set('cls_46', 3, 4, 'CN', gvcn('cls_46')); set('cls_46', 3, 5, 'KH', gvcn('cls_46')); set('cls_46', 3, 6, 'LSĐL', gvcn('cls_46')); set('cls_46', 3, 7, 'TA(BN)'); set('cls_46', 3, 8, 'TA(BN)');

  set('cls_46', 4, 1, 'Toán', gvcn('cls_46')); set('cls_46', 4, 2, 'ĐĐ', gvcn('cls_46')); set('cls_46', 4, 3, 'TV', gvcn('cls_46'));
  set('cls_46', 4, 4, 'TV', gvcn('cls_46')); set('cls_46', 4, 5, 'TA', 't_ta_phuong'); set('cls_46', 4, 6, 'TA', 't_ta_phuong'); set('cls_46', 4, 7, 'STEM');

  set('cls_46', 5, 1, 'GDTC', gvcn('cls_46')); set('cls_46', 5, 2, 'Toán', gvcn('cls_46')); set('cls_46', 5, 3, 'TV', gvcn('cls_46'));
  set('cls_46', 5, 4, 'Toán TD'); set('cls_46', 5, 5, 'TA', 't_ta_phuong'); set('cls_46', 5, 6, 'TA', 't_ta_phuong'); set('cls_46', 5, 7, 'TA(T-K)'); set('cls_46', 5, 8, 'TA(T-K)');

  set('cls_46', 6, 1, 'NT(MT)', gvcn('cls_46')); set('cls_46', 6, 2, 'Toán', gvcn('cls_46')); set('cls_46', 6, 3, 'TV', gvcn('cls_46'));
  set('cls_46', 6, 4, 'HĐTN(CĐ)', gvcn('cls_46')); set('cls_46', 6, 5, 'KH', gvcn('cls_46')); set('cls_46', 6, 6, 'LSĐL', gvcn('cls_46')); set('cls_46', 6, 8, 'KNS');

  // =========================================================================
  // SCHEDULE FOR KHỐI 5 (5.1 - 5.5)
  // Thầy Phong GDTC (5.1-5.4: 8 tiết); 5.5 tự dạy.
  // Cô Châu ÂN (5.1-5.4: 4 tiết); 5.5 tự dạy.
  // Thầy Thái TH (5.1-5.5: 5 tiết).
  // TA Cô Trang phụ trách 5.1-5.5 (20 tiết = 5 lớp x 4 tiết).
  // =========================================================================

  // 5.1 (GDTC Thầy Phong T3 T6, T5 T3; ÂN Cô Châu T2 T6; TH Thầy Thái T4 T1; TA Cô Trang T2 T2-3, T6 T1-2)
  set('cls_51', 2, 2, 'TA', 't_ta_trang'); set('cls_51', 2, 3, 'TA', 't_ta_trang'); set('cls_51', 2, 4, 'Toán', gvcn('cls_51'));
  set('cls_51', 2, 5, 'TV', gvcn('cls_51')); set('cls_51', 2, 6, 'NT(ÂN)', 't_an_chau'); set('cls_51', 2, 7, 'STEM');

  set('cls_51', 3, 1, 'Toán', gvcn('cls_51')); set('cls_51', 3, 2, 'TV', gvcn('cls_51')); set('cls_51', 3, 3, 'ĐĐ', gvcn('cls_51'));
  set('cls_51', 3, 4, 'HĐTN(CĐ)', gvcn('cls_51')); set('cls_51', 3, 5, 'TA(BN)'); set('cls_51', 3, 6, 'GDTC', 't_gdtc_phong'); set('cls_51', 3, 7, 'TA(BN)');

  set('cls_51', 4, 1, 'TH', 't_th_thai'); set('cls_51', 4, 2, 'Toán', gvcn('cls_51')); set('cls_51', 4, 3, 'TV', gvcn('cls_51'));
  set('cls_51', 4, 4, 'TV', gvcn('cls_51')); set('cls_51', 4, 5, 'KH', gvcn('cls_51')); set('cls_51', 4, 6, 'LSĐL', gvcn('cls_51')); set('cls_51', 4, 7, 'IC3'); set('cls_51', 4, 8, 'IC3');

  set('cls_51', 5, 1, 'Toán', gvcn('cls_51')); set('cls_51', 5, 2, 'TV', gvcn('cls_51')); set('cls_51', 5, 3, 'GDTC', 't_gdtc_phong');
  set('cls_51', 5, 4, 'CN', gvcn('cls_51')); set('cls_51', 5, 5, 'TA(T-K)'); set('cls_51', 5, 6, 'TA(T-K)'); set('cls_51', 5, 7, 'Toán TD'); set('cls_51', 5, 8, 'KNS');

  set('cls_51', 6, 1, 'TA', 't_ta_trang'); set('cls_51', 6, 2, 'TA', 't_ta_trang'); set('cls_51', 6, 3, 'Toán', gvcn('cls_51'));
  set('cls_51', 6, 4, 'NT(MT)', gvcn('cls_51')); set('cls_51', 6, 5, 'KH', gvcn('cls_51')); set('cls_51', 6, 6, 'LSĐL', gvcn('cls_51'));

  // 5.2 (GDTC Thầy Phong T3 T7, T5 T4; ÂN Cô Châu T5 T5; TH Thầy Thái T4 T4; TA Cô Trang T2 T4-5, T6 T3-4)
  set('cls_52', 2, 2, 'Toán', gvcn('cls_52')); set('cls_52', 2, 3, 'TV', gvcn('cls_52')); set('cls_52', 2, 4, 'TA', 't_ta_trang');
  set('cls_52', 2, 5, 'TA', 't_ta_trang'); set('cls_52', 2, 6, 'TV', gvcn('cls_52')); set('cls_52', 2, 7, 'IC3'); set('cls_52', 2, 8, 'IC3');

  set('cls_52', 3, 1, 'Toán', gvcn('cls_52')); set('cls_52', 3, 2, 'TV', gvcn('cls_52')); set('cls_52', 3, 3, 'ĐĐ', gvcn('cls_52'));
  set('cls_52', 3, 4, 'HĐTN(CĐ)', gvcn('cls_52')); set('cls_52', 3, 5, 'TA(BN)'); set('cls_52', 3, 6, 'TA(BN)'); set('cls_52', 3, 7, 'GDTC', 't_gdtc_phong');

  set('cls_52', 4, 1, 'TV', gvcn('cls_52')); set('cls_52', 4, 2, 'TV', gvcn('cls_52')); set('cls_52', 4, 3, 'Toán', gvcn('cls_52'));
  set('cls_52', 4, 4, 'TH', 't_th_thai'); set('cls_52', 4, 5, 'TA(T-K)'); set('cls_52', 4, 6, 'TA(T-K)'); set('cls_52', 4, 7, 'STEM');

  set('cls_52', 5, 1, 'Toán', gvcn('cls_52')); set('cls_52', 5, 2, 'TV', gvcn('cls_52')); set('cls_52', 5, 3, 'CN', gvcn('cls_52'));
  set('cls_52', 5, 4, 'GDTC', 't_gdtc_phong'); set('cls_52', 5, 5, 'NT(ÂN)', 't_an_chau'); set('cls_52', 5, 6, 'NT(MT)', gvcn('cls_52')); set('cls_52', 5, 7, 'Toán TD'); set('cls_52', 5, 8, 'KNS');

  set('cls_52', 6, 1, 'Toán', gvcn('cls_52')); set('cls_52', 6, 2, 'TV', gvcn('cls_52')); set('cls_52', 6, 3, 'TA', 't_ta_trang');
  set('cls_52', 6, 4, 'TA', 't_ta_trang'); set('cls_52', 6, 5, 'KH', gvcn('cls_52')); set('cls_52', 6, 6, 'LSĐL', gvcn('cls_52')); set('cls_52', 6, 8, 'KH', gvcn('cls_52'));

  // 5.3 (GDTC Thầy Phong T2 T3, T4 T4; ÂN Cô Châu T5 T7; TH Thầy Thái T5 T5; TA Cô Trang T3 T1-2, T6 T5-6)
  set('cls_53', 2, 2, 'TV', gvcn('cls_53')); set('cls_53', 2, 3, 'GDTC', 't_gdtc_phong'); set('cls_53', 2, 4, 'Toán', gvcn('cls_53'));
  set('cls_53', 2, 5, 'TA(BN)'); set('cls_53', 2, 6, 'TA(BN)'); set('cls_53', 2, 7, 'HĐTN(CĐ)', gvcn('cls_53'));

  set('cls_53', 3, 1, 'TA', 't_ta_trang'); set('cls_53', 3, 2, 'TA', 't_ta_trang'); set('cls_53', 3, 3, 'Toán', gvcn('cls_53'));
  set('cls_53', 3, 4, 'TV', gvcn('cls_53')); set('cls_53', 3, 5, 'KH', gvcn('cls_53')); set('cls_53', 3, 6, 'LSĐL', gvcn('cls_53')); set('cls_53', 3, 7, 'IC3'); set('cls_53', 3, 8, 'IC3');

  set('cls_53', 4, 1, 'Toán', gvcn('cls_53')); set('cls_53', 4, 2, 'ĐĐ', gvcn('cls_53')); set('cls_53', 4, 3, 'TV', gvcn('cls_53'));
  set('cls_53', 4, 4, 'GDTC', 't_gdtc_phong'); set('cls_53', 4, 5, 'TA(T-K)'); set('cls_53', 4, 6, 'TA(T-K)'); set('cls_53', 4, 7, 'TV', gvcn('cls_53'));

  set('cls_53', 5, 1, 'Toán', gvcn('cls_53')); set('cls_53', 5, 2, 'TV', gvcn('cls_53')); set('cls_53', 5, 3, 'CN', gvcn('cls_53'));
  set('cls_53', 5, 4, 'NT(MT)', gvcn('cls_53')); set('cls_53', 5, 5, 'TH', 't_th_thai'); set('cls_53', 5, 6, 'Toán TD'); set('cls_53', 5, 7, 'NT(ÂN)', 't_an_chau'); set('cls_53', 5, 8, 'KNS');

  set('cls_53', 6, 1, 'Toán', gvcn('cls_53')); set('cls_53', 6, 2, 'TV', gvcn('cls_53')); set('cls_53', 6, 3, 'KH', gvcn('cls_53'));
  set('cls_53', 6, 4, 'LSĐL', gvcn('cls_53')); set('cls_53', 6, 5, 'TA', 't_ta_trang'); set('cls_53', 6, 6, 'TA', 't_ta_trang'); set('cls_53', 6, 8, 'STEM');

  // 5.4 (GDTC Thầy Phong T4 T5, T6 T7; ÂN Cô Châu T6 T1; TH Thầy Thái T4 T6; TA Cô Trang T3 T3-4, T4 T1-2)
  set('cls_54', 2, 2, 'Toán', gvcn('cls_54')); set('cls_54', 2, 3, 'TV', gvcn('cls_54')); set('cls_54', 2, 4, 'TV', gvcn('cls_54'));
  set('cls_54', 2, 5, 'HĐTN(CĐ)', gvcn('cls_54')); set('cls_54', 2, 6, 'ĐĐ', gvcn('cls_54')); set('cls_54', 2, 7, 'IC3'); set('cls_54', 2, 8, 'IC3');

  set('cls_54', 3, 1, 'Toán', gvcn('cls_54')); set('cls_54', 3, 2, 'TV', gvcn('cls_54')); set('cls_54', 3, 3, 'TA', 't_ta_trang');
  set('cls_54', 3, 4, 'TA', 't_ta_trang'); set('cls_54', 3, 5, 'STEM'); set('cls_54', 3, 6, 'TA(BN)'); set('cls_54', 3, 7, 'TA(BN)');

  set('cls_54', 4, 1, 'TA', 't_ta_trang'); set('cls_54', 4, 2, 'TA', 't_ta_trang'); set('cls_54', 4, 3, 'Toán', gvcn('cls_54'));
  set('cls_54', 4, 4, 'TV', gvcn('cls_54')); set('cls_54', 4, 5, 'GDTC', 't_gdtc_phong'); set('cls_54', 4, 6, 'TH', 't_th_thai'); set('cls_54', 4, 7, 'TV', gvcn('cls_54'));

  set('cls_54', 5, 1, 'Toán', gvcn('cls_54')); set('cls_54', 5, 2, 'NT(MT)', gvcn('cls_54')); set('cls_54', 5, 3, 'TV', gvcn('cls_54'));
  set('cls_54', 5, 4, 'CN', gvcn('cls_54')); set('cls_54', 5, 5, 'Toán TD'); set('cls_54', 5, 6, 'KNS'); set('cls_54', 5, 7, 'KH', gvcn('cls_54')); set('cls_54', 5, 8, 'LSĐL', gvcn('cls_54'));

  set('cls_54', 6, 1, 'NT(ÂN)', 't_an_chau'); set('cls_54', 6, 2, 'Toán', gvcn('cls_54')); set('cls_54', 6, 3, 'TV', gvcn('cls_54'));
  set('cls_54', 6, 4, 'TA(T-K)'); set('cls_54', 6, 5, 'TA(T-K)'); set('cls_54', 6, 6, 'KH', gvcn('cls_54')); set('cls_54', 6, 7, 'GDTC', 't_gdtc_phong'); set('cls_54', 6, 8, 'LSĐL', gvcn('cls_54'));

  // 5.5 (GDTC GVCN, ÂN GVCN; TH Thầy Thái T3 T3; TA Cô Trang T4 T3-4, T5 T1-2)
  set('cls_55', 2, 2, 'TV', gvcn('cls_55')); set('cls_55', 2, 3, 'TV', gvcn('cls_55')); set('cls_55', 2, 4, 'Toán', gvcn('cls_55'));
  set('cls_55', 2, 5, 'NT(ÂN)', gvcn('cls_55')); set('cls_55', 2, 6, 'ĐĐ', gvcn('cls_55')); set('cls_55', 2, 7, 'IC3'); set('cls_55', 2, 8, 'IC3');

  set('cls_55', 3, 1, 'GDTC', gvcn('cls_55')); set('cls_55', 3, 2, 'Toán', gvcn('cls_55')); set('cls_55', 3, 3, 'TH', 't_th_thai');
  set('cls_55', 3, 4, 'TV', gvcn('cls_55')); set('cls_55', 3, 5, 'KH', gvcn('cls_55')); set('cls_55', 3, 6, 'LSĐL', gvcn('cls_55')); set('cls_55', 3, 7, 'TA(BN)'); set('cls_55', 3, 8, 'TA(BN)');

  set('cls_55', 4, 1, 'Toán', gvcn('cls_55')); set('cls_55', 4, 2, 'TV', gvcn('cls_55')); set('cls_55', 4, 3, 'TA', 't_ta_trang');
  set('cls_55', 4, 4, 'TA', 't_ta_trang'); set('cls_55', 4, 5, 'TV', gvcn('cls_55')); set('cls_55', 4, 6, 'HĐTN(CĐ)', gvcn('cls_55')); set('cls_55', 4, 7, 'STEM');

  set('cls_55', 5, 1, 'TA', 't_ta_trang'); set('cls_55', 5, 2, 'TA', 't_ta_trang'); set('cls_55', 5, 3, 'Toán', gvcn('cls_55'));
  set('cls_55', 5, 4, 'CN', gvcn('cls_55')); set('cls_55', 5, 5, 'TA(T-K)'); set('cls_55', 5, 6, 'TA(T-K)'); set('cls_55', 5, 7, 'Toán TD'); set('cls_55', 5, 8, 'KNS');

  set('cls_55', 6, 1, 'NT(MT)', gvcn('cls_55')); set('cls_55', 6, 2, 'GDTC', gvcn('cls_55')); set('cls_55', 6, 3, 'Toán', gvcn('cls_55'));
  set('cls_55', 6, 4, 'TV', gvcn('cls_55')); set('cls_55', 6, 5, 'KH', gvcn('cls_55')); set('cls_55', 6, 6, 'LSĐL', gvcn('cls_55'));

  // Convert TimetableGrid to flat schedule slots
  const schedule: ScheduleSlot[] = [];
  for (const c of initialClasses) {
    for (let d = 2; d <= 6; d++) {
      const maxP = (c.grade <= 2) ? 7 : 8;
      for (let p = 1; p <= maxP; p++) {
        const cell = grid[c.id]?.[d]?.[p];
        if (cell && cell.s) {
          schedule.push({
            id: `slot_${c.id}_d${d}_p${p}`,
            classId: c.id,
            day: d,
            period: p,
            subjectId: cell.s,
            teacherId: cell.t,
          });
        }
      }
    }
  }

  // =========================================================================
  // BƯỚC 2: PHÂN BỔ GIÁO VIÊN TRUNG TÂM (POOL TEACHERS) KHÔNG TRÙNG GIỜ
  // =========================================================================
  interface Session {
    classId: string;
    grade: number;
    subjectId: string;
    day: number;
    periods: number[];
    assignedTeacherId?: string;
  }

  const sessionMap: { [key: string]: Session } = {};
  for (const s of schedule) {
    const isPoolSubject = ['sub_cds', 'sub_kns', 'sub_toantd', 'sub_stem', 'sub_tabn', 'sub_ic3', 'sub_tatk'].includes(s.subjectId);
    if (isPoolSubject && !s.teacherId) {
      const cls = initialClasses.find((c) => c.id === s.classId)!;
      const key = `${s.classId}_${s.subjectId}_${s.day}`;
      if (!sessionMap[key]) {
        sessionMap[key] = {
          classId: s.classId,
          grade: cls.grade,
          subjectId: s.subjectId,
          day: s.day,
          periods: [s.period],
        };
      } else {
        sessionMap[key].periods.push(s.period);
      }
    }
  }

  const poolSessions = Object.values(sessionMap);

  const pools: { [subId: string]: string[] } = {
    'sub_cds': ['t_cds_1', 't_cds_2'],
    'sub_kns': ['t_kns_1', 't_kns_2', 't_kns_3'],
    'sub_toantd': ['t_toantuduy_1', 't_toantuduy_2', 't_toantuduy_3'],
    'sub_stem': ['t_stem_1', 't_stem_2', 't_stem_3'],
    'sub_tabn': ['t_tabn_1', 't_tabn_2', 't_tabn_3'],
    'sub_ic3': ['t_ic3_1', 't_ic3_2'],
    'sub_tatk': ['t_tatk_1', 't_tatk_2', 't_tatk_3'],
  };

  const teacherBusy: { [tId: string]: Set<string> } = {};
  const teacherLoad: { [tId: string]: number } = {};

  for (const t of initialTeachers) {
    teacherBusy[t.id] = new Set();
    teacherLoad[t.id] = 0;
  }
  teacherBusy['t_tatk_avs_1'] = new Set();
  teacherLoad['t_tatk_avs_1'] = 0;

  // Mark fixed teachers busy
  for (const s of schedule) {
    if (s.teacherId) {
      if (s.teacherId === 't_tpt_nhi' && s.day === 2 && s.period === 1) continue;
      teacherBusy[s.teacherId].add(`${s.day}_${s.period}`);
      teacherLoad[s.teacherId] = (teacherLoad[s.teacherId] || 0) + 1;
    }
  }

  // Sort pool sessions by priority (IC3, TA(BN), TA(T-K) first, then 1-period subjects)
  poolSessions.sort((a, b) => {
    if (b.periods.length !== a.periods.length) return b.periods.length - a.periods.length;
    return a.subjectId.localeCompare(b.subjectId);
  });

  function assignPool(idx: number): boolean {
    if (idx === poolSessions.length) return true;
    const sess = poolSessions[idx];
    const pool = pools[sess.subjectId];
    if (!pool) return false;

    // Sort candidate teachers by current load to distribute evenly
    const candidates = [...pool].sort((t1, t2) => (teacherLoad[t1] || 0) - (teacherLoad[t2] || 0));

    for (const tId of candidates) {
      let isFree = true;
      for (const p of sess.periods) {
        if (teacherBusy[tId]?.has(`${sess.day}_${p}`)) {
          isFree = false;
          break;
        }
      }
      if (!isFree) continue;

      // Assign
      sess.assignedTeacherId = tId;
      for (const p of sess.periods) {
        teacherBusy[tId].add(`${sess.day}_${p}`);
        teacherLoad[tId] = (teacherLoad[tId] || 0) + 1;
      }

      if (assignPool(idx + 1)) return true;

      // Backtrack
      sess.assignedTeacherId = undefined;
      for (const p of sess.periods) {
        teacherBusy[tId].delete(`${sess.day}_${p}`);
        teacherLoad[tId]--;
      }
    }

    return false;
  }

  const success = assignPool(0);
  if (!success) {
    console.error('Failed to assign all pool teachers!');
  } else {
    // Write back assigned teachers into schedule slots
    for (const sess of poolSessions) {
      for (const s of schedule) {
        if (s.classId === sess.classId && s.subjectId === sess.subjectId && s.day === sess.day && sess.periods.includes(s.period)) {
          s.teacherId = sess.assignedTeacherId;
        }
      }
    }
  }

  // Calculate teacher counts
  const teacherCounts: { [id: string]: number } = {};
  for (const s of schedule) {
    if (s.teacherId) {
      teacherCounts[s.teacherId] = (teacherCounts[s.teacherId] || 0) + 1;
    }
  }

  // Check conflicts
  const teacherSlots: { [tId: string]: { [dp: string]: string[] } } = {};
  for (const slot of schedule) {
    if (!slot.teacherId) continue;
    if (slot.teacherId === 't_tpt_nhi' && slot.day === 2 && slot.period === 1) continue;
    if (!teacherSlots[slot.teacherId]) teacherSlots[slot.teacherId] = {};
    const dp = `${slot.day}_${slot.period}`;
    if (!teacherSlots[slot.teacherId][dp]) teacherSlots[slot.teacherId][dp] = [];
    teacherSlots[slot.teacherId][dp].push(slot.classId);
  }

  const conflicts: any[] = [];
  for (const [tId, dps] of Object.entries(teacherSlots)) {
    for (const [dp, cIds] of Object.entries(dps)) {
      if (cIds.length > 1) {
        conflicts.push({ teacherId: tId, timeSlot: dp, classes: cIds });
      }
    }
  }

  return { schedule, teacherCounts, conflicts };
}
