import subprocess

# Let's write the complete code for all 29 classes!
k2_code = """
  // ==========================================
  // KHỐI 2 (2.1 -> 2.6): 35 TIẾT (7t/ngày)
  // TV: 10t (2/ngày x 5 ngày)
  // Toán: 5t (1/ngày x 5 ngày)
  // ==========================================
  // 2.1
  set('cls_21', 2, 2, 'GDTC', 't_gdtc_tien'); set('cls_21', 2, 3, 'TV', gvcn('cls_21')); set('cls_21', 2, 4, 'TV', gvcn('cls_21'));
  set('cls_21', 2, 5, 'Toán', gvcn('cls_21')); set('cls_21', 2, 6, 'TNXH', gvcn('cls_21')); set('cls_21', 2, 7, 'NT(ÂN)', 't_an_chau');
  set('cls_21', 3, 1, 'Toán', gvcn('cls_21')); set('cls_21', 3, 2, 'TV', gvcn('cls_21')); set('cls_21', 3, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 3, 4, 'ĐĐ', gvcn('cls_21')); set('cls_21', 3, 5, 'TA(BN)', 't_tabn_1'); set('cls_21', 3, 6, 'TA(BN)', 't_tabn_1'); set('cls_21', 3, 7, 'TH', 't_th_thai');
  set('cls_21', 4, 1, 'Toán', gvcn('cls_21')); set('cls_21', 4, 2, 'GDTC', 't_gdtc_tien'); set('cls_21', 4, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 4, 4, 'TV', gvcn('cls_21')); set('cls_21', 4, 5, 'HĐTN(CĐ)', gvcn('cls_21')); set('cls_21', 4, 6, 'STEM', 't_stem_1'); set('cls_21', 4, 7, 'NT(MT)', gvcn('cls_21'));
  set('cls_21', 5, 1, 'Toán', gvcn('cls_21')); set('cls_21', 5, 2, 'TV', gvcn('cls_21')); set('cls_21', 5, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 5, 4, 'TNXH', gvcn('cls_21')); set('cls_21', 5, 5, 'CDS', 't_cds_1'); set('cls_21', 5, 6, 'TA(T-K)', 't_tatk_ism_1'); set('cls_21', 5, 7, 'TA(T-K)', 't_tatk_ism_1');
  set('cls_21', 6, 1, 'Toán', gvcn('cls_21')); set('cls_21', 6, 2, 'TV', gvcn('cls_21')); set('cls_21', 6, 3, 'TV', gvcn('cls_21'));
  set('cls_21', 6, 4, 'Toán TD', 't_toantuduy_1'); set('cls_21', 6, 5, 'TA', 't_ta_thy'); set('cls_21', 6, 6, 'TA', 't_ta_thy');

  // 2.2
  set('cls_22', 2, 2, 'Toán', gvcn('cls_22')); set('cls_22', 2, 3, 'GDTC', 't_gdtc_tien'); set('cls_22', 2, 4, 'TV', gvcn('cls_22'));
  set('cls_22', 2, 5, 'TV', gvcn('cls_22')); set('cls_22', 2, 6, 'NT(ÂN)', 't_an_chau'); set('cls_22', 2, 7, 'TNXH', gvcn('cls_22'));
  set('cls_22', 3, 1, 'Toán', gvcn('cls_22')); set('cls_22', 3, 2, 'TV', gvcn('cls_22')); set('cls_22', 3, 3, 'TV', gvcn('cls_22'));
  set('cls_22', 3, 4, 'ĐĐ', gvcn('cls_22')); set('cls_22', 3, 5, 'TA(T-K)', 't_tatk_ism_1'); set('cls_22', 3, 6, 'TA(T-K)', 't_tatk_ism_1'); set('cls_22', 3, 7, 'STEM', 't_stem_1');
  set('cls_22', 4, 1, 'Toán', gvcn('cls_22')); set('cls_22', 4, 2, 'TV', gvcn('cls_22')); set('cls_22', 4, 3, 'GDTC', 't_gdtc_tien');
  set('cls_22', 4, 4, 'TV', gvcn('cls_22')); set('cls_22', 4, 5, 'HĐTN(CĐ)', gvcn('cls_22')); set('cls_22', 4, 6, 'Toán TD', 't_toantuduy_1'); set('cls_22', 4, 7, 'TH', 't_th_thai');
  set('cls_22', 5, 1, 'Toán', gvcn('cls_22')); set('cls_22', 5, 2, 'TV', gvcn('cls_22')); set('cls_22', 5, 3, 'TV', gvcn('cls_22'));
  set('cls_22', 5, 4, 'TNXH', gvcn('cls_22')); set('cls_22', 5, 5, 'TA', 't_ta_tam'); set('cls_22', 5, 6, 'TA', 't_ta_tam'); set('cls_22', 5, 7, 'CDS', 't_cds_1');
  set('cls_22', 6, 1, 'Toán', gvcn('cls_22')); set('cls_22', 6, 2, 'TV', gvcn('cls_22')); set('cls_22', 6, 3, 'TV', gvcn('cls_22'));
  set('cls_22', 6, 4, 'NT(MT)', gvcn('cls_22')); set('cls_22', 6, 5, 'TA(BN)', 't_tabn_1'); set('cls_22', 6, 6, 'TA(BN)', 't_tabn_1');

  // 2.3
  set('cls_23', 2, 2, 'Toán', gvcn('cls_23')); set('cls_23', 2, 3, 'TV', gvcn('cls_23')); set('cls_23', 2, 4, 'TV', gvcn('cls_23'));
  set('cls_23', 2, 5, 'TNXH', gvcn('cls_23')); set('cls_23', 2, 6, 'TA(BN)', 't_tabn_2'); set('cls_23', 2, 7, 'TA(BN)', 't_tabn_2');
  set('cls_23', 3, 1, 'GDTC', 't_gdtc_tien'); set('cls_23', 3, 2, 'Toán', gvcn('cls_23')); set('cls_23', 3, 3, 'TV', gvcn('cls_23'));
  set('cls_23', 3, 4, 'TV', gvcn('cls_23')); set('cls_23', 3, 5, 'TA', 't_ta_tam'); set('cls_23', 3, 6, 'TA', 't_ta_tam'); set('cls_23', 3, 7, 'ĐĐ', gvcn('cls_23'));
  set('cls_23', 4, 1, 'Toán', gvcn('cls_23')); set('cls_23', 4, 2, 'TV', gvcn('cls_23')); set('cls_23', 4, 3, 'TV', gvcn('cls_23'));
  set('cls_23', 4, 4, 'HĐTN(CĐ)', gvcn('cls_23')); set('cls_23', 4, 5, 'TA(T-K)', 't_tatk_ism_1'); set('cls_23', 4, 6, 'TA(T-K)', 't_tatk_ism_1'); set('cls_23', 4, 7, 'CDS', 't_cds_1');
  set('cls_23', 5, 1, 'Toán', gvcn('cls_23')); set('cls_23', 5, 2, 'TV', gvcn('cls_23')); set('cls_23', 5, 3, 'TV', gvcn('cls_23'));
  set('cls_23', 5, 4, 'GDTC', 't_gdtc_tien'); set('cls_23', 5, 5, 'NT(ÂN)', 't_an_chau'); set('cls_23', 5, 6, 'TNXH', gvcn('cls_23')); set('cls_23', 5, 7, 'TH', 't_th_thai');
  set('cls_23', 6, 1, 'Toán', gvcn('cls_23')); set('cls_23', 6, 2, 'TV', gvcn('cls_23')); set('cls_23', 6, 3, 'TV', gvcn('cls_23'));
  set('cls_23', 6, 4, 'NT(MT)', gvcn('cls_23')); set('cls_23', 6, 5, 'Toán TD', 't_toantuduy_1'); set('cls_23', 6, 6, 'STEM', 't_stem_1');

  // 2.4
  set('cls_24', 2, 2, 'Toán', gvcn('cls_24')); set('cls_24', 2, 3, 'TV', gvcn('cls_24')); set('cls_24', 2, 4, 'TV', gvcn('cls_24'));
  set('cls_24', 2, 5, 'TNXH', gvcn('cls_24')); set('cls_24', 2, 6, 'Toán TD', 't_toantuduy_2'); set('cls_24', 2, 7, 'ĐĐ', gvcn('cls_24'));
  set('cls_24', 3, 1, 'Toán', gvcn('cls_24')); set('cls_24', 3, 2, 'TV', gvcn('cls_24')); set('cls_24', 3, 3, 'TV', gvcn('cls_24'));
  set('cls_24', 3, 4, 'NT(MT)', gvcn('cls_24')); set('cls_24', 3, 5, 'CDS', 't_cds_2'); set('cls_24', 3, 6, 'TA(T-K)', 't_tatk_ism_1'); set('cls_24', 3, 7, 'TA(T-K)', 't_tatk_ism_1');
  set('cls_24', 4, 1, 'Toán', gvcn('cls_24')); set('cls_24', 4, 2, 'TV', gvcn('cls_24')); set('cls_24', 4, 3, 'TV', gvcn('cls_24'));
  set('cls_24', 4, 4, 'GDTC', 't_gdtc_tien'); set('cls_24', 4, 5, 'TA', 't_ta_tam'); set('cls_24', 4, 6, 'TA', 't_ta_tam'); set('cls_24', 4, 7, 'HĐTN(CĐ)', gvcn('cls_24'));
  set('cls_24', 5, 1, 'Toán', gvcn('cls_24')); set('cls_24', 5, 2, 'TV', gvcn('cls_24')); set('cls_24', 5, 3, 'NT(ÂN)', 't_an_chau');
  set('cls_24', 5, 4, 'TV', gvcn('cls_24')); set('cls_24', 5, 5, 'TA(BN)', 't_tabn_2'); set('cls_24', 5, 6, 'TA(BN)', 't_tabn_2'); set('cls_24', 5, 7, 'STEM', 't_stem_2');
  set('cls_24', 6, 1, 'Toán', gvcn('cls_24')); set('cls_24', 6, 2, 'TV', gvcn('cls_24')); set('cls_24', 6, 3, 'GDTC', 't_gdtc_tien');
  set('cls_24', 6, 4, 'TV', gvcn('cls_24')); set('cls_24', 6, 5, 'TNXH', gvcn('cls_24')); set('cls_24', 6, 6, 'TH', 't_th_thai');

  // 2.5
  set('cls_25', 2, 2, 'Toán', gvcn('cls_25')); set('cls_25', 2, 3, 'TV', gvcn('cls_25')); set('cls_25', 2, 4, 'TV', gvcn('cls_25'));
  set('cls_25', 2, 5, 'TH', 't_th_thai'); set('cls_25', 2, 6, 'TNXH', gvcn('cls_25')); set('cls_25', 2, 7, 'ĐĐ', gvcn('cls_25'));
  set('cls_25', 3, 1, 'Toán', gvcn('cls_25')); set('cls_25', 3, 2, 'TV', gvcn('cls_25')); set('cls_25', 3, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 3, 4, 'NT(MT)', gvcn('cls_25')); set('cls_25', 3, 5, 'TA(BN)', 't_tabn_2'); set('cls_25', 3, 6, 'TA(BN)', 't_tabn_2'); set('cls_25', 3, 7, 'STEM', 't_stem_2');
  set('cls_25', 4, 1, 'Toán', gvcn('cls_25')); set('cls_25', 4, 2, 'TV', gvcn('cls_25')); set('cls_25', 4, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 4, 4, 'HĐTN(CĐ)', gvcn('cls_25')); set('cls_25', 4, 5, 'TA(T-K)', 't_tatk_ism_2'); set('cls_25', 4, 6, 'TA(T-K)', 't_tatk_ism_2'); set('cls_25', 4, 7, 'GDTC', 't_gdtc_tien');
  set('cls_25', 5, 1, 'Toán', gvcn('cls_25')); set('cls_25', 5, 2, 'TV', gvcn('cls_25')); set('cls_25', 5, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 5, 4, 'TNXH', gvcn('cls_25')); set('cls_25', 5, 5, 'TA', 't_ta_tam'); set('cls_25', 5, 6, 'TA', 't_ta_tam'); set('cls_25', 5, 7, 'Toán TD', 't_toantuduy_2');
  set('cls_25', 6, 1, 'Toán', gvcn('cls_25')); set('cls_25', 6, 2, 'NT(ÂN)', 't_an_chau'); set('cls_25', 6, 3, 'TV', gvcn('cls_25'));
  set('cls_25', 6, 4, 'GDTC', 't_gdtc_tien'); set('cls_25', 6, 5, 'CDS', 't_cds_2'); set('cls_25', 6, 6, 'TV', gvcn('cls_25'));

  // 2.6
  set('cls_26', 2, 2, 'Toán', gvcn('cls_26')); set('cls_26', 2, 3, 'TV', gvcn('cls_26')); set('cls_26', 2, 4, 'GDTC', gvcn('cls_26'));
  set('cls_26', 2, 5, 'TV', gvcn('cls_26')); set('cls_26', 2, 6, 'TNXH', gvcn('cls_26')); set('cls_26', 2, 7, 'STEM', 't_stem_3');
  set('cls_26', 3, 1, 'Toán', gvcn('cls_26')); set('cls_26', 3, 2, 'TV', gvcn('cls_26')); set('cls_26', 3, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 3, 4, 'ĐĐ', gvcn('cls_26')); set('cls_26', 3, 5, 'TA(BN)', 't_tabn_3'); set('cls_26', 3, 6, 'TA(BN)', 't_tabn_3'); set('cls_26', 3, 7, 'NT(ÂN)', gvcn('cls_26'));
  set('cls_26', 4, 1, 'Toán', gvcn('cls_26')); set('cls_26', 4, 2, 'TV', gvcn('cls_26')); set('cls_26', 4, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 4, 4, 'HĐTN(CĐ)', gvcn('cls_26')); set('cls_26', 4, 5, 'CDS', 't_cds_2'); set('cls_26', 4, 6, 'TA(T-K)', 't_tatk_ism_2'); set('cls_26', 4, 7, 'TA(T-K)', 't_tatk_ism_2');
  set('cls_26', 5, 1, 'GDTC', gvcn('cls_26')); set('cls_26', 5, 2, 'Toán', gvcn('cls_26')); set('cls_26', 5, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 5, 4, 'TV', gvcn('cls_26')); set('cls_26', 5, 5, 'TNXH', gvcn('cls_26')); set('cls_26', 5, 6, 'Toán TD', 't_toantuduy_3'); set('cls_26', 5, 7, 'TH', 't_th_thai');
  set('cls_26', 6, 1, 'Toán', gvcn('cls_26')); set('cls_26', 6, 2, 'TV', gvcn('cls_26')); set('cls_26', 6, 3, 'TV', gvcn('cls_26'));
  set('cls_26', 6, 4, 'NT(MT)', gvcn('cls_26')); set('cls_26', 6, 5, 'TA', 't_ta_tam'); set('cls_26', 6, 6, 'TA', 't_ta_tam');
"""

print("K2 template ready")
