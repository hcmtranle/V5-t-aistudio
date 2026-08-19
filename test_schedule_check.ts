import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { autoGenerateSchedule, validateSchedule } from './src/utils/scheduler';

const slots = autoGenerateSchedule(initialClasses, initialSubjects, initialTeachers);
console.log('Total slots:', slots.length);

const conflicts = validateSchedule(slots, initialClasses, initialSubjects, initialTeachers);
console.log('Conflicts count:', conflicts.length);
if (conflicts.length > 0) {
  console.log('Conflicts:', conflicts.slice(0, 10));
}

// Check teacher hours:
const phuongSlots = slots.filter(s => s.teacherId === 't_ta_phuong');
console.log('Cô Phượng slots:', phuongSlots.length);

const trangSlots = slots.filter(s => s.teacherId === 't_ta_trang');
console.log('Cô Trang slots:', trangSlots.length);

const thySlots = slots.filter(s => s.teacherId === 't_ta_thy');
console.log('Cô Thy slots:', thySlots.length);

const tamSlots = slots.filter(s => s.teacherId === 't_ta_tam');
console.log('Cô Tâm slots:', tamSlots.length);
