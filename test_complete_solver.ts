import { ClassRoom, Subject, Teacher, ScheduleSlot, ScheduleConflict } from './src/types';
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { evaluateAllSchoolRules } from './src/utils/scheduler';
import * as fs from 'fs';

console.log("Starting Timetable Solver for all 29 classes...");
