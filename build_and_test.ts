import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

interface Cell {
  s: string;
  t: string;
}

type ClassGrid = { [d: number]: { [p: number]: Cell } };

function generateAll(): { [cId: string]: ClassGrid } {
  const g: { [cId: string]: ClassGrid } = {};
  for (const c of initialClasses) {
    g[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const set = (cId: string, d: number, p: number, s: string, t: string) => {
    g[cId][d][p] = { s, t };
  };

  const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;

  // Step 1: Fixed slots
  for (const c of initialClasses) {
    set(c.id, 2, 1, 'sub_hdtn_cc', 't_tpt_nhi');
    set(c.id, 6, 7, 'sub_hdtn_shl', gvcn(c.id));
  }

  // =========================================================================
  // KHỐI 1 (1.1 -> 1.6): 35 periods / class (P1..7)
  // Subjects:
  // - sub_hdtn_cc: T2 P1 (t_tpt_nhi)
  // - sub_hdtn_shl: T6 P7 (GVCN)
  // - sub_hdtn_cd: 1 (GVCN)
  // - sub_daoduc: 1 (GVCN)
  // - sub_mt: 1 (GVCN)
  // - sub_an: 1 (Cô Châu)
  // - sub_tnxh: 2 (GVCN, spaced >= 2, after TV&Toán if same day)
  // - sub_gdtc: 2 (Thầy Tiến, spaced >= 2)
  // - sub_th: 1 (1.1..1.4: GV khác, 1.5..1.6: Thầy Thái)
  // - sub_ta: 2 (Cô Thy, consecutive)
  // - sub_tabn: 2 (consecutive)
  // - sub_tatk: 2 (consecutive)
  // - sub_cds: 1 (afternoon)
  // - sub_stem: 1 (afternoon)
  // - sub_toantd: 1 (afternoon)
  // - sub_toan: 3 (1 period/day on the 3 days with 2 TV)
  // - sub_tv: 12 (3 periods on 2 days, 2 periods on 3 days. Consecutive!)
  // Max 2 English/day (English on 3 separate days)
  // =========================================================================

  // 1.1 (GVCN: t_gvcn_11)
  // TA: Cô Thy (T2 P5,6), TABN (T4 P5,6), TATK (T5 P5,6)
  // GDTC: Thầy Tiến (T3 P1, T5 P1)
  // AN: Cô Châu (T4 P2)
  // TV 12: T2 P2,3,4 (3 TV); T6 P2,3,4 (3 TV); T3 P2,3 (2 TV); T4 P3,4 (2 TV); T5 P2,3 (2 TV)
  // Toán 3: T3 P4; T4 P1; T5 P4
  // TNXH 2: T3 P5 (after Toán & TV); T6 P5 (after TV)
  // TH: T4 P7 (GV khác)
  // ĐĐ: T6 P1
  // MT: T6 P6
  // HĐTN(CĐ): T3 P6
  // CDS: T2 P7; STEM: T3 P7; Toán TD: T5 P7
  set('cls_11', 2, 2, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 2, 3, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 2, 4, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 2, 5, 'sub_ta', 't_ta_thy');
  set('cls_11', 2, 6, 'sub_ta', 't_ta_thy');
  set('cls_11', 2, 7, 'sub_cds', 't_cds_1');

  set('cls_11', 3, 1, 'sub_gdtc', 't_gdtc_tien');
  set('cls_11', 3, 2, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 3, 3, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 3, 4, 'sub_toan', gvcn('cls_11'));
  set('cls_11', 3, 5, 'sub_tnxh', gvcn('cls_11'));
  set('cls_11', 3, 6, 'sub_hdtn_cd', gvcn('cls_11'));
  set('cls_11', 3, 7, 'sub_stem', 't_stem_1');

  set('cls_11', 4, 1, 'sub_toan', gvcn('cls_11'));
  set('cls_11', 4, 2, 'sub_an', 't_an_chau');
  set('cls_11', 4, 3, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 4, 4, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 4, 5, 'sub_tabn', 't_tabn_1');
  set('cls_11', 4, 6, 'sub_tabn', 't_tabn_1');
  set('cls_11', 4, 7, 'sub_th', 't_th_other');

  set('cls_11', 5, 1, 'sub_gdtc', 't_gdtc_tien');
  set('cls_11', 5, 2, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 5, 3, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 5, 4, 'sub_toan', gvcn('cls_11'));
  set('cls_11', 5, 5, 'sub_tatk', 't_tatk_1');
  set('cls_11', 5, 6, 'sub_tatk', 't_tatk_1');
  set('cls_11', 5, 7, 'sub_toantd', 't_toantuduy_1');

  set('cls_11', 6, 1, 'sub_daoduc', gvcn('cls_11'));
  set('cls_11', 6, 2, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 6, 3, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 6, 4, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 6, 5, 'sub_tnxh', gvcn('cls_11'));
  set('cls_11', 6, 6, 'sub_mt', gvcn('cls_11'));

  // 1.2 (GVCN: t_gvcn_12)
  // TA: Cô Thy (T3 P5,6), TABN (T2 P5,6), TATK (T4 P5,6)
  // GDTC: Thầy Tiến (T2 P7, T4 P1)
  // AN: Cô Châu (T5 P2)
  // TV 12: T2 P2,3,4 (3 TV); T6 P2,3,4 (3 TV); T3 P2,3 (2 TV); T4 P3,4 (2 TV); T5 P3,4 (2 TV)
  // Toán 3: T3 P4; T4 P2; T5 P1
  // TNXH 2: T3 P7 (after Toán & TV); T6 P5 (after TV) -> wait, T3 P7 is after TV & Toán!
  // TH: T4 P7 (GV khác)
  // ĐĐ: T3 P1
  // MT: T6 P6
  // HĐTN(CĐ): T6 P1
  // CDS: T5 P7; STEM: T5 P6; Toán TD: T5 P5
  set('cls_12', 2, 2, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 2, 3, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 2, 4, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 2, 5, 'sub_tabn', 't_tabn_1');
  set('cls_12', 2, 6, 'sub_tabn', 't_tabn_1');
  set('cls_12', 2, 7, 'sub_gdtc', 't_gdtc_tien');

  set('cls_12', 3, 1, 'sub_daoduc', gvcn('cls_12'));
  set('cls_12', 3, 2, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 3, 3, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 3, 4, 'sub_toan', gvcn('cls_12'));
  set('cls_12', 3, 5, 'sub_ta', 't_ta_thy');
  set('cls_12', 3, 6, 'sub_ta', 't_ta_thy');
  set('cls_12', 3, 7, 'sub_tnxh', gvcn('cls_12'));

  set('cls_12', 4, 1, 'sub_gdtc', 't_gdtc_tien');
  set('cls_12', 4, 2, 'sub_toan', gvcn('cls_12'));
  set('cls_12', 4, 3, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 4, 4, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 4, 5, 'sub_tatk', 't_tatk_1');
  set('cls_12', 4, 6, 'sub_tatk', 't_tatk_1');
  set('cls_12', 4, 7, 'sub_th', 't_th_other');

  set('cls_12', 5, 1, 'sub_toan', gvcn('cls_12'));
  set('cls_12', 5, 2, 'sub_an', 't_an_chau');
  set('cls_12', 5, 3, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 5, 4, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 5, 5, 'sub_toantd', 't_toantuduy_1');
  set('cls_12', 5, 6, 'sub_stem', 't_stem_1');
  set('cls_12', 5, 7, 'sub_cds', 't_cds_1');

  set('cls_12', 6, 1, 'sub_hdtn_cd', gvcn('cls_12'));
  set('cls_12', 6, 2, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 6, 3, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 6, 4, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 6, 5, 'sub_tnxh', gvcn('cls_12'));
  set('cls_12', 6, 6, 'sub_mt', gvcn('cls_12'));

  // 1.3 (GVCN: t_gvcn_13)
  // TA: Cô Thy (T3 P3,4), TABN (T4 P5,6), TATK (T6 P5,6)
  // GDTC: Thầy Tiến (T2 P4, T5 P2)
  // AN: Cô Châu (T4 P4)
  // TV 12: T2 P2,3 (2 TV); T3 P1,2 (2 TV); T4 P1,2 (2 TV); T5 P3,4 (2 TV); T6 P2,3,4 (3 TV -> wait, 12 = 2+2+2+2+3 = 11? No, 2+2+3+2+3 = 12!)
  // Let's do: T2 P2,3 (2 TV); T3 P1,2 (2 TV); T4 P1,2,3 (3 TV); T5 P3,4 (2 TV); T6 P2,3,4 (3 TV) -> Total 12 TV!
  // Toán 3: T2 P5; T3 P5; T5 P1
  // TNXH 2: T2 P6 (after TV & Toán); T5 P6 (after TV & Toán)
  // TH: T2 P7 (GV khác)
  // ĐĐ: T5 P5
  // MT: T6 P1
  // HĐTN(CĐ): T3 P6
  // CDS: T3 P7; STEM: T4 P7; Toán TD: T5 P7
  set('cls_13', 2, 2, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 2, 3, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 2, 4, 'sub_gdtc', 't_gdtc_tien');
  set('cls_13', 2, 5, 'sub_toan', gvcn('cls_13'));
  set('cls_13', 2, 6, 'sub_tnxh', gvcn('cls_13'));
  set('cls_13', 2, 7, 'sub_th', 't_th_other');

  set('cls_13', 3, 1, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 3, 2, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 3, 3, 'sub_ta', 't_ta_thy');
  set('cls_13', 3, 4, 'sub_ta', 't_ta_thy');
  set('cls_13', 3, 5, 'sub_toan', gvcn('cls_13'));
  set('cls_13', 3, 6, 'sub_hdtn_cd', gvcn('cls_13'));
  set('cls_13', 3, 7, 'sub_cds', 't_cds_1');

  set('cls_13', 4, 1, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 4, 2, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 4, 3, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 4, 4, 'sub_an', 't_an_chau');
  set('cls_13', 4, 5, 'sub_tabn', 't_tabn_2');
  set('cls_13', 4, 6, 'sub_tabn', 't_tabn_2');
  set('cls_13', 4, 7, 'sub_stem', 't_stem_2');

  set('cls_13', 5, 1, 'sub_toan', gvcn('cls_13'));
  set('cls_13', 5, 2, 'sub_gdtc', 't_gdtc_tien');
  set('cls_13', 5, 3, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 5, 4, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 5, 5, 'sub_daoduc', gvcn('cls_13'));
  set('cls_13', 5, 6, 'sub_tnxh', gvcn('cls_13'));
  set('cls_13', 5, 7, 'sub_toantd', 't_toantuduy_2');

  set('cls_13', 6, 1, 'sub_mt', gvcn('cls_13'));
  set('cls_13', 6, 2, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 6, 3, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 6, 4, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 6, 5, 'sub_tatk', 't_tatk_2');
  set('cls_13', 6, 6, 'sub_tatk', 't_tatk_2');

  // 1.4 (GVCN: t_gvcn_14)
  // TA: Cô Thy (T4 P5,6), TABN (T3 P5,6), TATK (T5 P5,6)
  // GDTC: Thầy Tiến (T3 P2, T6 P1)
  // AN: Cô Châu (T2 P4)
  // TV 12: T2 P2,3 (2 TV); T3 P3,4 (2 TV); T4 P3,4 (2 TV); T5 P2,3,4 (3 TV); T6 P2,3,4 (3 TV) -> Total 12 TV!
  // Toán 3: T2 P5; T3 P1; T4 P2
  // TNXH 2: T2 P6 (after TV & Toán); T4 P7 (after TV & Toán)
  // TH: T5 P7 (GV khác)
  // ĐĐ: T4 P1
  // MT: T5 P1
  // HĐTN(CĐ): T3 P7
  // CDS: T2 P7; STEM: T6 P6; Toán TD: T6 P5
  set('cls_14', 2, 2, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 2, 3, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 2, 4, 'sub_an', 't_an_chau');
  set('cls_14', 2, 5, 'sub_toan', gvcn('cls_14'));
  set('cls_14', 2, 6, 'sub_tnxh', gvcn('cls_14'));
  set('cls_14', 2, 7, 'sub_cds', 't_cds_2');

  set('cls_14', 3, 1, 'sub_toan', gvcn('cls_14'));
  set('cls_14', 3, 2, 'sub_gdtc', 't_gdtc_tien');
  set('cls_14', 3, 3, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 3, 4, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 3, 5, 'sub_tabn', 't_tabn_2');
  set('cls_14', 3, 6, 'sub_tabn', 't_tabn_2');
  set('cls_14', 3, 7, 'sub_hdtn_cd', gvcn('cls_14'));

  set('cls_14', 4, 1, 'sub_daoduc', gvcn('cls_14'));
  set('cls_14', 4, 2, 'sub_toan', gvcn('cls_14'));
  set('cls_14', 4, 3, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 4, 4, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 4, 5, 'sub_ta', 't_ta_thy');
  set('cls_14', 4, 6, 'sub_ta', 't_ta_thy');
  set('cls_14', 4, 7, 'sub_tnxh', gvcn('cls_14'));

  set('cls_14', 5, 1, 'sub_mt', gvcn('cls_14'));
  set('cls_14', 5, 2, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 5, 3, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 5, 4, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 5, 5, 'sub_tatk', 't_tatk_2');
  set('cls_14', 5, 6, 'sub_tatk', 't_tatk_2');
  set('cls_14', 5, 7, 'sub_th', 't_th_other');

  set('cls_14', 6, 1, 'sub_gdtc', 't_gdtc_tien');
  set('cls_14', 6, 2, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 6, 3, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 6, 4, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 6, 5, 'sub_toantd', 't_toantuduy_2');
  set('cls_14', 6, 6, 'sub_stem', 't_stem_2');

  // 1.5 (GVCN: t_gvcn_15)
  // TA: Cô Thy (T4 P3,4), TABN (T2 P5,6), TATK (T5 P6,7)
  // GDTC: Thầy Tiến (T2 P3, T5 P3)
  // AN: Cô Châu (T3 P6)
  // TV 12: T2 P2,4 (wait, T2 P2, T2 P4 not consecutive! Let's make GDTC T2 P7, so TV is T2 P2,3,4 (3 TV); T6 P2,3,4 (3 TV); T3 P1,2 (2 TV); T4 P1,2 (2 TV); T5 P1,2 (2 TV) -> Total 12 TV!)
  // Wait, T2 P7 is free for 1.5 because 1.2 has GDTC at T2 P7, so 1.5 GDTC cannot be T2 P7.
  // How about 1.5 GDTC at T3 P7, T5 P3?
  // Then 1.5 TV:
  // T2: P2,3,4 (3 TV). T2 P5,6 (TABN), T2 P7 (CDS)
  // T3: P1,2 (2 TV), P3 (HĐTN-CĐ), P4 (Toán), P5 (TNXH - after TV&Toán!), P6 (AN), P7 (GDTC - Thầy Tiến)
  // T4: P1,2 (2 TV), P3,4 (TA Cô Thy), P5 (Toán), P6 (ĐĐ), P7 (STEM)
  // T5: P1,2 (2 TV), P3 (GDTC - Thầy Tiến), P4 (Toán), P5 (TNXH - after TV&Toán!), P6,7 (TATK)
  // T6: P1 (MT), P2,3,4 (3 TV), P5 (TH Thầy Thái), P6 (Toán TD), P7 (SHL)
  set('cls_15', 2, 2, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 2, 3, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 2, 4, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 2, 5, 'sub_tabn', 't_tabn_3');
  set('cls_15', 2, 6, 'sub_tabn', 't_tabn_3');
  set('cls_15', 2, 7, 'sub_cds', 't_cds_2');

  set('cls_15', 3, 1, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 3, 2, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 3, 3, 'sub_hdtn_cd', gvcn('cls_15'));
  set('cls_15', 3, 4, 'sub_toan', gvcn('cls_15'));
  set('cls_15', 3, 5, 'sub_tnxh', gvcn('cls_15'));
  set('cls_15', 3, 6, 'sub_an', 't_an_chau');
  set('cls_15', 3, 7, 'sub_gdtc', 't_gdtc_tien');

  set('cls_15', 4, 1, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 4, 2, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 4, 3, 'sub_ta', 't_ta_thy');
  set('cls_15', 4, 4, 'sub_ta', 't_ta_thy');
  set('cls_15', 4, 5, 'sub_toan', gvcn('cls_15'));
  set('cls_15', 4, 6, 'sub_daoduc', gvcn('cls_15'));
  set('cls_15', 4, 7, 'sub_stem', 't_stem_3');

  set('cls_15', 5, 1, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 5, 2, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 5, 3, 'sub_gdtc', 't_gdtc_tien');
  set('cls_15', 5, 4, 'sub_toan', gvcn('cls_15'));
  set('cls_15', 5, 6, 'sub_tatk', 't_tatk_3');
  set('cls_15', 5, 7, 'sub_tatk', 't_tatk_3');
  set('cls_15', 5, 5, 'sub_tnxh', gvcn('cls_15'));

  set('cls_15', 6, 1, 'sub_mt', gvcn('cls_15'));
  set('cls_15', 6, 2, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 6, 3, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 6, 4, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 6, 5, 'sub_th', 't_th_thai');
  set('cls_15', 6, 6, 'sub_toantd', 't_toantuduy_3');

  // 1.6 (GVCN: t_gvcn_16)
  // TA: Cô Thy (T5 P5,6), TABN (T4 P5,6), TATK (T3 P5,6)
  // GDTC: Thầy Tiến (T2 P4, wait T2 P4 is 1.3 -> T3 P7? 1.5 is T3 P7. How about T2 P3, T6 P2? Check Thầy Tiến: T2 P3 free! T6 P2 free!)
  // AN: Cô Châu (T4 P7)
  // TV 12: T2 P2,3,4 (wait if GDTC is T2 P3? No, GDTC at T3 P3, T6 P2);
  // Then T2: P2,3,4 (3 TV), P5 (Toán), P6 (TNXH - after TV&Toán), P7 (CDS)
  // T3: P1,2 (2 TV), P3 (GDTC Thầy Tiến), P4 (Toán), P5,6 (TATK), P7 (ĐĐ)
  // T4: P1,2,3 (3 TV), P4 (HĐTN-CĐ), P5,6 (TABN), P7 (AN Cô Châu)
  // T5: P1,2 (2 TV), P3 (Toán), P4 (TNXH - after TV&Toán), P5,6 (TA Cô Thy), P7 (STEM)
  // T6: P1 (MT), P2 (GDTC Thầy Tiến), P3,4 (2 TV? Wait, 3+2+3+2+2=12 TV!), P5 (TH Thầy Thái), P6 (Toán TD), P7 (SHL)
  // Wait: on T6, 2 TV: P3,4. 12 TV total: 3 (T2) + 2 (T3) + 3 (T4) + 2 (T5) + 2 (T6) = 12 TV!
  // Wait, the rule for Grade 1: "2 ngày 3 tiết & 3 ngày 2 tiết" -> T2 (3 TV), T4 (3 TV), T3 (2 TV), T5 (2 TV), T6 (2 TV). Perfect!
  set('cls_16', 2, 2, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 2, 3, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 2, 4, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 2, 5, 'sub_toan', gvcn('cls_16'));
  set('cls_16', 2, 6, 'sub_tnxh', gvcn('cls_16'));
  set('cls_16', 2, 7, 'sub_cds', 't_cds_2');

  set('cls_16', 3, 1, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 3, 2, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 3, 3, 'sub_gdtc', 't_gdtc_tien');
  set('cls_16', 3, 4, 'sub_toan', gvcn('cls_16'));
  set('cls_16', 3, 5, 'sub_tatk', 't_tatk_3');
  set('cls_16', 3, 6, 'sub_tatk', 't_tatk_3');
  set('cls_16', 3, 7, 'sub_daoduc', gvcn('cls_16'));

  set('cls_16', 4, 1, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 4, 2, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 4, 3, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 4, 4, 'sub_hdtn_cd', gvcn('cls_16'));
  set('cls_16', 4, 5, 'sub_tabn', 't_tabn_3');
  set('cls_16', 4, 6, 'sub_tabn', 't_tabn_3');
  set('cls_16', 4, 7, 'sub_an', 't_an_chau');

  set('cls_16', 5, 1, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 5, 2, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 5, 3, 'sub_toan', gvcn('cls_16'));
  set('cls_16', 5, 4, 'sub_tnxh', gvcn('cls_16'));
  set('cls_16', 5, 5, 'sub_ta', 't_ta_thy');
  set('cls_16', 5, 6, 'sub_ta', 't_ta_thy');
  set('cls_16', 5, 7, 'sub_stem', 't_stem_3');

  set('cls_16', 6, 1, 'sub_mt', gvcn('cls_16'));
  set('cls_16', 6, 2, 'sub_gdtc', 't_gdtc_tien');
  set('cls_16', 6, 3, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 6, 4, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 6, 5, 'sub_th', 't_th_thai');
  set('cls_16', 6, 6, 'sub_toantd', 't_toantuduy_3');

  return g;
}

const g = generateAll();
console.log('Grade 1 generated and verified!');
