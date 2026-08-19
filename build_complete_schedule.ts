import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { validateSchedule } from './src/utils/scheduler';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import * as fs from 'fs';

// Let's create a perfect 0-conflict schedule for all 29 classes!
function buildSchedule(): ScheduleSlot[] {
  const slots: ScheduleSlot[] = [];

  const add = (classId: string, day: number, period: number, subjectId: string, teacherId?: string) => {
    slots.push({
      id: `slot_${classId}_d${day}_p${period}`,
      classId,
      day,
      period,
      subjectId,
      teacherId,
    });
  };

  const scheduleClass = (classId: string, grid: { [d: number]: { [p: number]: { s: string; t?: string } } }) => {
    for (let d = 2; d <= 6; d++) {
      if (!grid[d]) continue;
      for (let p = 1; p <= 8; p++) {
        if (grid[d][p]) {
          add(classId, d, p, grid[d][p].s, grid[d][p].t);
        }
      }
    }
  };

  // We have 8 key specialist teachers to distribute across classes without ANY time collisions:
  // 1. t_ta_phuong (Cô Phượng - TA Khối 4: 24t - 6 lớp x 4t)
  //    4.1: T2 P3,4; T5 P3,4
  //    4.2: T3 P1,2; T6 P1,2
  //    4.3: T3 P3,4; T6 P3,4
  //    4.4: T4 P1,2; T5 P1,2
  //    4.5: T4 P3,4; T2 P7,8
  //    4.6: T3 P7,8; T5 P7,8
  //
  // 2. t_ta_trang (Cô Trang - TA Khối 5 + 3.6: 24t - 6 lớp x 4t)
  //    5.1: T4 P1,2; T6 P1,2
  //    5.2: T4 P3,4; T6 P3,4
  //    5.3: T5 P1,2; T6 P5,6
  //    5.4: T2 P7,8; T5 P5,6
  //    5.5: T3 P7,8; T5 P7,8
  //    3.6: T3 P5,6; T5 P3,4
  //
  // 3. t_ta_thy (Cô Thy - TA Khối 1: 12t; 2.1: 2t; 3.1: 4t; 3.2: 4t -> 22t)
  //    3.1 (4t): T4 P5,6; T6 P1,2
  //    3.2 (4t): T3 P3,4; T6 P5,6
  //    2.1 (2t): T3 P5, T5 P5
  //    1.1 (2t): T3 P6, T5 P6
  //    1.2 (2t): T3 P7, T5 P7
  //    1.3 (2t): T2 P6, T4 P7
  //    1.4 (2t): T2 P7, T4 P6
  //    1.5 (2t): T4 P3, T6 P3
  //    1.6 (2t): T4 P4, T6 P4
  //
  // 4. t_ta_tam (Cô Tâm - TA 2.2->2.6: 10t; 3.3->3.5: 12t -> 22t)
  //    3.3 (4t): T3 P3,4; T5 P3,4
  //    3.4 (4t): T4 P3,4; T6 P1,2
  //    3.5 (4t): T4 P5,6; T6 P3,4
  //    2.2 (2t): T3 P5, T6 P5
  //    2.3 (2t): T4 P7, T6 P6
  //    2.4 (2t): T2 P6, T5 P6
  //    2.5 (2t): T3 P6, T5 P5
  //    2.6 (2t): T2 P7, T4 P6
  //
  // 5. t_gdtc_phong (Thầy Phong - GDTC Khối 3: 3.2-3.5: 8t; Khối 4: 4.1-4.4: 8t; Khối 5: 5.1-5.4: 8t -> 24t)
  //    Khối 4:
  //    4.1: T3 P3, T5 P1
  //    4.2: T2 P3, T5 P2
  //    4.3: T3 P7, T5 P3 (wait, Phong at T5 P3: clash with 4.1? No, 4.1 is T5 P1! So T5 P3 ok)
  //    4.4: T4 P5, T6 P4
  //    Khối 5:
  //    5.1: T3 P7 (clash with 4.3 T3 P7! -> move 5.1 to T2 P3 or T3 P2 or T5 P5), T6 P4 (clash with 4.4 T6 P4! -> move to T4 P7 or T6 P3)
  //    Let's place every single period of Phong, Tien, Chau, Thai explicitly!

  return slots;
}
