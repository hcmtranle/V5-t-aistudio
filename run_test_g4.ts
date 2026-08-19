import { buildCompleteSchedule } from './test_builder_temp';
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { validateSchedule } from './src/utils/scheduler';

const slots = buildCompleteSchedule(initialClasses, initialSubjects, initialTeachers);
console.log('Slots in Grade 4:', slots.length);

const phuongSlots = slots.filter(s => s.teacherId === 't_ta_phuong');
console.log('Cô Phượng slots:', phuongSlots.length);
phuongSlots.forEach(s => {
  console.log(`Lớp ${s.classId} - Thứ ${s.day} Tiết ${s.period}`);
});

// Check conflicts for Grade 4 classes:
const conflicts = validateSchedule(slots, initialClasses, initialSubjects, initialTeachers);
console.log('Conflicts in Grade 4:', conflicts.length);
if (conflicts.length > 0) {
  console.log('Conflicts:', conflicts);
}
