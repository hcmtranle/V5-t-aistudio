import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import { generateAll29 } from './build_and_validate_all_29';

// Let's create the complete schedule for Grade 3, Grade 4, Grade 5
// Ensuring:
// 1. English: Max 2 periods/day, all 2 periods are consecutive.
// 2. TV: Max 2 periods/day for G3-G5, consecutive.
// 3. Math: Exactly 1 period/day.
// 4. KH / TNXH: Scheduled AFTER TV and Math on the same day.
// 5. Spaced days for GDTC, TNXH, KH, LSĐL: diff >= 2.
// 6. TH and IC3: never on the same day. IC3 is 2 consecutive afternoon periods.
// 7. Afternoon-only: CDS, STEM, KNS, IC3, CLB, Toán TD in P5..8.
// 8. Specialist teachers: zero double-booking for Thầy Tiến, Thầy Phong, Cô Châu, Thầy Thái, Cô Phượng, Cô Trang, Cô Thy, Cô Tâm, Cô Nhí.
