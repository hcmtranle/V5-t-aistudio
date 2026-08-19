import sys
import json
import random
import time
import subprocess

# Let's inspect initialData from tsx
get_data_script = """
import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
console.log(JSON.stringify({
  classes: initialClasses,
  subjects: initialSubjects,
  teachers: initialTeachers
}));
"""
with open('dump_data.ts', 'w') as f:
    f.write(get_data_script)

res = subprocess.run(['npx', 'tsx', 'dump_data.ts'], capture_output=True, text=True)
data = json.loads(res.stdout)
print(f"Loaded {len(data['classes'])} classes, {len(data['subjects'])} subjects, {len(data['teachers'])} teachers.")
