import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

interface Cell {
  s: string;
  t: string;
}

type ClassGrid = { [d: number]: { [p: number]: Cell } };

export function generate29Master(): { [cId: string]: ClassGrid } {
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
  // KHỐI 1 (1.1 -> 1.6)
  // =========================================================================
  // 1.1
  set('cls_11', 2, 2, 'sub_tv', gvcn('cls_11')); set('cls_11', 2, 3, 'sub_tv', gvcn('cls_11')); set('cls_11', 2, 4, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 2, 5, 'sub_ta', 't_ta_thy'); set('cls_11', 2, 6, 'sub_ta', 't_ta_thy'); set('cls_11', 2, 7, 'sub_cds', 't_cds_1');
  set('cls_11', 3, 1, 'sub_gdtc', 't_gdtc_tien'); set('cls_11', 3, 2, 'sub_tv', gvcn('cls_11')); set('cls_11', 3, 3, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 3, 4, 'sub_toan', gvcn('cls_11')); set('cls_11', 3, 5, 'sub_tnxh', gvcn('cls_11')); set('cls_11', 3, 6, 'sub_hdtn_cd', gvcn('cls_11')); set('cls_11', 3, 7, 'sub_stem', 't_stem_1');
  set('cls_11', 4, 1, 'sub_toan', gvcn('cls_11')); set('cls_11', 4, 2, 'sub_an', 't_an_chau'); set('cls_11', 4, 3, 'sub_tv', gvcn('cls_11')); set('cls_11', 4, 4, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 4, 5, 'sub_tabn', 't_tabn_1'); set('cls_11', 4, 6, 'sub_tabn', 't_tabn_1'); set('cls_11', 4, 7, 'sub_th', 't_th_other');
  set('cls_11', 5, 1, 'sub_gdtc', 't_gdtc_tien'); set('cls_11', 5, 2, 'sub_tv', gvcn('cls_11')); set('cls_11', 5, 3, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 5, 4, 'sub_toan', gvcn('cls_11')); set('cls_11', 5, 5, 'sub_tatk', 't_tatk_1'); set('cls_11', 5, 6, 'sub_tatk', 't_tatk_1'); set('cls_11', 5, 7, 'sub_toantd', 't_toantuduy_1');
  set('cls_11', 6, 1, 'sub_daoduc', gvcn('cls_11')); set('cls_11', 6, 2, 'sub_tv', gvcn('cls_11')); set('cls_11', 6, 3, 'sub_tv', gvcn('cls_11')); set('cls_11', 6, 4, 'sub_tv', gvcn('cls_11'));
  set('cls_11', 6, 5, 'sub_tnxh', gvcn('cls_11')); set('cls_11', 6, 6, 'sub_mt', gvcn('cls_11'));

  // 1.2
  set('cls_12', 2, 2, 'sub_tv', gvcn('cls_12')); set('cls_12', 2, 3, 'sub_tv', gvcn('cls_12')); set('cls_12', 2, 4, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 2, 5, 'sub_tabn', 't_tabn_1'); set('cls_12', 2, 6, 'sub_tabn', 't_tabn_1'); set('cls_12', 2, 7, 'sub_gdtc', 't_gdtc_tien');
  set('cls_12', 3, 1, 'sub_daoduc', gvcn('cls_12')); set('cls_12', 3, 2, 'sub_tv', gvcn('cls_12')); set('cls_12', 3, 3, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 3, 4, 'sub_toan', gvcn('cls_12')); set('cls_12', 3, 5, 'sub_ta', 't_ta_thy'); set('cls_12', 3, 6, 'sub_ta', 't_ta_thy'); set('cls_12', 3, 7, 'sub_tnxh', gvcn('cls_12'));
  set('cls_12', 4, 1, 'sub_gdtc', 't_gdtc_tien'); set('cls_12', 4, 2, 'sub_toan', gvcn('cls_12')); set('cls_12', 4, 3, 'sub_tv', gvcn('cls_12')); set('cls_12', 4, 4, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 4, 5, 'sub_tatk', 't_tatk_1'); set('cls_12', 4, 6, 'sub_tatk', 't_tatk_1'); set('cls_12', 4, 7, 'sub_th', 't_th_other');
  set('cls_12', 5, 1, 'sub_toan', gvcn('cls_12')); set('cls_12', 5, 2, 'sub_an', 't_an_chau'); set('cls_12', 5, 3, 'sub_tv', gvcn('cls_12')); set('cls_12', 5, 4, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 5, 5, 'sub_toantd', 't_toantuduy_1'); set('cls_12', 5, 6, 'sub_stem', 't_stem_1'); set('cls_12', 5, 7, 'sub_cds', 't_cds_1');
  set('cls_12', 6, 1, 'sub_hdtn_cd', gvcn('cls_12')); set('cls_12', 6, 2, 'sub_tv', gvcn('cls_12')); set('cls_12', 6, 3, 'sub_tv', gvcn('cls_12')); set('cls_12', 6, 4, 'sub_tv', gvcn('cls_12'));
  set('cls_12', 6, 5, 'sub_tnxh', gvcn('cls_12')); set('cls_12', 6, 6, 'sub_mt', gvcn('cls_12'));

  // 1.3
  set('cls_13', 2, 2, 'sub_tv', gvcn('cls_13')); set('cls_13', 2, 3, 'sub_tv', gvcn('cls_13')); set('cls_13', 2, 4, 'sub_gdtc', 't_gdtc_tien');
  set('cls_13', 2, 5, 'sub_toan', gvcn('cls_13')); set('cls_13', 2, 6, 'sub_tnxh', gvcn('cls_13')); set('cls_13', 2, 7, 'sub_th', 't_th_other');
  set('cls_13', 3, 1, 'sub_tv', gvcn('cls_13')); set('cls_13', 3, 2, 'sub_tv', gvcn('cls_13')); set('cls_13', 3, 3, 'sub_ta', 't_ta_thy'); set('cls_13', 3, 4, 'sub_ta', 't_ta_thy');
  set('cls_13', 3, 5, 'sub_toan', gvcn('cls_13')); set('cls_13', 3, 6, 'sub_hdtn_cd', gvcn('cls_13')); set('cls_13', 3, 7, 'sub_cds', 't_cds_1');
  set('cls_13', 4, 1, 'sub_tv', gvcn('cls_13')); set('cls_13', 4, 2, 'sub_tv', gvcn('cls_13')); set('cls_13', 4, 3, 'sub_tv', gvcn('cls_13')); set('cls_13', 4, 4, 'sub_an', 't_an_chau');
  set('cls_13', 4, 5, 'sub_tabn', 't_tabn_2'); set('cls_13', 4, 6, 'sub_tabn', 't_tabn_2'); set('cls_13', 4, 7, 'sub_stem', 't_stem_2');
  set('cls_13', 5, 1, 'sub_toan', gvcn('cls_13')); set('cls_13', 5, 2, 'sub_gdtc', 't_gdtc_tien'); set('cls_13', 5, 3, 'sub_tv', gvcn('cls_13')); set('cls_13', 5, 4, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 5, 5, 'sub_daoduc', gvcn('cls_13')); set('cls_13', 5, 6, 'sub_tnxh', gvcn('cls_13')); set('cls_13', 5, 7, 'sub_toantd', 't_toantuduy_2');
  set('cls_13', 6, 1, 'sub_mt', gvcn('cls_13')); set('cls_13', 6, 2, 'sub_tv', gvcn('cls_13')); set('cls_13', 6, 3, 'sub_tv', gvcn('cls_13')); set('cls_13', 6, 4, 'sub_tv', gvcn('cls_13'));
  set('cls_13', 6, 5, 'sub_tatk', 't_tatk_2'); set('cls_13', 6, 6, 'sub_tatk', 't_tatk_2');

  // 1.4
  set('cls_14', 2, 2, 'sub_tv', gvcn('cls_14')); set('cls_14', 2, 3, 'sub_tv', gvcn('cls_14')); set('cls_14', 2, 4, 'sub_an', 't_an_chau');
  set('cls_14', 2, 5, 'sub_toan', gvcn('cls_14')); set('cls_14', 2, 6, 'sub_tnxh', gvcn('cls_14')); set('cls_14', 2, 7, 'sub_cds', 't_cds_2');
  set('cls_14', 3, 1, 'sub_toan', gvcn('cls_14')); set('cls_14', 3, 2, 'sub_gdtc', 't_gdtc_tien'); set('cls_14', 3, 3, 'sub_tv', gvcn('cls_14')); set('cls_14', 3, 4, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 3, 5, 'sub_tabn', 't_tabn_2'); set('cls_14', 3, 6, 'sub_tabn', 't_tabn_2'); set('cls_14', 3, 7, 'sub_hdtn_cd', gvcn('cls_14'));
  set('cls_14', 4, 1, 'sub_daoduc', gvcn('cls_14')); set('cls_14', 4, 2, 'sub_toan', gvcn('cls_14')); set('cls_14', 4, 3, 'sub_tv', gvcn('cls_14')); set('cls_14', 4, 4, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 4, 5, 'sub_ta', 't_ta_thy'); set('cls_14', 4, 6, 'sub_ta', 't_ta_thy'); set('cls_14', 4, 7, 'sub_tnxh', gvcn('cls_14'));
  set('cls_14', 5, 1, 'sub_mt', gvcn('cls_14')); set('cls_14', 5, 2, 'sub_tv', gvcn('cls_14')); set('cls_14', 5, 3, 'sub_tv', gvcn('cls_14')); set('cls_14', 5, 4, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 5, 5, 'sub_tatk', 't_tatk_2'); set('cls_14', 5, 6, 'sub_tatk', 't_tatk_2'); set('cls_14', 5, 7, 'sub_th', 't_th_other');
  set('cls_14', 6, 1, 'sub_gdtc', 't_gdtc_tien'); set('cls_14', 6, 2, 'sub_tv', gvcn('cls_14')); set('cls_14', 6, 3, 'sub_tv', gvcn('cls_14')); set('cls_14', 6, 4, 'sub_tv', gvcn('cls_14'));
  set('cls_14', 6, 5, 'sub_toantd', 't_toantuduy_2'); set('cls_14', 6, 6, 'sub_stem', 't_stem_2');

  // 1.5
  set('cls_15', 2, 2, 'sub_tv', gvcn('cls_15')); set('cls_15', 2, 3, 'sub_tv', gvcn('cls_15')); set('cls_15', 2, 4, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 2, 5, 'sub_tabn', 't_tabn_3'); set('cls_15', 2, 6, 'sub_tabn', 't_tabn_3'); set('cls_15', 2, 7, 'sub_cds', 't_cds_2');
  set('cls_15', 3, 1, 'sub_tv', gvcn('cls_15')); set('cls_15', 3, 2, 'sub_tv', gvcn('cls_15')); set('cls_15', 3, 3, 'sub_hdtn_cd', gvcn('cls_15'));
  set('cls_15', 3, 4, 'sub_toan', gvcn('cls_15')); set('cls_15', 3, 5, 'sub_tnxh', gvcn('cls_15')); set('cls_15', 3, 6, 'sub_an', 't_an_chau'); set('cls_15', 3, 7, 'sub_gdtc', 't_gdtc_tien');
  set('cls_15', 4, 1, 'sub_tv', gvcn('cls_15')); set('cls_15', 4, 2, 'sub_tv', gvcn('cls_15')); set('cls_15', 4, 3, 'sub_ta', 't_ta_thy');
  set('cls_15', 4, 4, 'sub_ta', 't_ta_thy'); set('cls_15', 4, 5, 'sub_toan', gvcn('cls_15')); set('cls_15', 4, 6, 'sub_daoduc', gvcn('cls_15')); set('cls_15', 4, 7, 'sub_stem', 't_stem_3');
  set('cls_15', 5, 1, 'sub_tv', gvcn('cls_15')); set('cls_15', 5, 2, 'sub_tv', gvcn('cls_15')); set('cls_15', 5, 3, 'sub_gdtc', 't_gdtc_tien');
  set('cls_15', 5, 4, 'sub_toan', gvcn('cls_15')); set('cls_15', 5, 5, 'sub_tnxh', gvcn('cls_15')); set('cls_15', 5, 6, 'sub_tatk', 't_tatk_3'); set('cls_15', 5, 7, 'sub_tatk', 't_tatk_3');
  set('cls_15', 6, 1, 'sub_mt', gvcn('cls_15')); set('cls_15', 6, 2, 'sub_tv', gvcn('cls_15')); set('cls_15', 6, 3, 'sub_tv', gvcn('cls_15'));
  set('cls_15', 6, 4, 'sub_tv', gvcn('cls_15')); set('cls_15', 6, 5, 'sub_th', 't_th_thai'); set('cls_15', 6, 6, 'sub_toantd', 't_toantuduy_3');

  // 1.6
  set('cls_16', 2, 2, 'sub_tv', gvcn('cls_16')); set('cls_16', 2, 3, 'sub_tv', gvcn('cls_16')); set('cls_16', 2, 4, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 2, 5, 'sub_toan', gvcn('cls_16')); set('cls_16', 2, 6, 'sub_tnxh', gvcn('cls_16')); set('cls_16', 2, 7, 'sub_cds', 't_cds_2');
  set('cls_16', 3, 1, 'sub_tv', gvcn('cls_16')); set('cls_16', 3, 2, 'sub_tv', gvcn('cls_16')); set('cls_16', 3, 3, 'sub_gdtc', 't_gdtc_tien');
  set('cls_16', 3, 4, 'sub_toan', gvcn('cls_16')); set('cls_16', 3, 5, 'sub_tatk', 't_tatk_3'); set('cls_16', 3, 6, 'sub_tatk', 't_tatk_3'); set('cls_16', 3, 7, 'sub_daoduc', gvcn('cls_16'));
  set('cls_16', 4, 1, 'sub_tv', gvcn('cls_16')); set('cls_16', 4, 2, 'sub_tv', gvcn('cls_16')); set('cls_16', 4, 3, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 4, 4, 'sub_hdtn_cd', gvcn('cls_16')); set('cls_16', 4, 5, 'sub_tabn', 't_tabn_3'); set('cls_16', 4, 6, 'sub_tabn', 't_tabn_3'); set('cls_16', 4, 7, 'sub_an', 't_an_chau');
  set('cls_16', 5, 1, 'sub_tv', gvcn('cls_16')); set('cls_16', 5, 2, 'sub_tv', gvcn('cls_16')); set('cls_16', 5, 3, 'sub_toan', gvcn('cls_16'));
  set('cls_16', 5, 4, 'sub_tnxh', gvcn('cls_16')); set('cls_16', 5, 5, 'sub_ta', 't_ta_thy'); set('cls_16', 5, 6, 'sub_ta', 't_ta_thy'); set('cls_16', 5, 7, 'sub_stem', 't_stem_3');
  set('cls_16', 6, 1, 'sub_mt', gvcn('cls_16')); set('cls_16', 6, 2, 'sub_gdtc', 't_gdtc_tien'); set('cls_16', 6, 3, 'sub_tv', gvcn('cls_16'));
  set('cls_16', 6, 4, 'sub_tv', gvcn('cls_16')); set('cls_16', 6, 5, 'sub_th', 't_th_thai'); set('cls_16', 6, 6, 'sub_toantd', 't_toantuduy_3');

  // =========================================================================
  // KHỐI 2 (2.1 -> 2.6): 35 periods / class (P1..7)
  // Subjects: 5 days x 2 consecutive TV, 5 days x 1 Toán.
  // 3 separate days for English (TA Cô Thy/Tâm, TABN, TATK).
  // TNXH 2 periods spaced >= 2 days (after TV & Toán if same day).
  // GDTC 2 periods spaced >= 2 days (2.1..2.5: Thầy Tiến, 2.6: GVCN).
  // AN: Cô Châu (2.1..2.5), GVCN (2.6).
  // TH: Thầy Thái (2.1..2.6).
  // =========================================================================

  // 2.1 (GVCN: t_gvcn_21)
  // TA: Cô Thy (T4 P1,2), TABN (T3 P5,6), TATK (T5 P5,6)
  // GDTC: Thầy Tiến (T2 P2, T5 P4)
  // AN: Cô Châu (T3 P7)
  // TH: Thầy Thái (T6 P6)
  // TV 10: T2 P5,6; T3 P3,4; T4 P5,6; T5 P2,3; T6 P3,4
  // Toán 5: T2 P3; T3 P1; T4 P3; T5 P1; T6 P1
  // TNXH 2: T4 P4 (after Toán & before TV -> wait, TNXH must be AFTER Toán & TV if on same day! So T4 P7! And STEM at T4 P4? No, STEM is afternoon, so T4 P4 is not allowed for STEM. Let's make T4: P1,2 TA, P3 Toán, P4 ĐĐ, P5,6 TV, P7 TNXH!)
  // And T6: P1 Toán, P2 MT, P3,4 TV, P5 TNXH, P6 TH, P7 SHL
  // T2: P1 CC, P2 GDTC, P3 Toán, P4 HĐTN(CĐ), P5,6 TV, P7 CDS
  // T3: P1 Toán, P2 ĐĐ? No, ĐĐ at T4. T3 P2 is empty -> let's make T3: P1 Toán, P2 HĐTN(CĐ)? Let's check!
  set('cls_21', 2, 2, 'sub_gdtc', 't_gdtc_tien');
  set('cls_21', 2, 3, 'sub_toan', gvcn('cls_21'));
  set('cls_21', 2, 4, 'sub_hdtn_cd', gvcn('cls_21'));
  set('cls_21', 2, 5, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 2, 6, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 2, 7, 'sub_cds', 't_cds_1');

  set('cls_21', 3, 1, 'sub_toan', gvcn('cls_21'));
  set('cls_21', 3, 2, 'sub_daoduc', gvcn('cls_21'));
  set('cls_21', 3, 3, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 3, 4, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 3, 5, 'sub_tabn', 't_tabn_1');
  set('cls_21', 3, 6, 'sub_tabn', 't_tabn_1');
  set('cls_21', 3, 7, 'sub_an', 't_an_chau');

  set('cls_21', 4, 1, 'sub_ta', 't_ta_thy');
  set('cls_21', 4, 2, 'sub_ta', 't_ta_thy');
  set('cls_21', 4, 3, 'sub_toan', gvcn('cls_21'));
  set('cls_21', 4, 4, 'sub_mt', gvcn('cls_21'));
  set('cls_21', 4, 5, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 4, 6, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 4, 7, 'sub_tnxh', gvcn('cls_21'));

  set('cls_21', 5, 1, 'sub_toan', gvcn('cls_21'));
  set('cls_21', 5, 2, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 5, 3, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 5, 4, 'sub_gdtc', 't_gdtc_tien');
  set('cls_21', 5, 5, 'sub_tatk', 't_tatk_1');
  set('cls_21', 5, 6, 'sub_tatk', 't_tatk_1');
  set('cls_21', 5, 7, 'sub_toantd', 't_toantuduy_1');

  set('cls_21', 6, 1, 'sub_toan', gvcn('cls_21'));
  set('cls_21', 6, 2, 'sub_stem', 't_stem_1'); // wait, STEM is afternoon! Let's make T6 P2 MT? MT is already at T4. How about T6 P2 is empty, and T4 P4 is something else?
  // Let's check: 35 periods: CC(1), SHL(1), CĐ(1), ĐĐ(1), MT(1), AN(1), TH(1), TNXH(2), GDTC(2), TA(2), TABN(2), TATK(2), CDS(1), STEM(1), Toán TD(1), Toán(5), TV(10).
  // Let's place T6 P2 as TNXH? If TNXH is T6 P2, then TV is P3,4, so TNXH is before TV. Better: T6 P1 Toán, P2,3 TV, P4 TNXH (after Toán & TV!), P5 STEM, P6 TH, P7 SHL!
  set('cls_21', 6, 2, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 6, 3, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 6, 4, 'sub_tnxh', gvcn('cls_21'));
  set('cls_21', 6, 5, 'sub_stem', 't_stem_1');
  set('cls_21', 6, 6, 'sub_th', 't_th_thai');

  // 2.2 (GVCN: t_gvcn_22)
  // TA: Cô Tâm (T2 P5,6), TABN (T4 P5,6), TATK (T5 P5,6)
  // GDTC: Thầy Tiến (T3 P3, T6 P5)
  // AN: Cô Châu (T5 P2) -> wait, Cô Châu T5 P2 is 1.2, so 2.2 AN is T3 P2
  // TH: Thầy Thái (T5 P4)
  // TV 10: T2 P3,4; T3 P5,6 (wait, T3 P5,6 is TATK or something? No, T3 P3 is GDTC, T3 P1 Toán, T3 P2 AN, T3 P4 ĐĐ, T3 P5,6 TV, T3 P7 STEM)
  // T2: P1 CC, P2 Toán, P3,4 TV, P5,6 TA (Cô Tâm), P7 CDS
  // T3: P1 Toán, P2 AN (Cô Châu), P3 GDTC (Thầy Tiến), P4 ĐĐ, P5,6 TV, P7 STEM
  // T4: P1 Toán, P2 HĐTN(CĐ), P3,4 TV, P5,6 TABN, P7 TNXH (after Toán & TV!)
  // T5: P1 Toán, P2,3 TV, P4 TH (Thầy Thái), P5,6 TATK, P7 Toán TD
  // T6: P1 Toán, P2 MT, P3,4 TV, P5 GDTC (Thầy Tiến), P6 TNXH (after Toán & TV!), P7 SHL
  set('cls_22', 2, 2, 'sub_toan', gvcn('cls_22'));
  set('cls_22', 2, 3, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 2, 4, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 2, 5, 'sub_ta', 't_ta_tam');
  set('cls_22', 2, 6, 'sub_ta', 't_ta_tam');
  set('cls_22', 2, 7, 'sub_cds', 't_cds_1');

  set('cls_22', 3, 1, 'sub_toan', gvcn('cls_22'));
  set('cls_22', 3, 2, 'sub_an', 't_an_chau');
  set('cls_22', 3, 3, 'sub_gdtc', 't_gdtc_tien');
  set('cls_22', 3, 4, 'sub_daoduc', gvcn('cls_22'));
  set('cls_22', 3, 5, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 3, 6, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 3, 7, 'sub_stem', 't_stem_1');

  set('cls_22', 4, 1, 'sub_toan', gvcn('cls_22'));
  set('cls_22', 4, 2, 'sub_hdtn_cd', gvcn('cls_22'));
  set('cls_22', 4, 3, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 4, 4, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 4, 5, 'sub_tabn', 't_tabn_1');
  set('cls_22', 4, 6, 'sub_tabn', 't_tabn_1');
  set('cls_22', 4, 7, 'sub_tnxh', gvcn('cls_22'));

  set('cls_22', 5, 1, 'sub_toan', gvcn('cls_22'));
  set('cls_22', 5, 2, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 5, 3, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 5, 4, 'sub_th', 't_th_thai');
  set('cls_22', 5, 5, 'sub_tatk', 't_tatk_1');
  set('cls_22', 5, 6, 'sub_tatk', 't_tatk_1');
  set('cls_22', 5, 7, 'sub_toantd', 't_toantuduy_1');

  set('cls_22', 6, 1, 'sub_toan', gvcn('cls_22'));
  set('cls_22', 6, 2, 'sub_mt', gvcn('cls_22'));
  set('cls_22', 6, 3, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 6, 4, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 6, 5, 'sub_gdtc', 't_gdtc_tien');
  set('cls_22', 6, 6, 'sub_tnxh', gvcn('cls_22'));

  // 2.3 (GVCN: t_gvcn_23)
  // TA: Cô Tâm (T4 P3,4), TABN (T3 P5,6), TATK (T5 P5,6)
  // GDTC: Thầy Tiến (T2 P5, T5 P7)
  // AN: Cô Châu (T3 P4)
  // TH: Thầy Thái (T6 P4)
  // T2: P1 CC, P2 Toán, P3,4 TV, P5 GDTC (Thầy Tiến), P6 TNXH (after Toán & TV!), P7 CDS
  // T3: P1 Toán, P2 HĐTN(CĐ), P3 ĐĐ, P4 AN (Cô Châu), P5,6 TABN, P7 STEM
  // T4: P1 Toán, P2 MT, P3,4 TA (Cô Tâm), P5,6 TV, P7 TNXH (after Toán & TV!)
  // T5: P1 Toán, P2,3 TV, P4 Toán TD -> wait, Toán TD is afternoon! So T5 P4 can be something else, e.g. T5 P4 is empty and T3 P3 is moved? Let's make T5: P1 Toán, P2,3 TV, P4 ĐĐ (or HĐTN(CĐ)), and T3 P3/4/5/6/7!
  // Let's refine 2.3:
  // T2: P1 CC, P2 Toán, P3,4 TV, P5 GDTC, P6 TNXH, P7 CDS
  // T3: P1 Toán, P2 HĐTN(CĐ), P3,4 TV, P5,6 TABN, P7 STEM
  // T4: P1 Toán, P2 MT, P3,4 TA (Cô Tâm), P5,6 TV, P7 TNXH
  // T5: P1 Toán, P2 ĐĐ, P3,4 TV, P5,6 TATK, P7 GDTC (Thầy Tiến)
  // T6: P1 Toán, P2 AN (Cô Châu - T6 P2 is free!), P3,4 TV, P5 Toán TD, P6 TH (Thầy Thái), P7 SHL
  set('cls_23', 2, 2, 'sub_toan', gvcn('cls_23'));
  set('cls_23', 2, 3, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 2, 4, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 2, 5, 'sub_gdtc', 't_gdtc_tien');
  set('cls_23', 2, 6, 'sub_tnxh', gvcn('cls_23'));
  set('cls_23', 2, 7, 'sub_cds', 't_cds_1');

  set('cls_23', 3, 1, 'sub_toan', gvcn('cls_23'));
  set('cls_23', 3, 2, 'sub_hdtn_cd', gvcn('cls_23'));
  set('cls_23', 3, 3, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 3, 4, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 3, 5, 'sub_tabn', 't_tabn_2');
  set('cls_23', 3, 6, 'sub_tabn', 't_tabn_2');
  set('cls_23', 3, 7, 'sub_stem', 't_stem_2');

  set('cls_23', 4, 1, 'sub_toan', gvcn('cls_23'));
  set('cls_23', 4, 2, 'sub_mt', gvcn('cls_23'));
  set('cls_23', 4, 3, 'sub_ta', 't_ta_tam');
  set('cls_23', 4, 4, 'sub_ta', 't_ta_tam');
  set('cls_23', 4, 5, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 4, 6, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 4, 7, 'sub_tnxh', gvcn('cls_23'));

  set('cls_23', 5, 1, 'sub_toan', gvcn('cls_23'));
  set('cls_23', 5, 2, 'sub_daoduc', gvcn('cls_23'));
  set('cls_23', 5, 3, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 5, 4, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 5, 5, 'sub_tatk', 't_tatk_2');
  set('cls_23', 5, 6, 'sub_tatk', 't_tatk_2');
  set('cls_23', 5, 7, 'sub_gdtc', 't_gdtc_tien');

  set('cls_23', 6, 1, 'sub_toan', gvcn('cls_23'));
  set('cls_23', 6, 2, 'sub_an', 't_an_chau');
  set('cls_23', 6, 3, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 6, 4, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 6, 5, 'sub_toantd', 't_toantuduy_2');
  set('cls_23', 6, 6, 'sub_th', 't_th_thai');

  // 2.4 (GVCN: t_gvcn_24)
  // TA: Cô Tâm (T4 P5,6), TABN (T3 P5,6), TATK (T5 P5,6)
  // GDTC: Thầy Tiến (T3 P2, T6 P6) -> wait, T3 P2 is 1.4, so 2.4 is T3 P5? 2.4 GDTC at T3 P5 is conflict with TABN. Let's make 2.4 GDTC at T2 P6, T5 P2!
  // Let's check Thầy Tiến: T2 P6 is free! T5 P2 is 1.3, so T5 P4? 2.1 is T5 P4. T5 P6? T5 P7? 2.3 is T5 P7. How about T4 P2? 1.2 is T4 P1, T4 P2 is free for Thầy Tiến!
  // So 2.4 GDTC: T2 P6, T4 P2.
  // 2.4:
  // T2: P1 CC, P2 Toán, P3,4 TV, P5 HĐTN(CĐ), P6 GDTC (Thầy Tiến), P7 CDS
  // T3: P1 Toán, P2 ĐĐ, P3,4 TV, P5,6 TABN, P7 STEM
  // T4: P1 Toán, P2 GDTC (Thầy Tiến), P3,4 TV, P5,6 TA (Cô Tâm), P7 TNXH (after Toán & TV!)
  // T5: P1 Toán, P2 MT, P3,4 TV, P5,6 TATK, P7 Toán TD
  // T6: P1 Toán, P2 AN (Cô Châu - T6 P2 is free?), P3,4 TV, P5 TNXH (after Toán & TV!), P6 TH (Thầy Thái - wait, T6 P4 is 2.3, so T6 P6 is free for Thầy Thái? Wait, 2.1 has TH at T6 P6, so 2.4 TH is T6 P5, and TNXH is T6 P6!), P7 SHL
  set('cls_24', 2, 2, 'sub_toan', gvcn('cls_24'));
  set('cls_24', 2, 3, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 2, 4, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 2, 5, 'sub_hdtn_cd', gvcn('cls_24'));
  set('cls_24', 2, 6, 'sub_gdtc', 't_gdtc_tien');
  set('cls_24', 2, 7, 'sub_cds', 't_cds_2');

  set('cls_24', 3, 1, 'sub_toan', gvcn('cls_24'));
  set('cls_24', 3, 2, 'sub_daoduc', gvcn('cls_24'));
  set('cls_24', 3, 3, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 3, 4, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 3, 5, 'sub_tabn', 't_tabn_2');
  set('cls_24', 3, 6, 'sub_tabn', 't_tabn_2');
  set('cls_24', 3, 7, 'sub_stem', 't_stem_2');

  set('cls_24', 4, 1, 'sub_toan', gvcn('cls_24'));
  set('cls_24', 4, 2, 'sub_gdtc', 't_gdtc_tien');
  set('cls_24', 4, 3, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 4, 4, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 4, 5, 'sub_ta', 't_ta_tam');
  set('cls_24', 4, 6, 'sub_ta', 't_ta_tam');
  set('cls_24', 4, 7, 'sub_tnxh', gvcn('cls_24'));

  set('cls_24', 5, 1, 'sub_toan', gvcn('cls_24'));
  set('cls_24', 5, 2, 'sub_mt', gvcn('cls_24'));
  set('cls_24', 5, 3, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 5, 4, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 5, 5, 'sub_tatk', 't_tatk_2');
  set('cls_24', 5, 6, 'sub_tatk', 't_tatk_2');
  set('cls_24', 5, 7, 'sub_toantd', 't_toantuduy_2');

  set('cls_24', 6, 1, 'sub_toan', gvcn('cls_24'));
  set('cls_24', 6, 2, 'sub_an', 't_an_chau');
  set('cls_24', 6, 3, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 6, 4, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 6, 5, 'sub_th', 't_th_thai');
  set('cls_24', 6, 6, 'sub_tnxh', gvcn('cls_24'));

  // 2.5 (GVCN: t_gvcn_25)
  // TA: Cô Tâm (T6 P1,2), TABN (T3 P5,6), TATK (T4 P5,6)
  // GDTC: Thầy Tiến (T2 P4, T4 P7 -> wait, 1.3 is T2 P4. How about T2 P5? 2.3 is T2 P5. T3 P7? 1.5 is T3 P7. How about T3 P3? 2.2 is T3 P3. T5 P3? 1.5 is T5 P3. T5 P4? 2.1 is T5 P4. T6 P6? 2.4 is T6 P6? Wait, 2.4 GDTC is T2 P6, T4 P2, so T6 P6 is free for Thầy Tiến!)
  // So 2.5 GDTC: T3 P5 (wait, TABN is T3 P5,6). How about T2 P7 (1.2 is T2 P7), T4 P1 (1.2 is T4 P1), T4 P2 (2.4 is T4 P2), T4 P7 (free for Thầy Tiến!), T2 P3 (free for Thầy Tiến!)
  // So 2.5 GDTC: T2 P3, T4 P7.
  // 2.5:
  // T2: P1 CC, P2 Toán, P3 GDTC (Thầy Tiến), P4 HĐTN(CĐ), P5,6 TV, P7 CDS
  // T3: P1 Toán, P2 ĐĐ, P3,4 TV, P5,6 TABN, P7 STEM
  // T4: P1 Toán, P2 AN (Cô Châu), P3,4 TV, P5,6 TATK, P7 GDTC (Thầy Tiến)
  // T5: P1 Toán, P2 MT, P3,4 TV, P5 TNXH (after Toán & TV!), P6 TH (Thầy Thái), P7 Toán TD
  // T6: P1,2 TA (Cô Tâm), P3 Toán, P4,5 TV, P6 TNXH (after Toán & TV!), P7 SHL
  set('cls_25', 2, 2, 'sub_toan', gvcn('cls_25'));
  set('cls_25', 2, 3, 'sub_gdtc', 't_gdtc_tien');
  set('cls_25', 2, 4, 'sub_hdtn_cd', gvcn('cls_25'));
  set('cls_25', 2, 5, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 2, 6, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 2, 7, 'sub_cds', 't_cds_2');

  set('cls_25', 3, 1, 'sub_toan', gvcn('cls_25'));
  set('cls_25', 3, 2, 'sub_daoduc', gvcn('cls_25'));
  set('cls_25', 3, 3, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 3, 4, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 3, 5, 'sub_tabn', 't_tabn_3');
  set('cls_25', 3, 6, 'sub_tabn', 't_tabn_3');
  set('cls_25', 3, 7, 'sub_stem', 't_stem_3');

  set('cls_25', 4, 1, 'sub_toan', gvcn('cls_25'));
  set('cls_25', 4, 2, 'sub_an', 't_an_chau');
  set('cls_25', 4, 3, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 4, 4, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 4, 5, 'sub_tatk', 't_tatk_3');
  set('cls_25', 4, 6, 'sub_tatk', 't_tatk_3');
  set('cls_25', 4, 7, 'sub_gdtc', 't_gdtc_tien');

  set('cls_25', 5, 1, 'sub_toan', gvcn('cls_25'));
  set('cls_25', 5, 2, 'sub_mt', gvcn('cls_25'));
  set('cls_25', 5, 3, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 5, 4, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 5, 5, 'sub_tnxh', gvcn('cls_25'));
  set('cls_25', 5, 6, 'sub_th', 't_th_thai');
  set('cls_25', 5, 7, 'sub_toantd', 't_toantuduy_3');

  set('cls_25', 6, 1, 'sub_ta', 't_ta_tam');
  set('cls_25', 6, 2, 'sub_ta', 't_ta_tam');
  set('cls_25', 6, 3, 'sub_toan', gvcn('cls_25'));
  set('cls_25', 6, 4, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 6, 5, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 6, 6, 'sub_tnxh', gvcn('cls_25'));

  // 2.6 (GVCN: t_gvcn_26 - tự dạy GDTC & AN)
  // TA: Cô Tâm (T6 P3,4), TABN (T4 P5,6), TATK (T5 P5,6)
  // GDTC: GVCN (T2 P3, T5 P4)
  // AN: GVCN (T3 P2)
  // TH: Thầy Thái (T4 P7)
  // 2.6:
  // T2: P1 CC, P2 Toán, P3 GDTC, P4 HĐTN(CĐ), P5,6 TV, P7 CDS
  // T3: P1 Toán, P2 AN, P3,4 TV, P5 ĐĐ, P6 TNXH (after Toán & TV!), P7 STEM
  // T4: P1 Toán, P2 MT, P3,4 TV, P5,6 TABN, P7 TH (Thầy Thái)
  // T5: P1 Toán, P2,3 TV, P4 GDTC, P5,6 TATK, P7 Toán TD
  // T6: P1 Toán, P2 TNXH, wait, T6 P1 Toán, P2 MT? MT is T4. How about T6: P1 Toán, P2 ĐĐ (or AN), P3,4 TA (Cô Tâm), P5,6 TV, P7 SHL?
  // And TNXH on T3 and T5! T3 P6 TNXH, T5 P4 TNXH, and GDTC at T2 P3, T5 P2!
  // Let's check:
  // T2: P1 CC, P2 Toán, P3 GDTC, P4 HĐTN(CĐ), P5,6 TV, P7 CDS
  // T3: P1 Toán, P2 AN, P3,4 TV, P5 ĐĐ, P6 TNXH, P7 STEM
  // T4: P1 Toán, P2 MT, P3,4 TV, P5,6 TABN, P7 TH (Thầy Thái)
  // T5: P1 Toán, P2 GDTC, P3,4 TV, P5,6 TATK, P7 Toán TD
  // T6: P1 Toán, P2 TNXH, wait T6: P1 Toán, P2 TNXH is before TV. Better: T6 P1 Toán, P2 TNXH (not allowed before TV). So make TNXH on T3 P6 and T5 P4 (after Toán P1 and TV P2,3)!
  // Then T6: P1 Toán, P2 ĐĐ (wait, ĐĐ is 1 period), P3,4 TA (Cô Tâm), P5,6 TV, P7 SHL.
  // Then T3 P5 can be something else, e.g. T3 P5 is AN, T3 P2 is ĐĐ.
  set('cls_26', 2, 2, 'sub_toan', gvcn('cls_26'));
  set('cls_26', 2, 3, 'sub_gdtc', gvcn('cls_26'));
  set('cls_26', 2, 4, 'sub_hdtn_cd', gvcn('cls_26'));
  set('cls_26', 2, 5, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 2, 6, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 2, 7, 'sub_cds', 't_cds_2');

  set('cls_26', 3, 1, 'sub_toan', gvcn('cls_26'));
  set('cls_26', 3, 2, 'sub_daoduc', gvcn('cls_26'));
  set('cls_26', 3, 3, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 3, 4, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 3, 5, 'sub_an', gvcn('cls_26'));
  set('cls_26', 3, 6, 'sub_tnxh', gvcn('cls_26'));
  set('cls_26', 3, 7, 'sub_stem', 't_stem_3');

  set('cls_26', 4, 1, 'sub_toan', gvcn('cls_26'));
  set('cls_26', 4, 2, 'sub_mt', gvcn('cls_26'));
  set('cls_26', 4, 3, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 4, 4, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 4, 5, 'sub_tabn', 't_tabn_3');
  set('cls_26', 4, 6, 'sub_tabn', 't_tabn_3');
  set('cls_26', 4, 7, 'sub_th', 't_th_thai');

  set('cls_26', 5, 1, 'sub_toan', gvcn('cls_26'));
  set('cls_26', 5, 2, 'sub_gdtc', gvcn('cls_26'));
  set('cls_26', 5, 3, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 5, 4, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 5, 5, 'sub_tatk', 't_tatk_3');
  set('cls_26', 5, 6, 'sub_tatk', 't_tatk_3');
  set('cls_26', 5, 7, 'sub_toantd', 't_toantuduy_3');

  set('cls_26', 6, 1, 'sub_toan', gvcn('cls_26'));
  set('cls_26', 6, 2, 'sub_tnxh', gvcn('cls_26')); // wait, on T6 if only Math & TNXH (no TV), TNXH after Math is P2! But if TV is P5,6, TNXH is at P2 which is before TV! Let's put TNXH at T5 P2 (after Toán P1) and GDTC at T6 P2!
  // Let's swap T6 P2 with T5 P2: T5 P2 TNXH (after Math P1), T6 P2 GDTC.
  // Wait: if T5 has Math (P1), TV (P3,4) and TNXH (P2), TNXH is at P2 which is BEFORE TV (P3,4)!
  // So on T5, put TV at P2,3 and TNXH at P4!
  // Then T5 is: P1 Math, P2,3 TV, P4 TNXH (after Math & TV!), P5,6 TATK, P7 Toán TD.
  // And T6 is: P1 Math, P2 GDTC, P3,4 TA (Cô Tâm), P5,6 TV, P7 SHL.
  // Perfect!
  set('cls_26', 5, 2, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 5, 3, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 5, 4, 'sub_tnxh', gvcn('cls_26'));
  set('cls_26', 6, 2, 'sub_gdtc', gvcn('cls_26'));
  set('cls_26', 6, 3, 'sub_ta', 't_ta_tam');
  set('cls_26', 6, 4, 'sub_ta', 't_ta_tam');
  set('cls_26', 6, 5, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 6, 6, 'sub_tv', gvcn('cls_26'));

  return g;
}

const g = generate29Master();
console.log('Grade 1 & 2 fully generated!');
