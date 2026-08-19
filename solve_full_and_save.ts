import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

interface Cell {
  s: string;
  t: string;
}

type ClassGrid = { [d: number]: { [p: number]: Cell } };

function createSolver() {
  const g: { [cId: string]: ClassGrid } = {};
  for (const c of initialClasses) {
    g[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const set = (cId: string, d: number, p: number, s: string, t: string) => {
    if (g[cId][d]?.[p]) {
      // already occupied, warn
      // console.log(`Warning: Overwriting ${cId} day ${d} period ${p}`);
    }
    g[cId][d][p] = { s, t };
  };

  const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;

  // Fixed Chào cờ & Sinh hoạt lớp
  for (const c of initialClasses) {
    set(c.id, 2, 1, 'sub_hdtn_cc', 't_tpt_nhi');
    set(c.id, 6, 7, 'sub_hdtn_shl', gvcn(c.id));
  }

  // =========================================================================
  // GRADE 1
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
  // GRADE 2
  // =========================================================================
  // 2.1
  set('cls_21', 2, 2, 'sub_gdtc', 't_gdtc_tien'); set('cls_21', 2, 3, 'sub_toan', gvcn('cls_21')); set('cls_21', 2, 4, 'sub_hdtn_cd', gvcn('cls_21'));
  set('cls_21', 2, 5, 'sub_tv', gvcn('cls_21')); set('cls_21', 2, 6, 'sub_tv', gvcn('cls_21')); set('cls_21', 2, 7, 'sub_cds', 't_cds_1');
  set('cls_21', 3, 1, 'sub_toan', gvcn('cls_21')); set('cls_21', 3, 2, 'sub_daoduc', gvcn('cls_21')); set('cls_21', 3, 3, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 3, 4, 'sub_tv', gvcn('cls_21')); set('cls_21', 3, 5, 'sub_tabn', 't_tabn_1'); set('cls_21', 3, 6, 'sub_tabn', 't_tabn_1'); set('cls_21', 3, 7, 'sub_an', 't_an_chau');
  set('cls_21', 4, 1, 'sub_ta', 't_ta_thy'); set('cls_21', 4, 2, 'sub_ta', 't_ta_thy'); set('cls_21', 4, 3, 'sub_toan', gvcn('cls_21'));
  set('cls_21', 4, 4, 'sub_mt', gvcn('cls_21')); set('cls_21', 4, 5, 'sub_tv', gvcn('cls_21')); set('cls_21', 4, 6, 'sub_tv', gvcn('cls_21')); set('cls_21', 4, 7, 'sub_tnxh', gvcn('cls_21'));
  set('cls_21', 5, 1, 'sub_toan', gvcn('cls_21')); set('cls_21', 5, 2, 'sub_tv', gvcn('cls_21')); set('cls_21', 5, 3, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 5, 4, 'sub_gdtc', 't_gdtc_tien'); set('cls_21', 5, 5, 'sub_tatk', 't_tatk_1'); set('cls_21', 5, 6, 'sub_tatk', 't_tatk_1'); set('cls_21', 5, 7, 'sub_toantd', 't_toantuduy_1');
  set('cls_21', 6, 1, 'sub_toan', gvcn('cls_21')); set('cls_21', 6, 2, 'sub_tv', gvcn('cls_21')); set('cls_21', 6, 3, 'sub_tv', gvcn('cls_21'));
  set('cls_21', 6, 4, 'sub_tnxh', gvcn('cls_21')); set('cls_21', 6, 5, 'sub_stem', 't_stem_1'); set('cls_21', 6, 6, 'sub_th', 't_th_thai');

  // 2.2
  set('cls_22', 2, 2, 'sub_toan', gvcn('cls_22')); set('cls_22', 2, 3, 'sub_tv', gvcn('cls_22')); set('cls_22', 2, 4, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 2, 5, 'sub_ta', 't_ta_tam'); set('cls_22', 2, 6, 'sub_ta', 't_ta_tam'); set('cls_22', 2, 7, 'sub_cds', 't_cds_1');
  set('cls_22', 3, 1, 'sub_toan', gvcn('cls_22')); set('cls_22', 3, 2, 'sub_an', 't_an_chau'); set('cls_22', 3, 3, 'sub_gdtc', 't_gdtc_tien');
  set('cls_22', 3, 4, 'sub_daoduc', gvcn('cls_22')); set('cls_22', 3, 5, 'sub_tv', gvcn('cls_22')); set('cls_22', 3, 6, 'sub_tv', gvcn('cls_22')); set('cls_22', 3, 7, 'sub_stem', 't_stem_1');
  set('cls_22', 4, 1, 'sub_toan', gvcn('cls_22')); set('cls_22', 4, 2, 'sub_hdtn_cd', gvcn('cls_22')); set('cls_22', 4, 3, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 4, 4, 'sub_tv', gvcn('cls_22')); set('cls_22', 4, 5, 'sub_tabn', 't_tabn_1'); set('cls_22', 4, 6, 'sub_tabn', 't_tabn_1'); set('cls_22', 4, 7, 'sub_tnxh', gvcn('cls_22'));
  set('cls_22', 5, 1, 'sub_toan', gvcn('cls_22')); set('cls_22', 5, 2, 'sub_tv', gvcn('cls_22')); set('cls_22', 5, 3, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 5, 4, 'sub_th', 't_th_thai'); set('cls_22', 5, 5, 'sub_tatk', 't_tatk_1'); set('cls_22', 5, 6, 'sub_tatk', 't_tatk_1'); set('cls_22', 5, 7, 'sub_toantd', 't_toantuduy_1');
  set('cls_22', 6, 1, 'sub_toan', gvcn('cls_22')); set('cls_22', 6, 2, 'sub_mt', gvcn('cls_22')); set('cls_22', 6, 3, 'sub_tv', gvcn('cls_22'));
  set('cls_22', 6, 4, 'sub_tv', gvcn('cls_22')); set('cls_22', 6, 5, 'sub_gdtc', 't_gdtc_tien'); set('cls_22', 6, 6, 'sub_tnxh', gvcn('cls_22'));

  // 2.3
  set('cls_23', 2, 2, 'sub_toan', gvcn('cls_23')); set('cls_23', 2, 3, 'sub_tv', gvcn('cls_23')); set('cls_23', 2, 4, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 2, 5, 'sub_gdtc', 't_gdtc_tien'); set('cls_23', 2, 6, 'sub_tnxh', gvcn('cls_23')); set('cls_23', 2, 7, 'sub_cds', 't_cds_1');
  set('cls_23', 3, 1, 'sub_toan', gvcn('cls_23')); set('cls_23', 3, 2, 'sub_hdtn_cd', gvcn('cls_23')); set('cls_23', 3, 3, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 3, 4, 'sub_tv', gvcn('cls_23')); set('cls_23', 3, 5, 'sub_tabn', 't_tabn_2'); set('cls_23', 3, 6, 'sub_tabn', 't_tabn_2'); set('cls_23', 3, 7, 'sub_stem', 't_stem_2');
  set('cls_23', 4, 1, 'sub_toan', gvcn('cls_23')); set('cls_23', 4, 2, 'sub_mt', gvcn('cls_23')); set('cls_23', 4, 3, 'sub_ta', 't_ta_tam');
  set('cls_23', 4, 4, 'sub_ta', 't_ta_tam'); set('cls_23', 4, 5, 'sub_tv', gvcn('cls_23')); set('cls_23', 4, 6, 'sub_tv', gvcn('cls_23')); set('cls_23', 4, 7, 'sub_tnxh', gvcn('cls_23'));
  set('cls_23', 5, 1, 'sub_toan', gvcn('cls_23')); set('cls_23', 5, 2, 'sub_daoduc', gvcn('cls_23')); set('cls_23', 5, 3, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 5, 4, 'sub_tv', gvcn('cls_23')); set('cls_23', 5, 5, 'sub_tatk', 't_tatk_2'); set('cls_23', 5, 6, 'sub_tatk', 't_tatk_2'); set('cls_23', 5, 7, 'sub_gdtc', 't_gdtc_tien');
  set('cls_23', 6, 1, 'sub_toan', gvcn('cls_23')); set('cls_23', 6, 2, 'sub_an', 't_an_chau'); set('cls_23', 6, 3, 'sub_tv', gvcn('cls_23'));
  set('cls_23', 6, 4, 'sub_tv', gvcn('cls_23')); set('cls_23', 6, 5, 'sub_toantd', 't_toantuduy_2'); set('cls_23', 6, 6, 'sub_th', 't_th_thai');

  // 2.4
  set('cls_24', 2, 2, 'sub_toan', gvcn('cls_24')); set('cls_24', 2, 3, 'sub_tv', gvcn('cls_24')); set('cls_24', 2, 4, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 2, 5, 'sub_hdtn_cd', gvcn('cls_24')); set('cls_24', 2, 6, 'sub_gdtc', 't_gdtc_tien'); set('cls_24', 2, 7, 'sub_cds', 't_cds_2');
  set('cls_24', 3, 1, 'sub_toan', gvcn('cls_24')); set('cls_24', 3, 2, 'sub_daoduc', gvcn('cls_24')); set('cls_24', 3, 3, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 3, 4, 'sub_tv', gvcn('cls_24')); set('cls_24', 3, 5, 'sub_tabn', 't_tabn_2'); set('cls_24', 3, 6, 'sub_tabn', 't_tabn_2'); set('cls_24', 3, 7, 'sub_stem', 't_stem_2');
  set('cls_24', 4, 1, 'sub_toan', gvcn('cls_24')); set('cls_24', 4, 2, 'sub_gdtc', 't_gdtc_tien'); set('cls_24', 4, 3, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 4, 4, 'sub_tv', gvcn('cls_24')); set('cls_24', 4, 5, 'sub_ta', 't_ta_tam'); set('cls_24', 4, 6, 'sub_ta', 't_ta_tam'); set('cls_24', 4, 7, 'sub_tnxh', gvcn('cls_24'));
  set('cls_24', 5, 1, 'sub_toan', gvcn('cls_24')); set('cls_24', 5, 2, 'sub_mt', gvcn('cls_24')); set('cls_24', 5, 3, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 5, 4, 'sub_tv', gvcn('cls_24')); set('cls_24', 5, 5, 'sub_tatk', 't_tatk_2'); set('cls_24', 5, 6, 'sub_tatk', 't_tatk_2'); set('cls_24', 5, 7, 'sub_toantd', 't_toantuduy_2');
  set('cls_24', 6, 1, 'sub_toan', gvcn('cls_24')); set('cls_24', 6, 2, 'sub_an', 't_an_chau'); set('cls_24', 6, 3, 'sub_tv', gvcn('cls_24'));
  set('cls_24', 6, 4, 'sub_tv', gvcn('cls_24')); set('cls_24', 6, 5, 'sub_th', 't_th_thai'); set('cls_24', 6, 6, 'sub_tnxh', gvcn('cls_24'));

  // 2.5
  set('cls_25', 2, 2, 'sub_toan', gvcn('cls_25')); set('cls_25', 2, 3, 'sub_gdtc', 't_gdtc_tien'); set('cls_25', 2, 4, 'sub_hdtn_cd', gvcn('cls_25'));
  set('cls_25', 2, 5, 'sub_tv', gvcn('cls_25')); set('cls_25', 2, 6, 'sub_tv', gvcn('cls_25')); set('cls_25', 2, 7, 'sub_cds', 't_cds_2');
  set('cls_25', 3, 1, 'sub_toan', gvcn('cls_25')); set('cls_25', 3, 2, 'sub_daoduc', gvcn('cls_25')); set('cls_25', 3, 3, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 3, 4, 'sub_tv', gvcn('cls_25')); set('cls_25', 3, 5, 'sub_tabn', 't_tabn_3'); set('cls_25', 3, 6, 'sub_tabn', 't_tabn_3'); set('cls_25', 3, 7, 'sub_stem', 't_stem_3');
  set('cls_25', 4, 1, 'sub_toan', gvcn('cls_25')); set('cls_25', 4, 2, 'sub_an', 't_an_chau'); set('cls_25', 4, 3, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 4, 4, 'sub_tv', gvcn('cls_25')); set('cls_25', 4, 5, 'sub_tatk', 't_tatk_3'); set('cls_25', 4, 6, 'sub_tatk', 't_tatk_3'); set('cls_25', 4, 7, 'sub_gdtc', 't_gdtc_tien');
  set('cls_25', 5, 1, 'sub_toan', gvcn('cls_25')); set('cls_25', 5, 2, 'sub_mt', gvcn('cls_25')); set('cls_25', 5, 3, 'sub_tv', gvcn('cls_25'));
  set('cls_25', 5, 4, 'sub_tv', gvcn('cls_25')); set('cls_25', 5, 5, 'sub_tnxh', gvcn('cls_25')); set('cls_25', 5, 6, 'sub_th', 't_th_thai'); set('cls_25', 5, 7, 'sub_toantd', 't_toantuduy_3');
  set('cls_25', 6, 1, 'sub_ta', 't_ta_tam'); set('cls_25', 6, 2, 'sub_ta', 't_ta_tam'); set('cls_25', 6, 3, 'sub_toan', gvcn('cls_25'));
  set('cls_25', 6, 4, 'sub_tv', gvcn('cls_25')); set('cls_25', 6, 5, 'sub_tv', gvcn('cls_25')); set('cls_25', 6, 6, 'sub_tnxh', gvcn('cls_25'));

  // 2.6
  set('cls_26', 2, 2, 'sub_toan', gvcn('cls_26')); set('cls_26', 2, 3, 'sub_gdtc', gvcn('cls_26')); set('cls_26', 2, 4, 'sub_hdtn_cd', gvcn('cls_26'));
  set('cls_26', 2, 5, 'sub_tv', gvcn('cls_26')); set('cls_26', 2, 6, 'sub_tv', gvcn('cls_26')); set('cls_26', 2, 7, 'sub_cds', 't_cds_2');
  set('cls_26', 3, 1, 'sub_toan', gvcn('cls_26')); set('cls_26', 3, 2, 'sub_daoduc', gvcn('cls_26')); set('cls_26', 3, 3, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 3, 4, 'sub_tv', gvcn('cls_26')); set('cls_26', 3, 5, 'sub_an', gvcn('cls_26')); set('cls_26', 3, 6, 'sub_tnxh', gvcn('cls_26')); set('cls_26', 3, 7, 'sub_stem', 't_stem_3');
  set('cls_26', 4, 1, 'sub_toan', gvcn('cls_26')); set('cls_26', 4, 2, 'sub_mt', gvcn('cls_26')); set('cls_26', 4, 3, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 4, 4, 'sub_tv', gvcn('cls_26')); set('cls_26', 4, 5, 'sub_tabn', 't_tabn_3'); set('cls_26', 4, 6, 'sub_tabn', 't_tabn_3'); set('cls_26', 4, 7, 'sub_th', 't_th_thai');
  set('cls_26', 5, 1, 'sub_toan', gvcn('cls_26')); set('cls_26', 5, 2, 'sub_tv', gvcn('cls_26')); set('cls_26', 5, 3, 'sub_tv', gvcn('cls_26'));
  set('cls_26', 5, 4, 'sub_tnxh', gvcn('cls_26')); set('cls_26', 5, 5, 'sub_tatk', 't_tatk_3'); set('cls_26', 5, 6, 'sub_tatk', 't_tatk_3'); set('cls_26', 5, 7, 'sub_toantd', 't_toantuduy_3');
  set('cls_26', 6, 1, 'sub_toan', gvcn('cls_26')); set('cls_26', 6, 2, 'sub_gdtc', gvcn('cls_26')); set('cls_26', 6, 3, 'sub_ta', 't_ta_tam');
  set('cls_26', 6, 4, 'sub_ta', 't_ta_tam'); set('cls_26', 6, 5, 'sub_tv', gvcn('cls_26')); set('cls_26', 6, 6, 'sub_tv', gvcn('cls_26'));

  // To slots
  const slots: ScheduleSlot[] = [];
  for (const cId in g) {
    for (let d = 2; d <= 6; d++) {
      for (let p = 1; p <= 8; p++) {
        if (g[cId][d]?.[p]) {
          slots.push({
            id: `slot_${cId}_d${d}_p${p}`,
            classId: cId,
            day: d,
            period: p,
            subjectId: g[cId][d][p].s,
            teacherId: g[cId][d][p].t,
          });
        }
      }
    }
  }

  return { g, slots };
}

const res = createSolver();
console.log(`Generated ${res.slots.length} slots for test.`);
