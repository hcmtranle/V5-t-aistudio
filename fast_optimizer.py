import json
import random
import copy
import subprocess

with open('dump_data.ts', 'r') as f:
    pass

# We have 29 classes.
# Let's write the complete curriculum structure for each grade:
# Grade 1 (35 periods):
# - HĐTN(CC): 1 (T2 P1, t_tpt_nhi)
# - HĐTN(SHL): 1 (T6 P7, gvcn)
# - HĐTN(CĐ): 1 (gvcn)
# - TV: 10 (gvcn)
# - Toán: 4 (gvcn)
# - ĐĐ: 1 (gvcn)
# - TNXH: 2 (gvcn)
# - NT(MT): 1 (gvcn)
# - NT(ÂN): 1 (t_an_chau)
# - GDTC: 2 (t_gdtc_tien)
# - TH: 1 (1.1..1.4: t_th_tao, 1.5..1.6: t_th_thai)
# - TA: 2 (block 2t: t_ta_thy)
# - TA(BN): 2 (block 2t chiều: 1.1-1.2: t_tabn_1, 1.3-1.4: t_tabn_2, 1.5-1.6: t_tabn_3)
# - TA(T-K): 2 (block 2t chiều: t_tatk_avs_1)
# - Toán TD: 1 (chiều: 1.1-1.2: t_toantuduy_1, 1.3-1.4: t_toantuduy_2, 1.5-1.6: t_toantuduy_3)
# - STEM: 1 (chiều: 1.1-1.2: t_stem_1, 1.3-1.4: t_stem_2, 1.5-1.6: t_stem_3)
# - CDS: 1 (chiều: 1.1-1.3: t_cds_1, 1.4-1.6: t_cds_2)
# Total G1 = 1+1+1+10+4+1+2+1+1+2+1+2+2+2+1+1+1 = 35 periods.

# Grade 2 (35 periods):
# - HĐTN(CC): 1 (T2 P1, t_tpt_nhi)
# - HĐTN(SHL): 1 (T6 P7, gvcn)
# - HĐTN(CĐ): 1 (gvcn)
# - TV: 10 (gvcn)
# - Toán: 5 (gvcn)
# - ĐĐ: 1 (gvcn)
# - TNXH: 2 (gvcn)
# - NT(MT): 1 (gvcn)
# - NT(ÂN): 1 (2.1..2.5: t_an_chau, 2.6: gvcn)
# - GDTC: 2 (2.1..2.5: t_gdtc_tien, 2.6: gvcn)
# - TH: 1 (t_th_thai)
# - TA: 2 (block 2t: 2.1: t_ta_thy, 2.2..2.6: t_ta_tam)
# - TA(BN): 2 (block 2t chiều: 2.1-2.2: t_tabn_1, 2.3-2.5: t_tabn_2, 2.6: t_tabn_3)
# - TA(T-K): 2 (block 2t chiều: 2.1-2.4: t_tatk_ism_1, 2.5-2.6: t_tatk_ism_2)
# - Toán TD: 1 (chiều: 2.1-2.3: t_toantuduy_1, 2.4-2.5: t_toantuduy_2, 2.6: t_toantuduy_3)
# - STEM: 1 (chiều: 2.1-2.3: t_stem_1, 2.4-2.5: t_stem_2, 2.6: t_stem_3)
# - CDS: 1 (chiều: 2.1-2.3: t_cds_1, 2.4-2.6: t_cds_2)
# Total G2 = 1+1+1+10+5+1+2+1+1+2+1+2+2+2+1+1+1 = 35 periods.

# Grade 3 (37 periods + 3 tự học):
# - HĐTN(CC): 1 (T2 P1, t_tpt_nhi)
# - HĐTN(SHL): 1 (T6 P8, gvcn)
# - HĐTN(CĐ): 1 (gvcn)
# - TV: 7 (gvcn)
# - Toán: 5 (gvcn, 1t sáng mỗi ngày)
# - ĐĐ: 1 (gvcn)
# - TNXH: 2 (gvcn)
# - NT(MT): 1 (gvcn)
# - NT(ÂN): 1 (3.1..3.5: t_an_chau, 3.6: gvcn)
# - GDTC: 2 (3.1: t_tpt_nhi, 3.2..3.5: t_gdtc_phong, 3.6: gvcn)
# - TH: 1 (t_th_thai)
# - TA: 4 (2 blocks x 2t: 3.1-3.2: t_ta_thy, 3.3-3.5: t_ta_tam, 3.6: t_ta_trang)
# - IC3: 2 (block 2t chiều: 3.1-3.2, 3.5: t_ic3_1, 3.3-3.4, 3.6: t_ic3_2)
# - CN: 1 (gvcn)
# - TA(BN): 2 (block 2t chiều: 3.1-3.3: t_tabn_1, 3.4: t_tabn_2, 3.5-3.6: t_tabn_3)
# - TA(T-K): 2 (block 2t chiều: 3.1-3.2: t_tatk_ism_1, 3.3-3.6: t_tatk_ism_2)
# - Toán TD: 1 (chiều: 3.1-3.2: t_toantuduy_1, 3.3-3.4: t_toantuduy_2, 3.5-3.6: t_toantuduy_3)
# - STEM: 1 (chiều: 3.1-3.3: t_stem_1, 3.4-3.5: t_stem_2, 3.6: t_stem_3)
# - KNS: 1 (chiều: 3.1-3.3: t_kns_1, 3.4-3.5: t_kns_2, 3.6: t_kns_3)
# - CLB: 1 (gvcn)
# Total G3 = 1+1+1+7+5+1+2+1+1+2+1+4+2+1+2+2+1+1+1+1 = 37 periods.

# Grade 4 (39 periods + 1 tự học):
# - HĐTN(CC): 1 (T2 P1, t_tpt_nhi)
# - HĐTN(SHL): 1 (T6 P8, gvcn)
# - HĐTN(CĐ): 1 (gvcn)
# - TV: 7 (gvcn)
# - Toán: 5 (gvcn, 1t sáng mỗi ngày)
# - ĐĐ: 1 (gvcn)
# - KH: 2 (gvcn)
# - LSĐL: 2 (gvcn)
# - NT(MT): 1 (gvcn)
# - NT(ÂN): 1 (4.1..4.4: t_an_chau, 4.5-4.6: gvcn)
# - GDTC: 2 (4.1..4.4: t_gdtc_phong, 4.5-4.6: gvcn)
# - TH: 1 (t_th_thai)
# - TA: 4 (2 blocks x 2t: t_ta_phuong)
# - IC3: 2 (block 2t chiều: 4.1, 4.3, 4.5, 4.6: t_ic3_1, 4.2, 4.4: t_ic3_2)
# - CN: 1 (gvcn)
# - TA(BN): 2 (block 2t chiều: 4.1-4.2: t_tabn_1, 4.3-4.4: t_tabn_2, 4.5-4.6: t_tabn_3)
# - TA(T-K): 2 (block 2t chiều: 4.1-4.2: t_tatk_ism_1, 4.3-4.4: t_tatk_ism_2, 4.5-4.6: t_tatk_ism_3)
# - Toán TD: 1 (chiều: 4.1-4.2: t_toantuduy_1, 4.3-4.4: t_toantuduy_2, 4.5-4.6: t_toantuduy_3)
# - STEM: 1 (chiều: 4.1-4.2: t_stem_1, 4.3-4.4: t_stem_2, 4.5-4.6: t_stem_3)
# - KNS: 1 (chiều: 4.1-4.2: t_kns_1, 4.3-4.4: t_kns_2, 4.5-4.6: t_kns_3)
# - CLB: 1 (gvcn)
# Total G4 = 1+1+1+7+5+1+2+2+1+1+2+1+4+2+1+2+2+1+1+1+1 = 39 periods.

# Grade 5 (39 periods + 1 tự học):
# Same as G4, except:
# - NT(ÂN): 5.1..5.4: t_an_chau, 5.5: gvcn
# - GDTC: 5.1..5.4: t_gdtc_phong, 5.5: gvcn
# - TA: 4 (Cô Trang: t_ta_trang)
# - IC3: 2 (5.1, 5.3: t_ic3_1, 5.2, 5.4, 5.5: t_ic3_2)
# - TA(BN): 2 (5.1-5.2: t_tabn_1, 5.3-5.4: t_tabn_2, 5.5: t_tabn_3)
# - TA(T-K): 2 (5.1-5.2: t_tatk_ism_1, 5.3: t_tatk_ism_2, 5.4-5.5: t_tatk_ism_3)
# - Toán TD: 1 (5.1-5.2: t_toantuduy_1, 5.3-5.4: t_toantuduy_2, 5.5: t_toantuduy_3)
# - STEM: 1 (5.1-5.2: t_stem_1, 5.3-5.4: t_stem_2, 5.5: t_stem_3)
# - KNS: 1 (5.1-5.2: t_kns_1, 5.3-5.4: t_kns_2, 5.5: t_kns_3)
# - CLB: 1 (gvcn)

print("Curriculum specifications loaded.")
