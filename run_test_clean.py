import os
import subprocess

# Let's create a test runner script in TypeScript
runner = '''
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { evaluateAllSchoolRules } from './src/utils/scheduler';
import { generateAll29Classes } from './src/utils/cleanScheduleGenerator';

const slots = generateAll29Classes();
const res = evaluateAllSchoolRules(slots, initialClasses, initialSubjects, initialTeachers);

console.log("Total slots:", slots.length);
console.log("Total errors:", res.errors.length);
console.log("Total warnings:", res.warnings.length);

if (res.errors.length > 0) {
  console.log("\\n--- ERRORS ---");
  res.errors.slice(0, 30).forEach(e => console.log(`[${e.ruleCode}] ${e.message}`));
}
if (res.warnings.length > 0) {
  console.log("\\n--- WARNINGS ---");
  res.warnings.slice(0, 30).forEach(w => console.log(`[${w.ruleCode}] ${w.message}`));
}
''';

with open('test_clean.ts', 'w') as f:
    f.write(runner)

cmd = subprocess.run(["npx", "tsx", "test_clean.ts"], capture_output=True, text=True)
print("STDOUT:", cmd.stdout)
print("STDERR:", cmd.stderr)
