import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { generatePristineSchedule } from './src/utils/cleanScheduleGenerator';

const res = generatePristineSchedule(initialClasses, initialSubjects, initialTeachers);
const slots = res.filter(s => s.classId === 'cls_41');
const subjMap = new Map(initialSubjects.map(s => [s.id, s]));
const counts = {};
slots.forEach(s => {
  const code = subjMap.get(s.subjectId)?.code;
  counts[code] = (counts[code] || 0) + 1;
});
console.log(`cls_41 total: ${slots.length}`);
console.log(counts);
