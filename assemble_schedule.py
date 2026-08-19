import subprocess

# We will write the full timetable generator directly in TypeScript to build_clean_systematic.ts
# and run it to verify all rules.

k1_code = """
  // ==========================================
  // KHỐI 1 (1.1 -> 1.6): 35 TIẾT (7t/ngày)
  // TV: 12t (3, 3, 2, 2, 2)
  // Toán: 3t
  // ==========================================
  // 1.1
  set('cls_11', 2, 2, 'TV', gvcn('cls_11')); set('cls_11', 2, 3, 'TV', gvcn('cls_11')); set('cls_11', 2, 4, 'Toán', gvcn('cls_11'));
  set('cls_11', 2, 5, 'TA', 't_ta_thy'); set('cls_11', 2, 6, 'TA', 't_ta_thy'); set('cls_11', 2, 7, 'TNXH', gvcn('cls_11'));
  set('cls_11', 3, 1, 'TV', gvcn('cls_11')); set('cls_11', 3, 2, 'TV', gvcn('cls_11')); set('cls_11', 3, 3, 'GDTC', 't_gdtc_tien');
  set('cls_11', 3, 4, 'Toán', gvcn('cls_11')); set('cls_11', 3, 5, 'HĐTN(CĐ)', gvcn('cls_11')); set('cls_11', 3, 6, 'CDS', 't_cds_1'); set('cls_11', 3, 7, 'STEM', 't_stem_1');
  set('cls_11', 4, 1, 'NT(ÂN)', 't_an_chau'); set('cls_11', 4, 2, 'Toán', gvcn('cls_11')); set('cls_11', 4, 3, 'TV', gvcn('cls_11'));
  set('cls_11', 4, 4, 'TV', gvcn('cls_11')); set('cls_11', 4, 5, 'TA(BN)', 't_tabn_1'); set('cls_11', 4, 6, 'TA(BN)', 't_tabn_1'); set('cls_11', 4, 7, 'TH', 't_th_tao');
  set('cls_11', 5, 1, 'GDTC', 't_gdtc_tien'); set('cls_11', 5, 2, 'TV', gvcn('cls_11')); set('cls_11', 5, 3, 'TV', gvcn('cls_11'));
  set('cls_11', 5, 4, 'TV', gvcn('cls_11')); set('cls_11', 5, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_11', 5, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_11', 5, 7, 'Toán TD', 't_toantuduy_1');
  set('cls_11', 6, 1, 'TV', gvcn('cls_11')); set('cls_11', 6, 2, 'TV', gvcn('cls_11')); set('cls_11', 6, 3, 'TV', gvcn('cls_11'));
  set('cls_11', 6, 4, 'ĐĐ', gvcn('cls_11')); set('cls_11', 6, 5, 'TNXH', gvcn('cls_11')); set('cls_11', 6, 6, 'NT(MT)', gvcn('cls_11'));

  // 1.2
  set('cls_12', 2, 2, 'TV', gvcn('cls_12')); set('cls_12', 2, 3, 'TV', gvcn('cls_12')); set('cls_12', 2, 4, 'Toán', gvcn('cls_12'));
  set('cls_12', 2, 5, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 6, 'TA(BN)', 't_tabn_1'); set('cls_12', 2, 7, 'GDTC', 't_gdtc_tien');
  set('cls_12', 3, 1, 'Toán', gvcn('cls_12')); set('cls_12', 3, 2, 'TV', gvcn('cls_12')); set('cls_12', 3, 3, 'TV', gvcn('cls_12'));
  set('cls_12', 3, 4, 'TNXH', gvcn('cls_12')); set('cls_12', 3, 5, 'TA', 't_ta_thy'); set('cls_12', 3, 6, 'TA', 't_ta_thy'); set('cls_12', 3, 7, 'NT(ÂN)', 't_an_chau');
  set('cls_12', 4, 1, 'GDTC', 't_gdtc_tien'); set('cls_12', 4, 2, 'Toán', gvcn('cls_12')); set('cls_12', 4, 3, 'TV', gvcn('cls_12'));
  set('cls_12', 4, 4, 'TV', gvcn('cls_12')); set('cls_12', 4, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_12', 4, 7, 'HĐTN(CĐ)', gvcn('cls_12'));
  set('cls_12', 5, 1, 'TV', gvcn('cls_12')); set('cls_12', 5, 2, 'TV', gvcn('cls_12')); set('cls_12', 5, 3, 'TV', gvcn('cls_12'));
  set('cls_12', 5, 4, 'TNXH', gvcn('cls_12')); set('cls_12', 5, 5, 'Toán TD', 't_toantuduy_1'); set('cls_12', 5, 6, 'STEM', 't_stem_1'); set('cls_12', 5, 7, 'TH', 't_th_tao');
  set('cls_12', 6, 1, 'TV', gvcn('cls_12')); set('cls_12', 6, 2, 'TV', gvcn('cls_12')); set('cls_12', 6, 3, 'TV', gvcn('cls_12'));
  set('cls_12', 6, 4, 'ĐĐ', gvcn('cls_12')); set('cls_12', 6, 5, 'CDS', 't_cds_1'); set('cls_12', 6, 6, 'NT(MT)', gvcn('cls_12'));

  // 1.3
  set('cls_13', 2, 2, 'TV', gvcn('cls_13')); set('cls_13', 2, 3, 'TV', gvcn('cls_13')); set('cls_13', 2, 4, 'GDTC', 't_gdtc_tien');
  set('cls_13', 2, 5, 'Toán', gvcn('cls_13')); set('cls_13', 2, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 2, 7, 'CDS', 't_cds_1');
  set('cls_13', 3, 1, 'TV', gvcn('cls_13')); set('cls_13', 3, 2, 'TV', gvcn('cls_13')); set('cls_13', 3, 3, 'TA', 't_ta_thy');
  set('cls_13', 3, 4, 'TA', 't_ta_thy'); set('cls_13', 3, 5, 'Toán', gvcn('cls_13')); set('cls_13', 3, 6, 'HĐTN(CĐ)', gvcn('cls_13')); set('cls_13', 3, 7, 'TH', 't_th_tao');
  set('cls_13', 4, 1, 'Toán', gvcn('cls_13')); set('cls_13', 4, 2, 'NT(ÂN)', 't_an_chau'); set('cls_13', 4, 3, 'TV', gvcn('cls_13'));
  set('cls_13', 4, 4, 'TV', gvcn('cls_13')); set('cls_13', 4, 5, 'TA(BN)', 't_tabn_2'); set('cls_13', 4, 6, 'TA(BN)', 't_tabn_2'); set('cls_13', 4, 7, 'STEM', 't_stem_2');
  set('cls_13', 5, 1, 'TV', gvcn('cls_13')); set('cls_13', 5, 2, 'GDTC', 't_gdtc_tien'); set('cls_13', 5, 3, 'TV', gvcn('cls_13'));
  set('cls_13', 5, 4, 'TV', gvcn('cls_13')); set('cls_13', 5, 5, 'ĐĐ', gvcn('cls_13')); set('cls_13', 5, 6, 'TNXH', gvcn('cls_13')); set('cls_13', 5, 7, 'Toán TD', 't_toantuduy_2');
  set('cls_13', 6, 1, 'TV', gvcn('cls_13')); set('cls_13', 6, 2, 'TV', gvcn('cls_13')); set('cls_13', 6, 3, 'TV', gvcn('cls_13'));
  set('cls_13', 6, 4, 'NT(MT)', gvcn('cls_13')); set('cls_13', 6, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_13', 6, 6, 'TA(T-K)', 't_tatk_avs_1');

  // 1.4
  set('cls_14', 2, 2, 'TV', gvcn('cls_14')); set('cls_14', 2, 3, 'TV', gvcn('cls_14')); set('cls_14', 2, 4, 'Toán', gvcn('cls_14'));
  set('cls_14', 2, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_14', 2, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_14', 2, 7, 'TH', 't_th_tao');
  set('cls_14', 3, 1, 'Toán', gvcn('cls_14')); set('cls_14', 3, 2, 'GDTC', 't_gdtc_tien'); set('cls_14', 3, 3, 'TV', gvcn('cls_14'));
  set('cls_14', 3, 4, 'TV', gvcn('cls_14')); set('cls_14', 3, 5, 'TA(BN)', 't_tabn_2'); set('cls_14', 3, 6, 'TA(BN)', 't_tabn_2'); set('cls_14', 3, 7, 'TNXH', gvcn('cls_14'));
  set('cls_14', 4, 1, 'TV', gvcn('cls_14')); set('cls_14', 4, 2, 'TV', gvcn('cls_14')); set('cls_14', 4, 3, 'Toán', gvcn('cls_14'));
  set('cls_14', 4, 4, 'HĐTN(CĐ)', gvcn('cls_14')); set('cls_14', 4, 5, 'TA', 't_ta_thy'); set('cls_14', 4, 6, 'TA', 't_ta_thy'); set('cls_14', 4, 7, 'CDS', 't_cds_2');
  set('cls_14', 5, 1, 'TV', gvcn('cls_14')); set('cls_14', 5, 2, 'NT(ÂN)', 't_an_chau'); set('cls_14', 5, 3, 'TV', gvcn('cls_14'));
  set('cls_14', 5, 4, 'TV', gvcn('cls_14')); set('cls_14', 5, 5, 'TNXH', gvcn('cls_14')); set('cls_14', 5, 6, 'NT(MT)', gvcn('cls_14')); set('cls_14', 5, 7, 'ĐĐ', gvcn('cls_14'));
  set('cls_14', 6, 1, 'GDTC', 't_gdtc_tien'); set('cls_14', 6, 2, 'TV', gvcn('cls_14')); set('cls_14', 6, 3, 'TV', gvcn('cls_14'));
  set('cls_14', 6, 4, 'TV', gvcn('cls_14')); set('cls_14', 6, 5, 'Toán TD', 't_toantuduy_2'); set('cls_14', 6, 6, 'STEM', 't_stem_2');

  // 1.5
  set('cls_15', 2, 2, 'TV', gvcn('cls_15')); set('cls_15', 2, 3, 'TV', gvcn('cls_15')); set('cls_15', 2, 4, 'Toán', gvcn('cls_15'));
  set('cls_15', 2, 5, 'TA(BN)', 't_tabn_3'); set('cls_15', 2, 6, 'TA(BN)', 't_tabn_3'); set('cls_15', 2, 7, 'CDS', 't_cds_2');
  set('cls_15', 3, 1, 'TV', gvcn('cls_15')); set('cls_15', 3, 2, 'TV', gvcn('cls_15')); set('cls_15', 3, 3, 'Toán', gvcn('cls_15'));
  set('cls_15', 3, 4, 'ĐĐ', gvcn('cls_15')); set('cls_15', 3, 5, 'TNXH', gvcn('cls_15')); set('cls_15', 3, 6, 'NT(ÂN)', 't_an_chau'); set('cls_15', 3, 7, 'GDTC', 't_gdtc_tien');
  set('cls_15', 4, 1, 'TV', gvcn('cls_15')); set('cls_15', 4, 2, 'TV', gvcn('cls_15')); set('cls_15', 4, 3, 'TA', 't_ta_thy');
  set('cls_15', 4, 4, 'TA', 't_ta_thy'); set('cls_15', 4, 5, 'Toán', gvcn('cls_15')); set('cls_15', 4, 6, 'HĐTN(CĐ)', gvcn('cls_15')); set('cls_15', 4, 7, 'STEM', 't_stem_3');
  set('cls_15', 5, 1, 'TA(T-K)', 't_tatk_avs_1'); set('cls_15', 5, 2, 'TA(T-K)', 't_tatk_avs_1'); set('cls_15', 5, 3, 'GDTC', 't_gdtc_tien');
  set('cls_15', 5, 4, 'TNXH', gvcn('cls_15')); set('cls_15', 5, 5, 'TV', gvcn('cls_15')); set('cls_15', 5, 6, 'TV', gvcn('cls_15')); set('cls_15', 5, 7, 'TV', gvcn('cls_15'));
  set('cls_15', 6, 1, 'TV', gvcn('cls_15')); set('cls_15', 6, 2, 'TV', gvcn('cls_15')); set('cls_15', 6, 3, 'TV', gvcn('cls_15'));
  set('cls_15', 6, 4, 'NT(MT)', gvcn('cls_15')); set('cls_15', 6, 5, 'TH', 't_th_thai'); set('cls_15', 6, 6, 'Toán TD', 't_toantuduy_3');

  // 1.6
  set('cls_16', 2, 2, 'TV', gvcn('cls_16')); set('cls_16', 2, 3, 'TV', gvcn('cls_16')); set('cls_16', 2, 4, 'Toán', gvcn('cls_16'));
  set('cls_16', 2, 5, 'TNXH', gvcn('cls_16')); set('cls_16', 2, 6, 'CDS', 't_cds_2'); set('cls_16', 2, 7, 'TH', 't_th_thai');
  set('cls_16', 3, 1, 'TV', gvcn('cls_16')); set('cls_16', 3, 2, 'TV', gvcn('cls_16')); set('cls_16', 3, 3, 'Toán', gvcn('cls_16'));
  set('cls_16', 3, 4, 'GDTC', 't_gdtc_tien'); set('cls_16', 3, 5, 'TA(T-K)', 't_tatk_avs_1'); set('cls_16', 3, 6, 'TA(T-K)', 't_tatk_avs_1'); set('cls_16', 3, 7, 'ĐĐ', gvcn('cls_16'));
  set('cls_16', 4, 1, 'TV', gvcn('cls_16')); set('cls_16', 4, 2, 'TV', gvcn('cls_16')); set('cls_16', 4, 3, 'Toán', gvcn('cls_16'));
  set('cls_16', 4, 4, 'HĐTN(CĐ)', gvcn('cls_16')); set('cls_16', 4, 5, 'TA(BN)', 't_tabn_3'); set('cls_16', 4, 6, 'TA(BN)', 't_tabn_3'); set('cls_16', 4, 7, 'NT(ÂN)', 't_an_chau');
  set('cls_16', 5, 1, 'TV', gvcn('cls_16')); set('cls_16', 5, 2, 'TV', gvcn('cls_16')); set('cls_16', 5, 3, 'TV', gvcn('cls_16'));
  set('cls_16', 5, 4, 'TNXH', gvcn('cls_16')); set('cls_16', 5, 5, 'TA', 't_ta_thy'); set('cls_16', 5, 6, 'TA', 't_ta_thy'); set('cls_16', 5, 7, 'STEM', 't_stem_3');
  set('cls_16', 6, 1, 'TV', gvcn('cls_16')); set('cls_16', 6, 2, 'GDTC', 't_gdtc_tien'); set('cls_16', 6, 3, 'TV', gvcn('cls_16'));
  set('cls_16', 6, 4, 'TV', gvcn('cls_16')); set('cls_16', 6, 5, 'NT(MT)', gvcn('cls_16')); set('cls_16', 6, 6, 'Toán TD', 't_toantuduy_3');
"""

print("K1 template saved")
