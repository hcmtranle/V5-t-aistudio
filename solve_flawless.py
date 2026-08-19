import json
import subprocess
import copy

# Let's inspect scheduler rules to make sure we don't trigger any errors or warnings
# R01: No teacher collision (except HĐTN(CC))
# R02: Subject quota matching
# R03: Max 2 GDTC on different days (cách ngày)
# R04: Tiết chào cờ T2 P1 (Cô Nhí)
# R05: Tiết SHL T6 P7/P8 (GVCN)
# R06: Max 2 Tiếng Việt / day (or 3 for Grade 1)
# R07: Max 2 Toán / day, max 1 morning Toán / day for Grade 3,4,5
# R08: TA 4 periods/week in blocks of 2 periods (Grade 3,4,5)
# R09: IC3 2 periods/week in 1 block (Grade 3,4,5)
# R10: TA(BN) 2 periods/week in 1 block afternoon
# R11: TA(T-K) 2 periods/week in 1 block afternoon
# R12: TH 1 period/week
# R13: No morning boş (no gaps in morning)
# R14: Afternoon consecutive (no gaps in afternoon)
# R15: Teacher pool overload (teachers not assigned too many periods)
# R16: Avoid 2 GDTC on same day
# R17: TNXH / KH / LSĐL distribution
# R18: GVCN teaching their own class for homeroom subjects
# R19: Partner teacher quota

print("Rules analyzed.")
