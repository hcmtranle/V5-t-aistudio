import json
import subprocess
import random
import sys

# Classes
classes = [
    # K1
    {"id": "cls_11", "name": "1.1", "grade": 1, "gvcn": "t_gvcn_11", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_thy", "th": "t_th_tao"},
    {"id": "cls_12", "name": "1.2", "grade": 1, "gvcn": "t_gvcn_12", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_thy", "th": "t_th_tao"},
    {"id": "cls_13", "name": "1.3", "grade": 1, "gvcn": "t_gvcn_13", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_thy", "th": "t_th_tao"},
    {"id": "cls_14", "name": "1.4", "grade": 1, "gvcn": "t_gvcn_14", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_thy", "th": "t_th_tao"},
    {"id": "cls_15", "name": "1.5", "grade": 1, "gvcn": "t_gvcn_15", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_thy", "th": "t_th_thai"},
    {"id": "cls_16", "name": "1.6", "grade": 1, "gvcn": "t_gvcn_16", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_thy", "th": "t_th_thai"},
    # K2
    {"id": "cls_21", "name": "2.1", "grade": 2, "gvcn": "t_gvcn_21", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_thy", "th": "t_th_thai"},
    {"id": "cls_22", "name": "2.2", "grade": 2, "gvcn": "t_gvcn_22", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_tam", "th": "t_th_thai"},
    {"id": "cls_23", "name": "2.3", "grade": 2, "gvcn": "t_gvcn_23", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_tam", "th": "t_th_thai"},
    {"id": "cls_24", "name": "2.4", "grade": 2, "gvcn": "t_gvcn_24", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_tam", "th": "t_th_thai"},
    {"id": "cls_25", "name": "2.5", "grade": 2, "gvcn": "t_gvcn_25", "an": "t_an_chau", "gdtc": "t_gdtc_tien", "ta": "t_ta_tam", "th": "t_th_thai"},
    {"id": "cls_26", "name": "2.6", "grade": 2, "gvcn": "t_gvcn_26", "an": "t_gvcn_26", "gdtc": "t_gvcn_26", "ta": "t_ta_tam", "th": "t_th_thai"},
    # K3
    {"id": "cls_31", "name": "3.1", "grade": 3, "gvcn": "t_gvcn_31", "an": "t_an_chau", "gdtc": "t_tpt_nhi", "ta": "t_ta_thy", "th": "t_th_thai"},
    {"id": "cls_32", "name": "3.2", "grade": 3, "gvcn": "t_gvcn_32", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_thy", "th": "t_th_thai"},
    {"id": "cls_33", "name": "3.3", "grade": 3, "gvcn": "t_gvcn_33", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_tam", "th": "t_th_thai"},
    {"id": "cls_34", "name": "3.4", "grade": 3, "gvcn": "t_gvcn_34", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_tam", "th": "t_th_thai"},
    {"id": "cls_35", "name": "3.5", "grade": 3, "gvcn": "t_gvcn_35", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_tam", "th": "t_th_thai"},
    {"id": "cls_36", "name": "3.6", "grade": 3, "gvcn": "t_gvcn_36", "an": "t_gvcn_36", "gdtc": "t_gvcn_36", "ta": "t_ta_trang", "th": "t_th_thai"},
    # K4
    {"id": "cls_41", "name": "4.1", "grade": 4, "gvcn": "t_gvcn_41", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_phuong", "th": "t_th_thai"},
    {"id": "cls_42", "name": "4.2", "grade": 4, "gvcn": "t_gvcn_42", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_phuong", "th": "t_th_thai"},
    {"id": "cls_43", "name": "4.3", "grade": 4, "gvcn": "t_gvcn_43", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_phuong", "th": "t_th_thai"},
    {"id": "cls_44", "name": "4.4", "grade": 4, "gvcn": "t_gvcn_44", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_phuong", "th": "t_th_thai"},
    {"id": "cls_45", "name": "4.5", "grade": 4, "gvcn": "t_gvcn_45", "an": "t_gvcn_45", "gdtc": "t_gvcn_45", "ta": "t_ta_phuong", "th": "t_th_thai"},
    {"id": "cls_46", "name": "4.6", "grade": 4, "gvcn": "t_gvcn_46", "an": "t_gvcn_46", "gdtc": "t_gvcn_46", "ta": "t_ta_phuong", "th": "t_th_thai"},
    # K5
    {"id": "cls_51", "name": "5.1", "grade": 5, "gvcn": "t_gvcn_51", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_trang", "th": "t_th_thai"},
    {"id": "cls_52", "name": "5.2", "grade": 5, "gvcn": "t_gvcn_52", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_trang", "th": "t_th_thai"},
    {"id": "cls_53", "name": "5.3", "grade": 5, "gvcn": "t_gvcn_53", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_trang", "th": "t_th_thai"},
    {"id": "cls_54", "name": "5.4", "grade": 5, "gvcn": "t_gvcn_54", "an": "t_an_chau", "gdtc": "t_gdtc_phong", "ta": "t_ta_trang", "th": "t_th_thai"},
    {"id": "cls_55", "name": "5.5", "grade": 5, "gvcn": "t_gvcn_55", "an": "t_gvcn_55", "gdtc": "t_gvcn_55", "ta": "t_ta_trang", "th": "t_th_thai"},
]

print("Script template ready")
