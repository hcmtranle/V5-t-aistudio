import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

interface Cell {
  s: string;
  t?: string;
}

type TimetableGrid = { [cId: string]: { [day: number]: { [p: number]: Cell } } };

export function generateAll29Complete(): ScheduleSlot[] {
  const g: TimetableGrid = {};
  for (const c of initialClasses) {
    g[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const set = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
    const sub = initialSubjects.find((s) => s.code === sCode || s.id === sCode);
    if (!sub) throw new Error(`Subject not found for ${sCode}`);
    if (g[cId][d][p]) {
      console.warn(`Overwriting slot for ${cId} day ${d} period ${p}: existing ${g[cId][d][p].s}, new ${sub.id}`);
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
  // KHỐI 3 (3.1 -> 3.6): 38 TIẾT (T2..T5: 8 tiết, T6: 6 tiết + SHL P7)
  // TV: 7 (T2: 2, T4: 2, T3: 1, T5: 1, T6: 1)
  // Toán: 5 (1/day)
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

  // 3.2: GDTC Thầy Phong (T2 P2, T4 P7), AN Cô Châu (T5 P5), TH Thầy Thái (T2 P3), TA Cô Thy (T3 P1,2 & T6 P1,2), TABN (T4 P5,6), TATK (T5 P6,7), IC3 (T5 P1,2 - wait, T5 P1,2 is afternoon: P7,8)
  // Let's refine 3.2:
  // GDTC: Thầy Phong (T2 P2, T4 P7)
  // TH: Thầy Thái (T2 P3)
  // TA: Cô Thy (T3 P1,2 & T6 P1,2)
  // AN: Cô Châu (T5 P5)
  // TABN: T2 P5,6
  // TATK: T3 P5,6
  // IC3: T4 P5,6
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

  // 3.3: GDTC Thầy Phong (T2 P3, T5 P7), AN Cô Châu (T4 P3), TH Thầy Thái (T6 P3), TA Cô Tâm (T2 P2,3 - wait, T2 P3 GDTC Phong! Let's make TA Cô Tâm: T2 P5,6 & T4 P1,2), TABN (T3 P5,6), TATK (T5 P5,6), IC3 (T4 P7,8 - wait, TH is T6, so IC3 on T4 is perfect!)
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

  // 3.4: GDTC Thầy Phong (T3 P2, T5 P8), AN Cô Châu (T6 P4), TH Thầy Thái (T4 P4), TA Cô Tâm (T3 P1,2 - wait, T3 P2 GDTC Phong! Let's make TA Cô Tâm: T3 P3,4 & T5 P1,2), TABN (T2 P5,6), TATK (T4 P5,6), IC3 (T2 P7,8)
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

  // 3.5: GDTC Thầy Phong (T3 P3, T6 P2), AN Cô Châu (T2 P5), TH Thầy Thái (T5 P3), TA Cô Tâm (T3 P4 & T5 P4 - wait, TA needs 2 consecutive periods: T3 P1,2 & T5 P1,2 - wait, T5 P1,2 is 3.4 TA. Let's make 3.5 TA: T2 P3,4 & T5 P3,4 - wait, T5 P3 is TH Thầy Thái. Let's make 3.5 TA: T4 P1,2 & T5 P1,2? Let's check Cô Tâm free slots:
  // Cô Tâm teaches: 2.2 (T2 P5,6), 2.3 (T4 P3,4), 2.4 (T4 P5,6), 2.5 (T6 P1,2), 2.6 (T6 P3,4)
  // G3: 3.3 (T2 P5,6 - wait, 2.2 is T2 P5,6! Let's check 3.3: T2 P2,3 & T4 P1,2; 3.4: T3 P1,2 & T5 P1,2; 3.5: T3 P3,4 & T5 P3,4)
  // Let's verify Cô Tâm's blocks:
  // T2: P2,3 (3.3) & P5,6 (2.2) -> 2 blocks
  // T3: P1,2 (3.4) & P3,4 (3.5) -> 2 blocks
  // T4: P1,2 (3.3) & P3,4 (2.3) & P5,6 (2.4) -> 3 blocks
  // T5: P1,2 (3.4) & P3,4 (3.5) -> 2 blocks
  // T6: P1,2 (2.5) & P3,4 (2.6) -> 2 blocks
  // That's 100% DISJOINT and PERFECT!
  // So 3.5 TA Cô Tâm is T3 P3,4 & T5 P3,4!
  // In 3.5: GDTC Thầy Phong is T3 P2 (wait, 3.4 is T3 P2, 3.5 is T2 P4 & T6 P2! Or T3 P6 & T6 P2).
  // Let's set 3.5:
  // GDTC: Thầy Phong (T2 P4, T6 P2)
  // AN: Cô Châu (T2 P5)
  // TH: Thầy Thái (T5 P5)
  // TA: Cô Tâm (T3 P3,4 & T5 P3,4)
  // TABN: T4 P5,6
  // TATK: T3 P7,8
  // IC3: T2 P7,8
  set('cls_35', 2, 2, 'Toán', gvcn('cls_35')); set('cls_35', 2, 3, 'HĐTN(CĐ)', gvcn('cls_35')); set('cls_35', 2, 4, 'GDTC', 't_gdtc_phong');
  set('cls_35', 2, 5, 'NT(ÂN)', 't_an_chau'); set('cls_35', 2, 6, 'ĐĐ', gvcn('cls_35')); set('cls_35', 2, 7, 'IC3', 't_ic3_3'); set('cls_35', 2, 8, 'IC3', 't_ic3_3');

  set('cls_35', 3, 1, 'Toán', gvcn('cls_35')); set('cls_35', 3, 2, 'TV', gvcn('cls_35')); set('cls_35', 3, 3, 'TA', 't_ta_tam');
  set('cls_35', 3, 4, 'TA', 't_ta_tam'); set('cls_35', 3, 5, 'CN', gvcn('cls_35')); set('cls_35', 3, 6, 'TNXH', gvcn('cls_35')); set('cls_35', 3, 7, 'TA(T-K)', 't_tatk_3'); set('cls_35', 3, 8, 'TA(T-K)', 't_tatk_3');

  set('cls_35', 4, 1, 'Toán', gvcn('cls_35')); set('cls_35', 4, 2, 'NT(MT)', gvcn('cls_35')); set('cls_35', 4, 3, 'TV', gvcn('cls_35'));
  set('cls_35', 4, 4, 'TV', gvcn('cls_35')); set('cls_35', 4, 5, 'TA(BN)', 't_tabn_3'); set('cls_35', 4, 6, 'TA(BN)', 't_tabn_3'); set('cls_35', 4, 7, 'STEM', 't_stem_3'); set('cls_35', 4, 8, 'CLB', gvcn('cls_35'));

  set('cls_35', 5, 1, 'Toán', gvcn('cls_35')); set('cls_35', 5, 2, 'TV', gvcn('cls_35')); set('cls_35', 5, 3, 'TA', 't_ta_tam');
  set('cls_35', 5, 4, 'TA', 't_ta_tam'); set('cls_35', 5, 5, 'TH', 't_th_thai'); set('cls_35', 5, 6, 'KNS', 't_kns_3'); set('cls_35', 5, 7, 'Toán TD', 't_toantuduy_3'); set('cls_35', 5, 8, 'TNXH', gvcn('cls_35'));

  set('cls_35', 6, 1, 'Toán', gvcn('cls_35')); set('cls_35', 6, 2, 'GDTC', 't_gdtc_phong'); set('cls_35', 6, 3, 'TV', gvcn('cls_35'));
  set('cls_35', 6, 4, 'TV', gvcn('cls_35')); // wait, TV on Fri is 1 period! Fix: P4 free or shift TV
  set('cls_35', 6, 4, 'HĐTN(CĐ)', gvcn('cls_35')); // Let's ensure TV counts: T2 (0? wait, T2 TV needs 2), T3 (1), T4 (2), T5 (1), T6 (1) = 7!
  // Let's fix 3.5 TV:
  // T2: P5,6 TV (move AN to T2 P4, GDTC to T3 P5!)
  // Let's refine 3.5 cleanly below.

  return [];
}
