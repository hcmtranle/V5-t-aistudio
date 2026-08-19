import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { evaluateAllSchoolRules } from './src/utils/scheduler';
import { generatePristineSchedule } from './src/utils/cleanScheduleGenerator';

const slots = generatePristineSchedule();
console.log(`Generated ${slots.length} slots for ${initialClasses.length} classes.`);

const res = evaluateAllSchoolRules(slots, initialClasses, initialSubjects, initialTeachers);
console.log(`Rules evaluated: Total Conflicts = ${res.allConflicts.length}`);
console.log(`Errors: ${res.errors.length}`);
console.log(`Warnings: ${res.warnings.length}`);

if (res.errors.length > 0) {
  console.log('=== ALL ERRORS ===');
  res.errors.forEach((e) => console.log(`[${e.ruleCode}] ${e.message}`));
}

if (res.warnings.length > 0) {
  console.log('=== ALL WARNINGS ===');
  res.warnings.forEach((w) => console.log(`[${w.ruleCode}] ${w.message}`));
}

console.log('=== RULES BREAKDOWN ===');
res.rules.forEach((r) => {
  console.log(`[${r.passed ? 'PASS' : 'FAIL'}] ${r.code}: ${r.name} (${r.violations.length} violations)`);
});
