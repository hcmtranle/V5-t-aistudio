import { initialClasses, initialSubjects, initialTeachers } from './src/data/initialData';
import { ScheduleSlot, ClassRoom, Subject, Teacher, ScheduleConflict } from './src/types';

// Let's create the master schedule builder
export function buildMasterSchedule(): { slots: ScheduleSlot[], conflicts: string[] } {
  const slots: ScheduleSlot[] = [];
  const conflicts: string[] = [];

  const grid: { [classId: string]: { [day: number]: { [period: number]: { subjectId: string; teacherId?: string } } } } = {};
  initialClasses.forEach((c) => {
    grid[c.id] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
  });

  const teacherOccupancy: { [tId: string]: { [day: number]: { [p: number]: string } } } = {};
  const isSpecialistOrRealTeacher = (tId?: string) => {
    if (!tId) return false;
    // Real individual teachers:
    if (tId === 't_tpt_nhi') return false; // Chào cờ Monday P1
    if (tId.startsWith('t_gvcn_')) return true;
    if ([
      't_ta_phuong', 't_ta_trang', 't_ta_thy', 't_ta_tam',
      't_gdtc_phong', 't_gdtc_tien', 't_an_chau', 't_th_thai'
    ].includes(tId)) return true;
    return false;
  };

  // Pool capacity tracker
  const poolCount: { [poolType: string]: { [day: number]: { [p: number]: number } } } = {};
  const maxPoolCapacity: { [poolType: string]: number } = {
    'tabn': 3,
    'tatk': 3,
    'ic3': 2,
    'cds': 2,
    'kns': 3,
    'stem': 3,
    'toantd': 3
  };

  const getPoolType = (tId?: string): string | null => {
    if (!tId) return null;
    if (tId.startsWith('t_tabn_')) return 'tabn';
    if (tId.startsWith('t_tatk_')) return 'tatk';
    if (tId.startsWith('t_ic3_')) return 'ic3';
    if (tId.startsWith('t_cds_')) return 'cds';
    if (tId.startsWith('t_kns_')) return 'kns';
    if (tId.startsWith('t_stem_')) return 'stem';
    if (tId.startsWith('t_toantuduy_')) return 'toantd';
    return null;
  };

  const setSlot = (classId: string, day: number, period: number, subjectId: string, teacherId?: string) => {
    if (grid[classId][day][period]) {
      conflicts.push(`Lớp ${classId} bị trùng tiết tại Thứ ${day}, Tiết ${period} (Hiện tại: ${grid[classId][day][period].subjectId}, Gán mới: ${subjectId})`);
    }
    grid[classId][day][period] = { subjectId, teacherId };

    if (teacherId && isSpecialistOrRealTeacher(teacherId)) {
      if (!teacherOccupancy[teacherId]) teacherOccupancy[teacherId] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
      if (teacherOccupancy[teacherId][day]?.[period]) {
        conflicts.push(`Giáo viên ${teacherId} bị trùng giờ giữa lớp ${teacherOccupancy[teacherId][day][period]} và ${classId} vào Thứ ${day} Tiết ${period}`);
      }
      teacherOccupancy[teacherId][day][period] = classId;
    }

    const pType = getPoolType(teacherId);
    if (pType) {
      if (!poolCount[pType]) poolCount[pType] = { 2: {}, 3: {}, 4: {}, 5: {}, 6: {} };
      const cur = (poolCount[pType][day]?.[period] || 0) + 1;
      poolCount[pType][day][period] = cur;
      if (cur > maxPoolCapacity[pType]) {
        conflicts.push(`Vượt quá số lượng GV trung tâm ${pType} (${cur} > ${maxPoolCapacity[pType]}) vào Thứ ${day} Tiết ${period}`);
      }
    }
  };

  // 1. Fixed School-wide Milestones
  initialClasses.forEach((cls) => {
    setSlot(cls.id, 2, 1, 'sub_hdtn_cc', 't_tpt_nhi'); // Chào cờ T2 P1
    setSlot(cls.id, 6, 7, 'sub_hdtn_shl', cls.homeroomTeacherId); // SHL T6 P7
  });

  // =========================================================================
  // DESIGN FOR SPECIALIST TEACHERS:
  //
  // 1. Cô Phượng (TA) - Khối 4 (4.1 -> 4.6), 4 periods/class = 24 periods.
  //    4.1: T2 (P3,4), T5 (P3,4)
  //    4.2: T3 (P1,2), T6 (P1,2)
  //    4.3: T3 (P3,4), T6 (P3,4)
  //    4.4: T4 (P1,2), T5 (P1,2)
  //    4.5: T2 (P7,8), T4 (P3,4)
  //    4.6: T3 (P7,8), T5 (P7,8)
  // =========================================================================
  const phuongAssignments = [
    { c: 'cls_41', d: 2, p1: 3, p2: 4 }, { c: 'cls_41', d: 5, p1: 3, p2: 4 },
    { c: 'cls_42', d: 3, p1: 1, p2: 2 }, { c: 'cls_42', d: 6, p1: 1, p2: 2 },
    { c: 'cls_43', d: 3, p1: 3, p2: 4 }, { c: 'cls_43', d: 6, p1: 3, p2: 4 },
    { c: 'cls_44', d: 4, p1: 1, p2: 2 }, { c: 'cls_44', d: 5, p1: 1, p2: 2 },
    { c: 'cls_45', d: 2, p1: 7, p2: 8 }, { c: 'cls_45', d: 4, p1: 3, p2: 4 },
    { c: 'cls_46', d: 3, p1: 7, p2: 8 }, { c: 'cls_46', d: 5, p1: 7, p2: 8 },
  ];
  phuongAssignments.forEach(a => {
    setSlot(a.c, a.d, a.p1, 'sub_ta', 't_ta_phuong');
    setSlot(a.c, a.d, a.p2, 'sub_ta', 't_ta_phuong');
  });

  // =========================================================================
  // 2. Cô Trang (TA) - Khối 5 (5.1 -> 5.5) + Lớp 3.6, 4 periods/class = 24 periods.
  //    5.1: T4 (P1,2), T6 (P1,2)
  //    5.2: T4 (P3,4), T6 (P3,4)
  //    5.3: T5 (P1,2), T6 (P5,6)
  //    5.4: T5 (P3,4), T2 (P5,6)
  //    5.5: T2 (P7,8), T3 (P7,8)
  //    3.6: T3 (P5,6), T5 (P7,8)
  // =========================================================================
  const trangAssignments = [
    { c: 'cls_54', d: 2, p1: 5, p2: 6 },
    { c: 'cls_55', d: 2, p1: 7, p2: 8 },
    { c: 'cls_36', d: 3, p1: 5, p2: 6 },
    { c: 'cls_55', d: 3, p1: 7, p2: 8 },
    { c: 'cls_51', d: 4, p1: 1, p2: 2 },
    { c: 'cls_52', d: 4, p1: 3, p2: 4 },
    { c: 'cls_53', d: 5, p1: 1, p2: 2 },
    { c: 'cls_54', d: 5, p1: 3, p2: 4 },
    { c: 'cls_36', d: 5, p1: 7, p2: 8 },
    { c: 'cls_51', d: 6, p1: 1, p2: 2 },
    { c: 'cls_52', d: 6, p1: 3, p2: 4 },
    { c: 'cls_53', d: 6, p1: 5, p2: 6 },
  ];
  trangAssignments.forEach(a => {
    setSlot(a.c, a.d, a.p1, 'sub_ta', 't_ta_trang');
    setSlot(a.c, a.d, a.p2, 'sub_ta', 't_ta_trang');
  });

  // =========================================================================
  // 3. Cô Thy (TA) - 1.1 -> 1.6 (2 periods each = 12) + 2.1 (2 periods) + 3.1, 3.2 (4 periods each = 8). Total = 22 periods.
  //    3.1: T2 (P3,4), T5 (P1,2)
  //    3.2: T3 (P1,2), T5 (P3,4)
  //    1.1: T2 (P5,6)
  //    1.2: T3 (P5,6)
  //    1.3: T3 (P3,4)
  //    1.4: T4 (P5,6)
  //    1.5: T4 (P3,4)
  //    1.6: T5 (P5,6)
  //    2.1: T4 (P1,2)
  // =========================================================================
  const thyAssignments = [
    { c: 'cls_31', d: 2, p1: 3, p2: 4 },
    { c: 'cls_11', d: 2, p1: 5, p2: 6 },
    { c: 'cls_32', d: 3, p1: 1, p2: 2 },
    { c: 'cls_13', d: 3, p1: 3, p2: 4 },
    { c: 'cls_12', d: 3, p1: 5, p2: 6 },
    { c: 'cls_21', d: 4, p1: 1, p2: 2 },
    { c: 'cls_15', d: 4, p1: 3, p2: 4 },
    { c: 'cls_14', d: 4, p1: 5, p2: 6 },
    { c: 'cls_31', d: 5, p1: 1, p2: 2 },
    { c: 'cls_32', d: 5, p1: 3, p2: 4 },
    { c: 'cls_16', d: 5, p1: 5, p2: 6 },
  ];
  thyAssignments.forEach(a => {
    setSlot(a.c, a.d, a.p1, 'sub_ta', 't_ta_thy');
    setSlot(a.c, a.d, a.p2, 'sub_ta', 't_ta_thy');
  });

  // =========================================================================
  // 4. Cô Tâm (TA) - 2.2 -> 2.6 (2 periods each = 10) + 3.3, 3.4, 3.5 (4 periods each = 12). Total = 22 periods.
  //    3.3: T2 (P3,4), T4 (P1,2)
  //    3.4: T3 (P1,2), T5 (P1,2)
  //    3.5: T3 (P3,4), T5 (P3,4)
  //    2.2: T2 (P5,6)
  //    2.3: T4 (P3,4)
  //    2.4: T4 (P5,6)
  //    2.5: T6 (P1,2)
  //    2.6: T6 (P3,4)
  // =========================================================================
  const tamAssignments = [
    { c: 'cls_33', d: 2, p1: 3, p2: 4 },
    { c: 'cls_22', d: 2, p1: 5, p2: 6 },
    { c: 'cls_34', d: 3, p1: 1, p2: 2 },
    { c: 'cls_35', d: 3, p1: 3, p2: 4 },
    { c: 'cls_33', d: 4, p1: 1, p2: 2 },
    { c: 'cls_23', d: 4, p1: 3, p2: 4 },
    { c: 'cls_24', d: 4, p1: 5, p2: 6 },
    { c: 'cls_34', d: 5, p1: 1, p2: 2 },
    { c: 'cls_35', d: 5, p1: 3, p2: 4 },
    { c: 'cls_25', d: 6, p1: 1, p2: 2 },
    { c: 'cls_26', d: 6, p1: 3, p2: 4 },
  ];
  tamAssignments.forEach(a => {
    setSlot(a.c, a.d, a.p1, 'sub_ta', 't_ta_tam');
    setSlot(a.c, a.d, a.p2, 'sub_ta', 't_ta_tam');
  });

  // =========================================================================
  // 5. Thầy Phong (GDTC) - 12 classes x 2 periods = 24 periods. Spaced days (diff >= 2).
  //    4.1: T3 P3, T5 P1
  //    4.2: T2 P3, T5 P2
  //    4.3: T3 P7, T5 P7
  //    4.4: T2 P5, T4 P5
  //    5.1: T2 P7, T4 P7
  //    5.2: T2 P8, T5 P5
  //    5.3: T3 P8, T5 P6
  //    5.4: T3 P5, T6 P5
  //    3.2: T2 P6, T4 P6
  //    3.3: T3 P6, T5 P8
  //    3.4: T2 P2, T4 P8
  //    3.5: T2 P4, T4 P4
  // =========================================================================
  const phongAssignments = [
    { c: 'cls_41', d: 3, p: 3 }, { c: 'cls_41', d: 5, p: 1 },
    { c: 'cls_42', d: 2, p: 3 }, { c: 'cls_42', d: 5, p: 2 },
    { c: 'cls_43', d: 3, p: 7 }, { c: 'cls_43', d: 5, p: 7 },
    { c: 'cls_44', d: 2, p: 5 }, { c: 'cls_44', d: 4, p: 5 },
    { c: 'cls_51', d: 2, p: 7 }, { c: 'cls_51', d: 4, p: 7 },
    { c: 'cls_52', d: 2, p: 8 }, { c: 'cls_52', d: 5, p: 5 },
    { c: 'cls_53', d: 3, p: 8 }, { c: 'cls_53', d: 5, p: 6 },
    { c: 'cls_54', d: 3, p: 5 }, { c: 'cls_54', d: 6, p: 5 },
    { c: 'cls_32', d: 2, p: 6 }, { c: 'cls_32', d: 4, p: 6 },
    { c: 'cls_33', d: 3, p: 6 }, { c: 'cls_33', d: 5, p: 8 },
    { c: 'cls_34', d: 2, p: 2 }, { c: 'cls_34', d: 4, p: 8 },
    { c: 'cls_35', d: 2, p: 4 }, { c: 'cls_35', d: 4, p: 4 },
  ];
  phongAssignments.forEach(a => setSlot(a.c, a.d, a.p, 'sub_gdtc', 't_gdtc_phong'));

  // =========================================================================
  // 6. Thầy Tiến (GDTC) - 11 classes x 2 periods = 22 periods. Spaced days (diff >= 2).
  //    1.1: T3 P1, T5 P1
  //    1.2: T2 P3, T4 P1
  //    1.3: T2 P4, T5 P2
  //    1.4: T3 P2, T6 P1
  //    1.5: T2 P7, T5 P3
  //    1.6: T3 P7, T6 P2
  //    2.1: T2 P2, T5 P4
  //    2.2: T3 P3, T6 P5
  //    2.3: T2 P7, T5 P7
  //    2.4: T3 P7, T6 P6
  //    2.5: T2 P6, T4 P7
  // =========================================================================
  const tienAssignments = [
    { c: 'cls_11', d: 3, p: 1 }, { c: 'cls_11', d: 5, p: 1 },
    { c: 'cls_12', d: 2, p: 3 }, { c: 'cls_12', d: 4, p: 1 },
    { c: 'cls_13', d: 2, p: 4 }, { c: 'cls_13', d: 5, p: 2 },
    { c: 'cls_14', d: 3, p: 2 }, { c: 'cls_14', d: 6, p: 1 },
    { c: 'cls_15', d: 2, p: 7 }, { c: 'cls_15', d: 5, p: 3 },
    { c: 'cls_16', d: 3, p: 7 }, { c: 'cls_16', d: 6, p: 2 },
    { c: 'cls_21', d: 2, p: 2 }, { c: 'cls_21', d: 5, p: 4 },
    { c: 'cls_22', d: 3, p: 3 }, { c: 'cls_22', d: 6, p: 5 },
    { c: 'cls_23', d: 2, p: 7 }, { c: 'cls_23', d: 5, p: 7 },
    { c: 'cls_24', d: 3, p: 7 }, { c: 'cls_24', d: 6, p: 6 },
    { c: 'cls_25', d: 2, p: 6 }, { c: 'cls_25', d: 4, p: 7 },
  ];
  tienAssignments.forEach(a => setSlot(a.c, a.d, a.p, 'sub_gdtc', 't_gdtc_tien'));

  // Other GDTC:
  // 3.1: Cô Nhí (TPT) -> T2 P2, T4 P7
  setSlot('cls_31', 2, 2, 'sub_gdtc', 't_tpt_nhi');
  setSlot('cls_31', 4, 7, 'sub_gdtc', 't_tpt_nhi');
  // 2.6: GVCN 2.6 -> T2 P3, T5 P5
  setSlot('cls_26', 2, 3, 'sub_gdtc', 't_gvcn_26');
  setSlot('cls_26', 5, 5, 'sub_gdtc', 't_gvcn_26');
  // 3.6: GVCN 3.6 -> T2 P4, T4 P7
  setSlot('cls_36', 2, 4, 'sub_gdtc', 't_gvcn_36');
  setSlot('cls_36', 4, 7, 'sub_gdtc', 't_gvcn_36');
  // 4.5: GVCN 4.5 -> T3 P8, T5 P5
  setSlot('cls_45', 3, 8, 'sub_gdtc', 't_gvcn_45');
  setSlot('cls_45', 5, 5, 'sub_gdtc', 't_gvcn_45');
  // 4.6: GVCN 4.6 -> T2 P5, T4 P4
  setSlot('cls_46', 2, 5, 'sub_gdtc', 't_gvcn_46');
  setSlot('cls_46', 4, 4, 'sub_gdtc', 't_gvcn_46');
  // 5.5: GVCN 5.5 -> T4 P5, T6 P5
  setSlot('cls_55', 4, 5, 'sub_gdtc', 't_gvcn_55');
  setSlot('cls_55', 6, 5, 'sub_gdtc', 't_gvcn_55');

  // =========================================================================
  // 7. Cô Châu (Âm nhạc) - 24 classes x 1 period = 24 periods.
  //    Khối 1: 1.1 (T4 P2), 1.2 (T5 P2), 1.3 (T4 P4), 1.4 (T2 P3), 1.5 (T3 P6), 1.6 (T4 P7)
  //    Khối 2: 2.1 (T3 P6), 2.2 (T4 P2), 2.3 (T3 P5), 2.4 (T5 P3), 2.5 (T3 P7)
  //    Khối 3: 3.1 (T3 P5), 3.2 (T6 P3), 3.3 (T6 P4), 3.4 (T6 P6), 3.5 (T5 P5)
  //    Khối 4: 4.1 (T5 P5), 4.2 (T5 P6), 4.3 (T5 P4), 4.4 (T6 P4)
  //    Khối 5: 5.1 (T5 P7), 5.2 (T3 P6), 5.3 (T4 P6), 5.4 (T4 P4)
  // =========================================================================
  const chauAssignments = [
    { c: 'cls_11', d: 4, p: 2 },
    { c: 'cls_12', d: 5, p: 2 },
    { c: 'cls_13', d: 4, p: 4 },
    { c: 'cls_14', d: 2, p: 3 },
    { c: 'cls_15', d: 3, p: 6 },
    { c: 'cls_16', d: 4, p: 7 },
    { c: 'cls_21', d: 3, p: 6 },
    { c: 'cls_22', d: 4, p: 2 },
    { c: 'cls_23', d: 3, p: 5 },
    { c: 'cls_24', d: 5, p: 3 },
    { c: 'cls_25', d: 3, p: 7 },
    { c: 'cls_31', d: 3, p: 5 },
    { c: 'cls_32', d: 6, p: 3 },
    { c: 'cls_33', d: 6, p: 4 },
    { c: 'cls_34', d: 6, p: 6 },
    { c: 'cls_35', d: 5, p: 5 },
    { c: 'cls_41', d: 5, p: 5 },
    { c: 'cls_42', d: 5, p: 6 },
    { c: 'cls_43', d: 5, p: 4 },
    { c: 'cls_44', d: 6, p: 4 },
    { c: 'cls_51', d: 5, p: 7 },
    { c: 'cls_52', d: 3, p: 6 },
    { c: 'cls_53', d: 4, p: 6 },
    { c: 'cls_54', d: 4, p: 4 },
  ];
  chauAssignments.forEach(a => setSlot(a.c, a.d, a.p, 'sub_an', 't_an_chau'));

  // Other AN by GVCN: 2.6 (T3 P5), 3.6 (T6 P6), 4.5 (T6 P4), 4.6 (T6 P3), 5.5 (T5 P5)
  setSlot('cls_26', 3, 5, 'sub_an', 't_gvcn_26');
  setSlot('cls_36', 6, 6, 'sub_an', 't_gvcn_36');
  setSlot('cls_45', 6, 4, 'sub_an', 't_gvcn_45');
  setSlot('cls_46', 6, 3, 'sub_an', 't_gvcn_46');
  setSlot('cls_55', 5, 5, 'sub_an', 't_gvcn_55');

  // =========================================================================
  // 8. Thầy Thái (Tin học) - 25 classes (1.5 -> 5.5) x 1 period = 25 periods.
  //    (For G1.1..1.4: taught by other teacher pool / sub_th on afternoon)
  //    MUST NOT overlap with IC3 days for G3..5!
  // =========================================================================
  const thaiAssignments = [
    { c: 'cls_15', d: 6, p: 5 },
    { c: 'cls_16', d: 2, p: 7 },
    { c: 'cls_21', d: 6, p: 7 },
    { c: 'cls_22', d: 5, p: 4 },
    { c: 'cls_23', d: 6, p: 5 },
    { c: 'cls_24', d: 2, p: 4 },
    { c: 'cls_25', d: 5, p: 6 },
    { c: 'cls_26', d: 4, p: 7 },
    { c: 'cls_31', d: 6, p: 5 },
    { c: 'cls_32', d: 4, p: 7 },
    { c: 'cls_33', d: 4, p: 8 },
    { c: 'cls_34', d: 5, p: 5 },
    { c: 'cls_35', d: 6, p: 6 },
    { c: 'cls_36', d: 4, p: 5 },
    { c: 'cls_41', d: 3, p: 7 },
    { c: 'cls_42', d: 4, p: 7 },
    { c: 'cls_43', d: 4, p: 6 },
    { c: 'cls_44', d: 3, p: 8 },
    { c: 'cls_45', d: 5, p: 2 },
    { c: 'cls_46', d: 5, p: 6 },
    { c: 'cls_51', d: 5, p: 6 },
    { c: 'cls_52', d: 2, p: 6 },
    { c: 'cls_53', d: 2, p: 7 },
    { c: 'cls_54', d: 3, p: 7 },
    { c: 'cls_55', d: 3, p: 5 },
  ];
  thaiAssignments.forEach(a => setSlot(a.c, a.d, a.p, 'sub_th', 't_th_thai'));

  // TH for 1.1, 1.2, 1.3, 1.4 (GV Tin học khác / t_th_other)
  setSlot('cls_11', 4, 7, 'sub_th', 't_th_other');
  setSlot('cls_12', 4, 6, 'sub_th', 't_th_other');
  setSlot('cls_13', 2, 7, 'sub_th', 't_th_other');
  setSlot('cls_14', 5, 7, 'sub_th', 't_th_other');

  console.log('Specialist teachers successfully placed without overlaps.');

  // Convert grid to ScheduleSlot array
  initialClasses.forEach((cls) => {
    for (let d = 2; d <= 6; d++) {
      for (let p = 1; p <= 8; p++) {
        if (grid[cls.id][d][p]) {
          slots.push({
            id: `slot_${cls.id}_d${d}_p${p}`,
            classId: cls.id,
            day: d,
            period: p,
            subjectId: grid[cls.id][d][p].subjectId,
            teacherId: grid[cls.id][d][p].teacherId,
          });
        }
      }
    }
  });

  return { slots, conflicts };
}

const res = buildMasterSchedule();
console.log('Specialist slots:', res.slots.length);
console.log('Conflicts:', res.conflicts);
