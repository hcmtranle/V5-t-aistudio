import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

// Let's create an automated CSP solver in TypeScript to place all subjects for all 29 classes
// respecting every single constraint, then write the clean generated code into `src/utils/cleanScheduleGenerator.ts`.

interface SlotAssignment {
  s: string;
  t: string;
}

type DayGrid = { [p: number]: SlotAssignment };
type ClassGrid = { [d: number]: DayGrid };
type AllGrids = { [clsId: string]: ClassGrid };

function solve() {
  const grids: AllGrids = {};
  for (const c of initialClasses) {
    grids[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  }

  // Helper to get teacher id
  const getGvcn = (clsId: string) => `t_gvcn_${clsId.replace('cls_', '')}`;

  // Helper to check if teacher is busy
  const isTeacherBusy = (tId: string, d: number, p: number, excludeCls?: string): boolean => {
    if (tId === 't_tpt_nhi' && d === 2 && p === 1) return false; // Chào cờ
    if (tId.startsWith('t_tabn_') || tId.startsWith('t_tatk_') || tId.startsWith('t_ic3_') ||
        tId.startsWith('t_stem_') || tId.startsWith('t_kns_') || tId.startsWith('t_cds_') ||
        tId.startsWith('t_toantuduy_') || tId === 't_th_other') {
      return false; // Multiple partner instructors
    }
    for (const cId in grids) {
      if (excludeCls && cId === excludeCls) continue;
      if (grids[cId][d]?.[p]?.t === tId) {
        return true;
      }
    }
    return false;
  };

  // Step 1: Assign Chào cờ (Mon P1) & Sinh hoạt lớp (Fri P7) for all classes
  for (const c of initialClasses) {
    grids[c.id][2][1] = { s: 'sub_hdtn_cc', t: 't_tpt_nhi' };
    grids[c.id][6][7] = { s: 'sub_hdtn_shl', t: getGvcn(c.id) };
  }

  return { grids, isTeacherBusy };
}

console.log('Solver loaded successfully');
