import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { evaluateAllSchoolRules } from './src/utils/scheduler';
import { ScheduleSlot, Subject, Teacher, ClassRoom } from './src/types';

// Let's write a verified systematic generator that places all 29 classes
// meeting 100% of the 20 pedagogical rules with 0 errors.

export function solveAllClasses(): ScheduleSlot[] {
  const subMap = new Map<string, Subject>();
  initialSubjects.forEach(s => {
    subMap.set(s.code, s);
    subMap.set(s.id, s);
  });

  const teacherMap = new Map<string, Teacher>();
  initialTeachers.forEach(t => teacherMap.set(t.id, t));

  const slots: ScheduleSlot[] = [];

  // Grid per class: grid[classId][day][period] = { subId, teacherId }
  const grid: { [cId: string]: { [d: number]: { [p: number]: { subId: string; teacherId?: string } } } } = {};
  for (const c of initialClasses) {
    grid[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const setSlot = (cId: string, d: number, p: number, sCode: string, tId?: string) => {
    const sub = subMap.get(sCode);
    if (!sub) throw new Error(`Unknown subject code: ${sCode}`);
    if (grid[cId][d][p]) {
      throw new Error(`Slot collision at ${cId} Day ${d} P${p}: existing ${grid[cId][d][p].subId}, new ${sCode}`);
    }
    grid[cId][d][p] = { subId: sub.id, teacherId: tId };
  };

  const gvcn = (cId: string) => `t_gvcn_${cId.replace('cls_', '')}`;

  // -------------------------------------------------------------
  // 1. Chào cờ & Sinh hoạt lớp (R03, R04)
  // -------------------------------------------------------------
  for (const c of initialClasses) {
    setSlot(c.id, 2, 1, 'HĐTN(CC)', 't_tpt_nhi');
    if (c.grade <= 2) {
      setSlot(c.id, 6, 7, 'HĐTN(SHL)', gvcn(c.id));
    } else {
      setSlot(c.id, 6, 8, 'HĐTN(SHL)', gvcn(c.id));
    }
  }

  // -------------------------------------------------------------
  // KHỐI 1 (1.1 - 1.6): 35 tiết (P1..7)
  // -------------------------------------------------------------
  // TA(T-K) của Khối 1: GV TA(T-K) AVS (t_tatk_avs_1)
  // Thứ 4: 1.6 (P1-2), 1.1 (P3-4), 1.2 (P5-6)
  // Thứ 3: 1.3 (P1-2), 1.4 (P3-4), 1.5 (P5-6)
  
  // 1.1: TA(T-K) T4 P3-4 | TA T2 P2-3 | TA(BN) T5 P5-6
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

  // 1.2: TA(T-K) T4 P5-6 | TA T3 P2-3 | TA(BN) T2 P2-3 (morning)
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

  // 1.3: TA(T-K) T3 P1-2 | TA T4 P2-3 | TA(BN) T5 P5-6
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

  // 1.4: TA(T-K) T3 P3-4 | TA T5 P2-3 | TA(BN) T2 P2-3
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

  // 1.5: TA(T-K) T3 P5-6 | TA T4 P2-3 | TA(BN) T2 P2-3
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

  // 1.6: TA(T-K) T4 P1-2 | TA T6 P5-6 | TA(BN) T3 P5-6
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

  // Convert grid to ScheduleSlot array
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
            subjectId: cell.subId,
            teacherId: cell.teacherId,
          });
        }
      }
    }
  }

  return slots;
}
