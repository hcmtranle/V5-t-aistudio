import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

interface SlotAssignment {
  s: string;
  t: string;
}

type ClassSchedule = { [d: number]: { [p: number]: SlotAssignment } };
type AllSchedules = { [clsId: string]: ClassSchedule };

function generateAll29(): AllSchedules {
  const sched: AllSchedules = {};

  for (const c of initialClasses) {
    sched[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  const getGvcn = (clsId: string) => `t_gvcn_${clsId.replace('cls_', '')}`;

  const isTeacherBusy = (tId: string, d: number, p: number, excludeCls?: string): boolean => {
    if (tId === 't_tpt_nhi' && d === 2 && p === 1) return false;
    if (tId.startsWith('t_tabn_') || tId.startsWith('t_tatk_') || tId.startsWith('t_ic3_') ||
        tId.startsWith('t_stem_') || tId.startsWith('t_kns_') || tId.startsWith('t_cds_') ||
        tId.startsWith('t_toantuduy_') || tId === 't_th_other') {
      return false;
    }
    for (const cId in sched) {
      if (excludeCls && cId === excludeCls) continue;
      if (sched[cId][d]?.[p]?.t === tId) return true;
    }
    return false;
  };

  const isSlotFree = (cId: string, d: number, p: number): boolean => {
    return !sched[cId][d]?.[p];
  };

  const setSlot = (cId: string, d: number, p: number, s: string, t: string) => {
    sched[cId][d][p] = { s, t };
  };

  // Step 1: Fixed slots (Mon P1 Chào cờ & Fri P7 SHL)
  for (const c of initialClasses) {
    setSlot(c.id, 2, 1, 'sub_hdtn_cc', 't_tpt_nhi');
    setSlot(c.id, 6, 7, 'sub_hdtn_shl', getGvcn(c.id));
  }

  // =========================================================================
  // GRADE 4 (4.1 -> 4.6): 39 periods
  // TA: Cô Phượng (t_ta_phuong) - 24 periods
  // 6 classes x 4 periods = 24 periods (12 pairs of 2 consecutive periods)
  // Let's schedule Cô Phượng slots:
  // 4.1: T2 P3,4 ; T5 P3,4
  // 4.2: T3 P1,2 ; T6 P1,2
  // 4.3: T3 P3,4 ; T6 P3,4
  // 4.4: T4 P1,2 ; T5 P1,2
  // 4.5: T2 P7,8 ; T4 P3,4
  // 4.6: T3 P7,8 ; T5 P7,8
  // All pairs strictly non-overlapping for Cô Phượng!
  // =========================================================================
  setSlot('cls_41', 2, 3, 'sub_ta', 't_ta_phuong'); setSlot('cls_41', 2, 4, 'sub_ta', 't_ta_phuong');
  setSlot('cls_41', 5, 3, 'sub_ta', 't_ta_phuong'); setSlot('cls_41', 5, 4, 'sub_ta', 't_ta_phuong');

  setSlot('cls_42', 3, 1, 'sub_ta', 't_ta_phuong'); setSlot('cls_42', 3, 2, 'sub_ta', 't_ta_phuong');
  setSlot('cls_42', 6, 1, 'sub_ta', 't_ta_phuong'); setSlot('cls_42', 6, 2, 'sub_ta', 't_ta_phuong');

  setSlot('cls_43', 3, 3, 'sub_ta', 't_ta_phuong'); setSlot('cls_43', 3, 4, 'sub_ta', 't_ta_phuong');
  setSlot('cls_43', 6, 3, 'sub_ta', 't_ta_phuong'); setSlot('cls_43', 6, 4, 'sub_ta', 't_ta_phuong');

  setSlot('cls_44', 4, 1, 'sub_ta', 't_ta_phuong'); setSlot('cls_44', 4, 2, 'sub_ta', 't_ta_phuong');
  setSlot('cls_44', 5, 1, 'sub_ta', 't_ta_phuong'); setSlot('cls_44', 5, 2, 'sub_ta', 't_ta_phuong');

  setSlot('cls_45', 2, 7, 'sub_ta', 't_ta_phuong'); setSlot('cls_45', 2, 8, 'sub_ta', 't_ta_phuong');
  setSlot('cls_45', 4, 3, 'sub_ta', 't_ta_phuong'); setSlot('cls_45', 4, 4, 'sub_ta', 't_ta_phuong');

  setSlot('cls_46', 3, 7, 'sub_ta', 't_ta_phuong'); setSlot('cls_46', 3, 8, 'sub_ta', 't_ta_phuong');
  setSlot('cls_46', 5, 7, 'sub_ta', 't_ta_phuong'); setSlot('cls_46', 5, 8, 'sub_ta', 't_ta_phuong');

  // =========================================================================
  // GRADE 5 (5.1 -> 5.5) + CLASS 3.6: 24 periods
  // TA: Cô Trang (t_ta_trang)
  // 5.1: T4 P1,2 ; T6 P1,2
  // 5.2: T4 P3,4 ; T6 P3,4
  // 5.3: T5 P1,2 ; T6 P5,6
  // 5.4: T2 P5,6 ; T5 P3,4
  // 5.5: T2 P7,8 ; T3 P7,8
  // 3.6: T3 P5,6 ; T5 P7,8
  // All pairs strictly non-overlapping for Cô Trang!
  // =========================================================================
  setSlot('cls_51', 4, 1, 'sub_ta', 't_ta_trang'); setSlot('cls_51', 4, 2, 'sub_ta', 't_ta_trang');
  setSlot('cls_51', 6, 1, 'sub_ta', 't_ta_trang'); setSlot('cls_51', 6, 2, 'sub_ta', 't_ta_trang');

  setSlot('cls_52', 4, 3, 'sub_ta', 't_ta_trang'); setSlot('cls_52', 4, 4, 'sub_ta', 't_ta_trang');
  setSlot('cls_52', 6, 3, 'sub_ta', 't_ta_trang'); setSlot('cls_52', 6, 4, 'sub_ta', 't_ta_trang');

  setSlot('cls_53', 5, 1, 'sub_ta', 't_ta_trang'); setSlot('cls_53', 5, 2, 'sub_ta', 't_ta_trang');
  setSlot('cls_53', 6, 5, 'sub_ta', 't_ta_trang'); setSlot('cls_53', 6, 6, 'sub_ta', 't_ta_trang');

  setSlot('cls_54', 2, 5, 'sub_ta', 't_ta_trang'); setSlot('cls_54', 2, 6, 'sub_ta', 't_ta_trang');
  setSlot('cls_54', 5, 3, 'sub_ta', 't_ta_trang'); setSlot('cls_54', 5, 4, 'sub_ta', 't_ta_trang');

  setSlot('cls_55', 2, 7, 'sub_ta', 't_ta_trang'); setSlot('cls_55', 2, 8, 'sub_ta', 't_ta_trang');
  setSlot('cls_55', 3, 7, 'sub_ta', 't_ta_trang'); setSlot('cls_55', 3, 8, 'sub_ta', 't_ta_trang');

  setSlot('cls_36', 3, 5, 'sub_ta', 't_ta_trang'); setSlot('cls_36', 3, 6, 'sub_ta', 't_ta_trang');
  setSlot('cls_36', 5, 7, 'sub_ta', 't_ta_trang'); setSlot('cls_36', 5, 8, 'sub_ta', 't_ta_trang');

  // =========================================================================
  // GRADE 1 (1.1 -> 1.6) + CLASS 2.1 + CLASS 3.1, 3.2: 22 periods
  // TA: Cô Thy (t_ta_thy)
  // 1.1: T2 P5,6
  // 1.2: T3 P5,6
  // 1.3: T3 P3,4
  // 1.4: T4 P5,6
  // 1.5: T4 P3,4
  // 1.6: T5 P5,6
  // 2.1: T4 P1,2
  // 3.1: T2 P3,4 ; T5 P1,2
  // 3.2: T3 P1,2 ; T5 P3,4
  // All pairs strictly non-overlapping for Cô Thy!
  // =========================================================================
  setSlot('cls_11', 2, 5, 'sub_ta', 't_ta_thy'); setSlot('cls_11', 2, 6, 'sub_ta', 't_ta_thy');
  setSlot('cls_12', 3, 5, 'sub_ta', 't_ta_thy'); setSlot('cls_12', 3, 6, 'sub_ta', 't_ta_thy');
  setSlot('cls_13', 3, 3, 'sub_ta', 't_ta_thy'); setSlot('cls_13', 3, 4, 'sub_ta', 't_ta_thy');
  setSlot('cls_14', 4, 5, 'sub_ta', 't_ta_thy'); setSlot('cls_14', 4, 6, 'sub_ta', 't_ta_thy');
  setSlot('cls_15', 4, 3, 'sub_ta', 't_ta_thy'); setSlot('cls_15', 4, 4, 'sub_ta', 't_ta_thy');
  setSlot('cls_16', 5, 5, 'sub_ta', 't_ta_thy'); setSlot('cls_16', 5, 6, 'sub_ta', 't_ta_thy');

  setSlot('cls_21', 4, 1, 'sub_ta', 't_ta_thy'); setSlot('cls_21', 4, 2, 'sub_ta', 't_ta_thy');

  setSlot('cls_31', 2, 3, 'sub_ta', 't_ta_thy'); setSlot('cls_31', 2, 4, 'sub_ta', 't_ta_thy');
  setSlot('cls_31', 5, 1, 'sub_ta', 't_ta_thy'); setSlot('cls_31', 5, 2, 'sub_ta', 't_ta_thy');

  setSlot('cls_32', 3, 1, 'sub_ta', 't_ta_thy'); setSlot('cls_32', 3, 2, 'sub_ta', 't_ta_thy');
  setSlot('cls_32', 5, 3, 'sub_ta', 't_ta_thy'); setSlot('cls_32', 5, 4, 'sub_ta', 't_ta_thy');

  // =========================================================================
  // CLASS 2.2 -> 2.6 + CLASS 3.3 -> 3.5: 22 periods
  // TA: Cô Tâm (t_ta_tam)
  // 2.2: T2 P5,6
  // 2.3: T4 P3,4
  // 2.4: T4 P5,6
  // 2.5: T6 P1,2
  // 2.6: T6 P3,4
  // 3.3: T2 P3,4 ; T4 P1,2
  // 3.4: T3 P1,2 ; T5 P1,2
  // 3.5: T3 P3,4 ; T5 P3,4
  // All pairs strictly non-overlapping for Cô Tâm!
  // =========================================================================
  setSlot('cls_22', 2, 5, 'sub_ta', 't_ta_tam'); setSlot('cls_22', 2, 6, 'sub_ta', 't_ta_tam');
  setSlot('cls_23', 4, 3, 'sub_ta', 't_ta_tam'); setSlot('cls_23', 4, 4, 'sub_ta', 't_ta_tam');
  setSlot('cls_24', 4, 5, 'sub_ta', 't_ta_tam'); setSlot('cls_24', 4, 6, 'sub_ta', 't_ta_tam');
  setSlot('cls_25', 6, 1, 'sub_ta', 't_ta_tam'); setSlot('cls_25', 6, 2, 'sub_ta', 't_ta_tam');
  setSlot('cls_26', 6, 3, 'sub_ta', 't_ta_tam'); setSlot('cls_26', 6, 4, 'sub_ta', 't_ta_tam');

  setSlot('cls_33', 2, 3, 'sub_ta', 't_ta_tam'); setSlot('cls_33', 2, 4, 'sub_ta', 't_ta_tam');
  setSlot('cls_33', 4, 1, 'sub_ta', 't_ta_tam'); setSlot('cls_33', 4, 2, 'sub_ta', 't_ta_tam');

  setSlot('cls_34', 3, 1, 'sub_ta', 't_ta_tam'); setSlot('cls_34', 3, 2, 'sub_ta', 't_ta_tam');
  setSlot('cls_34', 5, 1, 'sub_ta', 't_ta_tam'); setSlot('cls_34', 5, 2, 'sub_ta', 't_ta_tam');

  setSlot('cls_35', 3, 3, 'sub_ta', 't_ta_tam'); setSlot('cls_35', 3, 4, 'sub_ta', 't_ta_tam');
  setSlot('cls_35', 5, 3, 'sub_ta', 't_ta_tam'); setSlot('cls_35', 5, 4, 'sub_ta', 't_ta_tam');

  return sched;
}

const s = generateAll29();
console.log('Specialist TA assigned successfully!');
