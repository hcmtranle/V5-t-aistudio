import subprocess
import json

# Let's write a comprehensive exact scheduler that designs the timetable block by block
# and validates all constraints.

solver_code = '''
import json
import random

# List of classes
grades = {
    1: ['cls_11', 'cls_12', 'cls_13', 'cls_14', 'cls_15', 'cls_16'],
    2: ['cls_21', 'cls_22', 'cls_23', 'cls_24', 'cls_25', 'cls_26'],
    3: ['cls_31', 'cls_32', 'cls_33', 'cls_34', 'cls_35', 'cls_36'],
    4: ['cls_41', 'cls_42', 'cls_43', 'cls_44', 'cls_45', 'cls_46'],
    5: ['cls_51', 'cls_52', 'cls_53', 'cls_54', 'cls_55']
}

all_classes = []
for g, cls_list in grades.items():
    all_classes.extend(cls_list)

print(f"Total classes: {len(all_classes)}")
'''

with open('full_builder_tester.py', 'w') as f:
    f.write(solver_code)

print("Created full_builder_tester.py")
