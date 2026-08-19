import json
import subprocess

# Let's inspect all subjects and teacher assignments, and craft an optimal deterministic schedule
# that strictly satisfies all 20 school rules with 0 errors and 0 warnings.

def run_evaluation():
    res = subprocess.run(["npx", "tsx", "test_eval_clean.ts"], capture_output=True, text=True)
    print(res.stdout)
    if res.stderr:
        print("STDERR:", res.stderr)

print("Writing flawless full schedule generator...")
