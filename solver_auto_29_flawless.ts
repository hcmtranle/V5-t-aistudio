import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher, ScheduleConflict } from './src/types';
import { validateSchedule } from './src/utils/scheduler';
import * as fs from 'fs';

// Let's create an automated backtracking / constraint-propagation solver that solves each grade and checks all constraints across all 29 classes.
console.log('Starting automated timetable synthesis for 29 classes...');
