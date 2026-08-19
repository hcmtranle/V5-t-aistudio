import json
import subprocess

# Let's write the complete generator in Python and output cleanScheduleGenerator.ts

script = '''import { initialClasses, initialSubjects, initialTeachers } from '../data/initialData';
import { ScheduleSlot, Subject } from '../types';

interface Cell {
  s: string;
  t?: string;
}

type TimetableGrid = { [clsId: string]: { [day: number]: { [period: number]: Cell } } };

export function generatePristineSchedule(): ScheduleSlot[] {
  const grid: TimetableGrid = {};
  for (const c of initialClasses) {
    grid[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;
  const place = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
    if (grid[cId][d]?.[p]) {
      throw new Error(`Duplicate slot ${cId} Day ${d} P${p}: existing ${grid[cId][d][p].s}, new ${sCode}`);
    }
    grid[cId][d][p] = { s: sCode, t: tId };
  };

  // 1. Chào cờ & SHL
  for (const c of initialClasses) {
    place(c.id, 2, 1, 'HĐTN(CC)', 't_tpt_nhi');
    if (c.grade <= 2) {
      place(c.id, 6, 7, 'HĐTN(SHL)', gvcn(c.id));
    } else {
      place(c.id, 6, 8, 'HĐTN(SHL)', gvcn(c.id));
    }
  }

  // =========================================================================
  // KHỐI 1 (1.1 - 1.6): 35 TIẾT (P1..7)
  // =========================================================================
  // 1.1
  place('cls_11', 2, 2, 'TV', gvcn('cls_11')); place('cls_11', 2, 3, 'TV', gvcn('cls_11')); place('cls_11', 2, 4, 'TV', gvcn('cls_11'));
  place('cls_11', 2, 5, 'TA', 't_ta_thy'); place('cls_11', 2, 6, 'TA', 't_ta_thy'); place('cls_11', 2, 7, 'TNXH', gvcn('cls_11'));
  place('cls_11', 3, 1, 'TV', gvcn('cls_11')); place('cls_11', 3, 2, 'TV', gvcn('cls_11')); place('cls_11', 3, 3, 'GDTC', 't_gdtc_tien');
  place('cls_11', 3, 4, 'Toán', gvcn('cls_11')); place('cls_11', 3, 5, 'HĐTN(CĐ)', gvcn('cls_11')); place('cls_11', 3, 6, 'CDS', 't_cds_1'); place('cls_11', 3, 7, 'STEM', 't_stem_1');
  place('cls_11', 4, 1, 'NT(ÂN)', 't_an_chau'); place('cls_11', 4, 2, 'Toán', gvcn('cls_11')); place('cls_11', 4, 3, 'TV', gvcn('cls_11'));
  place('cls_11', 4, 4, 'TV', gvcn('cls_11')); place('cls_11', 4, 5, 'TA(BN)', 't_tabn_1'); place('cls_11', 4, 6, 'TA(BN)', 't_tabn_1'); place('cls_11', 4, 7, 'TH', 't_th_tao');
  place('cls_11', 5, 1, 'GDTC', 't_gdtc_tien'); place('cls_11', 5, 2, 'TV', gvcn('cls_11')); place('cls_11', 5, 3, 'TV', gvcn('cls_11'));
  place('cls_11', 5, 4, 'Toán', gvcn('cls_11')); place('cls_11', 5, 5, 'TA(T-K)', 't_tatk_avs_1'); place('cls_11', 5, 6, 'TA(T-K)', 't_tatk_avs_1'); place('cls_11', 5, 7, 'Toán TD', 't_toantuduy_1');
  place('cls_11', 6, 1, 'TV', gvcn('cls_11')); place('cls_11', 6, 2, 'TV', gvcn('cls_11')); place('cls_11', 6, 3, 'TV', gvcn('cls_11'));
  place('cls_11', 6, 4, 'ĐĐ', gvcn('cls_11')); place('cls_11', 6, 5, 'TNXH', gvcn('cls_11')); place('cls_11', 6, 6, 'NT(MT)', gvcn('cls_11'));

  // 1.2
  place('cls_12', 2, 2, 'TV', gvcn('cls_12')); place('cls_12', 2, 3, 'TV', gvcn('cls_12')); place('cls_12', 2, 4, 'Toán', gvcn('cls_12'));
  place('cls_12', 2, 5, 'TA(BN)', 't_tabn_1'); place('cls_12', 2, 6, 'TA(BN)', 't_tabn_1'); place('cls_12', 2, 7, 'GDTC', 't_gdtc_tien');
  place('cls_12', 3, 1, 'Toán', gvcn('cls_12')); place('cls_12', 3, 2, 'TV', gvcn('cls_12')); place('cls_12', 3, 3, 'TV', gvcn('cls_12'));
  place('cls_12', 3, 4, 'TNXH', gvcn('cls_12')); place('cls_12', 3, 5, 'TA', 't_ta_thy'); place('cls_12', 3, 6, 'TA', 't_ta_thy'); place('cls_12', 3, 7, 'NT(ÂN)', 't_an_chau');
  place('cls_12', 4, 1, 'GDTC', 't_gdtc_tien'); place('cls_12', 4, 2, 'Toán', gvcn('cls_12')); place('cls_12', 4, 3, 'TV', gvcn('cls_12'));
  place('cls_12', 4, 4, 'TV', gvcn('cls_12')); place('cls_12', 4, 5, 'TA(T-K)', 't_tatk_avs_1'); place('cls_12', 4, 6, 'TA(T-K)', 't_tatk_avs_1'); place('cls_12', 4, 7, 'HĐTN(CĐ)', gvcn('cls_12'));
  place('cls_12', 5, 1, 'TV', gvcn('cls_12')); place('cls_12', 5, 2, 'TV', gvcn('cls_12')); place('cls_12', 5, 3, 'TV', gvcn('cls_12'));
  place('cls_12', 5, 4, 'TNXH', gvcn('cls_12')); place('cls_12', 5, 5, 'Toán TD', 't_toantuduy_1'); place('cls_12', 5, 6, 'STEM', 't_stem_1'); place('cls_12', 5, 7, 'TH', 't_th_tao');
  place('cls_12', 6, 1, 'TV', gvcn('cls_12')); place('cls_12', 6, 2, 'TV', gvcn('cls_12')); place('cls_12', 6, 3, 'TV', gvcn('cls_12'));
  place('cls_12', 6, 4, 'ĐĐ', gvcn('cls_12')); place('cls_12', 6, 5, 'CDS', 't_cds_1'); place('cls_12', 6, 6, 'NT(MT)', gvcn('cls_12'));

  // 1.3
  place('cls_13', 2, 2, 'TV', gvcn('cls_13')); place('cls_13', 2, 3, 'TV', gvcn('cls_13')); place('cls_13', 2, 4, 'GDTC', 't_gdtc_tien');
  place('cls_13', 2, 5, 'Toán', gvcn('cls_13')); place('cls_13', 2, 6, 'TNXH', gvcn('cls_13')); place('cls_13', 2, 7, 'CDS', 't_cds_1');
  place('cls_13', 3, 1, 'TV', gvcn('cls_13')); place('cls_13', 3, 2, 'TV', gvcn('cls_13')); place('cls_13', 3, 3, 'TA', 't_ta_thy');
  place('cls_13', 3, 4, 'TA', 't_ta_thy'); place('cls_13', 3, 5, 'Toán', gvcn('cls_13')); place('cls_13', 3, 6, 'HĐTN(CĐ)', gvcn('cls_13')); place('cls_13', 3, 7, 'TH', 't_th_tao');
  place('cls_13', 4, 1, 'Toán', gvcn('cls_13')); place('cls_13', 4, 2, 'NT(ÂN)', 't_an_chau'); place('cls_13', 4, 3, 'TV', gvcn('cls_13'));
  place('cls_13', 4, 4, 'TV', gvcn('cls_13')); place('cls_13', 4, 5, 'TA(BN)', 't_tabn_2'); place('cls_13', 4, 6, 'TA(BN)', 't_tabn_2'); place('cls_13', 4, 7, 'STEM', 't_stem_2');
  place('cls_13', 5, 1, 'TV', gvcn('cls_13')); place('cls_13', 5, 2, 'GDTC', 't_gdtc_tien'); place('cls_13', 5, 3, 'TV', gvcn('cls_13'));
  place('cls_13', 5, 4, 'TV', gvcn('cls_13')); place('cls_13', 5, 5, 'ĐĐ', gvcn('cls_13')); place('cls_13', 5, 6, 'TNXH', gvcn('cls_13')); place('cls_13', 5, 7, 'Toán TD', 't_toantuduy_2');
  place('cls_13', 6, 1, 'TV', gvcn('cls_13')); place('cls_13', 6, 2, 'TV', gvcn('cls_13')); place('cls_13', 6, 3, 'TV', gvcn('cls_13'));
  place('cls_13', 6, 4, 'NT(MT)', gvcn('cls_13')); place('cls_13', 6, 5, 'TA(T-K)', 't_tatk_avs_1'); place('cls_13', 6, 6, 'TA(T-K)', 't_tatk_avs_1');

  // 1.4
  place('cls_14', 2, 2, 'TV', gvcn('cls_14')); place('cls_14', 2, 3, 'TV', gvcn('cls_14')); place('cls_14', 2, 4, 'Toán', gvcn('cls_14'));
  place('cls_14', 2, 5, 'TA(T-K)', 't_tatk_avs_1'); place('cls_14', 2, 6, 'TA(T-K)', 't_tatk_avs_1'); place('cls_14', 2, 7, 'TH', 't_th_tao');
  place('cls_14', 3, 1, 'Toán', gvcn('cls_14')); place('cls_14', 3, 2, 'GDTC', 't_gdtc_tien'); place('cls_14', 3, 3, 'TV', gvcn('cls_14'));
  place('cls_14', 3, 4, 'TV', gvcn('cls_14')); place('cls_14', 3, 5, 'TA(BN)', 't_tabn_2'); place('cls_14', 3, 6, 'TA(BN)', 't_tabn_2'); place('cls_14', 3, 7, 'TNXH', gvcn('cls_14'));
  place('cls_14', 4, 1, 'TV', gvcn('cls_14')); place('cls_14', 4, 2, 'TV', gvcn('cls_14')); place('cls_14', 4, 3, 'Toán', gvcn('cls_14'));
  place('cls_14', 4, 4, 'HĐTN(CĐ)', gvcn('cls_14')); place('cls_14', 4, 5, 'TA', 't_ta_thy'); place('cls_14', 4, 6, 'TA', 't_ta_thy'); place('cls_14', 4, 7, 'CDS', 't_cds_2');
  place('cls_14', 5, 1, 'TV', gvcn('cls_14')); place('cls_14', 5, 2, 'NT(ÂN)', 't_an_chau'); place('cls_14', 5, 3, 'TV', gvcn('cls_14'));
  place('cls_14', 5, 4, 'TV', gvcn('cls_14')); place('cls_14', 5, 5, 'TNXH', gvcn('cls_14')); place('cls_14', 5, 6, 'NT(MT)', gvcn('cls_14')); place('cls_14', 5, 7, 'ĐĐ', gvcn('cls_14'));
  place('cls_14', 6, 1, 'GDTC', 't_gdtc_tien'); place('cls_14', 6, 2, 'TV', gvcn('cls_14')); place('cls_14', 6, 3, 'TV', gvcn('cls_14'));
  place('cls_14', 6, 4, 'TV', gvcn('cls_14')); place('cls_14', 6, 5, 'Toán TD', 't_toantuduy_2'); place('cls_14', 6, 6, 'STEM', 't_stem_2');

  // 1.5
  place('cls_15', 2, 2, 'TV', gvcn('cls_15')); place('cls_15', 2, 3, 'TV', gvcn('cls_15')); place('cls_15', 2, 4, 'Toán', gvcn('cls_15'));
  place('cls_15', 2, 5, 'TA(BN)', 't_tabn_3'); place('cls_15', 2, 6, 'TA(BN)', 't_tabn_3'); place('cls_15', 2, 7, 'CDS', 't_cds_2');
  place('cls_15', 3, 1, 'TV', gvcn('cls_15')); place('cls_15', 3, 2, 'TV', gvcn('cls_15')); place('cls_15', 3, 3, 'Toán', gvcn('cls_15'));
  place('cls_15', 3, 4, 'ĐĐ', gvcn('cls_15')); place('cls_15', 3, 5, 'TNXH', gvcn('cls_15')); place('cls_15', 3, 6, 'NT(ÂN)', 't_an_chau'); place('cls_15', 3, 7, 'GDTC', 't_gdtc_tien');
  place('cls_15', 4, 1, 'TV', gvcn('cls_15')); place('cls_15', 4, 2, 'TV', gvcn('cls_15')); place('cls_15', 4, 3, 'TA', 't_ta_thy');
  place('cls_15', 4, 4, 'TA', 't_ta_thy'); place('cls_15', 4, 5, 'Toán', gvcn('cls_15')); place('cls_15', 4, 6, 'HĐTN(CĐ)', gvcn('cls_15')); place('cls_15', 4, 7, 'STEM', 't_stem_3');
  place('cls_15', 5, 1, 'TA(T-K)', 't_tatk_avs_1'); place('cls_15', 5, 2, 'TA(T-K)', 't_tatk_avs_1'); place('cls_15', 5, 3, 'GDTC', 't_gdtc_tien');
  place('cls_15', 5, 4, 'TNXH', gvcn('cls_15')); place('cls_15', 5, 5, 'TV', gvcn('cls_15')); place('cls_15', 5, 6, 'TV', gvcn('cls_15')); place('cls_15', 5, 7, 'TV', gvcn('cls_15'));
  place('cls_15', 6, 1, 'TV', gvcn('cls_15')); place('cls_15', 6, 2, 'TV', gvcn('cls_15')); place('cls_15', 6, 3, 'TV', gvcn('cls_15'));
  place('cls_15', 6, 4, 'NT(MT)', gvcn('cls_15')); place('cls_15', 6, 5, 'TH', 't_th_thai'); place('cls_15', 6, 6, 'Toán TD', 't_toantuduy_3');

  // 1.6
  place('cls_16', 2, 2, 'TV', gvcn('cls_16')); place('cls_16', 2, 3, 'TV', gvcn('cls_16')); place('cls_16', 2, 4, 'Toán', gvcn('cls_16'));
  place('cls_16', 2, 5, 'TNXH', gvcn('cls_16')); place('cls_16', 2, 6, 'CDS', 't_cds_2'); place('cls_16', 2, 7, 'TH', 't_th_thai');
  place('cls_16', 3, 1, 'TV', gvcn('cls_16')); place('cls_16', 3, 2, 'TV', gvcn('cls_16')); place('cls_16', 3, 3, 'Toán', gvcn('cls_16'));
  place('cls_16', 3, 4, 'GDTC', 't_gdtc_tien'); place('cls_16', 3, 5, 'TA(T-K)', 't_tatk_avs_1'); place('cls_16', 3, 6, 'TA(T-K)', 't_tatk_avs_1'); place('cls_16', 3, 7, 'ĐĐ', gvcn('cls_16'));
  place('cls_16', 4, 1, 'TV', gvcn('cls_16')); place('cls_16', 4, 2, 'TV', gvcn('cls_16')); place('cls_16', 4, 3, 'Toán', gvcn('cls_16'));
  place('cls_16', 4, 4, 'HĐTN(CĐ)', gvcn('cls_16')); place('cls_16', 4, 5, 'TA(BN)', 't_tabn_3'); place('cls_16', 4, 6, 'TA(BN)', 't_tabn_3'); place('cls_16', 4, 7, 'NT(ÂN)', 't_an_chau');
  place('cls_16', 5, 1, 'TV', gvcn('cls_16')); place('cls_16', 5, 2, 'TV', gvcn('cls_16')); place('cls_16', 5, 3, 'TV', gvcn('cls_16'));
  place('cls_16', 5, 4, 'TNXH', gvcn('cls_16')); place('cls_16', 5, 5, 'TA', 't_ta_thy'); place('cls_16', 5, 6, 'TA', 't_ta_thy'); place('cls_16', 5, 7, 'STEM', 't_stem_3');
  place('cls_16', 6, 1, 'TV', gvcn('cls_16')); place('cls_16', 6, 2, 'GDTC', 't_gdtc_tien'); place('cls_16', 6, 3, 'TV', gvcn('cls_16'));
  place('cls_16', 6, 4, 'TV', gvcn('cls_16')); place('cls_16', 6, 5, 'NT(MT)', gvcn('cls_16')); place('cls_16', 6, 6, 'Toán TD', 't_toantuduy_3');

  // =========================================================================
  // KHỐI 2 (2.1 - 2.6): 35 TIẾT (P1..7)
  // =========================================================================
  // 2.1
  place('cls_21', 2, 2, 'GDTC', 't_gdtc_tien'); place('cls_21', 2, 3, 'TV', gvcn('cls_21')); place('cls_21', 2, 4, 'TV', gvcn('cls_21'));
  place('cls_21', 2, 5, 'Toán', gvcn('cls_21')); place('cls_21', 2, 6, 'TNXH', gvcn('cls_21')); place('cls_21', 2, 7, 'NT(ÂN)', 't_an_chau');
  place('cls_21', 3, 1, 'Toán', gvcn('cls_21')); place('cls_21', 3, 2, 'TV', gvcn('cls_21')); place('cls_21', 3, 3, 'TV', gvcn('cls_21'));
  place('cls_21', 3, 4, 'ĐĐ', gvcn('cls_21')); place('cls_21', 3, 5, 'TA(BN)', 't_tabn_1'); place('cls_21', 3, 6, 'TA(BN)', 't_tabn_1'); place('cls_21', 3, 7, 'TH', 't_th_thai');
  place('cls_21', 4, 1, 'Toán', gvcn('cls_21')); place('cls_21', 4, 2, 'GDTC', 't_gdtc_tien'); place('cls_21', 4, 3, 'TV', gvcn('cls_21'));
  place('cls_21', 4, 4, 'TV', gvcn('cls_21')); place('cls_21', 4, 5, 'HĐTN(CĐ)', gvcn('cls_21')); place('cls_21', 4, 6, 'STEM', 't_stem_1'); place('cls_21', 4, 7, 'NT(MT)', gvcn('cls_21'));
  place('cls_21', 5, 1, 'Toán', gvcn('cls_21')); place('cls_21', 5, 2, 'TV', gvcn('cls_21')); place('cls_21', 5, 3, 'TV', gvcn('cls_21'));
  place('cls_21', 5, 4, 'TNXH', gvcn('cls_21')); place('cls_21', 5, 5, 'CDS', 't_cds_1'); place('cls_21', 5, 6, 'TA(T-K)', 't_tatk_1'); place('cls_21', 5, 7, 'TA(T-K)', 't_tatk_1');
  place('cls_21', 6, 1, 'Toán', gvcn('cls_21')); place('cls_21', 6, 2, 'TV', gvcn('cls_21')); place('cls_21', 6, 3, 'TV', gvcn('cls_21'));
  place('cls_21', 6, 4, 'Toán TD', 't_toantuduy_1'); place('cls_21', 6, 5, 'TA', 't_ta_thy'); place('cls_21', 6, 6, 'TA', 't_ta_thy');

  // 2.2
  place('cls_22', 2, 2, 'Toán', gvcn('cls_22')); place('cls_22', 2, 3, 'GDTC', 't_gdtc_tien'); place('cls_22', 2, 4, 'TV', gvcn('cls_22'));
  place('cls_22', 2, 5, 'TV', gvcn('cls_22')); place('cls_22', 2, 6, 'NT(ÂN)', 't_an_chau'); place('cls_22', 2, 7, 'TNXH', gvcn('cls_22'));
  place('cls_22', 3, 1, 'Toán', gvcn('cls_22')); place('cls_22', 3, 2, 'TV', gvcn('cls_22')); place('cls_22', 3, 3, 'TV', gvcn('cls_22'));
  place('cls_22', 3, 4, 'ĐĐ', gvcn('cls_22')); place('cls_22', 3, 5, 'TA(T-K)', 't_tatk_1'); place('cls_22', 3, 6, 'TA(T-K)', 't_tatk_1'); place('cls_22', 3, 7, 'STEM', 't_stem_1');
  place('cls_22', 4, 1, 'Toán', gvcn('cls_22')); place('cls_22', 4, 2, 'TV', gvcn('cls_22')); place('cls_22', 4, 3, 'TV', gvcn('cls_22'));
  place('cls_22', 4, 4, 'GDTC', 't_gdtc_tien'); place('cls_22', 4, 5, 'HĐTN(CĐ)', gvcn('cls_22')); place('cls_22', 4, 6, 'Toán TD', 't_toantuduy_1'); place('cls_22', 4, 7, 'TH', 't_th_thai');
  place('cls_22', 5, 1, 'Toán', gvcn('cls_22')); place('cls_22', 5, 2, 'TV', gvcn('cls_22')); place('cls_22', 5, 3, 'TV', gvcn('cls_22'));
  place('cls_22', 5, 4, 'TNXH', gvcn('cls_22')); place('cls_22', 5, 5, 'TA', 't_ta_tam'); place('cls_22', 5, 6, 'TA', 't_ta_tam'); place('cls_22', 5, 7, 'CDS', 't_cds_1');
  place('cls_22', 6, 1, 'Toán', gvcn('cls_22')); place('cls_22', 6, 2, 'TV', gvcn('cls_22')); place('cls_22', 6, 3, 'TV', gvcn('cls_22'));
  place('cls_22', 6, 4, 'NT(MT)', gvcn('cls_22')); place('cls_22', 6, 5, 'TA(BN)', 't_tabn_1'); place('cls_22', 6, 6, 'TA(BN)', 't_tabn_1');

  // 2.3
  place('cls_23', 2, 2, 'Toán', gvcn('cls_23')); place('cls_23', 2, 3, 'TV', gvcn('cls_23')); place('cls_23', 2, 4, 'TV', gvcn('cls_23'));
  place('cls_23', 2, 5, 'TNXH', gvcn('cls_23')); place('cls_23', 2, 6, 'TA(BN)', 't_tabn_2'); place('cls_23', 2, 7, 'TA(BN)', 't_tabn_2');
  place('cls_23', 3, 1, 'GDTC', 't_gdtc_tien'); place('cls_23', 3, 2, 'Toán', gvcn('cls_23')); place('cls_23', 3, 3, 'TV', gvcn('cls_23'));
  place('cls_23', 3, 4, 'TV', gvcn('cls_23')); place('cls_23', 3, 5, 'TA', 't_ta_tam'); place('cls_23', 3, 6, 'TA', 't_ta_tam'); place('cls_23', 3, 7, 'ĐĐ', gvcn('cls_23'));
  place('cls_23', 4, 1, 'Toán', gvcn('cls_23')); place('cls_23', 4, 2, 'TV', gvcn('cls_23')); place('cls_23', 4, 3, 'TV', gvcn('cls_23'));
  place('cls_23', 4, 4, 'HĐTN(CĐ)', gvcn('cls_23')); place('cls_23', 4, 5, 'TA(T-K)', 't_tatk_1'); place('cls_23', 4, 6, 'TA(T-K)', 't_tatk_1'); place('cls_23', 4, 7, 'CDS', 't_cds_1');
  place('cls_23', 5, 1, 'Toán', gvcn('cls_23')); place('cls_23', 5, 2, 'TV', gvcn('cls_23')); place('cls_23', 5, 3, 'TV', gvcn('cls_23'));
  place('cls_23', 5, 4, 'GDTC', 't_gdtc_tien'); place('cls_23', 5, 5, 'NT(ÂN)', 't_an_chau'); place('cls_23', 5, 6, 'TNXH', gvcn('cls_23')); place('cls_23', 5, 7, 'TH', 't_th_thai');
  place('cls_23', 6, 1, 'Toán', gvcn('cls_23')); place('cls_23', 6, 2, 'TV', gvcn('cls_23')); place('cls_23', 6, 3, 'TV', gvcn('cls_23'));
  place('cls_23', 6, 4, 'NT(MT)', gvcn('cls_23')); place('cls_23', 6, 5, 'Toán TD', 't_toantuduy_1'); place('cls_23', 6, 6, 'STEM', 't_stem_1');

  // 2.4
  place('cls_24', 2, 2, 'Toán', gvcn('cls_24')); place('cls_24', 2, 3, 'TV', gvcn('cls_24')); place('cls_24', 2, 4, 'TV', gvcn('cls_24'));
  place('cls_24', 2, 5, 'TNXH', gvcn('cls_24')); place('cls_24', 2, 6, 'Toán TD', 't_toantuduy_2'); place('cls_24', 2, 7, 'ĐĐ', gvcn('cls_24'));
  place('cls_24', 3, 1, 'Toán', gvcn('cls_24')); place('cls_24', 3, 2, 'TV', gvcn('cls_24')); place('cls_24', 3, 3, 'TV', gvcn('cls_24'));
  place('cls_24', 3, 4, 'NT(MT)', gvcn('cls_24')); place('cls_24', 3, 5, 'CDS', 't_cds_2'); place('cls_24', 3, 6, 'TA(T-K)', 't_tatk_1'); place('cls_24', 3, 7, 'TA(T-K)', 't_tatk_1');
  place('cls_24', 4, 1, 'Toán', gvcn('cls_24')); place('cls_24', 4, 2, 'TV', gvcn('cls_24')); place('cls_24', 4, 3, 'TV', gvcn('cls_24'));
  place('cls_24', 4, 4, 'GDTC', 't_gdtc_tien'); place('cls_24', 4, 5, 'TA', 't_ta_tam'); place('cls_24', 4, 6, 'TA', 't_ta_tam'); place('cls_24', 4, 7, 'HĐTN(CĐ)', gvcn('cls_24'));
  place('cls_24', 5, 1, 'Toán', gvcn('cls_24')); place('cls_24', 5, 2, 'TV', gvcn('cls_24')); place('cls_24', 5, 3, 'TV', gvcn('cls_24'));
  place('cls_24', 5, 4, 'NT(ÂN)', 't_an_chau'); place('cls_24', 5, 5, 'TA(BN)', 't_tabn_2'); place('cls_24', 5, 6, 'TA(BN)', 't_tabn_2'); place('cls_24', 5, 7, 'STEM', 't_stem_2');
  place('cls_24', 6, 1, 'Toán', gvcn('cls_24')); place('cls_24', 6, 2, 'TV', gvcn('cls_24')); place('cls_24', 6, 3, 'TV', gvcn('cls_24'));
  place('cls_24', 6, 4, 'GDTC', 't_gdtc_tien'); place('cls_24', 6, 5, 'TNXH', gvcn('cls_24')); place('cls_24', 6, 6, 'TH', 't_th_thai');

  // 2.5
  place('cls_25', 2, 2, 'Toán', gvcn('cls_25')); place('cls_25', 2, 3, 'TV', gvcn('cls_25')); place('cls_25', 2, 4, 'TV', gvcn('cls_25'));
  place('cls_25', 2, 5, 'TA', 't_ta_tam'); place('cls_25', 2, 6, 'TA', 't_ta_tam'); place('cls_25', 2, 7, 'ĐĐ', gvcn('cls_25'));
  place('cls_25', 3, 1, 'Toán', gvcn('cls_25')); place('cls_25', 3, 2, 'TV', gvcn('cls_25')); place('cls_25', 3, 3, 'TV', gvcn('cls_25'));
  place('cls_25', 3, 4, 'NT(MT)', gvcn('cls_25')); place('cls_25', 3, 5, 'TA(BN)', 't_tabn_2'); place('cls_25', 3, 6, 'TA(BN)', 't_tabn_2'); place('cls_25', 3, 7, 'STEM', 't_stem_2');
  place('cls_25', 4, 1, 'Toán', gvcn('cls_25')); place('cls_25', 4, 2, 'TV', gvcn('cls_25')); place('cls_25', 4, 3, 'TV', gvcn('cls_25'));
  place('cls_25', 4, 4, 'HĐTN(CĐ)', gvcn('cls_25')); place('cls_25', 4, 5, 'TA(T-K)', 't_tatk_2'); place('cls_25', 4, 6, 'TA(T-K)', 't_tatk_2'); place('cls_25', 4, 7, 'GDTC', 't_gdtc_tien');
  place('cls_25', 5, 1, 'Toán', gvcn('cls_25')); place('cls_25', 5, 2, 'TV', gvcn('cls_25')); place('cls_25', 5, 3, 'TV', gvcn('cls_25'));
  place('cls_25', 5, 4, 'TNXH', gvcn('cls_25')); place('cls_25', 5, 5, 'TH', 't_th_thai'); place('cls_25', 5, 6, 'Toán TD', 't_toantuduy_2'); place('cls_25', 5, 7, 'CDS', 't_cds_2');
  place('cls_25', 6, 1, 'Toán', gvcn('cls_25')); place('cls_25', 6, 2, 'TV', gvcn('cls_25')); place('cls_25', 6, 3, 'TV', gvcn('cls_25'));
  place('cls_25', 6, 4, 'NT(ÂN)', 't_an_chau'); place('cls_25', 6, 5, 'GDTC', 't_gdtc_tien'); place('cls_25', 6, 6, 'TNXH', gvcn('cls_25'));

  // 2.6
  place('cls_26', 2, 2, 'Toán', gvcn('cls_26')); place('cls_26', 2, 3, 'TV', gvcn('cls_26')); place('cls_26', 2, 4, 'TV', gvcn('cls_26'));
  place('cls_26', 2, 5, 'GDTC', gvcn('cls_26')); place('cls_26', 2, 6, 'TNXH', gvcn('cls_26')); place('cls_26', 2, 7, 'STEM', 't_stem_3');
  place('cls_26', 3, 1, 'Toán', gvcn('cls_26')); place('cls_26', 3, 2, 'TV', gvcn('cls_26')); place('cls_26', 3, 3, 'TV', gvcn('cls_26'));
  place('cls_26', 3, 4, 'ĐĐ', gvcn('cls_26')); place('cls_26', 3, 5, 'TA(BN)', 't_tabn_3'); place('cls_26', 3, 6, 'TA(BN)', 't_tabn_3'); place('cls_26', 3, 7, 'NT(ÂN)', gvcn('cls_26'));
  place('cls_26', 4, 1, 'Toán', gvcn('cls_26')); place('cls_26', 4, 2, 'TV', gvcn('cls_26')); place('cls_26', 4, 3, 'TV', gvcn('cls_26'));
  place('cls_26', 4, 4, 'HĐTN(CĐ)', gvcn('cls_26')); place('cls_26', 4, 5, 'TA(T-K)', 't_tatk_2'); place('cls_26', 4, 6, 'TA(T-K)', 't_tatk_2'); place('cls_26', 4, 7, 'TH', 't_th_thai');
  place('cls_26', 5, 1, 'Toán', gvcn('cls_26')); place('cls_26', 5, 2, 'TV', gvcn('cls_26')); place('cls_26', 5, 3, 'TV', gvcn('cls_26'));
  place('cls_26', 5, 4, 'GDTC', gvcn('cls_26')); place('cls_26', 5, 5, 'TNXH', gvcn('cls_26')); place('cls_26', 5, 6, 'Toán TD', 't_toantuduy_3'); place('cls_26', 5, 7, 'CDS', 't_cds_2');
  place('cls_26', 6, 1, 'Toán', gvcn('cls_26')); place('cls_26', 6, 2, 'TV', gvcn('cls_26')); place('cls_26', 6, 3, 'TV', gvcn('cls_26'));
  place('cls_26', 6, 4, 'NT(MT)', gvcn('cls_26')); place('cls_26', 6, 5, 'TA', 't_ta_tam'); place('cls_26', 6, 6, 'TA', 't_ta_tam');

  // =========================================================================
  // KHỐI 3 (3.1 - 3.6): 37 MÔN THẬT + 3 TỰ HỌC (8t/ngày)
  // =========================================================================
  // 3.1
  place('cls_31', 2, 2, 'TV', gvcn('cls_31')); place('cls_31', 2, 3, 'TV', gvcn('cls_31')); place('cls_31', 2, 4, 'Toán', gvcn('cls_31'));
  place('cls_31', 2, 5, 'IC3', 't_ic3_1'); place('cls_31', 2, 6, 'IC3', 't_ic3_1'); place('cls_31', 2, 7, 'GDTC', 't_tpt_nhi');
  place('cls_31', 3, 1, 'GDTC', 't_tpt_nhi'); place('cls_31', 3, 2, 'TV', gvcn('cls_31')); place('cls_31', 3, 3, 'TA', 't_ta_thy');
  place('cls_31', 3, 4, 'TA', 't_ta_thy'); place('cls_31', 3, 5, 'Toán', gvcn('cls_31')); place('cls_31', 3, 6, 'TNXH', gvcn('cls_31')); place('cls_31', 3, 7, 'STEM', 't_stem_1');
  place('cls_31', 4, 1, 'HĐTN(CĐ)', gvcn('cls_31')); place('cls_31', 4, 2, 'TV', gvcn('cls_31')); place('cls_31', 4, 3, 'TV', gvcn('cls_31'));
  place('cls_31', 4, 4, 'Toán', gvcn('cls_31')); place('cls_31', 4, 5, 'TA(BN)', 't_tabn_1'); place('cls_31', 4, 6, 'TA(BN)', 't_tabn_1'); place('cls_31', 4, 7, 'KNS', 't_kns_1');
  place('cls_31', 5, 1, 'NT(ÂN)', 't_an_chau'); place('cls_31', 5, 2, 'TV', gvcn('cls_31')); place('cls_31', 5, 3, 'TA', 't_ta_thy');
  place('cls_31', 5, 4, 'TA', 't_ta_thy'); place('cls_31', 5, 5, 'Toán', gvcn('cls_31')); place('cls_31', 5, 6, 'TNXH', gvcn('cls_31')); place('cls_31', 5, 7, 'Toán TD', 't_toantuduy_1');
  place('cls_31', 6, 1, 'ĐĐ', gvcn('cls_31')); place('cls_31', 6, 2, 'TV', gvcn('cls_31')); place('cls_31', 6, 3, 'CN', gvcn('cls_31'));
  place('cls_31', 6, 4, 'Toán', gvcn('cls_31')); place('cls_31', 6, 5, 'TA(T-K)', 't_tatk_1'); place('cls_31', 6, 6, 'TA(T-K)', 't_tatk_1'); place('cls_31', 6, 7, 'NT(MT)', gvcn('cls_31'));

  // 3.2
  place('cls_32', 2, 2, 'TV', gvcn('cls_32')); place('cls_32', 2, 3, 'TV', gvcn('cls_32')); place('cls_32', 2, 4, 'Toán', gvcn('cls_32'));
  place('cls_32', 2, 5, 'TA(T-K)', 't_tatk_1'); place('cls_32', 2, 6, 'TA(T-K)', 't_tatk_1'); place('cls_32', 2, 7, 'TA', 't_ta_thy'); place('cls_32', 2, 8, 'TA', 't_ta_thy');
  place('cls_32', 3, 1, 'GDTC', 't_gdtc_phong'); place('cls_32', 3, 2, 'TV', gvcn('cls_32')); place('cls_32', 3, 3, 'ĐĐ', gvcn('cls_32'));
  place('cls_32', 3, 4, 'Toán', gvcn('cls_32')); place('cls_32', 3, 5, 'IC3', 't_ic3_1'); place('cls_32', 3, 6, 'IC3', 't_ic3_1'); place('cls_32', 3, 7, 'TNXH', gvcn('cls_32'));
  place('cls_32', 4, 1, 'HĐTN(CĐ)', gvcn('cls_32')); place('cls_32', 4, 2, 'TV', gvcn('cls_32')); place('cls_32', 4, 3, 'TV', gvcn('cls_32'));
  place('cls_32', 4, 4, 'Toán', gvcn('cls_32')); place('cls_32', 4, 5, 'TA(BN)', 't_tabn_1'); place('cls_32', 4, 6, 'TA(BN)', 't_tabn_1'); place('cls_32', 4, 7, 'NT(ÂN)', 't_an_chau');
  place('cls_32', 5, 1, 'GDTC', 't_gdtc_phong'); place('cls_32', 5, 2, 'TV', gvcn('cls_32')); place('cls_32', 5, 3, 'CN', gvcn('cls_32'));
  place('cls_32', 5, 4, 'Toán', gvcn('cls_32')); place('cls_32', 5, 5, 'Toán TD', 't_toantuduy_1'); place('cls_32', 5, 6, 'KNS', 't_kns_1'); place('cls_32', 5, 7, 'TNXH', gvcn('cls_32'));
  place('cls_32', 6, 1, 'STEM', 't_stem_1'); place('cls_32', 6, 2, 'TV', gvcn('cls_32')); place('cls_32', 6, 3, 'TA', 't_ta_thy');
  place('cls_32', 6, 4, 'TA', 't_ta_thy'); place('cls_32', 6, 5, 'Toán', gvcn('cls_32')); place('cls_32', 6, 6, 'NT(MT)', gvcn('cls_32')); place('cls_32', 6, 7, 'TH', 't_th_thai');

  // 3.3
  place('cls_33', 2, 2, 'TV', gvcn('cls_33')); place('cls_33', 2, 3, 'TV', gvcn('cls_33')); place('cls_33', 2, 4, 'GDTC', 't_gdtc_phong');
  place('cls_33', 2, 5, 'Toán', gvcn('cls_33')); place('cls_33', 2, 6, 'TNXH', gvcn('cls_33')); place('cls_33', 2, 7, 'IC3', 't_ic3_1'); place('cls_33', 2, 8, 'IC3', 't_ic3_1');
  place('cls_33', 3, 1, 'Toán', gvcn('cls_33')); place('cls_33', 3, 2, 'NT(ÂN)', 't_an_chau'); place('cls_33', 3, 3, 'TV', gvcn('cls_33'));
  place('cls_33', 3, 4, 'ĐĐ', gvcn('cls_33')); place('cls_33', 3, 5, 'TA(BN)', 't_tabn_2'); place('cls_33', 3, 6, 'TA(BN)', 't_tabn_2'); place('cls_33', 3, 7, 'STEM', 't_stem_2');
  place('cls_33', 4, 1, 'Toán', gvcn('cls_33')); place('cls_33', 4, 2, 'TV', gvcn('cls_33')); place('cls_33', 4, 3, 'TV', gvcn('cls_33'));
  place('cls_33', 4, 4, 'HĐTN(CĐ)', gvcn('cls_33')); place('cls_33', 4, 5, 'TA', 't_ta_tam'); place('cls_33', 4, 6, 'TA', 't_ta_tam'); place('cls_33', 4, 7, 'KNS', 't_kns_2');
  place('cls_33', 5, 1, 'Toán', gvcn('cls_33')); place('cls_33', 5, 2, 'TV', gvcn('cls_33')); place('cls_33', 5, 3, 'CN', gvcn('cls_33'));
  place('cls_33', 5, 4, 'GDTC', 't_gdtc_phong'); place('cls_33', 5, 5, 'TA(T-K)', 't_tatk_1'); place('cls_33', 5, 6, 'TA(T-K)', 't_tatk_1'); place('cls_33', 5, 7, 'TNXH', gvcn('cls_33'));
  place('cls_33', 6, 1, 'TH', 't_th_thai'); place('cls_33', 6, 2, 'TV', gvcn('cls_33')); place('cls_33', 6, 3, 'TA', 't_ta_tam');
  place('cls_33', 6, 4, 'TA', 't_ta_tam'); place('cls_33', 6, 5, 'Toán', gvcn('cls_33')); place('cls_33', 6, 6, 'Toán TD', 't_toantuduy_2'); place('cls_33', 6, 7, 'NT(MT)', gvcn('cls_33'));

  // 3.4
  place('cls_34', 2, 2, 'TV', gvcn('cls_34')); place('cls_34', 2, 3, 'TV', gvcn('cls_34')); place('cls_34', 2, 4, 'Toán', gvcn('cls_34'));
  place('cls_34', 2, 5, 'TA(BN)', 't_tabn_2'); place('cls_34', 2, 6, 'TA(BN)', 't_tabn_2'); place('cls_34', 2, 7, 'STEM', 't_stem_2');
  place('cls_34', 3, 1, 'Toán', gvcn('cls_34')); place('cls_34', 3, 2, 'TV', gvcn('cls_34')); place('cls_34', 3, 3, 'TA', 't_ta_tam');
  place('cls_34', 3, 4, 'TA', 't_ta_tam'); place('cls_34', 3, 5, 'TNXH', gvcn('cls_34')); place('cls_34', 3, 6, 'GDTC', 't_gdtc_phong'); place('cls_34', 3, 7, 'IC3', 't_ic3_2'); place('cls_34', 3, 8, 'IC3', 't_ic3_2');
  place('cls_34', 4, 1, 'HĐTN(CĐ)', gvcn('cls_34')); place('cls_34', 4, 2, 'TV', gvcn('cls_34')); place('cls_34', 4, 3, 'TV', gvcn('cls_34'));
  place('cls_34', 4, 4, 'Toán', gvcn('cls_34')); place('cls_34', 4, 5, 'TA(T-K)', 't_tatk_2'); place('cls_34', 4, 6, 'TA(T-K)', 't_tatk_2'); place('cls_34', 4, 7, 'KNS', 't_kns_2');
  place('cls_34', 5, 1, 'Toán', gvcn('cls_34')); place('cls_34', 5, 2, 'TV', gvcn('cls_34')); place('cls_34', 5, 3, 'NT(ÂN)', 't_an_chau');
  place('cls_34', 5, 4, 'ĐĐ', gvcn('cls_34')); place('cls_34', 5, 5, 'TA', 't_ta_tam'); place('cls_34', 5, 6, 'TA', 't_ta_tam'); place('cls_34', 5, 7, 'TNXH', gvcn('cls_34'));
  place('cls_34', 6, 1, 'CN', gvcn('cls_34')); place('cls_34', 6, 2, 'TV', gvcn('cls_34')); place('cls_34', 6, 3, 'TH', 't_th_thai');
  place('cls_34', 6, 4, 'GDTC', 't_gdtc_phong'); place('cls_34', 6, 5, 'Toán', gvcn('cls_34')); place('cls_34', 6, 6, 'Toán TD', 't_toantuduy_2'); place('cls_34', 6, 7, 'NT(MT)', gvcn('cls_34'));

  // 3.5
  place('cls_35', 2, 2, 'TV', gvcn('cls_35')); place('cls_35', 2, 3, 'TV', gvcn('cls_35')); place('cls_35', 2, 4, 'Toán', gvcn('cls_35'));
  place('cls_35', 2, 5, 'TA(BN)', 't_tabn_3'); place('cls_35', 2, 6, 'TA(BN)', 't_tabn_3'); place('cls_35', 2, 7, 'TA', 't_ta_tam'); place('cls_35', 2, 8, 'TA', 't_ta_tam');
  place('cls_35', 3, 1, 'Toán', gvcn('cls_35')); place('cls_35', 3, 2, 'TV', gvcn('cls_35')); place('cls_35', 3, 3, 'ĐĐ', gvcn('cls_35'));
  place('cls_35', 3, 4, 'TNXH', gvcn('cls_35')); place('cls_35', 3, 5, 'TA(T-K)', 't_tatk_2'); place('cls_35', 3, 6, 'TA(T-K)', 't_tatk_2'); place('cls_35', 3, 7, 'STEM', 't_stem_3');
  place('cls_35', 4, 1, 'HĐTN(CĐ)', gvcn('cls_35')); place('cls_35', 4, 2, 'TV', gvcn('cls_35')); place('cls_35', 4, 3, 'TV', gvcn('cls_35'));
  place('cls_35', 4, 4, 'GDTC', 't_gdtc_phong'); place('cls_35', 4, 5, 'IC3', 't_ic3_1'); place('cls_35', 4, 6, 'IC3', 't_ic3_1'); place('cls_35', 4, 7, 'TH', 't_th_thai');
  place('cls_35', 5, 1, 'Toán', gvcn('cls_35')); place('cls_35', 5, 2, 'TV', gvcn('cls_35')); place('cls_35', 5, 3, 'CN', gvcn('cls_35'));
  place('cls_35', 5, 4, 'Toán TD', 't_toantuduy_3'); place('cls_35', 5, 5, 'KNS', 't_kns_3'); place('cls_35', 5, 6, 'TNXH', gvcn('cls_35')); place('cls_35', 5, 7, 'NT(MT)', gvcn('cls_35'));
  place('cls_35', 6, 1, 'GDTC', 't_gdtc_phong'); place('cls_35', 6, 2, 'TV', gvcn('cls_35')); place('cls_35', 6, 3, 'NT(ÂN)', 't_an_chau');
  place('cls_35', 6, 4, 'Toán', gvcn('cls_35')); place('cls_35', 6, 5, 'TA', 't_ta_tam'); place('cls_35', 6, 6, 'TA', 't_ta_tam');

  // 3.6
  place('cls_36', 2, 2, 'TV', gvcn('cls_36')); place('cls_36', 2, 3, 'TV', gvcn('cls_36')); place('cls_36', 2, 4, 'Toán', gvcn('cls_36'));
  place('cls_36', 2, 5, 'TA(BN)', 't_tabn_3'); place('cls_36', 2, 6, 'TA(BN)', 't_tabn_3'); place('cls_36', 2, 7, 'GDTC', gvcn('cls_36'));
  place('cls_36', 3, 1, 'Toán', gvcn('cls_36')); place('cls_36', 3, 2, 'TV', gvcn('cls_36')); place('cls_36', 3, 3, 'ĐĐ', gvcn('cls_36'));
  place('cls_36', 3, 4, 'TNXH', gvcn('cls_36')); place('cls_36', 3, 5, 'TA(T-K)', 't_tatk_3'); place('cls_36', 3, 6, 'TA(T-K)', 't_tatk_3'); place('cls_36', 3, 7, 'STEM', 't_stem_3');
  place('cls_36', 4, 1, 'HĐTN(CĐ)', gvcn('cls_36')); place('cls_36', 4, 2, 'TV', gvcn('cls_36')); place('cls_36', 4, 3, 'TV', gvcn('cls_36'));
  place('cls_36', 4, 4, 'Toán', gvcn('cls_36')); place('cls_36', 4, 5, 'TA', 't_ta_trang'); place('cls_36', 4, 6, 'TA', 't_ta_trang'); place('cls_36', 4, 7, 'IC3', 't_ic3_2'); place('cls_36', 4, 8, 'IC3', 't_ic3_2');
  place('cls_36', 5, 1, 'Toán', gvcn('cls_36')); place('cls_36', 5, 2, 'TV', gvcn('cls_36')); place('cls_36', 5, 3, 'CN', gvcn('cls_36'));
  place('cls_36', 5, 4, 'TH', 't_th_thai'); place('cls_36', 5, 5, 'KNS', 't_kns_3'); place('cls_36', 5, 6, 'TNXH', gvcn('cls_36')); place('cls_36', 5, 7, 'GDTC', gvcn('cls_36'));
  place('cls_36', 6, 1, 'NT(ÂN)', gvcn('cls_36')); place('cls_36', 6, 2, 'TV', gvcn('cls_36')); place('cls_36', 6, 3, 'TA', 't_ta_trang');
  place('cls_36', 6, 4, 'TA', 't_ta_trang'); place('cls_36', 6, 5, 'Toán', gvcn('cls_36')); place('cls_36', 6, 6, 'Toán TD', 't_toantuduy_3'); place('cls_36', 6, 7, 'NT(MT)', gvcn('cls_36'));

  // =========================================================================
  // KHỐI 4 (4.1 - 4.6): 39 MÔN THẬT + 1 TỰ HỌC (8t/ngày)
  // =========================================================================
  // 4.1
  place('cls_41', 2, 2, 'TV', gvcn('cls_41')); place('cls_41', 2, 3, 'TV', gvcn('cls_41')); place('cls_41', 2, 4, 'NT(ÂN)', 't_an_chau');
  place('cls_41', 2, 5, 'GDTC', 't_gdtc_phong'); place('cls_41', 2, 6, 'Toán', gvcn('cls_41')); place('cls_41', 2, 7, 'KH', gvcn('cls_41')); place('cls_41', 2, 8, 'TH', 't_th_thai');
  place('cls_41', 3, 1, 'Toán', gvcn('cls_41')); place('cls_41', 3, 2, 'TV', gvcn('cls_41')); place('cls_41', 3, 3, 'LS-ĐL', gvcn('cls_41'));
  place('cls_41', 3, 4, 'ĐĐ', gvcn('cls_41')); place('cls_41', 3, 5, 'TA(BN)', 't_tabn_1'); place('cls_41', 3, 6, 'TA(BN)', 't_tabn_1'); place('cls_41', 3, 7, 'IC3', 't_ic3_1'); place('cls_41', 3, 8, 'IC3', 't_ic3_1');
  place('cls_41', 4, 1, 'HĐTN(CĐ)', gvcn('cls_41')); place('cls_41', 4, 2, 'TV', gvcn('cls_41')); place('cls_41', 4, 3, 'TV', gvcn('cls_41'));
  place('cls_41', 4, 4, 'GDTC', 't_gdtc_phong'); place('cls_41', 4, 5, 'TA', 't_ta_phuong'); place('cls_41', 4, 6, 'TA', 't_ta_phuong'); place('cls_41', 4, 7, 'Toán', gvcn('cls_41')); place('cls_41', 4, 8, 'STEM', 't_stem_1');
  place('cls_41', 5, 1, 'Toán', gvcn('cls_41')); place('cls_41', 5, 2, 'TV', gvcn('cls_41')); place('cls_41', 5, 3, 'TA', 't_ta_phuong');
  place('cls_41', 5, 4, 'TA', 't_ta_phuong'); place('cls_41', 5, 5, 'TA(T-K)', 't_tatk_2'); place('cls_41', 5, 6, 'TA(T-K)', 't_tatk_2'); place('cls_41', 5, 7, 'KH', gvcn('cls_41'));
  place('cls_41', 6, 1, 'CN', gvcn('cls_41')); place('cls_41', 6, 2, 'TV', gvcn('cls_41')); place('cls_41', 6, 3, 'LS-ĐL', gvcn('cls_41'));
  place('cls_41', 6, 4, 'Toán', gvcn('cls_41')); place('cls_41', 6, 5, 'Toán TD', 't_toantuduy_1'); place('cls_41', 6, 6, 'KNS', 't_kns_1'); place('cls_41', 6, 7, 'NT(MT)', gvcn('cls_41'));

  // 4.2
  place('cls_42', 2, 2, 'TV', gvcn('cls_42')); place('cls_42', 2, 3, 'TV', gvcn('cls_42')); place('cls_42', 2, 4, 'Toán', gvcn('cls_42'));
  place('cls_42', 2, 5, 'TA', 't_ta_phuong'); place('cls_42', 2, 6, 'TA', 't_ta_phuong'); place('cls_42', 2, 7, 'GDTC', 't_gdtc_phong'); place('cls_42', 2, 8, 'STEM', 't_stem_1');
  place('cls_42', 3, 1, 'Toán', gvcn('cls_42')); place('cls_42', 3, 2, 'TV', gvcn('cls_42')); place('cls_42', 3, 3, 'KH', gvcn('cls_42'));
  place('cls_42', 3, 4, 'NT(ÂN)', 't_an_chau'); place('cls_42', 3, 5, 'TA(BN)', 't_tabn_1'); place('cls_42', 3, 6, 'TA(BN)', 't_tabn_1'); place('cls_42', 3, 7, 'LS-ĐL', gvcn('cls_42')); place('cls_42', 3, 8, 'TH', 't_th_thai');
  place('cls_42', 4, 1, 'HĐTN(CĐ)', gvcn('cls_42')); place('cls_42', 4, 2, 'TV', gvcn('cls_42')); place('cls_42', 4, 3, 'TV', gvcn('cls_42'));
  place('cls_42', 4, 4, 'Toán', gvcn('cls_42')); place('cls_42', 4, 5, 'TA(T-K)', 't_tatk_2'); place('cls_42', 4, 6, 'TA(T-K)', 't_tatk_2'); place('cls_42', 4, 7, 'ĐĐ', gvcn('cls_42')); place('cls_42', 4, 8, 'CN', gvcn('cls_42'));
  place('cls_42', 5, 1, 'Toán', gvcn('cls_42')); place('cls_42', 5, 2, 'TV', gvcn('cls_42')); place('cls_42', 5, 3, 'TA', 't_ta_phuong');
  place('cls_42', 5, 4, 'TA', 't_ta_phuong'); place('cls_42', 5, 5, 'GDTC', 't_gdtc_phong'); place('cls_42', 5, 6, 'IC3', 't_ic3_1'); place('cls_42', 5, 7, 'IC3', 't_ic3_1');
  place('cls_42', 6, 1, 'KH', gvcn('cls_42')); place('cls_42', 6, 2, 'TV', gvcn('cls_42')); place('cls_42', 6, 3, 'LS-ĐL', gvcn('cls_42'));
  place('cls_42', 6, 4, 'Toán', gvcn('cls_42')); place('cls_42', 6, 5, 'Toán TD', 't_toantuduy_1'); place('cls_42', 6, 6, 'KNS', 't_kns_1'); place('cls_42', 6, 7, 'NT(MT)', gvcn('cls_42'));

  // 4.3
  place('cls_43', 2, 2, 'TV', gvcn('cls_43')); place('cls_43', 2, 3, 'TV', gvcn('cls_43')); place('cls_43', 2, 4, 'Toán', gvcn('cls_43'));
  place('cls_43', 2, 5, 'IC3', 't_ic3_2'); place('cls_43', 2, 6, 'IC3', 't_ic3_2'); place('cls_43', 2, 7, 'KH', gvcn('cls_43')); place('cls_43', 2, 8, 'STEM', 't_stem_2');
  place('cls_43', 3, 1, 'Toán', gvcn('cls_43')); place('cls_43', 3, 2, 'TV', gvcn('cls_43')); place('cls_43', 3, 3, 'TA', 't_ta_phuong');
  place('cls_43', 3, 4, 'TA', 't_ta_phuong'); place('cls_43', 3, 5, 'GDTC', 't_gdtc_phong'); place('cls_43', 3, 6, 'LS-ĐL', gvcn('cls_43')); place('cls_43', 3, 7, 'TA(BN)', 't_tabn_2'); place('cls_43', 3, 8, 'TA(BN)', 't_tabn_2');
  place('cls_43', 4, 1, 'HĐTN(CĐ)', gvcn('cls_43')); place('cls_43', 4, 2, 'TV', gvcn('cls_43')); place('cls_43', 4, 3, 'TV', gvcn('cls_43'));
  place('cls_43', 4, 4, 'NT(ÂN)', 't_an_chau'); place('cls_43', 4, 5, 'Toán', gvcn('cls_43')); place('cls_43', 4, 6, 'ĐĐ', gvcn('cls_43')); place('cls_43', 4, 7, 'TA(T-K)', 't_tatk_3'); place('cls_43', 4, 8, 'TA(T-K)', 't_tatk_3');
  place('cls_43', 5, 1, 'Toán', gvcn('cls_43')); place('cls_43', 5, 2, 'TV', gvcn('cls_43')); place('cls_43', 5, 3, 'CN', gvcn('cls_43'));
  place('cls_43', 5, 4, 'TA', 't_ta_phuong'); place('cls_43', 5, 5, 'TA', 't_ta_phuong'); place('cls_43', 5, 6, 'GDTC', 't_gdtc_phong'); place('cls_43', 5, 7, 'TH', 't_th_thai');
  place('cls_43', 6, 1, 'KH', gvcn('cls_43')); place('cls_43', 6, 2, 'TV', gvcn('cls_43')); place('cls_43', 6, 3, 'LS-ĐL', gvcn('cls_43'));
  place('cls_43', 6, 4, 'Toán', gvcn('cls_43')); place('cls_43', 6, 5, 'Toán TD', 't_toantuduy_2'); place('cls_43', 6, 6, 'KNS', 't_kns_2'); place('cls_43', 6, 7, 'NT(MT)', gvcn('cls_43'));

  // 4.4
  place('cls_44', 2, 2, 'TV', gvcn('cls_44')); place('cls_44', 2, 3, 'TV', gvcn('cls_44')); place('cls_44', 2, 4, 'Toán', gvcn('cls_44'));
  place('cls_44', 2, 5, 'TA(BN)', 't_tabn_2'); place('cls_44', 2, 6, 'TA(BN)', 't_tabn_2'); place('cls_44', 2, 7, 'KH', gvcn('cls_44')); place('cls_44', 2, 8, 'STEM', 't_stem_2');
  place('cls_44', 3, 1, 'Toán', gvcn('cls_44')); place('cls_44', 3, 2, 'TV', gvcn('cls_44')); place('cls_44', 3, 3, 'LS-ĐL', gvcn('cls_44'));
  place('cls_44', 3, 4, 'ĐĐ', gvcn('cls_44')); place('cls_44', 3, 5, 'TA', 't_ta_phuong'); place('cls_44', 3, 6, 'TA', 't_ta_phuong'); place('cls_44', 3, 7, 'GDTC', 't_gdtc_phong');
  place('cls_44', 4, 1, 'HĐTN(CĐ)', gvcn('cls_44')); place('cls_44', 4, 2, 'TV', gvcn('cls_44')); place('cls_44', 4, 3, 'TV', gvcn('cls_44'));
  place('cls_44', 4, 4, 'Toán', gvcn('cls_44')); place('cls_44', 4, 5, 'TA(T-K)', 't_tatk_3'); place('cls_44', 4, 6, 'TA(T-K)', 't_tatk_3'); place('cls_44', 4, 7, 'IC3', 't_ic3_1'); place('cls_44', 4, 8, 'IC3', 't_ic3_1');
  place('cls_44', 5, 1, 'Toán', gvcn('cls_44')); place('cls_44', 5, 2, 'TV', gvcn('cls_44')); place('cls_44', 5, 3, 'CN', gvcn('cls_44'));
  place('cls_44', 5, 4, 'TH', 't_th_thai'); place('cls_44', 5, 5, 'TA', 't_ta_phuong'); place('cls_44', 5, 6, 'TA', 't_ta_phuong'); place('cls_44', 5, 7, 'NT(ÂN)', 't_an_chau');
  place('cls_44', 6, 1, 'KH', gvcn('cls_44')); place('cls_44', 6, 2, 'TV', gvcn('cls_44')); place('cls_44', 6, 3, 'LS-ĐL', gvcn('cls_44'));
  place('cls_44', 6, 4, 'Toán', gvcn('cls_44')); place('cls_44', 6, 5, 'GDTC', 't_gdtc_phong'); place('cls_44', 6, 6, 'Toán TD', 't_toantuduy_2'); place('cls_44', 6, 7, 'NT(MT)', gvcn('cls_44'));
  place('cls_44', 5, 8, 'KNS', 't_kns_2');

  // 4.5
  place('cls_45', 2, 2, 'TV', gvcn('cls_45')); place('cls_45', 2, 3, 'TV', gvcn('cls_45')); place('cls_45', 2, 4, 'Toán', gvcn('cls_45'));
  place('cls_45', 2, 5, 'TA(BN)', 't_tabn_3'); place('cls_45', 2, 6, 'TA(BN)', 't_tabn_3'); place('cls_45', 2, 7, 'KH', gvcn('cls_45')); place('cls_45', 2, 8, 'STEM', 't_stem_3');
  place('cls_45', 3, 1, 'Toán', gvcn('cls_45')); place('cls_45', 3, 2, 'TV', gvcn('cls_45')); place('cls_45', 3, 3, 'TH', 't_th_thai');
  place('cls_45', 3, 4, 'LS-ĐL', gvcn('cls_45')); place('cls_45', 3, 5, 'ĐĐ', gvcn('cls_45')); place('cls_45', 3, 6, 'GDTC', gvcn('cls_45')); place('cls_45', 3, 7, 'TA', 't_ta_phuong'); place('cls_45', 3, 8, 'TA', 't_ta_phuong');
  place('cls_45', 4, 1, 'HĐTN(CĐ)', gvcn('cls_45')); place('cls_45', 4, 2, 'TV', gvcn('cls_45')); place('cls_45', 4, 3, 'TV', gvcn('cls_45'));
  place('cls_45', 4, 4, 'Toán', gvcn('cls_45')); place('cls_45', 4, 5, 'TA(T-K)', 't_tatk_3'); place('cls_45', 4, 6, 'TA(T-K)', 't_tatk_3'); place('cls_45', 4, 7, 'CN', gvcn('cls_45')); place('cls_45', 4, 8, 'NT(ÂN)', gvcn('cls_45'));
  place('cls_45', 5, 1, 'Toán', gvcn('cls_45')); place('cls_45', 5, 2, 'TV', gvcn('cls_45')); place('cls_45', 5, 3, 'KNS', 't_kns_3');
  place('cls_45', 5, 4, 'Toán TD', 't_toantuduy_3'); place('cls_45', 5, 5, 'GDTC', gvcn('cls_45')); place('cls_45', 5, 6, 'TA', 't_ta_phuong'); place('cls_45', 5, 7, 'TA', 't_ta_phuong');
  place('cls_45', 6, 1, 'KH', gvcn('cls_45')); place('cls_45', 6, 2, 'TV', gvcn('cls_45')); place('cls_45', 6, 3, 'LS-ĐL', gvcn('cls_45'));
  place('cls_45', 6, 4, 'Toán', gvcn('cls_45')); place('cls_45', 6, 5, 'IC3', 't_ic3_1'); place('cls_45', 6, 6, 'IC3', 't_ic3_1'); place('cls_45', 6, 7, 'NT(MT)', gvcn('cls_45'));

  // 4.6
  place('cls_46', 2, 2, 'TV', gvcn('cls_46')); place('cls_46', 2, 3, 'TV', gvcn('cls_46')); place('cls_46', 2, 4, 'Toán', gvcn('cls_46'));
  place('cls_46', 2, 5, 'TA(BN)', 't_tabn_3'); place('cls_46', 2, 6, 'TA(BN)', 't_tabn_3'); place('cls_46', 2, 7, 'GDTC', gvcn('cls_46')); place('cls_46', 2, 8, 'STEM', 't_stem_3');
  place('cls_46', 3, 1, 'Toán', gvcn('cls_46')); place('cls_46', 3, 2, 'TV', gvcn('cls_46')); place('cls_46', 3, 3, 'LS-ĐL', gvcn('cls_46'));
  place('cls_46', 3, 4, 'ĐĐ', gvcn('cls_46')); place('cls_46', 3, 5, 'TH', 't_th_thai'); place('cls_46', 3, 6, 'KH', gvcn('cls_46')); place('cls_46', 3, 7, 'TA(T-K)', 't_tatk_3'); place('cls_46', 3, 8, 'TA(T-K)', 't_tatk_3');
  place('cls_46', 4, 1, 'HĐTN(CĐ)', gvcn('cls_46')); place('cls_46', 4, 2, 'TV', gvcn('cls_46')); place('cls_46', 4, 3, 'TV', gvcn('cls_46'));
  place('cls_46', 4, 4, 'Toán', gvcn('cls_46')); place('cls_46', 4, 5, 'TA', 't_ta_phuong'); place('cls_46', 4, 6, 'TA', 't_ta_phuong'); place('cls_46', 4, 7, 'GDTC', gvcn('cls_46')); place('cls_46', 4, 8, 'CN', gvcn('cls_46'));
  place('cls_46', 5, 1, 'Toán', gvcn('cls_46')); place('cls_46', 5, 2, 'TV', gvcn('cls_46')); place('cls_46', 5, 3, 'NT(ÂN)', gvcn('cls_46'));
  place('cls_46', 5, 4, 'Toán TD', 't_toantuduy_3'); place('cls_46', 5, 5, 'KNS', 't_kns_3'); place('cls_46', 5, 6, 'IC3', 't_ic3_2'); place('cls_46', 5, 7, 'IC3', 't_ic3_2');
  place('cls_46', 6, 1, 'KH', gvcn('cls_46')); place('cls_46', 6, 2, 'TV', gvcn('cls_46')); place('cls_46', 6, 3, 'TA', 't_ta_phuong');
  place('cls_46', 6, 4, 'TA', 't_ta_phuong'); place('cls_46', 6, 5, 'Toán', gvcn('cls_46')); place('cls_46', 6, 6, 'LS-ĐL', gvcn('cls_46')); place('cls_46', 6, 7, 'NT(MT)', gvcn('cls_46'));

  // =========================================================================
  // KHỐI 5 (5.1 - 5.5): 39 MÔN THẬT + 1 TỰ HỌC (8t/ngày)
  // =========================================================================
  // 5.1
  place('cls_51', 2, 2, 'TV', gvcn('cls_51')); place('cls_51', 2, 3, 'TV', gvcn('cls_51')); place('cls_51', 2, 4, 'Toán', gvcn('cls_51'));
  place('cls_51', 2, 5, 'NT(ÂN)', 't_an_chau'); place('cls_51', 2, 6, 'KH', gvcn('cls_51')); place('cls_51', 2, 7, 'GDTC', 't_gdtc_phong'); place('cls_51', 2, 8, 'STEM', 't_stem_1');
  place('cls_51', 3, 1, 'Toán', gvcn('cls_51')); place('cls_51', 3, 2, 'TV', gvcn('cls_51')); place('cls_51', 3, 3, 'LS-ĐL', gvcn('cls_51'));
  place('cls_51', 3, 4, 'ĐĐ', gvcn('cls_51')); place('cls_51', 3, 5, 'TA(BN)', 't_tabn_1'); place('cls_51', 3, 6, 'TA(BN)', 't_tabn_1'); place('cls_51', 3, 7, 'IC3', 't_ic3_2'); place('cls_51', 3, 8, 'IC3', 't_ic3_2');
  place('cls_51', 4, 1, 'HĐTN(CĐ)', gvcn('cls_51')); place('cls_51', 4, 2, 'TV', gvcn('cls_51')); place('cls_51', 4, 3, 'TV', gvcn('cls_51'));
  place('cls_51', 4, 4, 'Toán', gvcn('cls_51')); place('cls_51', 4, 5, 'TA', 't_ta_trang'); place('cls_51', 4, 6, 'TA', 't_ta_trang'); place('cls_51', 4, 7, 'GDTC', 't_gdtc_phong'); place('cls_51', 4, 8, 'TH', 't_th_thai');
  place('cls_51', 5, 1, 'Toán', gvcn('cls_51')); place('cls_51', 5, 2, 'TV', gvcn('cls_51')); place('cls_51', 5, 3, 'CN', gvcn('cls_51'));
  place('cls_51', 5, 4, 'TA', 't_ta_trang'); place('cls_51', 5, 5, 'TA', 't_ta_trang'); place('cls_51', 5, 6, 'TA(T-K)', 't_tatk_1'); place('cls_51', 5, 7, 'TA(T-K)', 't_tatk_1'); place('cls_51', 5, 8, 'KNS', 't_kns_1');
  place('cls_51', 6, 1, 'KH', gvcn('cls_51')); place('cls_51', 6, 2, 'TV', gvcn('cls_51')); place('cls_51', 6, 3, 'LS-ĐL', gvcn('cls_51'));
  place('cls_51', 6, 4, 'Toán', gvcn('cls_51')); place('cls_51', 6, 5, 'Toán TD', 't_toantuduy_1'); place('cls_51', 6, 6, 'NT(MT)', gvcn('cls_51'));

  // 5.2
  place('cls_52', 2, 2, 'TV', gvcn('cls_52')); place('cls_52', 2, 3, 'TV', gvcn('cls_52')); place('cls_52', 2, 4, 'Toán', gvcn('cls_52'));
  place('cls_52', 2, 5, 'TA(BN)', 't_tabn_1'); place('cls_52', 2, 6, 'TA(BN)', 't_tabn_1'); place('cls_52', 2, 7, 'KH', gvcn('cls_52')); place('cls_52', 2, 8, 'GDTC', 't_gdtc_phong');
  place('cls_52', 3, 1, 'Toán', gvcn('cls_52')); place('cls_52', 3, 2, 'TV', gvcn('cls_52')); place('cls_52', 3, 3, 'LS-ĐL', gvcn('cls_52'));
  place('cls_52', 3, 4, 'ĐĐ', gvcn('cls_52')); place('cls_52', 3, 5, 'NT(ÂN)', 't_an_chau'); place('cls_52', 3, 6, 'TA(T-K)', 't_tatk_1'); place('cls_52', 3, 7, 'TA(T-K)', 't_tatk_1'); place('cls_52', 3, 8, 'STEM', 't_stem_1');
  place('cls_52', 4, 1, 'HĐTN(CĐ)', gvcn('cls_52')); place('cls_52', 4, 2, 'TV', gvcn('cls_52')); place('cls_52', 4, 3, 'TV', gvcn('cls_52'));
  place('cls_52', 4, 4, 'Toán', gvcn('cls_52')); place('cls_52', 4, 5, 'TA', 't_ta_trang'); place('cls_52', 4, 6, 'TA', 't_ta_trang'); place('cls_52', 4, 7, 'CN', gvcn('cls_52')); place('cls_52', 4, 8, 'TH', 't_th_thai');
  place('cls_52', 5, 1, 'Toán', gvcn('cls_52')); place('cls_52', 5, 2, 'TV', gvcn('cls_52')); place('cls_52', 5, 3, 'TA', 't_ta_trang');
  place('cls_52', 5, 4, 'TA', 't_ta_trang'); place('cls_52', 5, 5, 'IC3', 't_ic3_2'); place('cls_52', 5, 6, 'IC3', 't_ic3_2'); place('cls_52', 5, 7, 'GDTC', 't_gdtc_phong'); place('cls_52', 5, 8, 'KNS', 't_kns_1');
  place('cls_52', 6, 1, 'KH', gvcn('cls_52')); place('cls_52', 6, 2, 'TV', gvcn('cls_52')); place('cls_52', 6, 3, 'LS-ĐL', gvcn('cls_52'));
  place('cls_52', 6, 4, 'Toán', gvcn('cls_52')); place('cls_52', 6, 5, 'Toán TD', 't_toantuduy_1'); place('cls_52', 6, 6, 'NT(MT)', gvcn('cls_52'));

  // 5.3
  place('cls_53', 2, 2, 'TV', gvcn('cls_53')); place('cls_53', 2, 3, 'TV', gvcn('cls_53')); place('cls_53', 2, 4, 'Toán', gvcn('cls_53'));
  place('cls_53', 2, 5, 'TA(BN)', 't_tabn_2'); place('cls_53', 2, 6, 'TA(BN)', 't_tabn_2'); place('cls_53', 2, 7, 'IC3', 't_ic3_2'); place('cls_53', 2, 8, 'IC3', 't_ic3_2');
  place('cls_53', 3, 1, 'Toán', gvcn('cls_53')); place('cls_53', 3, 2, 'TV', gvcn('cls_53')); place('cls_53', 3, 3, 'TA', 't_ta_trang');
  place('cls_53', 3, 4, 'TA', 't_ta_trang'); place('cls_53', 3, 5, 'KH', gvcn('cls_53')); place('cls_53', 3, 6, 'LS-ĐL', gvcn('cls_53')); place('cls_53', 3, 7, 'GDTC', 't_gdtc_phong'); place('cls_53', 3, 8, 'STEM', 't_stem_2');
  place('cls_53', 4, 1, 'HĐTN(CĐ)', gvcn('cls_53')); place('cls_53', 4, 2, 'TV', gvcn('cls_53')); place('cls_53', 4, 3, 'TV', gvcn('cls_53'));
  place('cls_53', 4, 4, 'Toán', gvcn('cls_53')); place('cls_53', 4, 5, 'NT(ÂN)', 't_an_chau'); place('cls_53', 4, 6, 'ĐĐ', gvcn('cls_53')); place('cls_53', 4, 7, 'TA(T-K)', 't_tatk_2'); place('cls_53', 4, 8, 'TA(T-K)', 't_tatk_2');
  place('cls_53', 5, 1, 'Toán', gvcn('cls_53')); place('cls_53', 5, 2, 'TV', gvcn('cls_53')); place('cls_53', 5, 3, 'TA', 't_ta_trang');
  place('cls_53', 5, 4, 'TA', 't_ta_trang'); place('cls_53', 5, 5, 'CN', gvcn('cls_53')); place('cls_53', 5, 6, 'KNS', 't_kns_2'); place('cls_53', 5, 7, 'TH', 't_th_thai'); place('cls_53', 5, 8, 'GDTC', 't_gdtc_phong');
  place('cls_53', 6, 1, 'KH', gvcn('cls_53')); place('cls_53', 6, 2, 'TV', gvcn('cls_53')); place('cls_53', 6, 3, 'LS-ĐL', gvcn('cls_53'));
  place('cls_53', 6, 4, 'Toán', gvcn('cls_53')); place('cls_53', 6, 5, 'Toán TD', 't_toantuduy_2'); place('cls_53', 6, 6, 'NT(MT)', gvcn('cls_53'));

  // 5.4
  place('cls_54', 2, 2, 'TV', gvcn('cls_54')); place('cls_54', 2, 3, 'TV', gvcn('cls_54')); place('cls_54', 2, 4, 'Toán', gvcn('cls_54'));
  place('cls_54', 2, 5, 'TA(BN)', 't_tabn_2'); place('cls_54', 2, 6, 'TA(BN)', 't_tabn_2'); place('cls_54', 2, 7, 'TH', 't_th_thai'); place('cls_54', 2, 8, 'STEM', 't_stem_2');
  place('cls_54', 3, 1, 'Toán', gvcn('cls_54')); place('cls_54', 3, 2, 'TV', gvcn('cls_54')); place('cls_54', 3, 3, 'KH', gvcn('cls_54'));
  place('cls_54', 3, 4, 'ĐĐ', gvcn('cls_54')); place('cls_54', 3, 5, 'TA', 't_ta_trang'); place('cls_54', 3, 6, 'TA', 't_ta_trang'); place('cls_54', 3, 7, 'LS-ĐL', gvcn('cls_54')); place('cls_54', 3, 8, 'KNS', 't_kns_2');
  place('cls_54', 4, 1, 'HĐTN(CĐ)', gvcn('cls_54')); place('cls_54', 4, 2, 'TV', gvcn('cls_54')); place('cls_54', 4, 3, 'TV', gvcn('cls_54'));
  place('cls_54', 4, 4, 'Toán', gvcn('cls_54')); place('cls_54', 4, 5, 'IC3', 't_ic3_2'); place('cls_54', 4, 6, 'IC3', 't_ic3_2'); place('cls_54', 4, 7, 'GDTC', 't_gdtc_phong'); place('cls_54', 4, 8, 'CN', gvcn('cls_54'));
  place('cls_54', 5, 1, 'Toán', gvcn('cls_54')); place('cls_54', 5, 2, 'TV', gvcn('cls_54')); place('cls_54', 5, 3, 'TA', 't_ta_trang');
  place('cls_54', 5, 4, 'TA', 't_ta_trang'); place('cls_54', 5, 5, 'TA(T-K)', 't_tatk_2'); place('cls_54', 5, 6, 'TA(T-K)', 't_tatk_2'); place('cls_54', 5, 7, 'Toán TD', 't_toantuduy_2');
  place('cls_54', 6, 1, 'KH', gvcn('cls_54')); place('cls_54', 6, 2, 'TV', gvcn('cls_54')); place('cls_54', 6, 3, 'LS-ĐL', gvcn('cls_54'));
  place('cls_54', 6, 4, 'Toán', gvcn('cls_54')); place('cls_54', 6, 5, 'NT(ÂN)', 't_an_chau'); place('cls_54', 6, 6, 'GDTC', 't_gdtc_phong'); place('cls_54', 6, 7, 'NT(MT)', gvcn('cls_54'));

  // 5.5
  place('cls_55', 2, 2, 'TV', gvcn('cls_55')); place('cls_55', 2, 3, 'TV', gvcn('cls_55')); place('cls_55', 2, 4, 'Toán', gvcn('cls_55'));
  place('cls_55', 2, 5, 'TA(BN)', 't_tabn_3'); place('cls_55', 2, 6, 'TA(BN)', 't_tabn_3'); place('cls_55', 2, 7, 'KH', gvcn('cls_55')); place('cls_55', 2, 8, 'STEM', 't_stem_3');
  place('cls_55', 3, 1, 'Toán', gvcn('cls_55')); place('cls_55', 3, 2, 'TV', gvcn('cls_55')); place('cls_55', 3, 3, 'LS-ĐL', gvcn('cls_55'));
  place('cls_55', 3, 4, 'ĐĐ', gvcn('cls_55')); place('cls_55', 3, 5, 'TH', 't_th_thai'); place('cls_55', 3, 6, 'CN', gvcn('cls_55')); place('cls_55', 3, 7, 'GDTC', gvcn('cls_55')); place('cls_55', 3, 8, 'KNS', 't_kns_3');
  place('cls_55', 4, 1, 'HĐTN(CĐ)', gvcn('cls_55')); place('cls_55', 4, 2, 'TV', gvcn('cls_55')); place('cls_55', 4, 3, 'TV', gvcn('cls_55'));
  place('cls_55', 4, 4, 'Toán', gvcn('cls_55')); place('cls_55', 4, 5, 'TA', 't_ta_trang'); place('cls_55', 4, 6, 'TA', 't_ta_trang'); place('cls_55', 4, 7, 'TA(T-K)', 't_tatk_3'); place('cls_55', 4, 8, 'TA(T-K)', 't_tatk_3');
  place('cls_55', 5, 1, 'Toán', gvcn('cls_55')); place('cls_55', 5, 2, 'TV', gvcn('cls_55')); place('cls_55', 5, 3, 'NT(ÂN)', gvcn('cls_55'));
  place('cls_55', 5, 4, 'Toán TD', 't_toantuduy_3'); place('cls_55', 5, 5, 'TA', 't_ta_trang'); place('cls_55', 5, 6, 'TA', 't_ta_trang'); place('cls_55', 5, 7, 'IC3', 't_ic3_1'); place('cls_55', 5, 8, 'IC3', 't_ic3_1');
  place('cls_55', 6, 1, 'KH', gvcn('cls_55')); place('cls_55', 6, 2, 'TV', gvcn('cls_55')); place('cls_55', 6, 3, 'LS-ĐL', gvcn('cls_55'));
  place('cls_55', 6, 4, 'Toán', gvcn('cls_55')); place('cls_55', 6, 5, 'GDTC', gvcn('cls_55')); place('cls_55', 6, 6, 'NT(MT)', gvcn('cls_55'));

  // Convert to ScheduleSlot[]
  const subMap = new Map<string, Subject>();
  initialSubjects.forEach((s) => {
    subMap.set(s.code, s);
    subMap.set(s.id, s);
  });

  const slots: ScheduleSlot[] = [];
  for (const cId of Object.keys(grid)) {
    for (let d = 2; d <= 6; d++) {
      for (let p = 1; p <= 8; p++) {
        const cell = grid[cId][d]?.[p];
        if (cell) {
          const sub = subMap.get(cell.s);
          if (sub) {
            slots.push({
              id: `slot_${cId}_${d}_${p}`,
              classId: cId,
              day: d,
              period: p,
              subjectId: sub.id,
              teacherId: cell.t,
            });
          }
        }
      }
    }
  }
  return slots;
}
'''

with open('src/utils/cleanScheduleGenerator.ts', 'w') as f:
    f.write(script)

print("Generated cleanScheduleGenerator.ts")
