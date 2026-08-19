import { ClassRoom, Subject, Teacher, ScheduleSlot } from './src/types';
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { evaluateAllSchoolRules } from './src/utils/scheduler';
import * as fs from 'fs';

type Grid = { [cId: string]: { [day: number]: { [p: number]: { s: string; t?: string } } } };

const g: Grid = {};
for (const c of initialClasses) {
  g[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
}

const set = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
  const sub = initialSubjects.find((s) => s.code === sCode || s.id === sCode);
  if (!sub) throw new Error(`Subject ${sCode} not found`);
  g[cId][d][p] = { s: sub.id, t: tId };
};

const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;

// ==========================================
// 1. CHÀO CỜ & SINH HOẠT LỚP (MỌI LỚP)
// ==========================================
for (const c of initialClasses) {
  set(c.id, 2, 1, 'HĐTN(CC)', 't_tpt_nhi');
  set(c.id, 6, 7, 'HĐTN(SHL)', gvcn(c.id));
}

// ==========================================
// KHỐI 1 (1.1 -> 1.6): 35 TIẾT (7t/ngày: T1..T7)
// ==========================================
// 1.1
set('cls_11', 2, 2, 'TV', gvcn('cls_11')); set('cls_11', 2, 3, 'TV', gvcn('cls_11')); set('cls_11', 2, 4, 'Toán', gvcn('cls_11'));
set('cls_11', 2, 5, 'TA', 't_ta_thy'); set('cls_11', 2, 6, 'TA', 't_ta_thy'); set('cls_11', 2, 7, 'TNXH', gvcn('cls_11'));
set('cls_11', 3, 1, 'TV', gvcn('cls_11')); set('cls_11', 3, 2, 'TV', gvcn('cls_11')); set('cls_11', 3, 3, 'GDTC', 't_gdtc_tien');
set('cls_11', 3, 4, 'Toán', gvcn('cls_11')); set('cls_11', 3, 5, 'HĐTN(CĐ)', gvcn('cls_11')); set('cls_11', 3, 6, 'CDS', 't_cds_1'); set('cls_11', 3, 7, 'STEM', 't_stem_1');
set('cls_11', 4, 1, 'NT(ÂN)', 't_an_chau'); set('cls_11', 4, 2, 'Toán', gvcn('cls_11')); set('cls_11', 4, 3, 'TV', gvcn('cls_11'));
set('cls_11', 4, 4, 'TV', gvcn('cls_11')); set('cls_11', 4, 5, 'TA(BN)', 't_tabn_1'); set('cls_11', 4, 6, 'TA(BN)', 't_tabn_1'); set('cls_11', 4, 7, 'TH', 't_th_tao');
set('cls_11', 5, 1, 'GDTC', 't_gdtc_tien'); set('cls_11', 5, 2, 'TV', gvcn('cls_11')); set('cls_11', 5, 3, 'TV', gvcn('cls_11'));
set('cls_11', 5, 4, 'TV', gvcn('cls_11')); set('cls_11', 5, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_11', 5, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_11', 5, 7, 'Toán TD', 't_toantuduy_1');
set('cls_11', 6, 1, 'TV', gvcn('cls_11')); set('cls_11', 6, 2, 'TV', gvcn('cls_11')); set('cls_11', 6, 3, 'TV', gvcn('cls_11'));
set('cls_11', 6, 4, 'ĐĐ', gvcn('cls_11')); set('cls_11', 6, 5, 'TNXH', gvcn('cls_11')); set('cls_11', 6, 6, 'NT(MT)', gvcn('cls_11'));

// 1.2
set('cls_12', 2, 2, 'TV', gvcn('cls_12')); set('cls_12', 2, 3, 'TV', gvcn('cls_12')); set('cls_12', 2, 4, 'Toán', gvcn('cls_12'));
set('cls_12', 2, 5, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 6, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 7, 'GDTC', 't_gdtc_tien');
set('cls_12', 3, 1, 'Toán', gvcn('cls_12')); set('cls_12', 3, 2, 'TV', gvcn('cls_12')); set('cls_12', 3, 3, 'TV', gvcn('cls_12'));
set('cls_12', 3, 4, 'TNXH', gvcn('cls_12')); set('cls_12', 3, 5, 'TA', 't_ta_thy'); set('cls_12', 3, 6, 'TA', 't_ta_thy'); set('cls_12', 3, 7, 'TH', 't_th_tao');
set('cls_12', 4, 1, 'GDTC', 't_gdtc_tien'); set('cls_12', 4, 2, 'Toán', gvcn('cls_12')); set('cls_12', 4, 3, 'TV', gvcn('cls_12'));
set('cls_12', 4, 4, 'TV', gvcn('cls_12')); set('cls_12', 4, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 7, 'HĐTN(CĐ)', gvcn('cls_12'));
set('cls_12', 5, 1, 'TV', gvcn('cls_12')); set('cls_12', 5, 2, 'NT(ÂN)', 't_an_chau'); set('cls_12', 5, 3, 'TV', gvcn('cls_12'));
set('cls_12', 5, 4, 'TV', gvcn('cls_12')); set('cls_12', 5, 5, 'Toán TD', 't_toantuduy_1'); set('cls_12', 5, 6, 'STEM', 't_stem_1'); set('cls_12', 5, 7, 'CDS', 't_cds_1');
set('cls_12', 6, 1, 'TV', gvcn('cls_12')); set('cls_12', 6, 2, 'TV', gvcn('cls_12')); set('cls_12', 6, 3, 'TV', gvcn('cls_12'));
set('cls_12', 6, 4, 'ĐĐ', gvcn('cls_12')); set('cls_12', 6, 5, 'TNXH', gvcn('cls_12')); set('cls_12', 6, 6, 'NT(MT)', gvcn('cls_12'));

// 1.3
set('cls_13', 2, 2, 'TV', gvcn('cls_13')); set('cls_13', 2, 3, 'TV', gvcn('cls_13')); set('cls_13', 2, 4, 'GDTC', 't_gdtc_tien');
set('cls_13', 2, 5, 'Toán', gvcn('cls_13')); set('cls_13', 2, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 2, 7, 'TH', 't_th_tao');
set('cls_13', 3, 1, 'TV', gvcn('cls_13')); set('cls_13', 3, 2, 'TV', gvcn('cls_13')); set('cls_13', 3, 3, 'TA', 't_ta_thy');
set('cls_13', 3, 4, 'TA', 't_ta_thy'); set('cls_13', 3, 5, 'Toán', gvcn('cls_13')); set('cls_13', 3, 6, 'HĐTN(CĐ)', gvcn('cls_13')); set('cls_13', 3, 7, 'CDS', 't_cds_1');
set('cls_13', 4, 1, 'Toán', gvcn('cls_13')); set('cls_13', 4, 2, 'NT(ÂN)', 't_an_chau'); set('cls_13', 4, 3, 'TV', gvcn('cls_13'));
set('cls_13', 4, 4, 'TV', gvcn('cls_13')); set('cls_13', 4, 5, 'TA(BN)', 't_tabn_2'); set('cls_13', 4, 6, 'TA(BN)', 't_tabn_2'); set('cls_13', 4, 7, 'STEM', 't_stem_2');
set('cls_13', 5, 1, 'TV', gvcn('cls_13')); set('cls_13', 5, 2, 'GDTC', 't_gdtc_tien'); set('cls_13', 5, 3, 'TV', gvcn('cls_13'));
set('cls_13', 5, 4, 'TV', gvcn('cls_13')); set('cls_13', 5, 5, 'ĐĐ', gvcn('cls_13')); set('cls_13', 5, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 5, 7, 'Toán TD', 't_toantuduy_2');
set('cls_13', 6, 1, 'TV', gvcn('cls_13')); set('cls_13', 6, 2, 'TV', gvcn('cls_13')); set('cls_13', 6, 3, 'TV', gvcn('cls_13'));
set('cls_13', 6, 4, 'NT(MT)', gvcn('cls_13')); set('cls_13', 6, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_13', 6, 6, 'TA(T-K)', 't_tatk_avs_1');

// 1.4
set('cls_14', 2, 2, 'TV', gvcn('cls_14')); set('cls_14', 2, 3, 'TV', gvcn('cls_14')); set('cls_14', 2, 4, 'Toán', gvcn('cls_14'));
set('cls_14', 2, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_14', 2, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_14', 2, 7, 'TNXH', gvcn('cls_14'));
set('cls_14', 3, 1, 'Toán', gvcn('cls_14')); set('cls_14', 3, 2, 'GDTC', 't_gdtc_tien'); set('cls_14', 3, 3, 'TV', gvcn('cls_14'));
set('cls_14', 3, 4, 'TV', gvcn('cls_14')); set('cls_14', 3, 5, 'TA(BN)', 't_tabn_2'); set('cls_14', 3, 6, 'TA(BN)', 't_tabn_2'); set('cls_14', 3, 7, 'ĐĐ', gvcn('cls_14'));
set('cls_14', 4, 1, 'TV', gvcn('cls_14')); set('cls_14', 4, 2, 'TV', gvcn('cls_14')); set('cls_14', 4, 3, 'Toán', gvcn('cls_14'));
set('cls_14', 4, 4, 'HĐTN(CĐ)', gvcn('cls_14')); set('cls_14', 4, 5, 'TA', 't_ta_thy'); set('cls_14', 4, 6, 'TA', 't_ta_thy'); set('cls_14', 4, 7, 'CDS', 't_cds_2');
set('cls_14', 5, 1, 'TV', gvcn('cls_14')); set('cls_14', 5, 2, 'NT(ÂN)', 't_an_chau'); set('cls_14', 5, 3, 'TV', gvcn('cls_14'));
set('cls_14', 5, 4, 'TV', gvcn('cls_14')); set('cls_14', 5, 5, 'TNXH', gvcn('cls_14')); set('cls_14', 5, 6, 'NT(MT)', gvcn('cls_14')); set('cls_14', 5, 7, 'TH', 't_th_tao');
set('cls_14', 6, 1, 'GDTC', 't_gdtc_tien'); set('cls_14', 6, 2, 'TV', gvcn('cls_14')); set('cls_14', 6, 3, 'TV', gvcn('cls_14'));
set('cls_14', 6, 4, 'TV', gvcn('cls_14')); set('cls_14', 6, 5, 'Toán TD', 't_toantuduy_2'); set('cls_14', 6, 6, 'STEM', 't_stem_2');

// 1.5
set('cls_15', 2, 2, 'TV', gvcn('cls_15')); set('cls_15', 2, 3, 'TV', gvcn('cls_15')); set('cls_15', 2, 4, 'TV', gvcn('cls_15'));
set('cls_15', 2, 5, 'TA(BN)', 't_tabn_3'); set('cls_15', 2, 6, 'TA(BN)', 't_tabn_3'); set('cls_15', 2, 7, 'CDS', 't_cds_2');
set('cls_15', 3, 1, 'TV', gvcn('cls_15')); set('cls_15', 3, 2, 'TV', gvcn('cls_15')); set('cls_15', 3, 3, 'Toán', gvcn('cls_15'));
set('cls_15', 3, 4, 'ĐĐ', gvcn('cls_15')); set('cls_15', 3, 5, 'TNXH', gvcn('cls_15')); set('cls_15', 3, 6, 'NT(ÂN)', 't_an_chau'); set('cls_15', 3, 7, 'GDTC', 't_gdtc_tien');
set('cls_15', 4, 1, 'TV', gvcn('cls_15')); set('cls_15', 4, 2, 'TV', gvcn('cls_15')); set('cls_15', 4, 3, 'TA', 't_ta_thy');
set('cls_15', 4, 4, 'TA', 't_ta_thy'); set('cls_15', 4, 5, 'Toán', gvcn('cls_15')); set('cls_15', 4, 6, 'HĐTN(CĐ)', gvcn('cls_15')); set('cls_15', 4, 7, 'STEM', 't_stem_3');
set('cls_15', 5, 1, 'TA(T-K)', 't_tatk_avs_1'); set('cls_15', 5, 2, 'TA(T-K)', 't_tatk_avs_1'); set('cls_15', 5, 3, 'GDTC', 't_gdtc_tien');
set('cls_15', 5, 4, 'Toán', gvcn('cls_15')); set('cls_15', 5, 5, 'TV', gvcn('cls_15')); set('cls_15', 5, 6, 'TV', gvcn('cls_15')); set('cls_15', 5, 7, 'TNXH', gvcn('cls_15'));
set('cls_15', 6, 1, 'TV', gvcn('cls_15')); set('cls_15', 6, 2, 'TV', gvcn('cls_15')); set('cls_15', 6, 3, 'TV', gvcn('cls_15'));
set('cls_15', 6, 4, 'NT(MT)', gvcn('cls_15')); set('cls_15', 6, 5, 'TH', 't_th_thai'); set('cls_15', 6, 6, 'Toán TD', 't_toantuduy_3');

// 1.6
set('cls_16', 2, 2, 'TV', gvcn('cls_16')); set('cls_16', 2, 3, 'TV', gvcn('cls_16')); set('cls_16', 2, 4, 'Toán', gvcn('cls_16'));
set('cls_16', 2, 5, 'TNXH', gvcn('cls_16')); set('cls_16', 2, 6, 'CDS', 't_cds_2'); set('cls_16', 2, 7, 'TH', 't_th_thai');
set('cls_16', 3, 1, 'TV', gvcn('cls_16')); set('cls_16', 3, 2, 'TV', gvcn('cls_16')); set('cls_16', 3, 3, 'GDTC', 't_gdtc_tien');
set('cls_16', 3, 4, 'Toán', gvcn('cls_16')); set('cls_16', 3, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_16', 3, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_16', 3, 7, 'ĐĐ', gvcn('cls_16'));
set('cls_16', 4, 1, 'TV', gvcn('cls_16')); set('cls_16', 4, 2, 'TV', gvcn('cls_16')); set('cls_16', 4, 3, 'TV', gvcn('cls_16'));
set('cls_16', 4, 4, 'HĐTN(CĐ)', gvcn('cls_16')); set('cls_16', 4, 5, 'TA(BN)', 't_tabn_3'); set('cls_16', 4, 6, 'TA(BN)', 't_tabn_3'); set('cls_16', 4, 7, 'NT(ÂN)', 't_an_chau');
set('cls_16', 5, 1, 'TV', gvcn('cls_16')); set('cls_16', 5, 2, 'TV', gvcn('cls_16')); set('cls_16', 5, 3, 'Toán', gvcn('cls_16'));
set('cls_16', 5, 4, 'TNXH', gvcn('cls_16')); set('cls_16', 5, 5, 'TA', 't_ta_thy'); set('cls_16', 5, 6, 'TA', 't_ta_thy'); set('cls_16', 5, 7, 'STEM', 't_stem_3');
set('cls_16', 6, 1, 'TV', gvcn('cls_16')); set('cls_16', 6, 2, 'GDTC', 't_gdtc_tien'); set('cls_16', 6, 3, 'TV', gvcn('cls_16'));
set('cls_16', 6, 4, 'TV', gvcn('cls_16')); set('cls_16', 6, 5, 'NT(MT)', gvcn('cls_16')); set('cls_16', 6, 6, 'Toán TD', 't_toantuduy_3');

// ==========================================
// KHỐI 2 (2.1 -> 2.6): 35 TIẾT (7t/ngày: T1..T7)
// TV: 10t (2t/ngày T2..T6)
// Toán: 5t (1t/ngày T2..T6)
// ==========================================
// 2.1 (Thy TA, Tiến GDTC, Châu ÂN, Thái TH)
set('cls_21', 2, 2, 'TV', gvcn('cls_21')); set('cls_21', 2, 3, 'TV', gvcn('cls_21')); set('cls_21', 2, 4, 'Toán', gvcn('cls_21'));
set('cls_21', 2, 5, 'GDTC', 't_gdtc_tien'); set('cls_21', 2, 6, 'TNXH', gvcn('cls_21')); set('cls_21', 2, 7, 'ĐĐ', gvcn('cls_21'));
set('cls_21', 3, 1, 'NT(ÂN)', 't_an_chau'); set('cls_21', 3, 2, 'Toán', gvcn('cls_21')); set('cls_21', 3, 3, 'TV', gvcn('cls_21'));
set('cls_21', 3, 4, 'TV', gvcn('cls_21')); set('cls_21', 3, 5, 'TA(BN)', 't_tabn_1'); set('cls_21', 3, 6, 'TA(BN)', 't_tabn_1'); set('cls_21', 3, 7, 'TH', 't_th_thai');
set('cls_21', 4, 1, 'Toán', gvcn('cls_21')); set('cls_21', 4, 2, 'TNXH', gvcn('cls_21')); set('cls_21', 4, 3, 'GDTC', 't_gdtc_tien');
set('cls_21', 4, 4, 'HĐTN(CĐ)', gvcn('cls_21')); set('cls_21', 4, 5, 'TV', gvcn('cls_21')); set('cls_21', 4, 6, 'TV', gvcn('cls_21')); set('cls_21', 4, 7, 'NT(MT)', gvcn('cls_21'));
set('cls_21', 5, 1, 'Toán', gvcn('cls_21')); set('cls_21', 5, 2, 'STEM', 't_stem_1'); set('cls_21', 5, 3, 'TA', 't_ta_thy');
set('cls_21', 5, 4, 'TA', 't_ta_thy'); set('cls_21', 5, 5, 'TV', gvcn('cls_21')); set('cls_21', 5, 6, 'TV', gvcn('cls_21')); set('cls_21', 5, 7, 'CDS', 't_cds_1');
set('cls_21', 6, 1, 'Toán', gvcn('cls_21')); set('cls_21', 6, 2, 'Toán TD', 't_toantuduy_1'); set('cls_21', 6, 3, 'TV', gvcn('cls_21'));
set('cls_21', 6, 4, 'TV', gvcn('cls_21')); set('cls_21', 6, 5, 'TA(T-K)', 't_tatk_ism_1'); set('cls_21', 6, 6, 'TA(T-K)', 't_tatk_ism_1');

// 2.2 (Tâm TA, Tiến GDTC, Châu ÂN, Thái TH)
set('cls_22', 2, 2, 'TV', gvcn('cls_22')); set('cls_22', 2, 3, 'TV', gvcn('cls_22')); set('cls_22', 2, 4, 'Toán', gvcn('cls_22'));
set('cls_22', 2, 5, 'TA(T-K)', 't_tatk_ism_1'); set('cls_22', 2, 6, 'GDTC', 't_gdtc_tien'); set('cls_22', 2, 7, 'NT(MT)', gvcn('cls_22'));
set('cls_22', 3, 1, 'Toán', gvcn('cls_22')); set('cls_22', 3, 2, 'NT(ÂN)', 't_an_chau'); set('cls_22', 3, 3, 'TV', gvcn('cls_22'));
set('cls_22', 3, 4, 'TV', gvcn('cls_22')); set('cls_22', 3, 5, 'TA', 't_ta_tam'); set('cls_22', 3, 6, 'TA', 't_ta_tam'); set('cls_22', 3, 7, 'TNXH', gvcn('cls_22'));
set('cls_22', 4, 1, 'Toán', gvcn('cls_22')); set('cls_22', 4, 2, 'ĐĐ', gvcn('cls_22')); set('cls_22', 4, 3, 'TV', gvcn('cls_22'));
set('cls_22', 4, 4, 'HĐTN(CĐ)', gvcn('cls_22')); set('cls_22', 4, 5, 'TA(BN)', 't_tabn_1'); set('cls_22', 4, 6, 'TA(BN)', 't_tabn_1'); set('cls_22', 4, 7, 'TH', 't_th_thai');
set('cls_22', 5, 1, 'Toán', gvcn('cls_22')); set('cls_22', 5, 2, 'TNXH', gvcn('cls_22')); set('cls_22', 5, 3, 'TV', gvcn('cls_22'));
set('cls_22', 5, 4, 'GDTC', 't_gdtc_tien'); set('cls_22', 5, 5, 'TV', gvcn('cls_22')); set('cls_22', 5, 6, 'STEM', 't_stem_1'); set('cls_22', 5, 7, 'CDS', 't_cds_1');
set('cls_22', 6, 1, 'Toán', gvcn('cls_22')); set('cls_22', 6, 2, 'Toán TD', 't_toantuduy_1'); set('cls_22', 6, 3, 'TV', gvcn('cls_22'));
set('cls_22', 6, 4, 'TV', gvcn('cls_22')); set('cls_22', 6, 5, 'TA(T-K)', 't_tatk_ism_1'); set('cls_22', 6, 6, 'TA(T-K)', 't_tatk_ism_1'); // wait, 2.2 already has TATK on T2, let's fix:
// On T2 P5-6 make TA(T-K) for 2.2 and on T6 make TNXH/other.
// Let's refine 2.2:
set('cls_22', 2, 5, 'Toán TD', 't_toantuduy_1');
set('cls_22', 6, 2, 'TNXH', gvcn('cls_22'));
set('cls_22', 3, 7, 'ĐĐ', gvcn('cls_22'));
set('cls_22', 4, 2, 'TNXH', gvcn('cls_22'));

// 2.3 (Tâm TA, Tiến GDTC, Châu ÂN, Thái TH)
set('cls_23', 2, 2, 'TV', gvcn('cls_23')); set('cls_23', 2, 3, 'TV', gvcn('cls_23')); set('cls_23', 2, 4, 'Toán', gvcn('cls_23'));
set('cls_23', 2, 5, 'TA', 't_ta_tam'); set('cls_23', 2, 6, 'TA', 't_ta_tam'); set('cls_23', 2, 7, 'NT(MT)', gvcn('cls_23'));
set('cls_23', 3, 1, 'Toán', gvcn('cls_23')); set('cls_23', 3, 2, 'TNXH', gvcn('cls_23')); set('cls_23', 3, 3, 'TV', gvcn('cls_23'));
set('cls_23', 3, 4, 'GDTC', 't_gdtc_tien'); set('cls_23', 3, 5, 'TA(T-K)', 't_tatk_ism_1'); set('cls_23', 3, 6, 'TA(T-K)', 't_tatk_ism_1'); set('cls_23', 3, 7, 'CDS', 't_cds_1');
set('cls_23', 4, 1, 'Toán', gvcn('cls_23')); set('cls_23', 4, 2, 'ĐĐ', gvcn('cls_23')); set('cls_23', 4, 3, 'TV', gvcn('cls_23'));
set('cls_23', 4, 4, 'HĐTN(CĐ)', gvcn('cls_23')); set('cls_23', 4, 5, 'NT(ÂN)', 't_an_chau'); set('cls_23', 4, 6, 'TV', gvcn('cls_23')); set('cls_23', 4, 7, 'STEM', 't_stem_1');
set('cls_23', 5, 1, 'Toán', gvcn('cls_23')); set('cls_23', 5, 2, 'TNXH', gvcn('cls_23')); set('cls_23', 5, 3, 'TV', gvcn('cls_23'));
set('cls_23', 5, 4, 'TV', gvcn('cls_23')); set('cls_23', 5, 5, 'TA(BN)', 't_tabn_1'); set('cls_23', 5, 6, 'TA(BN)', 't_tabn_1'); set('cls_23', 5, 7, 'TH', 't_th_thai');
set('cls_23', 6, 1, 'Toán', gvcn('cls_23')); set('cls_23', 6, 2, 'Toán TD', 't_toantuduy_1'); set('cls_23', 6, 3, 'GDTC', 't_gdtc_tien');
set('cls_23', 6, 4, 'TV', gvcn('cls_23')); set('cls_23', 6, 5, 'TV', gvcn('cls_23')); set('cls_23', 6, 6, 'TNXH', gvcn('cls_23'));

// 2.4 (Tâm TA, Tiến GDTC, Châu ÂN, Thái TH)
set('cls_24', 2, 2, 'TV', gvcn('cls_24')); set('cls_24', 2, 3, 'TV', gvcn('cls_24')); set('cls_24', 2, 4, 'Toán', gvcn('cls_24'));
set('cls_24', 2, 5, 'TA(T-K)', 't_tatk_ism_2'); set('cls_24', 2, 6, 'TA(T-K)', 't_tatk_ism_2'); set('cls_24', 2, 7, 'ĐĐ', gvcn('cls_24'));
set('cls_24', 3, 1, 'Toán', gvcn('cls_24')); set('cls_24', 3, 2, 'TNXH', gvcn('cls_24')); set('cls_24', 3, 3, 'TA', 't_ta_tam');
set('cls_24', 3, 4, 'TA', 't_ta_tam'); set('cls_24', 3, 5, 'GDTC', 't_gdtc_tien'); set('cls_24', 3, 6, 'TV', gvcn('cls_24')); set('cls_24', 3, 7, 'TV', gvcn('cls_24'));
set('cls_24', 4, 1, 'Toán', gvcn('cls_24')); set('cls_24', 4, 2, 'NT(MT)', gvcn('cls_24')); set('cls_24', 4, 3, 'TV', gvcn('cls_24'));
set('cls_24', 4, 4, 'HĐTN(CĐ)', gvcn('cls_24')); set('cls_24', 4, 5, 'TA(BN)', 't_tabn_2'); set('cls_24', 4, 6, 'TA(BN)', 't_tabn_2'); set('cls_24', 4, 7, 'CDS', 't_cds_1');
set('cls_24', 5, 1, 'Toán', gvcn('cls_24')); set('cls_24', 5, 2, 'TNXH', gvcn('cls_24')); set('cls_24', 5, 3, 'TV', gvcn('cls_24'));
set('cls_24', 5, 4, 'TV', gvcn('cls_24')); set('cls_24', 5, 5, 'GDTC', 't_gdtc_tien'); set('cls_24', 5, 6, 'NT(ÂN)', 't_an_chau'); set('cls_24', 5, 7, 'Toán TD', 't_toantuduy_2');
set('cls_24', 6, 1, 'Toán', gvcn('cls_24')); set('cls_24', 6, 2, 'STEM', 't_stem_2'); set('cls_24', 6, 3, 'TV', gvcn('cls_24'));
set('cls_24', 6, 4, 'TV', gvcn('cls_24')); set('cls_24', 6, 5, 'TNXH', gvcn('cls_24')); set('cls_24', 6, 6, 'TH', 't_th_thai');

// 2.5 (Tâm TA, Tiến GDTC, Châu ÂN, Thái TH)
set('cls_25', 2, 2, 'TV', gvcn('cls_25')); set('cls_25', 2, 3, 'TV', gvcn('cls_25')); set('cls_25', 2, 4, 'Toán', gvcn('cls_25'));
set('cls_25', 2, 5, 'TA(BN)', 't_tabn_2'); set('cls_25', 2, 6, 'TH', 't_th_thai'); set('cls_25', 2, 7, 'TA(BN)', 't_tabn_2');
set('cls_25', 3, 1, 'Toán', gvcn('cls_25')); set('cls_25', 3, 2, 'TNXH', gvcn('cls_25')); set('cls_25', 3, 3, 'TV', gvcn('cls_25'));
set('cls_25', 3, 4, 'TV', gvcn('cls_25')); set('cls_25', 3, 5, 'TA', 't_ta_tam'); set('cls_25', 3, 6, 'GDTC', 't_gdtc_tien'); set('cls_25', 3, 7, 'TA', 't_ta_tam');
// wait, TA together:
set('cls_25', 3, 6, 'TA', 't_ta_tam'); set('cls_25', 3, 7, 'ĐĐ', gvcn('cls_25'));
set('cls_25', 4, 1, 'Toán', gvcn('cls_25')); set('cls_25', 4, 2, 'NT(MT)', gvcn('cls_25')); set('cls_25', 4, 3, 'TV', gvcn('cls_25'));
set('cls_25', 4, 4, 'HĐTN(CĐ)', gvcn('cls_25')); set('cls_25', 4, 5, 'TA(T-K)', 't_tatk_ism_2'); set('cls_25', 4, 6, 'TA(T-K)', 't_tatk_ism_2'); set('cls_25', 4, 7, 'CDS', 't_cds_2');
set('cls_25', 5, 1, 'Toán', gvcn('cls_25')); set('cls_25', 5, 2, 'TNXH', gvcn('cls_25')); set('cls_25', 5, 3, 'TV', gvcn('cls_25'));
set('cls_25', 5, 4, 'TV', gvcn('cls_25')); set('cls_25', 5, 5, 'Toán TD', 't_toantuduy_2'); set('cls_25', 5, 6, 'NT(ÂN)', 't_an_chau'); set('cls_25', 5, 7, 'STEM', 't_stem_2');
set('cls_25', 6, 1, 'Toán', gvcn('cls_25')); set('cls_25', 6, 2, 'TNXH', gvcn('cls_25')); set('cls_25', 6, 3, 'TV', gvcn('cls_25'));
set('cls_25', 6, 4, 'GDTC', 't_gdtc_tien'); set('cls_25', 6, 5, 'TV', gvcn('cls_25')); set('cls_25', 6, 6, 'GDTC', 't_gdtc_tien');

// 2.6 (Tâm TA, GVCN GDTC/ÂN, Thái TH)
set('cls_26', 2, 2, 'TV', gvcn('cls_26')); set('cls_26', 2, 3, 'TV', gvcn('cls_26')); set('cls_26', 2, 4, 'Toán', gvcn('cls_26'));
set('cls_26', 2, 5, 'TA(BN)', 't_tabn_3'); set('cls_26', 2, 6, 'TA(BN)', 't_tabn_3'); set('cls_26', 2, 7, 'NT(MT)', gvcn('cls_26'));
set('cls_26', 3, 1, 'Toán', gvcn('cls_26')); set('cls_26', 3, 2, 'TNXH', gvcn('cls_26')); set('cls_26', 3, 3, 'TV', gvcn('cls_26'));
set('cls_26', 3, 4, 'TV', gvcn('cls_26')); set('cls_26', 3, 5, 'GDTC', gvcn('cls_26')); set('cls_26', 3, 6, 'TH', 't_th_thai'); set('cls_26', 3, 7, 'STEM', 't_stem_3');
set('cls_26', 4, 1, 'Toán', gvcn('cls_26')); set('cls_26', 4, 2, 'ĐĐ', gvcn('cls_26')); set('cls_26', 4, 3, 'TA', 't_ta_tam');
set('cls_26', 4, 4, 'HĐTN(CĐ)', gvcn('cls_26')); set('cls_26', 4, 5, 'TA', 't_ta_tam'); set('cls_26', 4, 6, 'TV', gvcn('cls_26')); set('cls_26', 4, 7, 'TV', gvcn('cls_26'));
set('cls_26', 5, 1, 'Toán', gvcn('cls_26')); set('cls_26', 5, 2, 'TNXH', gvcn('cls_26')); set('cls_26', 5, 3, 'TV', gvcn('cls_26'));
set('cls_26', 5, 4, 'TV', gvcn('cls_26')); set('cls_26', 5, 5, 'TA(T-K)', 't_tatk_ism_2'); set('cls_26', 5, 6, 'TA(T-K)', 't_tatk_ism_2'); set('cls_26', 5, 7, 'CDS', 't_cds_2');
set('cls_26', 6, 1, 'Toán', gvcn('cls_26')); set('cls_26', 6, 2, 'Toán TD', 't_toantuduy_3'); set('cls_26', 6, 3, 'TV', gvcn('cls_26'));
set('cls_26', 6, 4, 'TV', gvcn('cls_26')); set('cls_26', 6, 5, 'NT(ÂN)', gvcn('cls_26')); set('cls_26', 6, 6, 'GDTC', gvcn('cls_26'));

console.log('Grade 1 and 2 done.');
