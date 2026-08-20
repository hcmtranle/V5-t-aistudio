import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { generatePristineSchedule } from './src/utils/cleanScheduleGenerator';

const res = generatePristineSchedule(initialClasses, initialSubjects, initialTeachers);
const slots35 = res.filter(s => s.classId === 'cls_35');
console.log(`Lớp 3.5 total slots: ${slots35.length}`);
import { initialSubjects } from './src/data/initialData';
const subjMap = new Map(initialSubjects.map(s => [s.id, s]));
const counts = {};
slots35.forEach(s => {
  const code = subjMap.get(s.subjectId)?.code;
  counts[code] = (counts[code] || 0) + 1;
});
console.log(counts);
