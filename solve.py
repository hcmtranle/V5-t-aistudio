import json
import random

# Subject configurations and quotas
grades_config = {
    1: {"total_real": 35, "tu_hoc": 0, "max_p": 7},
    2: {"total_real": 35, "tu_hoc": 0, "max_p": 7},
    3: {"total_real": 37, "tu_hoc": 3, "max_p": 8},
    4: {"total_real": 39, "tu_hoc": 1, "max_p": 8},
    5: {"total_real": 39, "tu_hoc": 1, "max_p": 8},
}

print("Python optimizer ready to construct full 29-class timetable.")
