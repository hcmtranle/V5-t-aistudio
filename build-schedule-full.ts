import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { evaluateAllSchoolRules } from './src/utils/scheduler';
import { ScheduleSlot, Subject } from './src/types';
import * as fs from 'fs';

// Complete robust deterministic generator for ALL 29 classes
function buildCompletePristineSchedule(): ScheduleSlot[] {
  const subMap = new Map<string, Subject>();
  initialSubjects.forEach(s => {
    subMap.set(s.code, s);
    subMap.set(s.id, s);
  });

  type Cell = { s: string; t?: string };
  const grid: { [cId: string]: { [d: number]: { [p: number]: Cell } } } = {};
  for (const c of initialClasses) {
    grid[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;

  const setSlot = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
    const sub = subMap.get(sCode);
    if (!sub) throw new Error(`Unknown subject code: ${sCode}`);
    if (grid[cId][d]?.[p]) {
      throw new Error(`Collision at ${cId} Day ${d} P${p}: existing ${grid[cId][d][p].s}, new ${sCode}`);
    }
    grid[cId][d][p] = { s: sCode, t: tId };
  };

  // 1. Chào cờ & SHL
  for (const c of initialClasses) {
    setSlot(c.id, 2, 1, 'HĐTN(CC)', 't_tpt_nhi');
    if (c.grade <= 2) {
      setSlot(c.id, 6, 7, 'HĐTN(SHL)', gvcn(c.id));
    } else {
      setSlot(c.id, 6, 8, 'HĐTN(SHL)', gvcn(c.id));
    }
  }

  // =========================================================================
  // KHỐI 1 (1.1 - 1.6): 35 Tiết
  // =========================================================================
  // 1.1
  setSlot('cls_11', 2, 2, 'TA', 't_ta_thy'); setSlot('cls_11', 2, 3, 'TA', 't_ta_thy');
  setSlot('cls_11', 2, 4, 'Toán', gvcn('cls_11'));
  setSlot('cls_11', 2, 5, 'TV', gvcn('cls_11')); setSlot('cls_11', 2, 6, 'TV', gvcn('cls_11'));
  setSlot('cls_11', 2, 7, 'TNXH', gvcn('cls_11'));

  setSlot('cls_11', 3, 1, 'TV', gvcn('cls_11')); setSlot('cls_11', 3, 2, 'TV', gvcn('cls_11'));
  setSlot('cls_11', 3, 3, 'GDTC', 't_gdtc_tien');
  setSlot('cls_11', 3, 4, 'Toán', gvcn('cls_11'));
  setSlot('cls_11', 3, 5, 'HĐTN(CĐ)', gvcn('cls_11'));
  setSlot('cls_11', 3, 6, 'CDS', 't_cds_1');
  setSlot('cls_11', 3, 7, 'STEM', 't_stem_1');

  setSlot('cls_11', 4, 1, 'NT(ÂN)', 't_an_chau');
  setSlot('cls_11', 4, 2, 'Toán', gvcn('cls_11'));
  setSlot('cls_11', 4, 3, 'TA(T-K)', 't_tatk_avs_1'); setSlot('cls_11', 4, 4, 'TA(T-K)', 't_tatk_avs_1');
  setSlot('cls_11', 4, 5, 'TV', gvcn('cls_11')); setSlot('cls_11', 4, 6, 'TV', gvcn('cls_11'));
  setSlot('cls_11', 4, 7, 'TH', 't_th_tao');

  setSlot('cls_11', 5, 1, 'GDTC', 't_gdtc_tien');
  setSlot('cls_11', 5, 2, 'TV', gvcn('cls_11')); setSlot('cls_11', 5, 3, 'TV', gvcn('cls_11')); setSlot('cls_11', 5, 4, 'TV', gvcn('cls_11'));
  setSlot('cls_11', 5, 5, 'TA(BN)', 't_tabn_1'); setSlot('cls_11', 5, 6, 'TA(BN)', 't_tabn_1');
  setSlot('cls_11', 5, 7, 'Toán TD', 't_toantuduy_1');

  setSlot('cls_11', 6, 1, 'TV', gvcn('cls_11')); setSlot('cls_11', 6, 2, 'TV', gvcn('cls_11')); setSlot('cls_11', 6, 3, 'TV', gvcn('cls_11'));
  setSlot('cls_11', 6, 4, 'ĐĐ', gvcn('cls_11'));
  setSlot('cls_11', 6, 5, 'TNXH', gvcn('cls_11'));
  setSlot('cls_11', 6, 6, 'NT(MT)', gvcn('cls_11'));

  // 1.2
  setSlot('cls_12', 2, 2, 'TA(BN)', 't_tabn_1'); setSlot('cls_12', 2, 3, 'TA(BN)', 't_tabn_1');
  setSlot('cls_12', 2, 4, 'Toán', gvcn('cls_12'));
  setSlot('cls_12', 2, 5, 'TV', gvcn('cls_12')); setSlot('cls_12', 2, 6, 'TV', gvcn('cls_12'));
  setSlot('cls_12', 2, 7, 'GDTC', 't_gdtc_tien');

  setSlot('cls_12', 3, 1, 'Toán', gvcn('cls_12'));
  setSlot('cls_12', 3, 2, 'TA', 't_ta_thy'); setSlot('cls_12', 3, 3, 'TA', 't_ta_thy');
  setSlot('cls_12', 3, 4, 'TNXH', gvcn('cls_12'));
  setSlot('cls_12', 3, 5, 'TV', gvcn('cls_12')); setSlot('cls_12', 3, 6, 'TV', gvcn('cls_12'));
  setSlot('cls_12', 3, 7, 'NT(ÂN)', 't_an_chau');

  setSlot('cls_12', 4, 1, 'GDTC', 't_gdtc_tien');
  setSlot('cls_12', 4, 2, 'Toán', gvcn('cls_12'));
  setSlot('cls_12', 4, 3, 'TV', gvcn('cls_12')); setSlot('cls_12', 4, 4, 'TV', gvcn('cls_12'));
  setSlot('cls_12', 4, 5, 'TA(T-K)', 't_tatk_avs_1'); setSlot('cls_12', 4, 6, 'TA(T-K)', 't_tatk_avs_1');
  setSlot('cls_12', 4, 7, 'HĐTN(CĐ)', gvcn('cls_12'));

  setSlot('cls_12', 5, 1, 'TV', gvcn('cls_12')); setSlot('cls_12', 5, 2, 'TV', gvcn('cls_12')); setSlot('cls_12', 5, 3, 'TV', gvcn('cls_12'));
  setSlot('cls_12', 5, 4, 'TNXH', gvcn('cls_12'));
  setSlot('cls_12', 5, 5, 'Toán TD', 't_toantuduy_1');
  setSlot('cls_12', 5, 6, 'STEM', 't_stem_1');
  setSlot('cls_12', 5, 7, 'TH', 't_th_tao');

  setSlot('cls_12', 6, 1, 'TV', gvcn('cls_12')); setSlot('cls_12', 6, 2, 'TV', gvcn('cls_12')); setSlot('cls_12', 6, 3, 'TV', gvcn('cls_12'));
  setSlot('cls_12', 6, 4, 'ĐĐ', gvcn('cls_12'));
  setSlot('cls_12', 6, 5, 'CDS', 't_cds_1');
  setSlot('cls_12', 6, 6, 'NT(MT)', gvcn('cls_12'));

  // 1.3
  setSlot('cls_13', 2, 2, 'TV', gvcn('cls_13')); setSlot('cls_13', 2, 3, 'TV', gvcn('cls_13'));
  setSlot('cls_13', 2, 4, 'Toán', gvcn('cls_13'));
  setSlot('cls_13', 2, 5, 'TV', gvcn('cls_13')); setSlot('cls_13', 2, 6, 'ĐĐ', gvcn('cls_13'));
  setSlot('cls_13', 2, 7, 'CDS', 't_cds_1');

  setSlot('cls_13', 3, 1, 'TA(T-K)', 't_tatk_avs_1'); setSlot('cls_13', 3, 2, 'TA(T-K)', 't_tatk_avs_1');
  setSlot('cls_13', 3, 3, 'TV', gvcn('cls_13')); setSlot('cls_13', 3, 4, 'TV', gvcn('cls_13'));
  setSlot('cls_13', 3, 5, 'Toán', gvcn('cls_13'));
  setSlot('cls_13', 3, 6, 'HĐTN(CĐ)', gvcn('cls_13'));
  setSlot('cls_13', 3, 7, 'TH', 't_th_tao');

  setSlot('cls_13', 4, 1, 'Toán', gvcn('cls_13'));
  setSlot('cls_13', 4, 2, 'TA', 't_ta_thy'); setSlot('cls_13', 4, 3, 'TA', 't_ta_thy');
  setSlot('cls_13', 4, 4, 'NT(ÂN)', 't_an_chau');
  setSlot('cls_13', 4, 5, 'TV', gvcn('cls_13')); setSlot('cls_13', 4, 6, 'TV', gvcn('cls_13'));
  setSlot('cls_13', 4, 7, 'STEM', 't_stem_2');

  setSlot('cls_13', 5, 1, 'GDTC', 't_gdtc_tien');
  setSlot('cls_13', 5, 2, 'TV', gvcn('cls_13')); setSlot('cls_13', 5, 3, 'TV', gvcn('cls_13')); setSlot('cls_13', 5, 4, 'TV', gvcn('cls_13'));
  setSlot('cls_13', 5, 5, 'TA(BN)', 't_tabn_2'); setSlot('cls_13', 5, 6, 'TA(BN)', 't_tabn_2');
  setSlot('cls_13', 5, 7, 'TNXH', gvcn('cls_13'));

  setSlot('cls_13', 6, 1, 'TV', gvcn('cls_13')); setSlot('cls_13', 6, 2, 'TV', gvcn('cls_13')); setSlot('cls_13', 6, 3, 'TV', gvcn('cls_13'));
  setSlot('cls_13', 6, 4, 'GDTC', 't_gdtc_tien');
  setSlot('cls_13', 6, 5, 'TNXH', gvcn('cls_13'));
  setSlot('cls_13', 6, 6, 'NT(MT)', gvcn('cls_13'));

  // 1.4
  setSlot('cls_14', 2, 2, 'TA(BN)', 't_tabn_2'); setSlot('cls_14', 2, 3, 'TA(BN)', 't_tabn_2');
  setSlot('cls_14', 2, 4, 'Toán', gvcn('cls_14'));
  setSlot('cls_14', 2, 5, 'TV', gvcn('cls_14')); setSlot('cls_14', 2, 6, 'TV', gvcn('cls_14'));
  setSlot('cls_14', 2, 7, 'TH', 't_th_tao');

  setSlot('cls_14', 3, 1, 'Toán', gvcn('cls_14'));
  setSlot('cls_14', 3, 2, 'GDTC', 't_gdtc_tien');
  setSlot('cls_14', 3, 3, 'TA(T-K)', 't_tatk_avs_1'); setSlot('cls_14', 3, 4, 'TA(T-K)', 't_tatk_avs_1');
  setSlot('cls_14', 3, 5, 'TV', gvcn('cls_14')); setSlot('cls_14', 3, 6, 'TV', gvcn('cls_14'));
  setSlot('cls_14', 3, 7, 'TNXH', gvcn('cls_14'));

  setSlot('cls_14', 4, 1, 'TV', gvcn('cls_14')); setSlot('cls_14', 4, 2, 'TV', gvcn('cls_14'));
  setSlot('cls_14', 4, 3, 'Toán', gvcn('cls_14'));
  setSlot('cls_14', 4, 4, 'HĐTN(CĐ)', gvcn('cls_14'));
  setSlot('cls_14', 4, 5, 'CDS', 't_cds_2');
  setSlot('cls_14', 4, 6, 'Toán TD', 't_toantuduy_2');
  setSlot('cls_14', 4, 7, 'STEM', 't_stem_2');

  setSlot('cls_14', 5, 1, 'Toán', gvcn('cls_14'));
  setSlot('cls_14', 5, 2, 'TA', 't_ta_thy'); setSlot('cls_14', 5, 3, 'TA', 't_ta_thy');
  setSlot('cls_14', 5, 4, 'NT(ÂN)', 't_an_chau');
  setSlot('cls_14', 5, 5, 'TV', gvcn('cls_14')); setSlot('cls_14', 5, 6, 'TV', gvcn('cls_14'));
  setSlot('cls_14', 5, 7, 'TNXH', gvcn('cls_14'));

  setSlot('cls_14', 6, 1, 'GDTC', 't_gdtc_tien');
  setSlot('cls_14', 6, 2, 'TV', gvcn('cls_14')); setSlot('cls_14', 6, 3, 'TV', gvcn('cls_14')); setSlot('cls_14', 6, 4, 'TV', gvcn('cls_14'));
  setSlot('cls_14', 6, 5, 'ĐĐ', gvcn('cls_14'));
  setSlot('cls_14', 6, 6, 'NT(MT)', gvcn('cls_14'));

  // 1.5
  setSlot('cls_15', 2, 2, 'TA(BN)', 't_tabn_3'); setSlot('cls_15', 2, 3, 'TA(BN)', 't_tabn_3');
  setSlot('cls_15', 2, 4, 'Toán', gvcn('cls_15'));
  setSlot('cls_15', 2, 5, 'TV', gvcn('cls_15')); setSlot('cls_15', 2, 6, 'TV', gvcn('cls_15'));
  setSlot('cls_15', 2, 7, 'NT(ÂN)', 't_an_chau');

  setSlot('cls_15', 3, 1, 'TV', gvcn('cls_15')); setSlot('cls_15', 3, 2, 'TV', gvcn('cls_15'));
  setSlot('cls_15', 3, 3, 'Toán', gvcn('cls_15'));
  setSlot('cls_15', 3, 4, 'ĐĐ', gvcn('cls_15'));
  setSlot('cls_15', 3, 5, 'TA(T-K)', 't_tatk_avs_1'); setSlot('cls_15', 3, 6, 'TA(T-K)', 't_tatk_avs_1');
  setSlot('cls_15', 3, 7, 'TNXH', gvcn('cls_15'));

  setSlot('cls_15', 4, 1, 'Toán', gvcn('cls_15'));
  setSlot('cls_15', 4, 2, 'TV', gvcn('cls_15')); setSlot('cls_15', 4, 3, 'TV', gvcn('cls_15'));
  setSlot('cls_15', 4, 4, 'GDTC', 't_gdtc_tien');
  setSlot('cls_15', 4, 5, 'HĐTN(CĐ)', gvcn('cls_15'));
  setSlot('cls_15', 4, 6, 'CDS', 't_cds_2');
  setSlot('cls_15', 4, 7, 'STEM', 't_stem_3');

  setSlot('cls_15', 5, 1, 'TV', gvcn('cls_15')); setSlot('cls_15', 5, 2, 'TV', gvcn('cls_15'));
  setSlot('cls_15', 5, 3, 'TA', 't_ta_thy'); setSlot('cls_15', 5, 4, 'TA', 't_ta_thy');
  setSlot('cls_15', 5, 5, 'Toán', gvcn('cls_15'));
  setSlot('cls_15', 5, 6, 'TNXH', gvcn('cls_15'));
  setSlot('cls_15', 5, 7, 'Toán TD', 't_toantuduy_3');

  setSlot('cls_15', 6, 1, 'TV', gvcn('cls_15')); setSlot('cls_15', 6, 2, 'TV', gvcn('cls_15')); setSlot('cls_15', 6, 3, 'TV', gvcn('cls_15'));
  setSlot('cls_15', 6, 4, 'GDTC', 't_gdtc_tien');
  setSlot('cls_15', 6, 5, 'TH', 't_th_thai');
  setSlot('cls_15', 6, 6, 'NT(MT)', gvcn('cls_15'));

  // 1.6
  setSlot('cls_16', 2, 2, 'TV', gvcn('cls_16')); setSlot('cls_16', 2, 3, 'TV', gvcn('cls_16'));
  setSlot('cls_16', 2, 4, 'Toán', gvcn('cls_16'));
  setSlot('cls_16', 2, 5, 'TNXH', gvcn('cls_16'));
  setSlot('cls_16', 2, 6, 'CDS', 't_cds_2');
  setSlot('cls_16', 2, 7, 'TH', 't_th_thai');

  setSlot('cls_16', 3, 1, 'TV', gvcn('cls_16')); setSlot('cls_16', 3, 2, 'TV', gvcn('cls_16'));
  setSlot('cls_16', 3, 3, 'Toán', gvcn('cls_16'));
  setSlot('cls_16', 3, 4, 'GDTC', 't_gdtc_tien');
  setSlot('cls_16', 3, 5, 'TA(BN)', 't_tabn_3'); setSlot('cls_16', 3, 6, 'TA(BN)', 't_tabn_3');
  setSlot('cls_16', 3, 7, 'ĐĐ', gvcn('cls_16'));

  setSlot('cls_16', 4, 1, 'TA(T-K)', 't_tatk_avs_1'); setSlot('cls_16', 4, 2, 'TA(T-K)', 't_tatk_avs_1');
  setSlot('cls_16', 4, 3, 'Toán', gvcn('cls_16'));
  setSlot('cls_16', 4, 4, 'HĐTN(CĐ)', gvcn('cls_16'));
  setSlot('cls_16', 4, 5, 'TV', gvcn('cls_16')); setSlot('cls_16', 4, 6, 'TV', gvcn('cls_16'));
  setSlot('cls_16', 4, 7, 'NT(ÂN)', 't_an_chau');

  setSlot('cls_16', 5, 1, 'TV', gvcn('cls_16')); setSlot('cls_16', 5, 2, 'TV', gvcn('cls_16')); setSlot('cls_16', 5, 3, 'TV', gvcn('cls_16'));
  setSlot('cls_16', 5, 4, 'TNXH', gvcn('cls_16'));
  setSlot('cls_16', 5, 5, 'STEM', 't_stem_3');
  setSlot('cls_16', 5, 6, 'Toán TD', 't_toantuduy_3');
  setSlot('cls_16', 5, 7, 'GDTC', 't_gdtc_tien');

  setSlot('cls_16', 6, 1, 'TV', gvcn('cls_16')); setSlot('cls_16', 6, 2, 'TV', gvcn('cls_16')); setSlot('cls_16', 6, 3, 'TV', gvcn('cls_16'));
  setSlot('cls_16', 6, 4, 'NT(MT)', gvcn('cls_16'));
  setSlot('cls_16', 6, 5, 'TA', 't_ta_thy'); setSlot('cls_16', 6, 6, 'TA', 't_ta_thy');

  // =========================================================================
  // KHỐI 2 (2.1 - 2.6): 35 Tiết
  // =========================================================================
  // 2.1
  setSlot('cls_21', 2, 2, 'GDTC', 't_gdtc_tien');
  setSlot('cls_21', 2, 3, 'TV', gvcn('cls_21')); setSlot('cls_21', 2, 4, 'TV', gvcn('cls_21'));
  setSlot('cls_21', 2, 5, 'Toán', gvcn('cls_21'));
  setSlot('cls_21', 2, 6, 'TNXH', gvcn('cls_21'));
  setSlot('cls_21', 2, 7, 'NT(ÂN)', 't_an_chau');

  setSlot('cls_21', 3, 1, 'Toán', gvcn('cls_21'));
  setSlot('cls_21', 3, 2, 'TV', gvcn('cls_21')); setSlot('cls_21', 3, 3, 'TV', gvcn('cls_21'));
  setSlot('cls_21', 3, 4, 'ĐĐ', gvcn('cls_21'));
  setSlot('cls_21', 3, 5, 'TA(BN)', 't_tabn_1'); setSlot('cls_21', 3, 6, 'TA(BN)', 't_tabn_1');
  setSlot('cls_21', 3, 7, 'TH', 't_th_thai');

  setSlot('cls_21', 4, 1, 'Toán', gvcn('cls_21'));
  setSlot('cls_21', 4, 2, 'GDTC', 't_gdtc_tien');
  setSlot('cls_21', 4, 3, 'TV', gvcn('cls_21')); setSlot('cls_21', 4, 4, 'TV', gvcn('cls_21'));
  setSlot('cls_21', 4, 5, 'HĐTN(CĐ)', gvcn('cls_21'));
  setSlot('cls_21', 4, 6, 'STEM', 't_stem_1');
  setSlot('cls_21', 4, 7, 'NT(MT)', gvcn('cls_21'));

  setSlot('cls_21', 5, 1, 'Toán', gvcn('cls_21'));
  setSlot('cls_21', 5, 2, 'TV', gvcn('cls_21')); setSlot('cls_21', 5, 3, 'TV', gvcn('cls_21'));
  setSlot('cls_21', 5, 4, 'TNXH', gvcn('cls_21'));
  setSlot('cls_21', 5, 5, 'CDS', 't_cds_1');
  setSlot('cls_21', 5, 6, 'TA(T-K)', 't_tatk_1'); setSlot('cls_21', 5, 7, 'TA(T-K)', 't_tatk_1');

  setSlot('cls_21', 6, 1, 'Toán', gvcn('cls_21'));
  setSlot('cls_21', 6, 2, 'TA', 't_ta_thy'); setSlot('cls_21', 6, 3, 'TA', 't_ta_thy');
  setSlot('cls_21', 6, 4, 'TV', gvcn('cls_21')); setSlot('cls_21', 6, 5, 'TV', gvcn('cls_21'));
  setSlot('cls_21', 6, 6, 'Toán TD', 't_toantuduy_1');

  // 2.2
  setSlot('cls_22', 2, 2, 'Toán', gvcn('cls_22'));
  setSlot('cls_22', 2, 3, 'GDTC', 't_gdtc_tien');
  setSlot('cls_22', 2, 4, 'TV', gvcn('cls_22')); setSlot('cls_22', 2, 5, 'TV', gvcn('cls_22'));
  setSlot('cls_22', 2, 6, 'NT(ÂN)', 't_an_chau');
  setSlot('cls_22', 2, 7, 'TNXH', gvcn('cls_22'));

  setSlot('cls_22', 3, 1, 'Toán', gvcn('cls_22'));
  setSlot('cls_22', 3, 2, 'TV', gvcn('cls_22')); setSlot('cls_22', 3, 3, 'TV', gvcn('cls_22'));
  setSlot('cls_22', 3, 4, 'ĐĐ', gvcn('cls_22'));
  setSlot('cls_22', 3, 5, 'TA(T-K)', 't_tatk_1'); setSlot('cls_22', 3, 6, 'TA(T-K)', 't_tatk_1');
  setSlot('cls_22', 3, 7, 'STEM', 't_stem_1');

  setSlot('cls_22', 4, 1, 'Toán', gvcn('cls_22'));
  setSlot('cls_22', 4, 2, 'TV', gvcn('cls_22')); setSlot('cls_22', 4, 3, 'TV', gvcn('cls_22'));
  setSlot('cls_22', 4, 4, 'GDTC', 't_gdtc_tien');
  setSlot('cls_22', 4, 5, 'HĐTN(CĐ)', gvcn('cls_22'));
  setSlot('cls_22', 4, 6, 'Toán TD', 't_toantuduy_1');
  setSlot('cls_22', 4, 7, 'TH', 't_th_thai');

  setSlot('cls_22', 5, 1, 'Toán', gvcn('cls_22'));
  setSlot('cls_22', 5, 2, 'TV', gvcn('cls_22')); setSlot('cls_22', 5, 3, 'TV', gvcn('cls_22'));
  setSlot('cls_22', 5, 4, 'TNXH', gvcn('cls_22'));
  setSlot('cls_22', 5, 5, 'TA', 't_ta_tam'); setSlot('cls_22', 5, 6, 'TA', 't_ta_tam');
  setSlot('cls_22', 5, 7, 'CDS', 't_cds_1');

  setSlot('cls_22', 6, 1, 'Toán', gvcn('cls_22'));
  setSlot('cls_22', 6, 2, 'TV', gvcn('cls_22')); setSlot('cls_22', 6, 3, 'TV', gvcn('cls_22'));
  setSlot('cls_22', 6, 4, 'NT(MT)', gvcn('cls_22'));
  setSlot('cls_22', 6, 5, 'TA(BN)', 't_tabn_1'); setSlot('cls_22', 6, 6, 'TA(BN)', 't_tabn_1');

  // 2.3
  setSlot('cls_23', 2, 2, 'Toán', gvcn('cls_23'));
  setSlot('cls_23', 2, 3, 'TV', gvcn('cls_23')); setSlot('cls_23', 2, 4, 'TV', gvcn('cls_23'));
  setSlot('cls_23', 2, 5, 'TNXH', gvcn('cls_23'));
  setSlot('cls_23', 2, 6, 'TA(BN)', 't_tabn_2'); setSlot('cls_23', 2, 7, 'TA(BN)', 't_tabn_2');

  setSlot('cls_23', 3, 1, 'GDTC', 't_gdtc_tien');
  setSlot('cls_23', 3, 2, 'Toán', gvcn('cls_23'));
  setSlot('cls_23', 3, 3, 'TV', gvcn('cls_23')); setSlot('cls_23', 3, 4, 'TV', gvcn('cls_23'));
  setSlot('cls_23', 3, 5, 'TA', 't_ta_tam'); setSlot('cls_23', 3, 6, 'TA', 't_ta_tam');
  setSlot('cls_23', 3, 7, 'ĐĐ', gvcn('cls_23'));

  setSlot('cls_23', 4, 1, 'Toán', gvcn('cls_23'));
  setSlot('cls_23', 4, 2, 'TV', gvcn('cls_23')); setSlot('cls_23', 4, 3, 'TV', gvcn('cls_23'));
  setSlot('cls_23', 4, 4, 'HĐTN(CĐ)', gvcn('cls_23'));
  setSlot('cls_23', 4, 5, 'TA(T-K)', 't_tatk_1'); setSlot('cls_23', 4, 6, 'TA(T-K)', 't_tatk_1');
  setSlot('cls_23', 4, 7, 'CDS', 't_cds_1');

  setSlot('cls_23', 5, 1, 'Toán', gvcn('cls_23'));
  setSlot('cls_23', 5, 2, 'TV', gvcn('cls_23')); setSlot('cls_23', 5, 3, 'TV', gvcn('cls_23'));
  setSlot('cls_23', 5, 4, 'GDTC', 't_gdtc_tien');
  setSlot('cls_23', 5, 5, 'NT(ÂN)', 't_an_chau');
  setSlot('cls_23', 5, 6, 'TNXH', gvcn('cls_23'));
  setSlot('cls_23', 5, 7, 'TH', 't_th_thai');

  setSlot('cls_23', 6, 1, 'Toán', gvcn('cls_23'));
  setSlot('cls_23', 6, 2, 'TV', gvcn('cls_23')); setSlot('cls_23', 6, 3, 'TV', gvcn('cls_23'));
  setSlot('cls_23', 6, 4, 'NT(MT)', gvcn('cls_23'));
  setSlot('cls_23', 6, 5, 'Toán TD', 't_toantuduy_1');
  setSlot('cls_23', 6, 6, 'STEM', 't_stem_1');

  // 2.4
  setSlot('cls_24', 2, 2, 'Toán', gvcn('cls_24'));
  setSlot('cls_24', 2, 3, 'TV', gvcn('cls_24')); setSlot('cls_24', 2, 4, 'TV', gvcn('cls_24'));
  setSlot('cls_24', 2, 5, 'TNXH', gvcn('cls_24'));
  setSlot('cls_24', 2, 6, 'Toán TD', 't_toantuduy_2');
  setSlot('cls_24', 2, 7, 'ĐĐ', gvcn('cls_24'));

  setSlot('cls_24', 3, 1, 'Toán', gvcn('cls_24'));
  setSlot('cls_24', 3, 2, 'TV', gvcn('cls_24')); setSlot('cls_24', 3, 3, 'TV', gvcn('cls_24'));
  setSlot('cls_24', 3, 4, 'NT(MT)', gvcn('cls_24'));
  setSlot('cls_24', 3, 5, 'CDS', 't_cds_2');
  setSlot('cls_24', 3, 6, 'TA(T-K)', 't_tatk_2'); setSlot('cls_24', 3, 7, 'TA(T-K)', 't_tatk_2');

  setSlot('cls_24', 4, 1, 'Toán', gvcn('cls_24'));
  setSlot('cls_24', 4, 2, 'TV', gvcn('cls_24')); setSlot('cls_24', 4, 3, 'TV', gvcn('cls_24'));
  setSlot('cls_24', 4, 4, 'GDTC', 't_gdtc_tien');
  setSlot('cls_24', 4, 5, 'TA', 't_ta_tam'); setSlot('cls_24', 4, 6, 'TA', 't_ta_tam');
  setSlot('cls_24', 4, 7, 'HĐTN(CĐ)', gvcn('cls_24'));

  setSlot('cls_24', 5, 1, 'Toán', gvcn('cls_24'));
  setSlot('cls_24', 5, 2, 'TV', gvcn('cls_24')); setSlot('cls_24', 5, 3, 'TV', gvcn('cls_24'));
  setSlot('cls_24', 5, 4, 'NT(ÂN)', 't_an_chau');
  setSlot('cls_24', 5, 5, 'TA(BN)', 't_tabn_2'); setSlot('cls_24', 5, 6, 'TA(BN)', 't_tabn_2');
  setSlot('cls_24', 5, 7, 'STEM', 't_stem_2');

  setSlot('cls_24', 6, 1, 'Toán', gvcn('cls_24'));
  setSlot('cls_24', 6, 2, 'TV', gvcn('cls_24')); setSlot('cls_24', 6, 3, 'TV', gvcn('cls_24'));
  setSlot('cls_24', 6, 4, 'GDTC', 't_gdtc_tien');
  setSlot('cls_24', 6, 5, 'TNXH', gvcn('cls_24'));
  setSlot('cls_24', 6, 6, 'TH', 't_th_thai');

  // 2.5
  setSlot('cls_25', 2, 2, 'Toán', gvcn('cls_25'));
  setSlot('cls_25', 2, 3, 'TV', gvcn('cls_25')); setSlot('cls_25', 2, 4, 'TV', gvcn('cls_25'));
  setSlot('cls_25', 2, 5, 'TA', 't_ta_tam'); setSlot('cls_25', 2, 6, 'TA', 't_ta_tam');
  setSlot('cls_25', 2, 7, 'ĐĐ', gvcn('cls_25'));

  setSlot('cls_25', 3, 1, 'Toán', gvcn('cls_25'));
  setSlot('cls_25', 3, 2, 'TV', gvcn('cls_25')); setSlot('cls_25', 3, 3, 'TV', gvcn('cls_25'));
  setSlot('cls_25', 3, 4, 'NT(MT)', gvcn('cls_25'));
  setSlot('cls_25', 3, 5, 'TA(BN)', 't_tabn_2'); setSlot('cls_25', 3, 6, 'TA(BN)', 't_tabn_2');
  setSlot('cls_25', 3, 7, 'STEM', 't_stem_2');

  setSlot('cls_25', 4, 1, 'Toán', gvcn('cls_25'));
  setSlot('cls_25', 4, 2, 'TV', gvcn('cls_25')); setSlot('cls_25', 4, 3, 'TV', gvcn('cls_25'));
  setSlot('cls_25', 4, 4, 'HĐTN(CĐ)', gvcn('cls_25'));
  setSlot('cls_25', 4, 5, 'TA(T-K)', 't_tatk_2'); setSlot('cls_25', 4, 6, 'TA(T-K)', 't_tatk_2');
  setSlot('cls_25', 4, 7, 'GDTC', 't_gdtc_tien');

  setSlot('cls_25', 5, 1, 'Toán', gvcn('cls_25'));
  setSlot('cls_25', 5, 2, 'TV', gvcn('cls_25')); setSlot('cls_25', 5, 3, 'TV', gvcn('cls_25'));
  setSlot('cls_25', 5, 4, 'TNXH', gvcn('cls_25'));
  setSlot('cls_25', 5, 5, 'TH', 't_th_thai');
  setSlot('cls_25', 5, 6, 'Toán TD', 't_toantuduy_2');
  setSlot('cls_25', 5, 7, 'CDS', 't_cds_2');

  setSlot('cls_25', 6, 1, 'Toán', gvcn('cls_25'));
  setSlot('cls_25', 6, 2, 'TV', gvcn('cls_25')); setSlot('cls_25', 6, 3, 'TV', gvcn('cls_25'));
  setSlot('cls_25', 6, 4, 'NT(ÂN)', 't_an_chau');
  setSlot('cls_25', 6, 5, 'GDTC', 't_gdtc_tien');
  setSlot('cls_25', 6, 6, 'TNXH', gvcn('cls_25'));

  // 2.6
  setSlot('cls_26', 2, 2, 'Toán', gvcn('cls_26'));
  setSlot('cls_26', 2, 3, 'TV', gvcn('cls_26')); setSlot('cls_26', 2, 4, 'TV', gvcn('cls_26'));
  setSlot('cls_26', 2, 5, 'GDTC', gvcn('cls_26'));
  setSlot('cls_26', 2, 6, 'TNXH', gvcn('cls_26'));
  setSlot('cls_26', 2, 7, 'STEM', 't_stem_3');

  setSlot('cls_26', 3, 1, 'Toán', gvcn('cls_26'));
  setSlot('cls_26', 3, 2, 'TV', gvcn('cls_26')); setSlot('cls_26', 3, 3, 'TV', gvcn('cls_26'));
  setSlot('cls_26', 3, 4, 'ĐĐ', gvcn('cls_26'));
  setSlot('cls_26', 3, 5, 'TA(BN)', 't_tabn_3'); setSlot('cls_26', 3, 6, 'TA(BN)', 't_tabn_3');
  setSlot('cls_26', 3, 7, 'NT(ÂN)', gvcn('cls_26'));

  setSlot('cls_26', 4, 1, 'Toán', gvcn('cls_26'));
  setSlot('cls_26', 4, 2, 'TV', gvcn('cls_26')); setSlot('cls_26', 4, 3, 'TV', gvcn('cls_26'));
  setSlot('cls_26', 4, 4, 'HĐTN(CĐ)', gvcn('cls_26'));
  setSlot('cls_26', 4, 5, 'TA(T-K)', 't_tatk_3'); setSlot('cls_26', 4, 6, 'TA(T-K)', 't_tatk_3');
  setSlot('cls_26', 4, 7, 'TH', 't_th_thai');

  setSlot('cls_26', 5, 1, 'Toán', gvcn('cls_26'));
  setSlot('cls_26', 5, 2, 'TV', gvcn('cls_26')); setSlot('cls_26', 5, 3, 'TV', gvcn('cls_26'));
  setSlot('cls_26', 5, 4, 'GDTC', gvcn('cls_26'));
  setSlot('cls_26', 5, 5, 'TNXH', gvcn('cls_26'));
  setSlot('cls_26', 5, 6, 'Toán TD', 't_toantuduy_3');
  setSlot('cls_26', 5, 7, 'CDS', 't_cds_2');

  setSlot('cls_26', 6, 1, 'Toán', gvcn('cls_26'));
  setSlot('cls_26', 6, 2, 'TV', gvcn('cls_26')); setSlot('cls_26', 6, 3, 'TV', gvcn('cls_26'));
  setSlot('cls_26', 6, 4, 'NT(MT)', gvcn('cls_26'));
  setSlot('cls_26', 6, 5, 'TA', 't_ta_tam'); setSlot('cls_26', 6, 6, 'TA', 't_ta_tam');

  // Convert to ScheduleSlot[]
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

export { buildCompletePristineSchedule };
