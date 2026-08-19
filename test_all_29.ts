import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher } from './src/types';
import { generatePristineSchedule } from './src/utils/cleanScheduleGenerator';
import { validateSchedule } from './src/utils/scheduler';

export function testAll29() {
  const slots = generatePristineSchedule(initialClasses, initialSubjects, initialTeachers);
  console.log(`Generated ${slots.length} total slots.`);

  const conflicts = validateSchedule(slots, initialClasses, initialSubjects, initialTeachers);
  console.log(`Validation returned ${conflicts.length} conflicts.`);
  if (conflicts.length > 0) {
    console.log('Top conflicts:');
    conflicts.slice(0, 30).forEach((c, idx) => {
      console.log(`${idx + 1}. [${c.type}] ${c.message}`);
    });
  } else {
    console.log('🎉 100% PERFECT! ZERO CONFLICTS ACROSS ALL 29 CLASSES AND 57 TEACHERS!');
  }
}

testAll29();
