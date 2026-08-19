import json
import subprocess

# Let's write the complete generator generator
generator_script = """
import json

# Data structures for 29 classes
classes = [
    # K1
    {"id": "cls_11", "grade": 1, "name": "1.1", "gvcn": "t_gvcn_11", "shift": "both"},
    {"id": "cls_12", "grade": 1, "name": "1.2", "gvcn": "t_gvcn_12", "shift": "both"},
    {"id": "cls_13", "grade": 1, "name": "1.3", "gvcn": "t_gvcn_13", "shift": "both"},
    {"id": "cls_14", "grade": 1, "name": "1.4", "gvcn": "t_gvcn_14", "shift": "both"},
    {"id": "cls_15", "grade": 1, "name": "1.5", "gvcn": "t_gvcn_15", "shift": "both"},
    {"id": "cls_16", "grade": 1, "name": "1.6", "gvcn": "t_gvcn_16", "shift": "both"},
    # K2
    {"id": "cls_21", "grade": 2, "name": "2.1", "gvcn": "t_gvcn_21", "shift": "both"},
    {"id": "cls_22", "grade": 2, "name": "2.2", "gvcn": "t_gvcn_22", "shift": "both"},
    {"id": "cls_23", "grade": 2, "name": "2.3", "gvcn": "t_gvcn_23", "shift": "both"},
    {"id": "cls_24", "grade": 2, "name": "2.4", "gvcn": "t_gvcn_24", "shift": "both"},
    {"id": "cls_25", "grade": 2, "name": "2.5", "gvcn": "t_gvcn_25", "shift": "both"},
    {"id": "cls_26", "grade": 2, "name": "2.6", "gvcn": "t_gvcn_26", "shift": "both"},
    # K3
    {"id": "cls_31", "grade": 3, "name": "3.1", "gvcn": "t_gvcn_31", "shift": "both"},
    {"id": "cls_32", "grade": 3, "name": "3.2", "gvcn": "t_gvcn_32", "shift": "both"},
    {"id": "cls_33", "grade": 3, "name": "3.3", "gvcn": "t_gvcn_33", "shift": "both"},
    {"id": "cls_34", "grade": 3, "name": "3.4", "gvcn": "t_gvcn_34", "shift": "both"},
    {"id": "cls_35", "grade": 3, "name": "3.5", "gvcn": "t_gvcn_35", "shift": "both"},
    {"id": "cls_36", "grade": 3, "name": "3.6", "gvcn": "t_gvcn_36", "shift": "both"},
    # K4
    {"id": "cls_41", "grade": 4, "name": "4.1", "gvcn": "t_gvcn_41", "shift": "both"},
    {"id": "cls_42", "grade": 4, "name": "4.2", "gvcn": "t_gvcn_42", "shift": "both"},
    {"id": "cls_43", "grade": 4, "name": "4.3", "gvcn": "t_gvcn_43", "shift": "both"},
    {"id": "cls_44", "grade": 4, "name": "4.4", "gvcn": "t_gvcn_44", "shift": "both"},
    {"id": "cls_45", "grade": 4, "name": "4.5", "gvcn": "t_gvcn_45", "shift": "both"},
    {"id": "cls_46", "grade": 4, "name": "4.6", "gvcn": "t_gvcn_46", "shift": "both"},
    # K5
    {"id": "cls_51", "grade": 5, "name": "5.1", "gvcn": "t_gvcn_51", "shift": "both"},
    {"id": "cls_52", "grade": 5, "name": "5.2", "gvcn": "t_gvcn_52", "shift": "both"},
    {"id": "cls_53", "grade": 5, "name": "5.3", "gvcn": "t_gvcn_53", "shift": "both"},
    {"id": "cls_54", "grade": 5, "name": "5.4", "gvcn": "t_gvcn_54", "shift": "both"},
    {"id": "cls_55", "grade": 5, "name": "5.5", "gvcn": "t_gvcn_55", "shift": "both"},
]

# We will build a timetable grid where every cell (class_id, day, period) is assigned
# We track teacher_busy[teacher_id][(day, period)] to strictly prevent collisions.
"""

with open('generator_script.py', 'w') as f:
    f.write(generator_script)

print("Starting full schedule builder...")
