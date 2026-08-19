import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { validateSchedule } from './src/utils/scheduler';
import { ScheduleSlot } from './src/types';

// Let's test a complete solver script to generate cleanScheduleGenerator.ts with 0 conflicts.
console.log('Building clean matrix...');
