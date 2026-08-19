import json

# Let's define the full schedule for all 29 classes directly in a structured format and verify every rule!

schedule_data = {}

def set_cell(cls, day, p, subj, teacher):
    if cls not in schedule_data:
        schedule_data[cls] = {}
    if day not in schedule_data[cls]:
        schedule_data[cls][day] = {}
    schedule_data[cls][day][p] = {"s": subj, "t": teacher}

print("Ready to construct all 29 classes")
