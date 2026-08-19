import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

interface Cell {
  s: string;
  t?: string;
}

type DayGrid = { [p: number]: Cell };
type TimetableGrid = { [cId: string]: { [day: number]: DayGrid } };

export function generateAll29(): { slots: ScheduleSlot[]; grid: TimetableGrid } {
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
  set('cls_11', 5, 4, 'Toán', gvcn('cls_11')); set('cls_11', 5, 5, 'TA(T-K)', 't_tatk_1'); set('cls_11', 5, 6, 'TA(T-K)', 't_tatk_1'); set('cls_11', 5, 7, 'Toán TD', 't_toantuduy_1');

  set('cls_11', 6, 1, 'ĐĐ', gvcn('cls_11')); set('cls_11', 6, 2, 'TV', gvcn('cls_11')); set('cls_11', 6, 3, 'TV', gvcn('cls_11')); set('cls_11', 6, 4, 'TV', gvcn('cls_11'));
  set('cls_11', 6, 5, 'TNXH', gvcn('cls_11')); set('cls_11', 6, 6, 'NT(MT)', gvcn('cls_11'));

  // 1.2
  set('cls_12', 2, 2, 'TV', gvcn('cls_12')); set('cls_12', 2, 3, 'TV', gvcn('cls_12')); set('cls_12', 2, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 2, 5, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 6, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 7, 'GDTC', 't_gdtc_tien');

  set('cls_12', 3, 1, 'ĐĐ', gvcn('cls_12')); set('cls_12', 3, 2, 'TV', gvcn('cls_12')); set('cls_12', 3, 3, 'TV', gvcn('cls_12'));
  set('cls_12', 3, 4, 'Toán', gvcn('cls_12')); set('cls_12', 3, 5, 'TA', 't_ta_thy'); set('cls_12', 3, 6, 'TA', 't_ta_thy'); set('cls_12', 3, 7, 'TNXH', gvcn('cls_12'));

  set('cls_12', 4, 1, 'GDTC', 't_gdtc_tien'); set('cls_12', 4, 2, 'Toán', gvcn('cls_12')); set('cls_12', 4, 3, 'TV', gvcn('cls_12')); set('cls_12', 4, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 4, 5, 'TA(T-K)', 't_tatk_1'); set('cls_12', 4, 6, 'TA(T-K)', 't_tatk_1'); set('cls_12', 4, 7, 'TH', gvcn('cls_12'));

  set('cls_12', 5, 1, 'Toán', gvcn('cls_12')); set('cls_12', 5, 2, 'NT(ÂN)', 't_an_chau'); set('cls_12', 5, 3, 'TV', gvcn('cls_12')); set('cls_12', 5, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 5, 5, 'Toán TD', 't_toantuduy_1'); set('cls_12', 5, 6, 'STEM', 't_stem_1'); set('cls_12', 5, 7, 'CDS', 't_cds_1');

  set('cls_12', 6, 1, 'HĐTN(CĐ)', gvcn('cls_12')); set('cls_12', 6, 2, 'TV', gvcn('cls_12')); set('cls_12', 6, 3, 'TV', gvcn('cls_12')); set('cls_12', 6, 4, 'TV', gvcn('cls_12'));
  set('cls_12', 6, 5, 'TNXH', gvcn('cls_12')); set('cls_12', 6, 6, 'NT(MT)', gvcn('cls_12'));

  // 1.3
  set('cls_13', 2, 2, 'TV', gvcn('cls_13')); set('cls_13', 2, 3, 'TV', gvcn('cls_13')); set('cls_13', 2, 4, 'GDTC', 't_gdtc_tien');
  set('cls_13', 2, 5, 'Toán', gvcn('cls_13')); set('cls_13', 2, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 2, 7, 'TH', gvcn('cls_13'));

  set('cls_13', 3, 1, 'TV', gvcn('cls_13')); set('cls_13', 3, 2, 'TV', gvcn('cls_13')); set('cls_13', 3, 3, 'TA', 't_ta_thy'); set('cls_13', 3, 4, 'TA', 't_ta_thy');
  set('cls_13', 3, 5, 'Toán', gvcn('cls_13')); set('cls_13', 3, 6, 'HĐTN(CĐ)', gvcn('cls_13')); set('cls_13', 3, 7, 'CDS', 't_cds_1');

  set('cls_13', 4, 1, 'TV', gvcn('cls_13')); set('cls_13', 4, 2, 'TV', gvcn('cls_13')); set('cls_13', 4, 3, 'TV', gvcn('cls_13')); set('cls_13', 4, 4, 'NT(ÂN)', 't_an_chau');
  set('cls_13', 4, 5, 'TA(BN)', 't_tabn_2'); set('cls_13', 4, 6, 'TA(BN)', 't_tabn_2'); set('cls_13', 4, 7, 'STEM', 't_stem_2');

  set('cls_13', 5, 1, 'Toán', gvcn('cls_13')); set('cls_13', 5, 2, 'GDTC', 't_gdtc_tien'); set('cls_13', 5, 3, 'TV', gvcn('cls_13')); set('cls_13', 5, 4, 'TV', gvcn('cls_13'));
  set('cls_13', 5, 5, 'ĐĐ', gvcn('cls_13')); set('cls_13', 5, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 5, 7, 'Toán TD', 't_toantuduy_2');

  set('cls_13', 6, 1, 'NT(MT)', gvcn('cls_13')); set('cls_13', 6, 2, 'TV', gvcn('cls_13')); set('cls_13', 6, 3, 'TV', gvcn('cls_13')); set('cls_13', 6, 4, 'TV', gvcn('cls_13'));
  set('cls_13', 6, 5, 'TA(T-K)', 't_tatk_2'); set('cls_13', 6, 6, 'TA(T-K)', 't_tatk_2');

  // 1.4
  set('cls_14', 2, 2, 'TV', gvcn('cls_14')); set('cls_14', 2, 3, 'TV', gvcn('cls_14')); set('cls_14', 2, 4, 'NT(ÂN)', 't_an_chau');
  set('cls_14', 2, 5, 'Toán', gvcn('cls_14')); set('cls_14', 2, 6, 'TNXH', gvcn('cls_14')); set('cls_14', 2, 7, 'CDS', 't_cds_2');

  set('cls_14', 3, 1, 'Toán', gvcn('cls_14')); set('cls_14', 3, 2, 'GDTC', 't_gdtc_tien'); set('cls_14', 3, 3, 'TV', gvcn('cls_14')); set('cls_14', 3, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 3, 5, 'TA(BN)', 't_tabn_2'); set('cls_14', 3, 6, 'TA(BN)', 't_tabn_2'); set('cls_14', 3, 7, 'HĐTN(CĐ)', gvcn('cls_14'));

  set('cls_14', 4, 1, 'ĐĐ', gvcn('cls_14')); set('cls_14', 4, 2, 'Toán', gvcn('cls_14')); set('cls_14', 4, 3, 'TV', gvcn('cls_14')); set('cls_14', 4, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 4, 5, 'TA', 't_ta_thy'); set('cls_14', 4, 6, 'TA', 't_ta_thy'); set('cls_14', 4, 7, 'TNXH', gvcn('cls_14'));

  set('cls_14', 5, 1, 'NT(MT)', gvcn('cls_14')); set('cls_14', 5, 2, 'TV', gvcn('cls_14')); set('cls_14', 5, 3, 'TV', gvcn('cls_14')); set('cls_14', 5, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 5, 5, 'TA(T-K)', 't_tatk_2'); set('cls_14', 5, 6, 'TA(T-K)', 't_tatk_2'); set('cls_14', 5, 7, 'TH', gvcn('cls_14'));

  set('cls_14', 6, 1, 'GDTC', 't_gdtc_tien'); set('cls_14', 6, 2, 'TV', gvcn('cls_14')); set('cls_14', 6, 3, 'TV', gvcn('cls_14')); set('cls_14', 6, 4, 'TV', gvcn('cls_14'));
  set('cls_14', 6, 5, 'Toán TD', 't_toantuduy_2'); set('cls_14', 6, 6, 'STEM', 't_stem_2');

  // 1.5
  set('cls_15', 2, 2, 'TV', gvcn('cls_15')); set('cls_15', 2, 3, 'TV', gvcn('cls_15')); set('cls_15', 2, 4, 'TV', gvcn('cls_15'));
  set('cls_15', 2, 5, 'TA(BN)', 't_tabn_3'); set('cls_15', 2, 6, 'TA(BN)', 't_tabn_3'); set('cls_15', 2, 7, 'CDS', 't_cds_2');

  set('cls_15', 3, 1, 'TV', gvcn('cls_15')); set('cls_15', 3, 2, 'TV', gvcn('cls_15')); set('cls_15', 3, 3, 'HĐTN(CĐ)', gvcn('cls_15'));
  set('cls_15', 3, 4, 'Toán', gvcn('cls_15')); set('cls_15', 3, 5, 'TNXH', gvcn('cls_15')); set('cls_15', 3, 6, 'NT(ÂN)', 't_an_chau'); set('cls_15', 3, 7, 'GDTC', 't_gdtc_tien');

  set('cls_15', 4, 1, 'TV', gvcn('cls_15')); set('cls_15', 4, 2, 'TV', gvcn('cls_15')); set('cls_15', 4, 3, 'TA', 't_ta_thy');
  set('cls_15', 4, 4, 'TA', 't_ta_thy'); set('cls_15', 4, 5, 'Toán', gvcn('cls_15')); set('cls_15', 4, 6, 'ĐĐ', gvcn('cls_15')); set('cls_15', 4, 7, 'STEM', 't_stem_3');

  set('cls_15', 5, 1, 'TV', gvcn('cls_15')); set('cls_15', 5, 2, 'TV', gvcn('cls_15')); set('cls_15', 5, 3, 'GDTC', 't_gdtc_tien');
  set('cls_15', 5, 4, 'Toán', gvcn('cls_15')); set('cls_15', 5, 5, 'TNXH', gvcn('cls_15')); set('cls_15', 5, 6, 'TA(T-K)', 't_tatk_3'); set('cls_15', 5, 7, 'TA(T-K)', 't_tatk_3');

  set('cls_15', 6, 1, 'NT(MT)', gvcn('cls_15')); set('cls_15', 6, 2, 'TV', gvcn('cls_15')); set('cls_15', 6, 3, 'TV', gvcn('cls_15'));
  set('cls_15', 6, 4, 'TV', gvcn('cls_15')); set('cls_15', 6, 5, 'TH', 't_th_thai'); set('cls_15', 6, 6, 'Toán TD', 't_toantuduy_3');

  // 1.6
  set('cls_16', 2, 2, 'TV', gvcn('cls_16')); set('cls_16', 2, 3, 'TV', gvcn('cls_16')); set('cls_16', 2, 4, 'Toán', gvcn('cls_16'));
  set('cls_16', 2, 5, 'TNXH', gvcn('cls_16')); set('cls_16', 2, 6, 'CDS', 't_cds_2'); set('cls_16', 2, 7, 'TH', 't_th_thai');

  set('cls_16', 3, 1, 'TV', gvcn('cls_16')); set('cls_16', 3, 2, 'TV', gvcn('cls_16')); set('cls_16', 3, 3, 'GDTC', 't_gdtc_tien');
  set('cls_16', 3, 4, 'Toán', gvcn('cls_16')); set('cls_16', 3, 5, 'TA(T-K)', 't_tatk_3'); set('cls_16', 3, 6, 'TA(T-K)', 't_tatk_3'); set('cls_16', 3, 7, 'ĐĐ', gvcn('cls_16'));

  set('cls_16', 4, 1, 'TV', gvcn('cls_16')); set('cls_16', 4, 2, 'TV', gvcn('cls_16')); set('cls_16', 4, 3, 'TV', gvcn('cls_16'));
  set('cls_16', 4, 4, 'HĐTN(CĐ)', gvcn('cls_16')); set('cls_16', 4, 5, 'TA(BN)', 't_tabn_3'); set('cls_16', 4, 6, 'TA(BN)', 't_tabn_3'); set('cls_16', 4, 7, 'NT(ÂN)', 't_an_chau');

  set('cls_16', 5, 1, 'TV', gvcn('cls_16')); set('cls_16', 5, 2, 'TV', gvcn('cls_16')); set('cls_16', 5, 3, 'Toán', gvcn('cls_16'));
  set('cls_16', 5, 4, 'TNXH', gvcn('cls_16')); set('cls_16', 5, 5, 'TA', 't_ta_thy'); set('cls_16', 5, 6, 'TA', 't_ta_thy'); set('cls_16', 5, 7, 'STEM', 't_stem_3');

  set('cls_16', 6, 1, 'NT(MT)', gvcn('cls_16')); set('cls_16', 6, 2, 'GDTC', 't_gdtc_tien'); set('cls_16', 6, 3, 'TV', gvcn('cls_16'));
  set('cls_16', 6, 4, 'TV', gvcn('cls_16')); set('cls_16', 6, 5, 'TV', gvcn('cls_16')); set('cls_16', 6, 6, 'Toán TD', 't_toantuduy_3');

  // =========================================================================
  // KHỐI 2 (2.1 -> 2.6): 35 TIẾT (P1..7)
  // TV: 10 (2/day consecutive), Toán: 5 (1/day)
  // =========================================================================

  // 2.1 (GVCN: t_gvcn_21)
  // T2: P1 CC, P2 GDTC (Thầy Tiến), P3 Toán, P4 HĐTN(CĐ), P5,6 TV, P7 CDS
  // T3: P1 Toán, P2 ĐĐ, P3,4 TV, P5,6 TABN, P7 AN (Cô Châu)
  // T4: P1,2 TA (Cô Thy), P3 Toán, P4 MT, P5,6 TV, P7 TNXH (after Toán P3 & TV P5,6!)
  // T5: P1 Toán, P2,3 TV, P4 GDTC (Thầy Tiến), P5,6 TATK, P7 Toán TD
  // T6: P1 Toán, P2,3 TV, P4 TNXH (after Toán P1 & TV P2,3!), P5 STEM, P6 TH (Thầy Thái), P7 SHL
  set('cls_21', 2, 2, 'GDTC', 't_gdtc_tien'); set('cls_21', 2, 3, 'Toán', gvcn('cls_21')); set('cls_21', 2, 4, 'HĐTN(CĐ)', gvcn('cls_21'));
  set('cls_21', 2, 5, 'TV', gvcn('cls_21')); set('cls_21', 2, 6, 'TV', gvcn('cls_21')); set('cls_21', 2, 7, 'CDS', 't_cds_1');

  set('cls_21', 3, 1, 'Toán', gvcn('cls_21')); set('cls_21', 3, 2, 'ĐĐ', gvcn('cls_21')); set('cls_21', 3, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 3, 4, 'TV', gvcn('cls_21')); set('cls_21', 3, 5, 'TA(BN)', 't_tabn_1'); set('cls_21', 3, 6, 'TA(BN)', 't_tabn_1'); set('cls_21', 3, 7, 'NT(ÂN)', 't_an_chau');

  set('cls_21', 4, 1, 'TA', 't_ta_thy'); set('cls_21', 4, 2, 'TA', 't_ta_thy'); set('cls_21', 4, 3, 'Toán', gvcn('cls_21'));
  set('cls_21', 4, 4, 'NT(MT)', gvcn('cls_21')); set('cls_21', 4, 5, 'TV', gvcn('cls_21')); set('cls_21', 4, 6, 'TV', gvcn('cls_21')); set('cls_21', 4, 7, 'TNXH', gvcn('cls_21'));

  set('cls_21', 5, 1, 'Toán', gvcn('cls_21')); set('cls_21', 5, 2, 'TV', gvcn('cls_21')); set('cls_21', 5, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 5, 4, 'GDTC', 't_gdtc_tien'); set('cls_21', 5, 5, 'TA(T-K)', 't_tatk_1'); set('cls_21', 5, 6, 'TA(T-K)', 't_tatk_1'); set('cls_21', 5, 7, 'Toán TD', 't_toantuduy_1');

  set('cls_21', 6, 1, 'Toán', gvcn('cls_21')); set('cls_21', 6, 2, 'TV', gvcn('cls_21')); set('cls_21', 6, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 6, 4, 'TNXH', gvcn('cls_21')); set('cls_21', 6, 5, 'STEM', 't_stem_1'); set('cls_21', 6, 6, 'TH', 't_th_thai');

  // 2.2 (GVCN: t_gvcn_22)
  // T2: P1 CC, P2 Toán, P3,4 TV, P5,6 TA (Cô Tâm), P7 CDS
  // T3: P1 Toán, P2 AN (Cô Châu), P3 ĐĐ, P4 GDTC (Thầy Tiến), P5,6 TV, P7 STEM
  // T4: P1 Toán, P2 HĐTN(CĐ), P3,4 TV, P5,6 TABN, P7 TNXH (after Toán P1 & TV P3,4!)
  // T5: P1 Toán, P2,3 TV, P4 TH (Thầy Thái), P5,6 TATK, P7 Toán TD
  // T6: P1 Toán, P2 MT, P3,4 TV, P5 GDTC (Thầy Tiến), P6 TNXH (after Toán P1 & TV P3,4!), P7 SHL
  set('cls_22', 2, 2, 'Toán', gvcn('cls_22')); set('cls_22', 2, 3, 'TV', gvcn('cls_22')); set('cls_22', 2, 4, 'TV', gvcn('cls_22'));
  set('cls_22', 2, 5, 'TA', 't_ta_tam'); set('cls_22', 2, 6, 'TA', 't_ta_tam'); set('cls_22', 2, 7, 'CDS', 't_cds_1');

  set('cls_22', 3, 1, 'Toán', gvcn('cls_22')); set('cls_22', 3, 2, 'NT(ÂN)', 't_an_chau'); set('cls_22', 3, 3, 'ĐĐ', gvcn('cls_22'));
  set('cls_22', 3, 4, 'GDTC', 't_gdtc_tien'); set('cls_22', 3, 5, 'TV', gvcn('cls_22')); set('cls_22', 3, 6, 'TV', gvcn('cls_22')); set('cls_22', 3, 7, 'STEM', 't_stem_1');

  set('cls_22', 4, 1, 'Toán', gvcn('cls_22')); set('cls_22', 4, 2, 'HĐTN(CĐ)', gvcn('cls_22')); set('cls_22', 4, 3, 'TV', gvcn('cls_22'));
  set('cls_22', 4, 4, 'TV', gvcn('cls_22')); set('cls_22', 4, 5, 'TA(BN)', 't_tabn_1'); set('cls_22', 4, 6, 'TA(BN)', 't_tabn_1'); set('cls_22', 4, 7, 'TNXH', gvcn('cls_22'));

  set('cls_22', 5, 1, 'Toán', gvcn('cls_22')); set('cls_22', 5, 2, 'TV', gvcn('cls_22')); set('cls_22', 5, 3, 'TV', gvcn('cls_22'));
  set('cls_22', 5, 4, 'TH', 't_th_thai'); set('cls_22', 5, 5, 'TA(T-K)', 't_tatk_1'); set('cls_22', 5, 6, 'TA(T-K)', 't_tatk_1'); set('cls_22', 5, 7, 'Toán TD', 't_toantuduy_1');

  set('cls_22', 6, 1, 'Toán', gvcn('cls_22')); set('cls_22', 6, 2, 'NT(MT)', gvcn('cls_22')); set('cls_22', 6, 3, 'TV', gvcn('cls_22'));
  set('cls_22', 6, 4, 'TV', gvcn('cls_22')); set('cls_22', 6, 5, 'GDTC', 't_gdtc_tien'); set('cls_22', 6, 6, 'TNXH', gvcn('cls_22'));

  // 2.3 (GVCN: t_gvcn_23)
  // T2: P1 CC, P2 Toán, P3,4 TV, P5 GDTC (Thầy Tiến), P6 TNXH (after Toán P2 & TV P3,4!), P7 CDS
  // T3: P1 Toán, P2 HĐTN(CĐ), P3,4 TV, P5,6 TABN, P7 STEM
  // T4: P1 Toán, P2 MT, P3,4 TA (Cô Tâm), P5,6 TV, P7 TNXH (after Toán P1 & TV P5,6!)
  // T5: P1 Toán, P2 ĐĐ, P3,4 TV, P5,6 TATK, P7 GDTC (Thầy Tiến)
  // T6: P1 Toán, P2 AN (Cô Châu), P3,4 TV, P5 Toán TD, P6 TH (Thầy Thái), P7 SHL
  set('cls_23', 2, 2, 'Toán', gvcn('cls_23')); set('cls_23', 2, 3, 'TV', gvcn('cls_23')); set('cls_23', 2, 4, 'TV', gvcn('cls_23'));
  set('cls_23', 2, 5, 'GDTC', 't_gdtc_tien'); set('cls_23', 2, 6, 'TNXH', gvcn('cls_23')); set('cls_23', 2, 7, 'CDS', 't_cds_1');

  set('cls_23', 3, 1, 'Toán', gvcn('cls_23')); set('cls_23', 3, 2, 'TH', 't_th_thai'); set('cls_23', 3, 3, 'TV', gvcn('cls_23'));
  set('cls_23', 3, 4, 'TV', gvcn('cls_23')); set('cls_23', 3, 5, 'TA(BN)', 't_tabn_2'); set('cls_23', 3, 6, 'TA(BN)', 't_tabn_2'); set('cls_23', 3, 7, 'STEM', 't_stem_2');

  set('cls_23', 4, 1, 'Toán', gvcn('cls_23')); set('cls_23', 4, 2, 'NT(MT)', gvcn('cls_23')); set('cls_23', 4, 3, 'TA', 't_ta_tam');
  set('cls_23', 4, 4, 'TA', 't_ta_tam'); set('cls_23', 4, 5, 'TV', gvcn('cls_23')); set('cls_23', 4, 6, 'TV', gvcn('cls_23')); set('cls_23', 4, 7, 'TNXH', gvcn('cls_23'));

  set('cls_23', 5, 1, 'Toán', gvcn('cls_23')); set('cls_23', 5, 2, 'ĐĐ', gvcn('cls_23')); set('cls_23', 5, 3, 'TV', gvcn('cls_23'));
  set('cls_23', 5, 4, 'TV', gvcn('cls_23')); set('cls_23', 5, 5, 'TA(T-K)', 't_tatk_2'); set('cls_23', 5, 6, 'TA(T-K)', 't_tatk_2'); set('cls_23', 5, 7, 'GDTC', 't_gdtc_tien');

  set('cls_23', 6, 1, 'Toán', gvcn('cls_23')); set('cls_23', 6, 2, 'NT(ÂN)', 't_an_chau'); set('cls_23', 6, 3, 'TV', gvcn('cls_23'));
  set('cls_23', 6, 4, 'TV', gvcn('cls_23')); set('cls_23', 6, 5, 'Toán TD', 't_toantuduy_2'); set('cls_23', 6, 6, 'HĐTN(CĐ)', gvcn('cls_23'));

  // 2.4 (GVCN: t_gvcn_24)
  // T2: P1 CC, P2 Toán, P3 HĐTN(CĐ), P4 TH (Thầy Thái), P5,6 TV, P7 TNXH (after Toán P2 & TV P5,6!)
  // T3: P1 Toán, P2 ĐĐ, P3,4 TV, P5,6 TABN, P7 STEM
  // T4: P1 Toán, P2 GDTC (Thầy Tiến), P3,4 TV, P5,6 TA (Cô Tâm), P7 CDS
  // T5: P1 Toán, P2 MT, P3 AN (Cô Châu), P4 GDTC (wait, GDTC is T2 P6, T4 P2. So T5 P4 is empty/GVCN!), P5,6 TATK, P7 Toán TD -> make T5: P1 Toán, P2 MT, P3 AN (Cô Châu), P4 ĐĐ (already at T3? make T5 P4 HĐTN(CĐ) or TV?), let's make T5 P1 Toán, P2 MT, P3 AN (Cô Châu), P4 Toán TD -> no, Toán TD is afternoon. Make T5 P1 Toán, P2 MT, P3 AN, P4 TV? No, TV is 2 consecutive. So T5 P1 Toán, P2 MT, P3,4 TV, P5,6 TATK, P7 Toán TD. And T3: P1 Toán, P2 ĐĐ, P3 HĐTN(CĐ), P4 AN? No, AN is T5 P3. T3: P1 Toán, P2 ĐĐ, P3,4 TV, P5,6 TABN, P7 STEM. And T2: P1 CC, P2 Toán, P3 HĐTN(CĐ), P4 TH (Thầy Thái), P5,6 TV, P7 TNXH. And T6: P1 Toán, P2 GDTC (Thầy Tiến - wait, T2 P6 and T4 P2 GDTC!).
  // Let's refine 2.4:
  // GDTC: T2 P6, T4 P2 (Thầy Tiến)
  // AN: T5 P3 (Cô Châu)
  // TH: T2 P4 (Thầy Thái)
  // TA: T4 P5,6 (Cô Tâm)
  // TABN: T3 P5,6
  // TATK: T5 P5,6
  // TV 10: T2 P2,3; T3 P3,4; T4 P3,4; T5 P1,2 (wait, Toán P1? Then TV P2,3 and Toán P4!); T6 P3,4
  // Toán: T2 P5, T3 P1, T4 P1, T5 P4, T6 P1
  // TNXH: T2 P7 (after Toán P5 & TV P2,3), T6 P6 (after Toán P1 & TV P3,4)
  // CDS: T3 P7. STEM: T4 P7. Toán TD: T5 P7.
  // ĐĐ: T3 P2. MT: T6 P2. HĐTN(CĐ): T6 P5.
  set('cls_24', 2, 2, 'TV', gvcn('cls_24')); set('cls_24', 2, 3, 'TV', gvcn('cls_24')); set('cls_24', 2, 4, 'TH', 't_th_thai');
  set('cls_24', 2, 5, 'Toán', gvcn('cls_24')); set('cls_24', 2, 6, 'GDTC', 't_gdtc_tien'); set('cls_24', 2, 7, 'TNXH', gvcn('cls_24'));

  set('cls_24', 3, 1, 'Toán', gvcn('cls_24')); set('cls_24', 3, 2, 'ĐĐ', gvcn('cls_24')); set('cls_24', 3, 3, 'TV', gvcn('cls_24'));
  set('cls_24', 3, 4, 'TV', gvcn('cls_24')); set('cls_24', 3, 5, 'TA(BN)', 't_tabn_2'); set('cls_24', 3, 6, 'TA(BN)', 't_tabn_2'); set('cls_24', 3, 7, 'CDS', 't_cds_2');

  set('cls_24', 4, 1, 'Toán', gvcn('cls_24')); set('cls_24', 4, 2, 'GDTC', 't_gdtc_tien'); set('cls_24', 4, 3, 'TV', gvcn('cls_24'));
  set('cls_24', 4, 4, 'TV', gvcn('cls_24')); set('cls_24', 4, 5, 'TA', 't_ta_tam'); set('cls_24', 4, 6, 'TA', 't_ta_tam'); set('cls_24', 4, 7, 'STEM', 't_stem_2');

  set('cls_24', 5, 1, 'TV', gvcn('cls_24')); set('cls_24', 5, 2, 'TV', gvcn('cls_24')); set('cls_24', 5, 3, 'NT(ÂN)', 't_an_chau');
  set('cls_24', 5, 4, 'Toán', gvcn('cls_24')); set('cls_24', 5, 5, 'TA(T-K)', 't_tatk_2'); set('cls_24', 5, 6, 'TA(T-K)', 't_tatk_2'); set('cls_24', 5, 7, 'Toán TD', 't_toantuduy_2');

  set('cls_24', 6, 1, 'Toán', gvcn('cls_24')); set('cls_24', 6, 2, 'NT(MT)', gvcn('cls_24')); set('cls_24', 6, 3, 'TV', gvcn('cls_24'));
  set('cls_24', 6, 4, 'TV', gvcn('cls_24')); set('cls_24', 6, 5, 'HĐTN(CĐ)', gvcn('cls_24')); set('cls_24', 6, 6, 'TNXH', gvcn('cls_24'));

  // 2.5 (GVCN: t_gvcn_25)
  // GDTC: T4 P7, T6 P5 (wait, T6 P5 Thầy Tiến is 2.2! T6 P6 Thầy Tiến is free!) -> GDTC: T3 P3 (wait, 1.6 is T3 P3), T3 P4 (free!), T5 P7 (2.3 is T5 P7), T4 P7 (free!), T6 P6 (free!) -> GDTC: T4 P7, T6 P6!
  // AN: T2 P3 (Cô Châu)
  // TH: T5 P6 (Thầy Thái)
  // TA: T6 P1,2 (Cô Tâm)
  // TABN: T3 P5,6
  // TATK: T4 P5,6
  // TV 10: T2 P4,5; T3 P3,4; T4 P3,4; T5 P3,4; T6 P3,4
  // Toán: T2 P2; T3 P1; T4 P1; T5 P1; T6 P5
  // TNXH: T2 P6 (after Toán P2 & TV P4,5), T5 P5 (after Toán P1 & TV P3,4)
  // CDS: T2 P7. STEM: T3 P7. Toán TD: T5 P7.
  // ĐĐ: T3 P2. MT: T5 P2. HĐTN(CĐ): T4 P2.
  set('cls_25', 2, 2, 'Toán', gvcn('cls_25')); set('cls_25', 2, 3, 'NT(ÂN)', 't_an_chau'); set('cls_25', 2, 4, 'TV', gvcn('cls_25'));
  set('cls_25', 2, 5, 'TV', gvcn('cls_25')); set('cls_25', 2, 6, 'TNXH', gvcn('cls_25')); set('cls_25', 2, 7, 'CDS', 't_cds_2');

  set('cls_25', 3, 1, 'Toán', gvcn('cls_25')); set('cls_25', 3, 2, 'ĐĐ', gvcn('cls_25')); set('cls_25', 3, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 3, 4, 'TV', gvcn('cls_25')); set('cls_25', 3, 5, 'TA(BN)', 't_tabn_3'); set('cls_25', 3, 6, 'TA(BN)', 't_tabn_3'); set('cls_25', 3, 7, 'STEM', 't_stem_3');

  set('cls_25', 4, 1, 'Toán', gvcn('cls_25')); set('cls_25', 4, 2, 'HĐTN(CĐ)', gvcn('cls_25')); set('cls_25', 4, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 4, 4, 'TV', gvcn('cls_25')); set('cls_25', 4, 5, 'TA(T-K)', 't_tatk_3'); set('cls_25', 4, 6, 'TA(T-K)', 't_tatk_3'); set('cls_25', 4, 7, 'GDTC', 't_gdtc_tien');

  set('cls_25', 5, 1, 'Toán', gvcn('cls_25')); set('cls_25', 5, 2, 'NT(MT)', gvcn('cls_25')); set('cls_25', 5, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 5, 4, 'TV', gvcn('cls_25')); set('cls_25', 5, 5, 'TNXH', gvcn('cls_25')); set('cls_25', 5, 6, 'TH', 't_th_thai'); set('cls_25', 5, 7, 'Toán TD', 't_toantuduy_3');

  set('cls_25', 6, 1, 'TA', 't_ta_tam'); set('cls_25', 6, 2, 'TA', 't_ta_tam'); set('cls_25', 6, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 6, 4, 'TV', gvcn('cls_25')); set('cls_25', 6, 5, 'Toán', gvcn('cls_25')); set('cls_25', 6, 6, 'GDTC', 't_gdtc_tien');

  // 2.6 (GVCN: t_gvcn_26 - Tự dạy GDTC & AN)
  // GDTC: T2 P3, T6 P2 (GVCN)
  // AN: T3 P5 (GVCN)
  // TH: T4 P7 (Thầy Thái)
  // TA: T6 P3,4 (Cô Tâm)
  // TABN: T4 P5,6
  // TATK: T5 P5,6
  // TV 10: T2 P5,6; T3 P3,4; T4 P3,4; T5 P2,3; T6 P5,6
  // Toán: T2 P2; T3 P1; T4 P1; T5 P1; T6 P1
  // TNXH: T3 P6 (after Toán P1 & TV P3,4), T5 P4 (after Toán P1 & TV P2,3)
  // CDS: T2 P7. STEM: T3 P7. Toán TD: T5 P7.
  // ĐĐ: T3 P2. MT: T4 P2. HĐTN(CĐ): T2 P4.
  set('cls_26', 2, 2, 'Toán', gvcn('cls_26')); set('cls_26', 2, 3, 'GDTC', gvcn('cls_26')); set('cls_26', 2, 4, 'HĐTN(CĐ)', gvcn('cls_26'));
  set('cls_26', 2, 5, 'TV', gvcn('cls_26')); set('cls_26', 2, 6, 'TV', gvcn('cls_26')); set('cls_26', 2, 7, 'CDS', 't_cds_2');

  set('cls_26', 3, 1, 'Toán', gvcn('cls_26')); set('cls_26', 3, 2, 'ĐĐ', gvcn('cls_26')); set('cls_26', 3, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 3, 4, 'TV', gvcn('cls_26')); set('cls_26', 3, 5, 'NT(ÂN)', gvcn('cls_26')); set('cls_26', 3, 6, 'TNXH', gvcn('cls_26')); set('cls_26', 3, 7, 'STEM', 't_stem_3');

  set('cls_26', 4, 1, 'Toán', gvcn('cls_26')); set('cls_26', 4, 2, 'NT(MT)', gvcn('cls_26')); set('cls_26', 4, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 4, 4, 'TV', gvcn('cls_26')); set('cls_26', 4, 5, 'TA(BN)', 't_tabn_3'); set('cls_26', 4, 6, 'TA(BN)', 't_tabn_3'); set('cls_26', 4, 7, 'TH', 't_th_thai');

  set('cls_26', 5, 1, 'Toán', gvcn('cls_26')); set('cls_26', 5, 2, 'TV', gvcn('cls_26')); set('cls_26', 5, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 5, 4, 'TNXH', gvcn('cls_26')); set('cls_26', 5, 5, 'TA(T-K)', 't_tatk_3'); set('cls_26', 5, 6, 'TA(T-K)', 't_tatk_3'); set('cls_26', 5, 7, 'Toán TD', 't_toantuduy_3');

  set('cls_26', 6, 1, 'Toán', gvcn('cls_26')); set('cls_26', 6, 2, 'GDTC', gvcn('cls_26')); set('cls_26', 6, 3, 'TA', 't_ta_tam');
  set('cls_26', 6, 4, 'TA', 't_ta_tam'); set('cls_26', 6, 5, 'TV', gvcn('cls_26')); set('cls_26', 6, 6, 'TV', gvcn('cls_26'));

  const slots: ScheduleSlot[] = [];
  for (const c of initialClasses) {
    for (let d = 2; d <= 6; d++) {
      for (let p = 1; p <= 8; p++) {
        if (g[c.id][d][p]) {
          slots.push({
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

  return { slots, grid: g };
}

const res = generateAll29();
const c12 = validateSchedule(res.slots.filter(s => s.classId.startsWith('cls_1') || s.classId.startsWith('cls_2')), initialClasses.filter(c => c.grade === 1 || c.grade === 2), initialSubjects, initialTeachers);
console.log(`Grade 1 & 2 conflicts: ${c12.length}`);
if (c12.length > 0) {
  c12.forEach((c, idx) => console.log(`${idx + 1}. [${c.type}] ${c.message}`));
} else {
  console.log('🎉 Grade 1 & 2 are 100% PERFECT with 0 conflicts!');
}

