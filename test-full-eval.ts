import { generatePristineSchedule } from './src/utils/cleanScheduleGenerator';
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { evaluateAllSchoolRules } from './src/utils/scheduler';

const slots = generatePristineSchedule();
const evalResult = evaluateAllSchoolRules(slots, initialClasses, initialSubjects, initialTeachers);

console.log('Total Errors:', evalResult.errors.length);
console.log('Total Warnings:', evalResult.warnings.length);

evalResult.errors.forEach(err => {
  console.log(`[ERROR] [${err.ruleCode}] ${err.message}`);
});

evalResult.warnings.slice(0, 10).forEach(w => {
  console.log(`[WARN] [${w.ruleCode}] ${w.message}`);
});
