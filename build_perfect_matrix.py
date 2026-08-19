import json
import random
import sys

# Classes definition
classes = [
    # K1
    {"id": "cls_11", "name": "1.1", "grade": 1},
    {"id": "cls_12", "name": "1.2", "grade": 1},
    {"id": "cls_13", "name": "1.3", "grade": 1},
    {"id": "cls_14", "name": "1.4", "grade": 1},
    {"id": "cls_15", "name": "1.5", "grade": 1},
    {"id": "cls_16", "name": "1.6", "grade": 1},
    # K2
    {"id": "cls_21", "name": "2.1", "grade": 2},
    {"id": "cls_22", "name": "2.2", "grade": 2},
    {"id": "cls_23", "name": "2.3", "grade": 2},
    {"id": "cls_24", "name": "2.4", "grade": 2},
    {"id": "cls_25", "name": "2.5", "grade": 2},
    {"id": "cls_26", "name": "2.6", "grade": 2},
    # K3
    {"id": "cls_31", "name": "3.1", "grade": 3},
    {"id": "cls_32", "name": "3.2", "grade": 3},
    {"id": "cls_33", "name": "3.3", "grade": 3},
    {"id": "cls_34", "name": "3.4", "grade": 3},
    {"id": "cls_35", "name": "3.5", "grade": 3},
    {"id": "cls_36", "name": "3.6", "grade": 3},
    # K4
    {"id": "cls_41", "name": "4.1", "grade": 4},
    {"id": "cls_42", "name": "4.2", "grade": 4},
    {"id": "cls_43", "name": "4.3", "grade": 4},
    {"id": "cls_44", "name": "4.4", "grade": 4},
    {"id": "cls_45", "name": "4.5", "grade": 4},
    {"id": "cls_46", "name": "4.6", "grade": 4},
    # K5
    {"id": "cls_51", "name": "5.1", "grade": 5},
    {"id": "cls_52", "name": "5.2", "grade": 5},
    {"id": "cls_53", "name": "5.3", "grade": 5},
    {"id": "cls_54", "name": "5.4", "grade": 5},
    {"id": "cls_55", "name": "5.5", "grade": 5},
]

print(f"Total classes: {len(classes)}")
EOF
