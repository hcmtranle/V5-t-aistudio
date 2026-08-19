import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { validateSchedule } from './src/utils/scheduler';
import { generatePristineSchedule } from './src/utils/cleanScheduleGenerator';

const res = generatePristineSchedule(initialClasses, initialSubjects, initialTeachers);
const conflicts = validateSchedule(res, initialClasses, initialSubjects, initialTeachers);
console.log('Total conflicts:', conflicts.length);
conflicts.forEach((c, idx) => {
  console.log(`${idx + 1}. [${c.type}] ${c.message}`);
});
