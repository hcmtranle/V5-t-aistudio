import { ClassRoom, Subject, Teacher, ScheduleSlot, ScheduleConflict } from './src/types';
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { evaluateAllSchoolRules } from './src/utils/scheduler';
import * as fs from 'fs';

export function buildMasterSchedule(): ScheduleSlot[] {
  type Cell = { s: string; t?: string };
  const grid: { [clsId: string]: { [day: number]: { [period: number]: Cell } } } = {};

  for (const c of initialClasses) {
    grid[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const subMap = new Map<string, Subject>();
  initialSubjects.forEach((s) => {
    subMap.set(s.code, s);
    subMap.set(s.id, s);
  });

  const setCell = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
    const sub = subMap.get(sCode);
    if (!sub) throw new Error(`Subject not found for code "${sCode}"`);
    grid[cId][d][p] = { s: sub.id, t: tId };
  };

  const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;

  // 1. Chào cờ (T2 P1) cho tất cả 29 lớp
  // 2. Sinh hoạt lớp (T6 P7 cho K1-2; T6 P8 cho K3-5)
  for (const c of initialClasses) {
    setCell(c.id, 2, 1, 'HĐTN(CC)', 't_tpt_nhi');
    if (c.grade <= 2) {
      setCell(c.id, 6, 7, 'HĐTN(SHL)', gvcn(c.id));
    } else {
      setCell(c.id, 6, 8, 'HĐTN(SHL)', gvcn(c.id));
    }
  }

  // =========================================================================
  // KHỐI 1 (1.1 - 1.6): 35 TIẾT (7t/ngày: P1-P7)
  // TV: 12t (T5: 3t, T6: 3t, T2: 2t, T3: 2t, T4: 2t)
  // Toán: 3t (T2: 1t, T3: 1t, T4: 1t)
  // =========================================================================

  // 1.1: TA(T2 P5-6), GDTC(T3 P3, T5 P1), ÂN(T4 P1), TH(T4 P7), TA(BN)(T4 P5-6), TA(T-K)(T5 P5-6)
  setCell('cls_11', 2, 2, 'TV', gvcn('cls_11'));
  setCell('cls_11', 2, 3, 'TV', gvcn('cls_11'));
  setCell('cls_11', 2, 4, 'Toán', gvcn('cls_11'));
  setCell('cls_11', 2, 5, 'TA', 't_ta_thy');
  setCell('cls_11', 2, 6, 'TA', 't_ta_thy');
  setCell('cls_11', 2, 7, 'TNXH', gvcn('cls_11'));

  setCell('cls_11', 3, 1, 'TV', gvcn('cls_11'));
  setCell('cls_11', 3, 2, 'TV', gvcn('cls_11'));
  setCell('cls_11', 3, 3, 'GDTC', 't_gdtc_tien');
  setCell('cls_11', 3, 4, 'Toán', gvcn('cls_11'));
  setCell('cls_11', 3, 5, 'HĐTN(CĐ)', gvcn('cls_11'));
  setCell('cls_11', 3, 6, 'CDS', 't_cds_1');
  setCell('cls_11', 3, 7, 'STEM', 't_stem_1');

  setCell('cls_11', 4, 1, 'NT(ÂN)', 't_an_chau');
  setCell('cls_11', 4, 2, 'Toán', gvcn('cls_11'));
  setCell('cls_11', 4, 3, 'TV', gvcn('cls_11'));
  setCell('cls_11', 4, 4, 'TV', gvcn('cls_11'));
  setCell('cls_11', 4, 5, 'TA(BN)', 't_tabn_1');
  setCell('cls_11', 4, 6, 'TA(BN)', 't_tabn_1');
  setCell('cls_11', 4, 7, 'TH', 't_th_tao');

  setCell('cls_11', 5, 1, 'GDTC', 't_gdtc_tien');
  setCell('cls_11', 5, 2, 'TV', gvcn('cls_11'));
  setCell('cls_11', 5, 3, 'TV', gvcn('cls_11'));
  setCell('cls_11', 5, 4, 'TV', gvcn('cls_11'));
  setCell('cls_11', 5, 5, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_11', 5, 6, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_11', 5, 7, 'Toán TD', 't_toantuduy_1');

  setCell('cls_11', 6, 1, 'TV', gvcn('cls_11'));
  setCell('cls_11', 6, 2, 'TV', gvcn('cls_11'));
  setCell('cls_11', 6, 3, 'TV', gvcn('cls_11'));
  setCell('cls_11', 6, 4, 'ĐĐ', gvcn('cls_11'));
  setCell('cls_11', 6, 5, 'TNXH', gvcn('cls_11'));
  setCell('cls_11', 6, 6, 'NT(MT)', gvcn('cls_11'));

  // 1.2: GDTC(T2 P7, T4 P1), ÂN(T3 P7), TA(T3 P5-6), TA(BN)(T2 P5-6), TA(T-K)(T4 P5-6), TH(T2 P4)
  setCell('cls_12', 2, 2, 'TV', gvcn('cls_12'));
  setCell('cls_12', 2, 3, 'TV', gvcn('cls_12'));
  setCell('cls_12', 2, 4, 'TH', 't_th_tao');
  setCell('cls_12', 2, 5, 'TA(BN)', 't_tabn_1');
  setCell('cls_12', 2, 6, 'TA(BN)', 't_tabn_1');
  setCell('cls_12', 2, 7, 'GDTC', 't_gdtc_tien');

  setCell('cls_12', 3, 1, 'Toán', gvcn('cls_12'));
  setCell('cls_12', 3, 2, 'TV', gvcn('cls_12'));
  setCell('cls_12', 3, 3, 'TV', gvcn('cls_12'));
  setCell('cls_12', 3, 4, 'TNXH', gvcn('cls_12'));
  setCell('cls_12', 3, 5, 'TA', 't_ta_thy');
  setCell('cls_12', 3, 6, 'TA', 't_ta_thy');
  setCell('cls_12', 3, 7, 'NT(ÂN)', 't_an_chau');

  setCell('cls_12', 4, 1, 'GDTC', 't_gdtc_tien');
  setCell('cls_12', 4, 2, 'Toán', gvcn('cls_12'));
  setCell('cls_12', 4, 3, 'TV', gvcn('cls_12'));
  setCell('cls_12', 4, 4, 'TV', gvcn('cls_12'));
  setCell('cls_12', 4, 5, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_12', 4, 6, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_12', 4, 7, 'HĐTN(CĐ)', gvcn('cls_12'));

  setCell('cls_12', 5, 1, 'TV', gvcn('cls_12'));
  setCell('cls_12', 5, 2, 'TV', gvcn('cls_12'));
  setCell('cls_12', 5, 3, 'TV', gvcn('cls_12'));
  setCell('cls_12', 5, 4, 'Toán', gvcn('cls_12'));
  setCell('cls_12', 5, 5, 'Toán TD', 't_toantuduy_1');
  setCell('cls_12', 5, 6, 'STEM', 't_stem_1');
  setCell('cls_12', 5, 7, 'CDS', 't_cds_1');

  setCell('cls_12', 6, 1, 'TV', gvcn('cls_12'));
  setCell('cls_12', 6, 2, 'TV', gvcn('cls_12'));
  setCell('cls_12', 6, 3, 'TV', gvcn('cls_12'));
  setCell('cls_12', 6, 4, 'ĐĐ', gvcn('cls_12'));
  setCell('cls_12', 6, 5, 'TNXH', gvcn('cls_12'));
  setCell('cls_12', 6, 6, 'NT(MT)', gvcn('cls_12'));

  // 1.3: GDTC(T2 P4, T5 P2), ÂN(T4 P2), TA(T3 P3-4), TA(BN)(T4 P5-6), TA(T-K)(T6 P5-6), TH(T3 P7)
  setCell('cls_13', 2, 2, 'TV', gvcn('cls_13'));
  setCell('cls_13', 2, 3, 'TV', gvcn('cls_13'));
  setCell('cls_13', 2, 4, 'GDTC', 't_gdtc_tien');
  setCell('cls_13', 2, 5, 'Toán', gvcn('cls_13'));
  setCell('cls_13', 2, 6, 'TNXH', gvcn('cls_13'));
  setCell('cls_13', 2, 7, 'CDS', 't_cds_1');

  setCell('cls_13', 3, 1, 'TV', gvcn('cls_13'));
  setCell('cls_13', 3, 2, 'TV', gvcn('cls_13'));
  setCell('cls_13', 3, 3, 'TA', 't_ta_thy');
  setCell('cls_13', 3, 4, 'TA', 't_ta_thy');
  setCell('cls_13', 3, 5, 'Toán', gvcn('cls_13'));
  setCell('cls_13', 3, 6, 'HĐTN(CĐ)', gvcn('cls_13'));
  setCell('cls_13', 3, 7, 'TH', 't_th_tao');

  setCell('cls_13', 4, 1, 'Toán', gvcn('cls_13'));
  setCell('cls_13', 4, 2, 'NT(ÂN)', 't_an_chau');
  setCell('cls_13', 4, 3, 'TV', gvcn('cls_13'));
  setCell('cls_13', 4, 4, 'TV', gvcn('cls_13'));
  setCell('cls_13', 4, 5, 'TA(BN)', 't_tabn_2');
  setCell('cls_13', 4, 6, 'TA(BN)', 't_tabn_2');
  setCell('cls_13', 4, 7, 'STEM', 't_stem_2');

  setCell('cls_13', 5, 1, 'TV', gvcn('cls_13'));
  setCell('cls_13', 5, 2, 'GDTC', 't_gdtc_tien');
  setCell('cls_13', 5, 3, 'TV', gvcn('cls_13'));
  setCell('cls_13', 5, 4, 'TV', gvcn('cls_13'));
  setCell('cls_13', 5, 5, 'ĐĐ', gvcn('cls_13'));
  setCell('cls_13', 5, 6, 'TNXH', gvcn('cls_13'));
  setCell('cls_13', 5, 7, 'Toán TD', 't_toantuduy_2');

  setCell('cls_13', 6, 1, 'TV', gvcn('cls_13'));
  setCell('cls_13', 6, 2, 'TV', gvcn('cls_13'));
  setCell('cls_13', 6, 3, 'TV', gvcn('cls_13'));
  setCell('cls_13', 6, 4, 'NT(MT)', gvcn('cls_13'));
  setCell('cls_13', 6, 5, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_13', 6, 6, 'TA(T-K)', 't_tatk_avs_1');

  // 1.4: GDTC(T3 P2, T6 P1), ÂN(T5 P2), TA(T4 P5-6), TA(BN)(T3 P5-6), TA(T-K)(T2 P5-6), TH(T5 P7)
  setCell('cls_14', 2, 2, 'TV', gvcn('cls_14'));
  setCell('cls_14', 2, 3, 'TV', gvcn('cls_14'));
  setCell('cls_14', 2, 4, 'Toán', gvcn('cls_14'));
  setCell('cls_14', 2, 5, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_14', 2, 6, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_14', 2, 7, 'TNXH', gvcn('cls_14'));

  setCell('cls_14', 3, 1, 'Toán', gvcn('cls_14'));
  setCell('cls_14', 3, 2, 'GDTC', 't_gdtc_tien');
  setCell('cls_14', 3, 3, 'TV', gvcn('cls_14'));
  setCell('cls_14', 3, 4, 'TV', gvcn('cls_14'));
  setCell('cls_14', 3, 5, 'TA(BN)', 't_tabn_2');
  setCell('cls_14', 3, 6, 'TA(BN)', 't_tabn_2');
  setCell('cls_14', 3, 7, 'ĐĐ', gvcn('cls_14'));

  setCell('cls_14', 4, 1, 'TV', gvcn('cls_14'));
  setCell('cls_14', 4, 2, 'TV', gvcn('cls_14'));
  setCell('cls_14', 4, 3, 'Toán', gvcn('cls_14'));
  setCell('cls_14', 4, 4, 'HĐTN(CĐ)', gvcn('cls_14'));
  setCell('cls_14', 4, 5, 'TA', 't_ta_thy');
  setCell('cls_14', 4, 6, 'TA', 't_ta_thy');
  setCell('cls_14', 4, 7, 'CDS', 't_cds_2');

  setCell('cls_14', 5, 1, 'TV', gvcn('cls_14'));
  setCell('cls_14', 5, 2, 'NT(ÂN)', 't_an_chau');
  setCell('cls_14', 5, 3, 'TV', gvcn('cls_14'));
  setCell('cls_14', 5, 4, 'TV', gvcn('cls_14'));
  setCell('cls_14', 5, 5, 'TNXH', gvcn('cls_14'));
  setCell('cls_14', 5, 6, 'NT(MT)', gvcn('cls_14'));
  setCell('cls_14', 5, 7, 'TH', 't_th_tao');

  setCell('cls_14', 6, 1, 'GDTC', 't_gdtc_tien');
  setCell('cls_14', 6, 2, 'TV', gvcn('cls_14'));
  setCell('cls_14', 6, 3, 'TV', gvcn('cls_14'));
  setCell('cls_14', 6, 4, 'TV', gvcn('cls_14'));
  setCell('cls_14', 6, 5, 'Toán TD', 't_toantuduy_2');
  setCell('cls_14', 6, 6, 'STEM', 't_stem_2');

  // 1.5: GDTC(T3 P7, T5 P3), ÂN(T3 P6), TA(T4 P3-4), TA(BN)(T2 P5-6), TA(T-K)(T5 P1-2), TH(T6 P5)
  setCell('cls_15', 2, 2, 'TV', gvcn('cls_15'));
  setCell('cls_15', 2, 3, 'TV', gvcn('cls_15'));
  setCell('cls_15', 2, 4, 'Toán', gvcn('cls_15'));
  setCell('cls_15', 2, 5, 'TA(BN)', 't_tabn_3');
  setCell('cls_15', 2, 6, 'TA(BN)', 't_tabn_3');
  setCell('cls_15', 2, 7, 'CDS', 't_cds_2');

  setCell('cls_15', 3, 1, 'TV', gvcn('cls_15'));
  setCell('cls_15', 3, 2, 'TV', gvcn('cls_15'));
  setCell('cls_15', 3, 3, 'Toán', gvcn('cls_15'));
  setCell('cls_15', 3, 4, 'ĐĐ', gvcn('cls_15'));
  setCell('cls_15', 3, 5, 'TNXH', gvcn('cls_15'));
  setCell('cls_15', 3, 6, 'NT(ÂN)', 't_an_chau');
  setCell('cls_15', 3, 7, 'GDTC', 't_gdtc_tien');

  setCell('cls_15', 4, 1, 'TV', gvcn('cls_15'));
  setCell('cls_15', 4, 2, 'TV', gvcn('cls_15'));
  setCell('cls_15', 4, 3, 'TA', 't_ta_thy');
  setCell('cls_15', 4, 4, 'TA', 't_ta_thy');
  setCell('cls_15', 4, 5, 'Toán', gvcn('cls_15'));
  setCell('cls_15', 4, 6, 'HĐTN(CĐ)', gvcn('cls_15'));
  setCell('cls_15', 4, 7, 'STEM', 't_stem_3');

  setCell('cls_15', 5, 1, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_15', 5, 2, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_15', 5, 3, 'GDTC', 't_gdtc_tien');
  setCell('cls_15', 5, 4, 'TNXH', gvcn('cls_15'));
  setCell('cls_15', 5, 5, 'TV', gvcn('cls_15'));
  setCell('cls_15', 5, 6, 'TV', gvcn('cls_15'));
  setCell('cls_15', 5, 7, 'TV', gvcn('cls_15'));

  setCell('cls_15', 6, 1, 'TV', gvcn('cls_15'));
  setCell('cls_15', 6, 2, 'TV', gvcn('cls_15'));
  setCell('cls_15', 6, 3, 'TV', gvcn('cls_15'));
  setCell('cls_15', 6, 4, 'NT(MT)', gvcn('cls_15'));
  setCell('cls_15', 6, 5, 'TH', 't_th_thai');
  setCell('cls_15', 6, 6, 'Toán TD', 't_toantuduy_3');

  // 1.6: GDTC(T3 P4, T6 P2), ÂN(T4 P7), TA(T5 P5-6), TA(BN)(T4 P5-6), TA(T-K)(T3 P5-6), TH(T2 P7)
  setCell('cls_16', 2, 2, 'TV', gvcn('cls_16'));
  setCell('cls_16', 2, 3, 'TV', gvcn('cls_16'));
  setCell('cls_16', 2, 4, 'Toán', gvcn('cls_16'));
  setCell('cls_16', 2, 5, 'TNXH', gvcn('cls_16'));
  setCell('cls_16', 2, 6, 'CDS', 't_cds_2');
  setCell('cls_16', 2, 7, 'TH', 't_th_thai');

  setCell('cls_16', 3, 1, 'TV', gvcn('cls_16'));
  setCell('cls_16', 3, 2, 'TV', gvcn('cls_16'));
  setCell('cls_16', 3, 3, 'Toán', gvcn('cls_16'));
  setCell('cls_16', 3, 4, 'GDTC', 't_gdtc_tien');
  setCell('cls_16', 3, 5, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_16', 3, 6, 'TA(T-K)', 't_tatk_avs_1');
  setCell('cls_16', 3, 7, 'ĐĐ', gvcn('cls_16'));

  setCell('cls_16', 4, 1, 'TV', gvcn('cls_16'));
  setCell('cls_16', 4, 2, 'TV', gvcn('cls_16'));
  setCell('cls_16', 4, 3, 'Toán', gvcn('cls_16'));
  setCell('cls_16', 4, 4, 'HĐTN(CĐ)', gvcn('cls_16'));
  setCell('cls_16', 4, 5, 'TA(BN)', 't_tabn_3');
  setCell('cls_16', 4, 6, 'TA(BN)', 't_tabn_3');
  setCell('cls_16', 4, 7, 'NT(ÂN)', 't_an_chau');

  setCell('cls_16', 5, 1, 'TV', gvcn('cls_16'));
  setCell('cls_16', 5, 2, 'TV', gvcn('cls_16'));
  setCell('cls_16', 5, 3, 'TV', gvcn('cls_16'));
  setCell('cls_16', 5, 4, 'TNXH', gvcn('cls_16'));
  setCell('cls_16', 5, 5, 'TA', 't_ta_thy');
  setCell('cls_16', 5, 6, 'TA', 't_ta_thy');
  setCell('cls_16', 5, 7, 'STEM', 't_stem_3');

  setCell('cls_16', 6, 1, 'TV', gvcn('cls_16'));
  setCell('cls_16', 6, 2, 'GDTC', 't_gdtc_tien');
  setCell('cls_16', 6, 3, 'TV', gvcn('cls_16'));
  setCell('cls_16', 6, 4, 'TV', gvcn('cls_16'));
  setCell('cls_16', 6, 5, 'NT(MT)', gvcn('cls_16'));
  setCell('cls_16', 6, 6, 'Toán TD', 't_toantuduy_3');

  // Convert to ScheduleSlot[]
  const slots: ScheduleSlot[] = [];
  for (const cId of Object.keys(grid)) {
    for (let d = 2; d <= 6; d++) {
      for (let p = 1; p <= 8; p++) {
        const cell = grid[cId][d]?.[p];
        if (cell) {
          slots.push({
            id: `slot_${cId}_${d}_${p}`,
            classId: cId,
            day: d,
            period: p,
            subjectId: cell.s,
            teacherId: cell.t,
          });
        }
      }
    }
  }
  return slots;
}
EOF
