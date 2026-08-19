import json
import subprocess
import copy

# Definitive CSP / Rule-based Solver for all 29 classes
# Rules:
# Grade 1 (35 periods: 7/day, P1-7): TV(12: 3+3+2+2+2), Toán(3: 1 on 2-TV days), ĐĐ(1), TNXH(2: gap>=2 days), HĐTN(CĐ)(1: T3/4/5), GDTC(2: gap>=2 days), NT(ÂN)(1), NT(MT)(1), TH(1), TA(2: 1 session x 2 periods), TA(BN)(2: 1 session x 2 periods), TA(TK)(2: 1 session x 2 periods), CDS(1: afternoon), STEM(1: afternoon), Toán TD(1: afternoon). Chào cờ T2 P1, SHL T6 P7.
# Grade 2 (35 periods: 7/day, P1-7): TV(10: 2/day T2-6 consecutive), Toán(5: 1/day morning), ĐĐ(1), TNXH(2: gap>=2 days), HĐTN(CĐ)(1: T3/4/5), GDTC(2: gap>=2 days), NT(ÂN)(1), NT(MT)(1), TH(1), TA(2: 1 session x 2 periods), TA(BN)(2: 1 session x 2 periods), TA(TK)(2: 1 session x 2 periods), CDS(1: afternoon), STEM(1: afternoon), Toán TD(1: afternoon). Chào cờ T2 P1, SHL T6 P7.
# Grade 3 (37 real periods + 3 tự học: 8/day, P1-8): TV(7: T2 P2-3, T4 P2-3, T3/5/6: 1 morning period), Toán(5: 1/day morning), ĐĐ(1), TNXH(2: gap>=2 days), CN(1), GDTC(2: gap>=2 days), NT(ÂN)(1), NT(MT)(1), TH(1), TA(4: 2 sessions x 2 periods, on different days, max 2 TA/day), TA(BN)(2: 1 session x 2 periods), TA(TK)(2: 1 session x 2 periods), IC3(2: 1 session x 2 periods afternoon), STEM(1: afternoon), Toán TD(1: afternoon), KNS(1: afternoon). Chào cờ T2 P1, SHL T6 P8.
# Grade 4 (39 real periods + 1 tự học: 8/day, P1-8): TV(7: T2 P2-3, T4 P2-3, T3/5/6: 1 morning period), Toán(5: 1/day morning), ĐĐ(1), KH(2: gap>=2 days), LS-ĐL(2: gap>=2 days), CN(1), GDTC(2: gap>=2 days), NT(ÂN)(1), NT(MT)(1), TH(1), TA(4: 2 sessions x 2 periods, on different days, max 2 TA/day), TA(BN)(2: 1 session x 2 periods), TA(TK)(2: 1 session x 2 periods), IC3(2: 1 session x 2 periods afternoon), STEM(1: afternoon), Toán TD(1: afternoon), KNS(1: afternoon). Chào cờ T2 P1, SHL T6 P8.
# Grade 5 (39 real periods + 1 tự học: 8/day, P1-8): TV(7: T2 P2-3, T4 P2-3, T3/5/6: 1 morning period), Toán(5: 1/day morning), ĐĐ(1), KH(2: gap>=2 days), LS-ĐL(2: gap>=2 days), CN(1), GDTC(2: gap>=2 days), NT(ÂN)(1), NT(MT)(1), TH(1), TA(4: 2 sessions x 2 periods, on different days, max 2 TA/day), TA(BN)(2: 1 session x 2 periods), TA(TK)(2: 1 session x 2 periods), IC3(2: 1 session x 2 periods afternoon), STEM(1: afternoon), Toán TD(1: afternoon), KNS(1: afternoon). Chào cờ T2 P1, SHL T6 P8.

print("Designing solver...")
