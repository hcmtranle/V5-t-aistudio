import subprocess

test_ts = """
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { evaluateAllSchoolRules } from './src/utils/scheduler';
import { generateAll29Complete } from './test_generator_complete';

const slots = generateAll29Complete();
console.log(`Generated ${slots.length} slots for ${initialClasses.length} classes.`);

const result = evaluateAllSchoolRules(slots, initialClasses, initialSubjects, initialTeachers);
console.log(`Rules evaluated: Total Conflicts = ${result.allConflicts.length}`);
console.log(`Errors: ${result.errors.length}`);
console.log(`Warnings: ${result.warnings.length}`);

if (result.errors.length > 0) {
  console.log("=== FIRST 10 ERRORS ===");
  result.errors.slice(0, 10).forEach(e => console.log(`[${e.ruleCode}] ${e.message}`));
}
"""

with open('run_eval.ts', 'w') as f:
    f.write(test_ts)

res = subprocess.run(['npx', 'tsx', 'run_eval.ts'], capture_output=True, text=True)
print("STDOUT:", res.stdout)
print("STDERR:", res.stderr)
