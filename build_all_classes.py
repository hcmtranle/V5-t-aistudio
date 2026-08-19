import subprocess
import os

# Let's create a complete TypeScript generator for all 29 classes.
# We will write the file src/utils/cleanScheduleGenerator.ts directly!

with open('generate_all_29.py', 'w') as f:
    f.write('''
import subprocess

# Generate full TypeScript cleanScheduleGenerator.ts
# Ensuring exact compliance with every single rule:
# K1: 6 classes x 35 periods = 210
# K2: 6 classes x 35 periods = 210
# K3: 6 classes x 37 periods = 222 (40 - 3 self study)
# K4: 6 classes x 39 periods = 234 (40 - 1 self study)
# K5: 5 classes x 39 periods = 195 (40 - 1 self study)
# Total = 1071 slots.

print("Starting clean code generator...")
''')
