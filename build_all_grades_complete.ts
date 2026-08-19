import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

interface Cell {
  s: string;
  t?: string;
}

type TimetableGrid = { [cId: string]: { [day: number]: { [p: number]: Cell } } };

export function buildCompleteAll29(): ScheduleSlot[] {
  const g: TimetableGrid = {};
  for (const c of initialClasses) {
    g[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const set = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
    const sub = initialSubjects.find((s) => s.code === sCode || s.id === sCode);
    if (!sub) throw new Error(`Subject not found for ${sCode}`);
    if (g[cId][d][p]) {
      console.warn(`[REPLACE] ${cId} Day ${d} P${p}: ${g[cId][d][p].s} -> ${sub.id}`);
    }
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
  // =========================================================================
  // 2.1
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

  // 2.2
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

  // 2.3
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

  // 2.4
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

  // 2.5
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

  // 2.6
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

  // =========================================================================
  // KHỐI 3 (3.1 -> 3.6): 38 TIẾT
  // =========================================================================
  // 3.1: GDTC Cô Nhí (T2 P2, T4 P7), AN Cô Châu (T3 P5), TH Thầy Thái (T6 P4), TA Cô Thy (T2 P3,4 & T5 P1,2), TABN (T4 P5,6), TATK (T5 P5,6), IC3 (T3 P7,8)
  set('cls_31', 2, 2, 'GDTC', 't_tpt_nhi'); set('cls_31', 2, 3, 'TA', 't_ta_thy'); set('cls_31', 2, 4, 'TA', 't_ta_thy');
  set('cls_31', 2, 5, 'TV', gvcn('cls_31')); set('cls_31', 2, 6, 'TV', gvcn('cls_31')); set('cls_31', 2, 7, 'STEM', 't_stem_1'); set('cls_31', 2, 8, 'CLB', gvcn('cls_31'));

  set('cls_31', 3, 1, 'Toán', gvcn('cls_31')); set('cls_31', 3, 2, 'TV', gvcn('cls_31')); set('cls_31', 3, 3, 'TNXH', gvcn('cls_31'));
  set('cls_31', 3, 4, 'ĐĐ', gvcn('cls_31')); set('cls_31', 3, 5, 'NT(ÂN)', 't_an_chau'); set('cls_31', 3, 6, 'KNS', 't_kns_1'); set('cls_31', 3, 7, 'IC3', 't_ic3_1'); set('cls_31', 3, 8, 'IC3', 't_ic3_1');

  set('cls_31', 4, 1, 'Toán', gvcn('cls_31')); set('cls_31', 4, 2, 'HĐTN(CĐ)', gvcn('cls_31')); set('cls_31', 4, 3, 'TV', gvcn('cls_31'));
  set('cls_31', 4, 4, 'TV', gvcn('cls_31')); set('cls_31', 4, 5, 'TA(BN)', 't_tabn_1'); set('cls_31', 4, 6, 'TA(BN)', 't_tabn_1'); set('cls_31', 4, 7, 'GDTC', 't_tpt_nhi'); set('cls_31', 4, 8, 'CN', gvcn('cls_31'));

  set('cls_31', 5, 1, 'TA', 't_ta_thy'); set('cls_31', 5, 2, 'TA', 't_ta_thy'); set('cls_31', 5, 3, 'Toán', gvcn('cls_31'));
  set('cls_31', 5, 4, 'TV', gvcn('cls_31')); set('cls_31', 5, 5, 'TA(T-K)', 't_tatk_1'); set('cls_31', 5, 6, 'TA(T-K)', 't_tatk_1'); set('cls_31', 5, 7, 'Toán TD', 't_toantuduy_1'); set('cls_31', 5, 8, 'NT(MT)', gvcn('cls_31'));

  set('cls_31', 6, 1, 'Toán', gvcn('cls_31')); set('cls_31', 6, 2, 'TV', gvcn('cls_31')); set('cls_31', 6, 3, 'TNXH', gvcn('cls_31'));
  set('cls_31', 6, 4, 'TH', 't_th_thai');

  // 3.2: GDTC Thầy Phong (T2 P2, T4 P7), AN Cô Châu (T5 P5), TH Thầy Thái (T2 P3), TA Cô Thy (T3 P1,2 & T6 P1,2), TABN (T2 P5,6), TATK (T3 P5,6), IC3 (T4 P5,6)
  set('cls_32', 2, 2, 'GDTC', 't_gdtc_phong'); set('cls_32', 2, 3, 'TH', 't_th_thai'); set('cls_32', 2, 4, 'Toán', gvcn('cls_32'));
  set('cls_32', 2, 5, 'TA(BN)', 't_tabn_1'); set('cls_32', 2, 6, 'TA(BN)', 't_tabn_1'); set('cls_32', 2, 7, 'TV', gvcn('cls_32')); set('cls_32', 2, 8, 'TV', gvcn('cls_32'));

  set('cls_32', 3, 1, 'TA', 't_ta_thy'); set('cls_32', 3, 2, 'TA', 't_ta_thy'); set('cls_32', 3, 3, 'Toán', gvcn('cls_32'));
  set('cls_32', 3, 4, 'TV', gvcn('cls_32')); set('cls_32', 3, 5, 'TA(T-K)', 't_tatk_1'); set('cls_32', 3, 6, 'TA(T-K)', 't_tatk_1'); set('cls_32', 3, 7, 'STEM', 't_stem_1'); set('cls_32', 3, 8, 'CLB', gvcn('cls_32'));

  set('cls_32', 4, 1, 'Toán', gvcn('cls_32')); set('cls_32', 4, 2, 'ĐĐ', gvcn('cls_32')); set('cls_32', 4, 3, 'TV', gvcn('cls_32'));
  set('cls_32', 4, 4, 'TV', gvcn('cls_32')); set('cls_32', 4, 5, 'IC3', 't_ic3_1'); set('cls_32', 4, 6, 'IC3', 't_ic3_1'); set('cls_32', 4, 7, 'GDTC', 't_gdtc_phong'); set('cls_32', 4, 8, 'TNXH', gvcn('cls_32'));

  set('cls_32', 5, 1, 'Toán', gvcn('cls_32')); set('cls_32', 5, 2, 'HĐTN(CĐ)', gvcn('cls_32')); set('cls_32', 5, 3, 'TV', gvcn('cls_32'));
  set('cls_32', 5, 4, 'NT(MT)', gvcn('cls_32')); set('cls_32', 5, 5, 'NT(ÂN)', 't_an_chau'); set('cls_32', 5, 6, 'CN', gvcn('cls_32')); set('cls_32', 5, 7, 'Toán TD', 't_toantuduy_1'); set('cls_32', 5, 8, 'KNS', 't_kns_1');

  set('cls_32', 6, 1, 'TA', 't_ta_thy'); set('cls_32', 6, 2, 'TA', 't_ta_thy'); set('cls_32', 6, 3, 'Toán', gvcn('cls_32'));
  set('cls_32', 6, 4, 'TV', gvcn('cls_32')); set('cls_32', 6, 5, 'TNXH', gvcn('cls_32'));

  // 3.3: GDTC Thầy Phong (T2 P3, T5 P7), AN Cô Châu (T4 P3), TH Thầy Thái (T6 P3), TA Cô Tâm (T2 P5,6 - wait, T2 P2,3 is TA Tâm! But T2 P3 is GDTC Phong. Let's make TA Tâm: T2 P5,6 & T4 P1,2), TABN (T3 P5,6), TATK (T5 P5,6), IC3 (T4 P7,8)
  set('cls_33', 2, 2, 'Toán', gvcn('cls_33')); set('cls_33', 2, 3, 'GDTC', 't_gdtc_phong'); set('cls_33', 2, 4, 'HĐTN(CĐ)', gvcn('cls_33'));
  set('cls_33', 2, 5, 'TA', 't_ta_tam'); set('cls_33', 2, 6, 'TA', 't_ta_tam'); set('cls_33', 2, 7, 'TV', gvcn('cls_33')); set('cls_33', 2, 8, 'TV', gvcn('cls_33'));

  set('cls_33', 3, 1, 'Toán', gvcn('cls_33')); set('cls_33', 3, 2, 'ĐĐ', gvcn('cls_33')); set('cls_33', 3, 3, 'TV', gvcn('cls_33'));
  set('cls_33', 3, 4, 'TNXH', gvcn('cls_33')); set('cls_33', 3, 5, 'TA(BN)', 't_tabn_2'); set('cls_33', 3, 6, 'TA(BN)', 't_tabn_2'); set('cls_33', 3, 7, 'STEM', 't_stem_2'); set('cls_33', 3, 8, 'CLB', gvcn('cls_33'));

  set('cls_33', 4, 1, 'TA', 't_ta_tam'); set('cls_33', 4, 2, 'TA', 't_ta_tam'); set('cls_33', 4, 3, 'NT(ÂN)', 't_an_chau');
  set('cls_33', 4, 4, 'Toán', gvcn('cls_33')); set('cls_33', 4, 5, 'TV', gvcn('cls_33')); set('cls_33', 4, 6, 'TV', gvcn('cls_33')); set('cls_33', 4, 7, 'IC3', 't_ic3_2'); set('cls_33', 4, 8, 'IC3', 't_ic3_2');

  set('cls_33', 5, 1, 'Toán', gvcn('cls_33')); set('cls_33', 5, 2, 'CN', gvcn('cls_33')); set('cls_33', 5, 3, 'TV', gvcn('cls_33'));
  set('cls_33', 5, 4, 'NT(MT)', gvcn('cls_33')); set('cls_33', 5, 5, 'TA(T-K)', 't_tatk_2'); set('cls_33', 5, 6, 'TA(T-K)', 't_tatk_2'); set('cls_33', 5, 7, 'GDTC', 't_gdtc_phong'); set('cls_33', 5, 8, 'Toán TD', 't_toantuduy_2');

  set('cls_33', 6, 1, 'Toán', gvcn('cls_33')); set('cls_33', 6, 2, 'TV', gvcn('cls_33')); set('cls_33', 6, 3, 'TH', 't_th_thai');
  set('cls_33', 6, 4, 'TNXH', gvcn('cls_33')); set('cls_33', 6, 5, 'KNS', 't_kns_2');

  // 3.4: GDTC Thầy Phong (T3 P2, T5 P8), AN Cô Châu (T6 P4), TH Thầy Thái (T4 P4), TA Cô Tâm (T3 P3,4 & T5 P1,2), TABN (T2 P5,6), TATK (T4 P5,6), IC3 (T2 P7,8)
  set('cls_34', 2, 2, 'Toán', gvcn('cls_34')); set('cls_34', 2, 3, 'TV', gvcn('cls_34')); set('cls_34', 2, 4, 'TV', gvcn('cls_34'));
  set('cls_34', 2, 5, 'TA(BN)', 't_tabn_2'); set('cls_34', 2, 6, 'TA(BN)', 't_tabn_2'); set('cls_34', 2, 7, 'IC3', 't_ic3_2'); set('cls_34', 2, 8, 'IC3', 't_ic3_2');

  set('cls_34', 3, 1, 'Toán', gvcn('cls_34')); set('cls_34', 3, 2, 'GDTC', 't_gdtc_phong'); set('cls_34', 3, 3, 'TA', 't_ta_tam');
  set('cls_34', 3, 4, 'TA', 't_ta_tam'); set('cls_34', 3, 5, 'TV', gvcn('cls_34')); set('cls_34', 3, 6, 'TNXH', gvcn('cls_34')); set('cls_34', 3, 7, 'STEM', 't_stem_2'); set('cls_34', 3, 8, 'CLB', gvcn('cls_34'));

  set('cls_34', 4, 1, 'Toán', gvcn('cls_34')); set('cls_34', 4, 2, 'ĐĐ', gvcn('cls_34')); set('cls_34', 4, 3, 'HĐTN(CĐ)', gvcn('cls_34'));
  set('cls_34', 4, 4, 'TH', 't_th_thai'); set('cls_34', 4, 5, 'TA(T-K)', 't_tatk_2'); set('cls_34', 4, 6, 'TA(T-K)', 't_tatk_2'); set('cls_34', 4, 7, 'TV', gvcn('cls_34')); set('cls_34', 4, 8, 'TV', gvcn('cls_34'));

  set('cls_34', 5, 1, 'TA', 't_ta_tam'); set('cls_34', 5, 2, 'TA', 't_ta_tam'); set('cls_34', 5, 3, 'Toán', gvcn('cls_34'));
  set('cls_34', 5, 4, 'TV', gvcn('cls_34')); set('cls_34', 5, 5, 'CN', gvcn('cls_34')); set('cls_34', 5, 6, 'NT(MT)', gvcn('cls_34')); set('cls_34', 5, 7, 'Toán TD', 't_toantuduy_2'); set('cls_34', 5, 8, 'GDTC', 't_gdtc_phong');

  set('cls_34', 6, 1, 'Toán', gvcn('cls_34')); set('cls_34', 6, 2, 'TV', gvcn('cls_34')); set('cls_34', 6, 3, 'TNXH', gvcn('cls_34'));
  set('cls_34', 6, 4, 'NT(ÂN)', 't_an_chau'); set('cls_34', 6, 5, 'KNS', 't_kns_2');

  // 3.5: GDTC Thầy Phong (T3 P3, T6 P2), AN Cô Châu (T2 P5), TH Thầy Thái (T5 P3), TA Cô Tâm (T3 P1,2 & T5 P1,2 - wait, T5 P1,2 is 3.4. Let's make 3.5 TA: T4 P1,2 - wait, 3.3 is T4 P1,2. Let's look at Cô Tâm free slots:
  // T2: P2,3 (3.3) & P5,6 (2.2) -> P3,4 free
  // T3: P3,4 (3.4) & P1,2 (3.5) -> Perfect!
  // T4: P1,2 (3.3) & P3,4 (2.3) & P5,6 (2.4)
  // T5: P1,2 (3.4) & P3,4 (3.5) -> Perfect!
  // T6: P1,2 (2.5) & P3,4 (2.6)
  // So 3.5 TA Cô Tâm is T3 P1,2 & T5 P3,4!
  // 3.5: GDTC Thầy Phong: T3 P3 (after TA) & T6 P2!
  // 3.5: AN Cô Châu: T2 P5
  // 3.5: TH Thầy Thái: T5 P5 (free for Thai)
  // 3.5: TABN: T4 P5,6
  // 3.5: TATK: T3 P7,8
  // 3.5: IC3: T2 P7,8
  set('cls_35', 2, 2, 'Toán', gvcn('cls_35')); set('cls_35', 2, 3, 'TV', gvcn('cls_35')); set('cls_35', 2, 4, 'TV', gvcn('cls_35'));
  set('cls_35', 2, 5, 'NT(ÂN)', 't_an_chau'); set('cls_35', 2, 6, 'ĐĐ', gvcn('cls_35')); set('cls_35', 2, 7, 'IC3', 't_ic3_3'); set('cls_35', 2, 8, 'IC3', 't_ic3_3');

  set('cls_35', 3, 1, 'TA', 't_ta_tam'); set('cls_35', 3, 2, 'TA', 't_ta_tam'); set('cls_35', 3, 3, 'GDTC', 't_gdtc_phong');
  set('cls_35', 3, 4, 'Toán', gvcn('cls_35')); set('cls_35', 3, 5, 'TV', gvcn('cls_35')); set('cls_35', 3, 6, 'TNXH', gvcn('cls_35')); set('cls_35', 3, 7, 'TA(T-K)', 't_tatk_3'); set('cls_35', 3, 8, 'TA(T-K)', 't_tatk_3');

  set('cls_35', 4, 1, 'Toán', gvcn('cls_35')); set('cls_35', 4, 2, 'HĐTN(CĐ)', gvcn('cls_35')); set('cls_35', 4, 3, 'TV', gvcn('cls_35'));
  set('cls_35', 4, 4, 'TV', gvcn('cls_35')); set('cls_35', 4, 5, 'TA(BN)', 't_tabn_3'); set('cls_35', 4, 6, 'TA(BN)', 't_tabn_3'); set('cls_35', 4, 7, 'STEM', 't_stem_3'); set('cls_35', 4, 8, 'CLB', gvcn('cls_35'));

  set('cls_35', 5, 1, 'Toán', gvcn('cls_35')); set('cls_35', 5, 2, 'TV', gvcn('cls_35')); set('cls_35', 5, 3, 'TA', 't_ta_tam');
  set('cls_35', 5, 4, 'TA', 't_ta_tam'); set('cls_35', 5, 5, 'TH', 't_th_thai'); set('cls_35', 5, 6, 'CN', gvcn('cls_35')); set('cls_35', 5, 7, 'Toán TD', 't_toantuduy_3'); set('cls_35', 5, 8, 'NT(MT)', gvcn('cls_35'));

  set('cls_35', 6, 1, 'Toán', gvcn('cls_35')); set('cls_35', 6, 2, 'GDTC', 't_gdtc_phong'); set('cls_35', 6, 3, 'TV', gvcn('cls_35'));
  set('cls_35', 6, 4, 'TNXH', gvcn('cls_35')); set('cls_35', 6, 5, 'KNS', 't_kns_3');

  // 3.6: GDTC GVCN (T2 P2, T5 P2), AN GVCN (T3 P5), TH Thầy Thái (T3 P4), TA Cô Trang (T4 P5,6 & T5 P3,4), TABN (T2 P5,6), TATK (T4 P7,8), IC3 (T5 P7,8)
  set('cls_36', 2, 2, 'GDTC', gvcn('cls_36')); set('cls_36', 2, 3, 'Toán', gvcn('cls_36')); set('cls_36', 2, 4, 'ĐĐ', gvcn('cls_36'));
  set('cls_36', 2, 5, 'TA(BN)', 't_tabn_3'); set('cls_36', 2, 6, 'TA(BN)', 't_tabn_3'); set('cls_36', 2, 7, 'TV', gvcn('cls_36')); set('cls_36', 2, 8, 'TV', gvcn('cls_36'));

  set('cls_36', 3, 1, 'Toán', gvcn('cls_36')); set('cls_36', 3, 2, 'HĐTN(CĐ)', gvcn('cls_36')); set('cls_36', 3, 3, 'TV', gvcn('cls_36'));
  set('cls_36', 3, 4, 'TH', 't_th_thai'); set('cls_36', 3, 5, 'NT(ÂN)', gvcn('cls_36')); set('cls_36', 3, 6, 'TNXH', gvcn('cls_36')); set('cls_36', 3, 7, 'STEM', 't_stem_3'); set('cls_36', 3, 8, 'CLB', gvcn('cls_36'));

  set('cls_36', 4, 1, 'Toán', gvcn('cls_36')); set('cls_36', 4, 2, 'NT(MT)', gvcn('cls_36')); set('cls_36', 4, 3, 'TV', gvcn('cls_36'));
  set('cls_36', 4, 4, 'TV', gvcn('cls_36')); set('cls_36', 4, 5, 'TA', 't_ta_trang'); set('cls_36', 4, 6, 'TA', 't_ta_trang'); set('cls_36', 4, 7, 'TA(T-K)', 't_tatk_3'); set('cls_36', 4, 8, 'TA(T-K)', 't_tatk_3');

  set('cls_36', 5, 1, 'Toán', gvcn('cls_36')); set('cls_36', 5, 2, 'GDTC', gvcn('cls_36')); set('cls_36', 5, 3, 'TA', 't_ta_trang');
  set('cls_36', 5, 4, 'TA', 't_ta_trang'); set('cls_36', 5, 5, 'TV', gvcn('cls_36')); set('cls_36', 5, 6, 'CN', gvcn('cls_36')); set('cls_36', 5, 7, 'IC3', 't_ic3_3'); set('cls_36', 5, 8, 'IC3', 't_ic3_3');

  set('cls_36', 6, 1, 'Toán', gvcn('cls_36')); set('cls_36', 6, 2, 'TV', gvcn('cls_36')); set('cls_36', 6, 3, 'TNXH', gvcn('cls_36'));
  set('cls_36', 6, 4, 'Toán TD', 't_toantuduy_3'); set('cls_36', 6, 5, 'KNS', 't_kns_3');

  // =========================================================================
  // KHỐI 4 (4.1 -> 4.6): 38 TIẾT
  // TV: 7 (T2: 2, T4: 2, T3: 1, T5: 1, T6: 1)
  // Toán: 5 (1/day)
  // KH: 2 (spaced >= 2, after Toán & TV)
  // LSĐL: 2 (spaced >= 2)
  // TA Phượng: 4.1 (T2 P2,3 & T4 P3,4), 4.2 (T2 P5,6 & T5 P5,6), 4.3 (T3 P1,2 & T5 P1,2), 4.4 (T3 P3,4 & T6 P1,2), 4.5 (T4 P1,2 & T6 P3,4), 4.6 (T4 P5,6 & T5 P3,4)
  // =========================================================================

  // 4.1: GDTC Phong (T2 P4, T4 P8), AN Châu (T6 P5), TH Thái (T3 P3), TA Phượng (T2 P2,3 & T4 P3,4), TABN (T3 P5,6), TATK (T5 P5,6), IC3 (T2 P7,8)
  set('cls_41', 2, 2, 'TA', 't_ta_phuong'); set('cls_41', 2, 3, 'TA', 't_ta_phuong'); set('cls_41', 2, 4, 'GDTC', 't_gdtc_phong');
  set('cls_41', 2, 5, 'TV', gvcn('cls_41')); set('cls_41', 2, 6, 'TV', gvcn('cls_41')); set('cls_41', 2, 7, 'IC3', 't_ic3_1'); set('cls_41', 2, 8, 'IC3', 't_ic3_1');

  set('cls_41', 3, 1, 'Toán', gvcn('cls_41')); set('cls_41', 3, 2, 'TV', gvcn('cls_41')); set('cls_41', 3, 3, 'TH', 't_th_thai');
  set('cls_41', 3, 4, 'KH', gvcn('cls_41')); set('cls_41', 3, 5, 'TA(BN)', 't_tabn_1'); set('cls_41', 3, 6, 'TA(BN)', 't_tabn_1'); set('cls_41', 3, 7, 'STEM', 't_stem_1'); set('cls_41', 3, 8, 'CLB', gvcn('cls_41'));

  set('cls_41', 4, 1, 'Toán', gvcn('cls_41')); set('cls_41', 4, 2, 'LSĐL', gvcn('cls_41')); set('cls_41', 4, 3, 'TA', 't_ta_phuong');
  set('cls_41', 4, 4, 'TA', 't_ta_phuong'); set('cls_41', 4, 5, 'TV', gvcn('cls_41')); set('cls_41', 4, 6, 'TV', gvcn('cls_41')); set('cls_41', 4, 7, 'ĐĐ', gvcn('cls_41')); set('cls_41', 4, 8, 'GDTC', 't_gdtc_phong');

  set('cls_41', 5, 1, 'Toán', gvcn('cls_41')); set('cls_41', 5, 2, 'HĐTN(CĐ)', gvcn('cls_41')); set('cls_41', 5, 3, 'TV', gvcn('cls_41'));
  set('cls_41', 5, 4, 'NT(MT)', gvcn('cls_41')); set('cls_41', 5, 5, 'TA(T-K)', 't_tatk_1'); set('cls_41', 5, 6, 'TA(T-K)', 't_tatk_1'); set('cls_41', 5, 7, 'Toán TD', 't_toantuduy_1'); set('cls_41', 5, 8, 'KNS', 't_kns_1');

  set('cls_41', 6, 1, 'Toán', gvcn('cls_41')); set('cls_41', 6, 2, 'TV', gvcn('cls_41')); set('cls_41', 6, 3, 'KH', gvcn('cls_41'));
  set('cls_41', 6, 4, 'LSĐL', gvcn('cls_41')); set('cls_41', 6, 5, 'NT(ÂN)', 't_an_chau'); set('cls_41', 6, 6, 'CN', gvcn('cls_41'));

  // 4.2: GDTC Phong (T2 P7, T5 P2), AN Châu (T3 P3), TH Thái (T4 P2), TA Phượng (T2 P5,6 & T5 P5,6), TABN (T4 P5,6), TATK (T3 P5,6), IC3 (T5 P7,8)
  set('cls_42', 2, 2, 'Toán', gvcn('cls_42')); set('cls_42', 2, 3, 'TV', gvcn('cls_42')); set('cls_42', 2, 4, 'TV', gvcn('cls_42'));
  set('cls_42', 2, 5, 'TA', 't_ta_phuong'); set('cls_42', 2, 6, 'TA', 't_ta_phuong'); set('cls_42', 2, 7, 'GDTC', 't_gdtc_phong'); set('cls_42', 2, 8, 'CN', gvcn('cls_42'));

  set('cls_42', 3, 1, 'Toán', gvcn('cls_42')); set('cls_42', 3, 2, 'ĐĐ', gvcn('cls_42')); set('cls_42', 3, 3, 'NT(ÂN)', 't_an_chau');
  set('cls_42', 3, 4, 'TV', gvcn('cls_42')); set('cls_42', 3, 5, 'TA(T-K)', 't_tatk_1'); set('cls_42', 3, 6, 'TA(T-K)', 't_tatk_1'); set('cls_42', 3, 7, 'STEM', 't_stem_1'); set('cls_42', 3, 8, 'CLB', gvcn('cls_42'));

  set('cls_42', 4, 1, 'Toán', gvcn('cls_42')); set('cls_42', 4, 2, 'TH', 't_th_thai'); set('cls_42', 4, 3, 'TV', gvcn('cls_42'));
  set('cls_42', 4, 4, 'TV', gvcn('cls_42')); set('cls_42', 4, 5, 'TA(BN)', 't_tabn_1'); set('cls_42', 4, 6, 'TA(BN)', 't_tabn_1'); set('cls_42', 4, 7, 'KH', gvcn('cls_42')); set('cls_42', 4, 8, 'LSĐL', gvcn('cls_42'));

  set('cls_42', 5, 1, 'Toán', gvcn('cls_42')); set('cls_42', 5, 2, 'GDTC', 't_gdtc_phong'); set('cls_42', 5, 3, 'TV', gvcn('cls_42'));
  set('cls_42', 5, 4, 'HĐTN(CĐ)', gvcn('cls_42')); set('cls_42', 5, 5, 'TA', 't_ta_phuong'); set('cls_42', 5, 6, 'TA', 't_ta_phuong'); set('cls_42', 5, 7, 'IC3', 't_ic3_1'); set('cls_42', 5, 8, 'IC3', 't_ic3_1');

  set('cls_42', 6, 1, 'Toán', gvcn('cls_42')); set('cls_42', 6, 2, 'TV', gvcn('cls_42')); set('cls_42', 6, 3, 'KH', gvcn('cls_42'));
  set('cls_42', 6, 4, 'LSĐL', gvcn('cls_42')); set('cls_42', 6, 5, 'NT(MT)', gvcn('cls_42')); set('cls_42', 6, 6, 'Toán TD', 't_toantuduy_1');

  // 4.3: GDTC Phong (T3 P4, T5 P3), AN Châu (T4 P5), TH Thái (T2 P2), TA Phượng (T3 P1,2 & T5 P1,2), TABN (T2 P5,6), TATK (T4 P7,8), IC3 (T3 P7,8)
  set('cls_43', 2, 2, 'TH', 't_th_thai'); set('cls_43', 2, 3, 'Toán', gvcn('cls_43')); set('cls_43', 2, 4, 'ĐĐ', gvcn('cls_43'));
  set('cls_43', 2, 5, 'TA(BN)', 't_tabn_2'); set('cls_43', 2, 6, 'TA(BN)', 't_tabn_2'); set('cls_43', 2, 7, 'TV', gvcn('cls_43')); set('cls_43', 2, 8, 'TV', gvcn('cls_43'));

  set('cls_43', 3, 1, 'TA', 't_ta_phuong'); set('cls_43', 3, 2, 'TA', 't_ta_phuong'); set('cls_43', 3, 3, 'Toán', gvcn('cls_43'));
  set('cls_43', 3, 4, 'GDTC', 't_gdtc_phong'); set('cls_43', 3, 5, 'TV', gvcn('cls_43')); set('cls_43', 3, 6, 'KH', gvcn('cls_43')); set('cls_43', 3, 7, 'IC3', 't_ic3_2'); set('cls_43', 3, 8, 'IC3', 't_ic3_2');

  set('cls_43', 4, 1, 'Toán', gvcn('cls_43')); set('cls_43', 4, 2, 'HĐTN(CĐ)', gvcn('cls_43')); set('cls_43', 4, 3, 'TV', gvcn('cls_43'));
  set('cls_43', 4, 4, 'TV', gvcn('cls_43')); set('cls_43', 4, 5, 'NT(ÂN)', 't_an_chau'); set('cls_43', 4, 6, 'LSĐL', gvcn('cls_43')); set('cls_43', 4, 7, 'TA(T-K)', 't_tatk_2'); set('cls_43', 4, 8, 'TA(T-K)', 't_tatk_2');

  set('cls_43', 5, 1, 'TA', 't_ta_phuong'); set('cls_43', 5, 2, 'TA', 't_ta_phuong'); set('cls_43', 5, 3, 'GDTC', 't_gdtc_phong');
  set('cls_43', 5, 4, 'Toán', gvcn('cls_43')); set('cls_43', 5, 5, 'TV', gvcn('cls_43')); set('cls_43', 5, 6, 'CN', gvcn('cls_43')); set('cls_43', 5, 7, 'Toán TD', 't_toantuduy_2'); set('cls_43', 5, 8, 'KNS', 't_kns_2');

  set('cls_43', 6, 1, 'Toán', gvcn('cls_43')); set('cls_43', 6, 2, 'TV', gvcn('cls_43')); set('cls_43', 6, 3, 'KH', gvcn('cls_43'));
  set('cls_43', 6, 4, 'LSĐL', gvcn('cls_43')); set('cls_43', 6, 5, 'NT(MT)', gvcn('cls_43')); set('cls_43', 6, 6, 'STEM', 't_stem_2');

  // 4.4: GDTC Phong (T3 P7, T6 P3), AN Châu (T5 P7), TH Thái (T5 P2), TA Phượng (T3 P3,4 & T6 P1,2), TABN (T2 P5,6), TATK (T4 P5,6), IC3 (T2 P7,8)
  set('cls_44', 2, 2, 'Toán', gvcn('cls_44')); set('cls_44', 2, 3, 'TV', gvcn('cls_44')); set('cls_44', 2, 4, 'TV', gvcn('cls_44'));
  set('cls_44', 2, 5, 'TA(BN)', 't_tabn_2'); set('cls_44', 2, 6, 'TA(BN)', 't_tabn_2'); set('cls_44', 2, 7, 'IC3', 't_ic3_2'); set('cls_44', 2, 8, 'IC3', 't_ic3_2');

  set('cls_44', 3, 1, 'Toán', gvcn('cls_44')); set('cls_44', 3, 2, 'ĐĐ', gvcn('cls_44')); set('cls_44', 3, 3, 'TA', 't_ta_phuong');
  set('cls_44', 3, 4, 'TA', 't_ta_phuong'); set('cls_44', 3, 5, 'TV', gvcn('cls_44')); set('cls_44', 3, 6, 'KH', gvcn('cls_44')); set('cls_44', 3, 7, 'GDTC', 't_gdtc_phong'); set('cls_44', 3, 8, 'CLB', gvcn('cls_44'));

  set('cls_44', 4, 1, 'Toán', gvcn('cls_44')); set('cls_44', 4, 2, 'HĐTN(CĐ)', gvcn('cls_44')); set('cls_44', 4, 3, 'TV', gvcn('cls_44'));
  set('cls_44', 4, 4, 'TV', gvcn('cls_44')); set('cls_44', 4, 5, 'TA(T-K)', 't_tatk_2'); set('cls_44', 4, 6, 'TA(T-K)', 't_tatk_2'); set('cls_44', 4, 7, 'LSĐL', gvcn('cls_44')); set('cls_44', 4, 8, 'CN', gvcn('cls_44'));

  set('cls_44', 5, 1, 'Toán', gvcn('cls_44')); set('cls_44', 5, 2, 'TH', 't_th_thai'); set('cls_44', 5, 3, 'TV', gvcn('cls_44'));
  set('cls_44', 5, 4, 'NT(MT)', gvcn('cls_44')); set('cls_44', 5, 5, 'Toán TD', 't_toantuduy_2'); set('cls_44', 5, 6, 'KNS', 't_kns_2'); set('cls_44', 5, 7, 'NT(ÂN)', 't_an_chau'); set('cls_44', 5, 8, 'STEM', 't_stem_2');

  set('cls_44', 6, 1, 'TA', 't_ta_phuong'); set('cls_44', 6, 2, 'TA', 't_ta_phuong'); set('cls_44', 6, 3, 'GDTC', 't_gdtc_phong');
  set('cls_44', 6, 4, 'Toán', gvcn('cls_44')); set('cls_44', 6, 5, 'TV', gvcn('cls_44')); set('cls_44', 6, 6, 'KH', gvcn('cls_44'));

  // 4.5: GDTC GVCN (T2 P2, T5 P2), AN GVCN (T3 P3), TH Thái (T6 P2), TA Phượng (T4 P1,2 & T6 P3,4), TABN (T3 P5,6), TATK (T5 P5,6), IC3 (T4 P7,8)
  set('cls_45', 2, 2, 'GDTC', gvcn('cls_45')); set('cls_45', 2, 3, 'Toán', gvcn('cls_45')); set('cls_45', 2, 4, 'ĐĐ', gvcn('cls_45'));
  set('cls_45', 2, 5, 'TV', gvcn('cls_45')); set('cls_45', 2, 6, 'TV', gvcn('cls_45')); set('cls_45', 2, 7, 'STEM', 't_stem_3'); set('cls_45', 2, 8, 'CLB', gvcn('cls_45'));

  set('cls_45', 3, 1, 'Toán', gvcn('cls_45')); set('cls_45', 3, 2, 'HĐTN(CĐ)', gvcn('cls_45')); set('cls_45', 3, 3, 'NT(ÂN)', gvcn('cls_45'));
  set('cls_45', 3, 4, 'TV', gvcn('cls_45')); set('cls_45', 3, 5, 'TA(BN)', 't_tabn_3'); set('cls_45', 3, 6, 'TA(BN)', 't_tabn_3'); set('cls_45', 3, 7, 'KH', gvcn('cls_45')); set('cls_45', 3, 8, 'LSĐL', gvcn('cls_45'));

  set('cls_45', 4, 1, 'TA', 't_ta_phuong'); set('cls_45', 4, 2, 'TA', 't_ta_phuong'); set('cls_45', 4, 3, 'TV', gvcn('cls_45'));
  set('cls_45', 4, 4, 'TV', gvcn('cls_45')); set('cls_45', 4, 5, 'Toán', gvcn('cls_45')); set('cls_45', 4, 6, 'CN', gvcn('cls_45')); set('cls_45', 4, 7, 'IC3', 't_ic3_3'); set('cls_45', 4, 8, 'IC3', 't_ic3_3');

  set('cls_45', 5, 1, 'Toán', gvcn('cls_45')); set('cls_45', 5, 2, 'GDTC', gvcn('cls_45')); set('cls_45', 5, 3, 'TV', gvcn('cls_45'));
  set('cls_45', 5, 4, 'NT(MT)', gvcn('cls_45')); set('cls_45', 5, 5, 'TA(T-K)', 't_tatk_3'); set('cls_45', 5, 6, 'TA(T-K)', 't_tatk_3'); set('cls_45', 5, 7, 'Toán TD', 't_toantuduy_3'); set('cls_45', 5, 8, 'KNS', 't_kns_3');

  set('cls_45', 6, 1, 'Toán', gvcn('cls_45')); set('cls_45', 6, 2, 'TH', 't_th_thai'); set('cls_45', 6, 3, 'TA', 't_ta_phuong');
  set('cls_45', 6, 4, 'TA', 't_ta_phuong'); set('cls_45', 6, 5, 'TV', gvcn('cls_45')); set('cls_45', 6, 6, 'KH', gvcn('cls_45'));

  // 4.6: GDTC GVCN (T2 P2, T5 P2), AN GVCN (T2 P4), TH Thái (T3 P5), TA Phượng (T4 P5,6 & T5 P3,4), TABN (T3 P7,8), TATK (T4 P7,8), IC3 (T2 P7,8)
  set('cls_46', 2, 2, 'GDTC', gvcn('cls_46')); set('cls_46', 2, 3, 'Toán', gvcn('cls_46')); set('cls_46', 2, 4, 'NT(ÂN)', gvcn('cls_46'));
  set('cls_46', 2, 5, 'TV', gvcn('cls_46')); set('cls_46', 2, 6, 'TV', gvcn('cls_46')); set('cls_46', 2, 7, 'IC3', 't_ic3_3'); set('cls_46', 2, 8, 'IC3', 't_ic3_3');

  set('cls_46', 3, 1, 'Toán', gvcn('cls_46')); set('cls_46', 3, 2, 'ĐĐ', gvcn('cls_46')); set('cls_46', 3, 3, 'HĐTN(CĐ)', gvcn('cls_46'));
  set('cls_46', 3, 4, 'TV', gvcn('cls_46')); set('cls_46', 3, 5, 'TH', 't_th_thai'); set('cls_46', 3, 6, 'KH', gvcn('cls_46')); set('cls_46', 3, 7, 'TA(BN)', 't_tabn_3'); set('cls_46', 3, 8, 'TA(BN)', 't_tabn_3');

  set('cls_46', 4, 1, 'Toán', gvcn('cls_46')); set('cls_46', 4, 2, 'LSĐL', gvcn('cls_46')); set('cls_46', 4, 3, 'TV', gvcn('cls_46'));
  set('cls_46', 4, 4, 'TV', gvcn('cls_46')); set('cls_46', 4, 5, 'TA', 't_ta_phuong'); set('cls_46', 4, 6, 'TA', 't_ta_phuong'); set('cls_46', 4, 7, 'TA(T-K)', 't_tatk_3'); set('cls_46', 4, 8, 'TA(T-K)', 't_tatk_3');

  set('cls_46', 5, 1, 'Toán', gvcn('cls_46')); set('cls_46', 5, 2, 'GDTC', gvcn('cls_46')); set('cls_46', 5, 3, 'TA', 't_ta_phuong');
  set('cls_46', 5, 4, 'TA', 't_ta_phuong'); set('cls_46', 5, 5, 'TV', gvcn('cls_46')); set('cls_46', 5, 6, 'CN', gvcn('cls_46')); set('cls_46', 5, 7, 'Toán TD', 't_toantuduy_3'); set('cls_46', 5, 8, 'KNS', 't_kns_3');

  set('cls_46', 6, 1, 'Toán', gvcn('cls_46')); set('cls_46', 6, 2, 'TV', gvcn('cls_46')); set('cls_46', 6, 3, 'KH', gvcn('cls_46'));
  set('cls_46', 6, 4, 'LSĐL', gvcn('cls_46')); set('cls_46', 6, 5, 'NT(MT)', gvcn('cls_46')); set('cls_46', 6, 6, 'STEM', 't_stem_3');

  // =========================================================================
  // KHỐI 5 (5.1 -> 5.5): 38 TIẾT
  // TV: 7 (T2: 2, T4: 2, T3: 1, T5: 1, T6: 1)
  // Toán: 5 (1/day)
  // KH: 2 (spaced >= 2, after Toán & TV)
  // LSĐL: 2 (spaced >= 2)
  // TA Trang: 5.1 (T2 P2,3 & T4 P3,4), 5.2 (T2 P5,6 & T5 P5,6), 5.3 (T3 P1,2 & T5 P1,2), 5.4 (T3 P3,4 & T6 P1,2), 5.5 (T4 P1,2 & T6 P3,4)
  // =========================================================================

  // 5.1: GDTC Phong (T2 P8, T4 P2), AN Châu (T2 P6), TH Thái (T4 P3), TA Trang (T2 P2,3 & T4 P3,4 - wait, Thai is T4 P3! Let's make Thai T5 P3 or T3 P3 for 5.1. Let's check Thai free slots: T4 P3 is free for Thai if TA Trang is T4 P5,6 or T4 P1,2.
  // Let's check TA Trang:
  // 5.1: T2 P2,3 & T4 P3,4
  // 5.2: T2 P5,6 & T5 P5,6
  // 5.3: T3 P1,2 & T5 P1,2
  // 5.4: T3 P3,4 & T6 P1,2
  // 5.5: T4 P1,2 & T6 P3,4
  // 3.6: T4 P5,6 & T5 P3,4
  // In 5.1 on T4: P3,4 is TA Trang! So Thầy Thái in 5.1 must be at another day/period: T3 P2 or T2 P4 or T5 P4 or T6 P6. Let's make Thai T3 P6!)
  // 5.1: GDTC Phong (T2 P8, T4 P2), AN Châu (T2 P6), TH Thái (T3 P6), TA Trang (T2 P2,3 & T4 P3,4), TABN (T3 P7,8), TATK (T5 P5,6), IC3 (T5 P7,8)
  set('cls_51', 2, 2, 'TA', 't_ta_trang'); set('cls_51', 2, 3, 'TA', 't_ta_trang'); set('cls_51', 2, 4, 'Toán', gvcn('cls_51'));
  set('cls_51', 2, 5, 'ĐĐ', gvcn('cls_51')); set('cls_51', 2, 6, 'NT(ÂN)', 't_an_chau'); set('cls_51', 2, 7, 'HĐTN(CĐ)', gvcn('cls_51')); set('cls_51', 2, 8, 'GDTC', 't_gdtc_phong');

  set('cls_51', 3, 1, 'Toán', gvcn('cls_51')); set('cls_51', 3, 2, 'TV', gvcn('cls_51')); set('cls_51', 3, 3, 'KH', gvcn('cls_51'));
  set('cls_51', 3, 4, 'LSĐL', gvcn('cls_51')); set('cls_51', 3, 5, 'NT(MT)', gvcn('cls_51')); set('cls_51', 3, 6, 'TH', 't_th_thai'); set('cls_51', 3, 7, 'TA(BN)', 't_tabn_1'); set('cls_51', 3, 8, 'TA(BN)', 't_tabn_1');

  set('cls_51', 4, 1, 'Toán', gvcn('cls_51')); set('cls_51', 4, 2, 'GDTC', 't_gdtc_phong'); set('cls_51', 4, 3, 'TA', 't_ta_trang');
  set('cls_51', 4, 4, 'TA', 't_ta_trang'); set('cls_51', 4, 5, 'TV', gvcn('cls_51')); set('cls_51', 4, 6, 'TV', gvcn('cls_51')); set('cls_51', 4, 7, 'STEM', 't_stem_1'); set('cls_51', 4, 8, 'CLB', gvcn('cls_51'));

  set('cls_51', 5, 1, 'Toán', gvcn('cls_51')); set('cls_51', 5, 2, 'CN', gvcn('cls_51')); set('cls_51', 5, 3, 'TV', gvcn('cls_51'));
  set('cls_51', 5, 4, 'LSĐL', gvcn('cls_51')); set('cls_51', 5, 5, 'TA(T-K)', 't_tatk_1'); set('cls_51', 5, 6, 'TA(T-K)', 't_tatk_1'); set('cls_51', 5, 7, 'IC3', 't_ic3_1'); set('cls_51', 5, 8, 'IC3', 't_ic3_1');

  set('cls_51', 6, 1, 'Toán', gvcn('cls_51')); set('cls_51', 6, 2, 'TV', gvcn('cls_51')); set('cls_51', 6, 3, 'KH', gvcn('cls_51'));
  set('cls_51', 6, 4, 'Toán TD', 't_toantuduy_1'); set('cls_51', 6, 5, 'KNS', 't_kns_1');

  // 5.2: GDTC Phong (T3 P8, T5 P4), AN Châu (T4 P6), TH Thái (T2 P5), TA Trang (T2 P5,6 - wait, Thai is T2 P5! Let's make Thai T4 P2 or T6 P6. Let's make Thai T6 P6!), TABN (T3 P5,6), TATK (T4 P7,8), IC3 (T2 P7,8)
  // 5.2: GDTC Phong (T3 P8, T5 P4), AN Châu (T4 P6), TH Thái (T6 P6), TA Trang (T2 P5,6 & T5 P5,6), TABN (T3 P5,6), TATK (T4 P7,8), IC3 (T2 P7,8)
  set('cls_52', 2, 2, 'Toán', gvcn('cls_52')); set('cls_52', 2, 3, 'TV', gvcn('cls_52')); set('cls_52', 2, 4, 'TV', gvcn('cls_52'));
  set('cls_52', 2, 5, 'TA', 't_ta_trang'); set('cls_52', 2, 6, 'TA', 't_ta_trang'); set('cls_52', 2, 7, 'IC3', 't_ic3_1'); set('cls_52', 2, 8, 'IC3', 't_ic3_1');

  set('cls_52', 3, 1, 'Toán', gvcn('cls_52')); set('cls_52', 3, 2, 'ĐĐ', gvcn('cls_52')); set('cls_52', 3, 3, 'HĐTN(CĐ)', gvcn('cls_52'));
  set('cls_52', 3, 4, 'TV', gvcn('cls_52')); set('cls_52', 3, 5, 'TA(BN)', 't_tabn_1'); set('cls_52', 3, 6, 'TA(BN)', 't_tabn_1'); set('cls_52', 3, 7, 'STEM', 't_stem_1'); set('cls_52', 3, 8, 'GDTC', 't_gdtc_phong');

  set('cls_52', 4, 1, 'Toán', gvcn('cls_52')); set('cls_52', 4, 2, 'CN', gvcn('cls_52')); set('cls_52', 4, 3, 'TV', gvcn('cls_52'));
  set('cls_52', 4, 4, 'TV', gvcn('cls_52')); set('cls_52', 4, 5, 'KH', gvcn('cls_52')); set('cls_52', 4, 6, 'NT(ÂN)', 't_an_chau'); set('cls_52', 4, 7, 'TA(T-K)', 't_tatk_1'); set('cls_52', 4, 8, 'TA(T-K)', 't_tatk_1');

  set('cls_52', 5, 1, 'Toán', gvcn('cls_52')); set('cls_52', 5, 2, 'LSĐL', gvcn('cls_52')); set('cls_52', 5, 3, 'TV', gvcn('cls_52'));
  set('cls_52', 5, 4, 'GDTC', 't_gdtc_phong'); set('cls_52', 5, 5, 'TA', 't_ta_trang'); set('cls_52', 5, 6, 'TA', 't_ta_trang'); set('cls_52', 5, 7, 'Toán TD', 't_toantuduy_1'); set('cls_52', 5, 8, 'KNS', 't_kns_1');

  set('cls_52', 6, 1, 'Toán', gvcn('cls_52')); set('cls_52', 6, 2, 'TV', gvcn('cls_52')); set('cls_52', 6, 3, 'KH', gvcn('cls_52'));
  set('cls_52', 6, 4, 'LSĐL', gvcn('cls_52')); set('cls_52', 6, 5, 'NT(MT)', gvcn('cls_52')); set('cls_52', 6, 6, 'TH', 't_th_thai');

  // 5.3: GDTC Phong (T4 P3, T6 P4), AN Châu (T5 P8), TH Thái (T2 P4), TA Trang (T3 P1,2 & T5 P1,2), TABN (T2 P5,6), TATK (T4 P5,6), IC3 (T3 P7,8)
  set('cls_53', 2, 2, 'Toán', gvcn('cls_53')); set('cls_53', 2, 3, 'ĐĐ', gvcn('cls_53')); set('cls_53', 2, 4, 'TH', 't_th_thai');
  set('cls_53', 2, 5, 'TA(BN)', 't_tabn_2'); set('cls_53', 2, 6, 'TA(BN)', 't_tabn_2'); set('cls_53', 2, 7, 'TV', gvcn('cls_53')); set('cls_53', 2, 8, 'TV', gvcn('cls_53'));

  set('cls_53', 3, 1, 'TA', 't_ta_trang'); set('cls_53', 3, 2, 'TA', 't_ta_trang'); set('cls_53', 3, 3, 'Toán', gvcn('cls_53'));
  set('cls_53', 3, 4, 'HĐTN(CĐ)', gvcn('cls_53')); set('cls_53', 3, 5, 'TV', gvcn('cls_53')); set('cls_53', 3, 6, 'KH', gvcn('cls_53')); set('cls_53', 3, 7, 'IC3', 't_ic3_2'); set('cls_53', 3, 8, 'IC3', 't_ic3_2');

  set('cls_53', 4, 1, 'Toán', gvcn('cls_53')); set('cls_53', 4, 2, 'CN', gvcn('cls_53')); set('cls_53', 4, 3, 'GDTC', 't_gdtc_phong');
  set('cls_53', 4, 4, 'LSĐL', gvcn('cls_53')); set('cls_53', 4, 5, 'TA(T-K)', 't_tatk_2'); set('cls_53', 4, 6, 'TA(T-K)', 't_tatk_2'); set('cls_53', 4, 7, 'TV', gvcn('cls_53')); set('cls_53', 4, 8, 'TV', gvcn('cls_53'));

  set('cls_53', 5, 1, 'TA', 't_ta_trang'); set('cls_53', 5, 2, 'TA', 't_ta_trang'); set('cls_53', 5, 3, 'Toán', gvcn('cls_53'));
  set('cls_53', 5, 4, 'TV', gvcn('cls_53')); set('cls_53', 5, 5, 'NT(MT)', gvcn('cls_53')); set('cls_53', 5, 6, 'Toán TD', 't_toantuduy_2'); set('cls_53', 5, 7, 'KNS', 't_kns_2'); set('cls_53', 5, 8, 'NT(ÂN)', 't_an_chau');

  set('cls_53', 6, 1, 'Toán', gvcn('cls_53')); set('cls_53', 6, 2, 'TV', gvcn('cls_53')); set('cls_53', 6, 3, 'KH', gvcn('cls_53'));
  set('cls_53', 6, 4, 'GDTC', 't_gdtc_phong'); set('cls_53', 6, 5, 'LSĐL', gvcn('cls_53')); set('cls_53', 6, 6, 'STEM', 't_stem_2');

  // 5.4: GDTC Phong (T4 P4, T6 P5), AN Châu (T3 P4), TH Thái (T5 P5), TA Trang (T3 P3,4 - wait, AN is T3 P4! Let's make TA Trang: T3 P1,2 or T3 P5,6. But T3 P1,2 is 5.3. Let's make 5.4 TA: T3 P3,4 & AN Châu: T2 P3! Then 5.4 AN is T2 P3. Free for Chau!), TABN (T4 P7,8), TATK (T5 P7,8), IC3 (T2 P7,8)
  // 5.4: GDTC Phong (T4 P4, T6 P5), AN Châu (T2 P3), TH Thái (T5 P5), TA Trang (T3 P3,4 & T6 P1,2), TABN (T4 P7,8), TATK (T5 P7,8), IC3 (T2 P7,8)
  set('cls_54', 2, 2, 'Toán', gvcn('cls_54')); set('cls_54', 2, 3, 'NT(ÂN)', 't_an_chau'); set('cls_54', 2, 4, 'ĐĐ', gvcn('cls_54'));
  set('cls_54', 2, 5, 'TV', gvcn('cls_54')); set('cls_54', 2, 6, 'TV', gvcn('cls_54')); set('cls_54', 2, 7, 'IC3', 't_ic3_2'); set('cls_54', 2, 8, 'IC3', 't_ic3_2');

  set('cls_54', 3, 1, 'Toán', gvcn('cls_54')); set('cls_54', 3, 2, 'HĐTN(CĐ)', gvcn('cls_54')); set('cls_54', 3, 3, 'TA', 't_ta_trang');
  set('cls_54', 3, 4, 'TA', 't_ta_trang'); set('cls_54', 3, 5, 'TV', gvcn('cls_54')); set('cls_54', 3, 6, 'KH', gvcn('cls_54')); set('cls_54', 3, 7, 'STEM', 't_stem_2'); set('cls_54', 3, 8, 'CLB', gvcn('cls_54'));

  set('cls_54', 4, 1, 'Toán', gvcn('cls_54')); set('cls_54', 4, 2, 'CN', gvcn('cls_54')); set('cls_54', 4, 3, 'TV', gvcn('cls_54'));
  set('cls_54', 4, 4, 'GDTC', 't_gdtc_phong'); set('cls_54', 4, 5, 'TV', gvcn('cls_54')); set('cls_54', 4, 6, 'LSĐL', gvcn('cls_54')); set('cls_54', 4, 7, 'TA(BN)', 't_tabn_2'); set('cls_54', 4, 8, 'TA(BN)', 't_tabn_2');

  set('cls_54', 5, 1, 'Toán', gvcn('cls_54')); set('cls_54', 5, 2, 'NT(MT)', gvcn('cls_54')); set('cls_54', 5, 3, 'TV', gvcn('cls_54'));
  set('cls_54', 5, 4, 'LSĐL', gvcn('cls_54')); set('cls_54', 5, 5, 'TH', 't_th_thai'); set('cls_54', 5, 6, 'Toán TD', 't_toantuduy_2'); set('cls_54', 5, 7, 'TA(T-K)', 't_tatk_2'); set('cls_54', 5, 8, 'TA(T-K)', 't_tatk_2');

  set('cls_54', 6, 1, 'TA', 't_ta_trang'); set('cls_54', 6, 2, 'TA', 't_ta_trang'); set('cls_54', 6, 3, 'Toán', gvcn('cls_54'));
  set('cls_54', 6, 4, 'TV', gvcn('cls_54')); set('cls_54', 6, 5, 'GDTC', 't_gdtc_phong'); set('cls_54', 6, 6, 'KH', gvcn('cls_54'));

  // 5.5: GDTC GVCN (T2 P2, T5 P2), AN GVCN (T3 P2), TH Thái (T6 P1), TA Trang (T4 P1,2 & T6 P3,4), TABN (T3 P7,8), TATK (T4 P7,8), IC3 (T5 P7,8)
  set('cls_55', 2, 2, 'GDTC', gvcn('cls_55')); set('cls_55', 2, 3, 'Toán', gvcn('cls_55')); set('cls_55', 2, 4, 'ĐĐ', gvcn('cls_55'));
  set('cls_55', 2, 5, 'TV', gvcn('cls_55')); set('cls_55', 2, 6, 'TV', gvcn('cls_55')); set('cls_55', 2, 7, 'STEM', 't_stem_3'); set('cls_55', 2, 8, 'CLB', gvcn('cls_55'));

  set('cls_55', 3, 1, 'Toán', gvcn('cls_55')); set('cls_55', 3, 2, 'NT(ÂN)', gvcn('cls_55')); set('cls_55', 3, 3, 'HĐTN(CĐ)', gvcn('cls_55'));
  set('cls_55', 3, 4, 'TV', gvcn('cls_55')); set('cls_55', 3, 5, 'KH', gvcn('cls_55')); set('cls_55', 3, 6, 'LSĐL', gvcn('cls_55')); set('cls_55', 3, 7, 'TA(BN)', 't_tabn_3'); set('cls_55', 3, 8, 'TA(BN)', 't_tabn_3');

  set('cls_55', 4, 1, 'TA', 't_ta_trang'); set('cls_55', 5, 2, 'TA', 't_ta_trang'); // wait: set 4.5 T4 P1,2!
  set('cls_55', 4, 2, 'TA', 't_ta_trang'); set('cls_55', 4, 3, 'TV', gvcn('cls_55')); set('cls_55', 4, 4, 'TV', gvcn('cls_55'));
  set('cls_55', 4, 5, 'Toán', gvcn('cls_55')); set('cls_55', 4, 6, 'CN', gvcn('cls_55')); set('cls_55', 4, 7, 'TA(T-K)', 't_tatk_3'); set('cls_55', 4, 8, 'TA(T-K)', 't_tatk_3');

  set('cls_55', 5, 1, 'Toán', gvcn('cls_55')); set('cls_55', 5, 2, 'GDTC', gvcn('cls_55')); set('cls_55', 5, 3, 'TV', gvcn('cls_55'));
  set('cls_55', 5, 4, 'NT(MT)', gvcn('cls_55')); set('cls_55', 5, 5, 'Toán TD', 't_toantuduy_3'); set('cls_55', 5, 6, 'KNS', 't_kns_3'); set('cls_55', 5, 7, 'IC3', 't_ic3_3'); set('cls_55', 5, 8, 'IC3', 't_ic3_3');

  set('cls_55', 6, 1, 'TH', 't_th_thai'); set('cls_55', 6, 2, 'Toán', gvcn('cls_55')); set('cls_55', 6, 3, 'TA', 't_ta_trang');
  set('cls_55', 6, 4, 'TA', 't_ta_trang'); set('cls_55', 6, 5, 'TV', gvcn('cls_55')); set('cls_55', 6, 6, 'KH', gvcn('cls_55'));

  // Convert to slots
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

  return slots;
}

const slots = buildCompleteAll29();
console.log(`Generated ${slots.length} total slots for all 29 classes.`);

const conflicts = validateSchedule(slots, initialClasses, initialSubjects, initialTeachers);
console.log(`Validation results: ${conflicts.length} conflicts found.`);
if (conflicts.length > 0) {
  console.log('Conflicts:');
  conflicts.forEach((c) => console.log(`[${c.type}] (${c.severity}) ${c.message}`));
} else {
  console.log('SUCCESS! ALL 29 CLASSES VALIDATED WITH 0 CONFLICTS!');
}
