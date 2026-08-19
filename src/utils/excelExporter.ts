import * as XLSX from 'xlsx';
import { ClassRoom, Subject, Teacher, ScheduleSlot, SchoolInfo } from '../types';

export function exportTimetableToExcel(
  slots: ScheduleSlot[],
  classes: ClassRoom[],
  teachers: Teacher[],
  subjects: Subject[],
  schoolInfo: SchoolInfo = {
    name: 'TRƯỜNG TIỂU HỌC NGUYỄN AN KHƯƠNG',
    headerOrg: 'ỦY BAN NHÂN DÂN PHƯỜNG ĐÔNG HƯNG THUẬN',
    year: '2026-2027',
    title: 'THỜI KHOÁ BIỂU',
  }
) {
  const wb = XLSX.utils.book_new();

  const classMap = new Map(classes.map((c) => [c.id, c]));
  const teacherMap = new Map(teachers.map((t) => [t.id, t]));
  const subjectMap = new Map(subjects.map((s) => [s.id, s]));

  const periodsTemplate = [
    { p: 1, label: '7:45 - 8:20', name: 'Tiết 1' },
    { p: 2, label: '8:25 - 9:00', name: 'Tiết 2' },
    { p: 0, label: 'RA CHƠI', name: 'RA CHƠI' },
    { p: 3, label: '9:35 - 10:10', name: 'Tiết 3' },
    { p: 4, label: '10:15 - 10:50', name: 'Tiết 4' },
    { p: -1, label: 'NGHỈ TRƯA', name: 'NGHỈ TRƯA' },
    { p: 5, label: '13:30 - 14:05', name: 'Tiết 1 (Chiều)' },
    { p: 6, label: '14:10 - 14:45', name: 'Tiết 2 (Chiều)' },
    { p: -2, label: 'RA CHƠI', name: 'RA CHƠI' },
    { p: 7, label: '15:15 - 15:50', name: 'Tiết 3 (Chiều)' },
    { p: 8, label: '15:55 - 16:30', name: 'Tiết 4 (CLB)' },
  ];

  // Helper function to build a class matrix for a grade
  function buildGradeGrid(gradeNumber: number) {
    const gradeClasses = classes.filter((c) => c.grade === gradeNumber);
    const data: any[][] = [
      [schoolInfo.headerOrg],
      [schoolInfo.name],
      [`THỜI KHOÁ BIỂU KHỐI ${gradeNumber} - NĂM HỌC ${schoolInfo.year}`],
      [],
    ];

    // Row 1: Header Class Name
    const rClass: any[] = ['Thời gian', 'Tiết'];
    gradeClasses.forEach((cls) => {
      rClass.push(`LỚP ${cls.name}`, '', '', '', '');
    });
    data.push(rClass);

    // Row 2: Days of week
    const rDays: any[] = ['', ''];
    gradeClasses.forEach(() => {
      rDays.push('HAI', 'BA', 'TƯ', 'NĂM', 'SÁU');
    });
    data.push(rDays);

    // Period rows
    periodsTemplate.forEach((item) => {
      if (item.p <= 0) {
        const breakRow: any[] = [item.label, item.name];
        gradeClasses.forEach(() => {
          breakRow.push('-', '-', '-', '-', '-');
        });
        data.push(breakRow);
      } else {
        const pRow: any[] = [item.label, item.name];
        gradeClasses.forEach((cls) => {
          for (let d = 2; d <= 6; d++) {
            const slot = slots.find((s) => s.classId === cls.id && s.day === d && s.period === item.p);
            if (slot) {
              const sub = subjectMap.get(slot.subjectId);
              pRow.push(sub ? sub.shortName : slot.subjectId);
            } else {
              pRow.push('');
            }
          }
        });
        data.push(pRow);
      }
    });

    // Total row
    const totalRow: any[] = ['Tổng tiết', '35'];
    gradeClasses.forEach((cls) => {
      const clsSlots = slots.filter((s) => s.classId === cls.id);
      totalRow.push(clsSlots.length.toString(), '', '', '', '');
    });
    data.push(totalRow);

    return data;
  }

  // --- SHEET 1 to 5: TKB Từng Khối 1, 2, 3, 4, 5 (Đúng mẫu Trang 1 -> 13 của PDF) ---
  for (let g = 1; g <= 5; g++) {
    const gradeData = buildGradeGrid(g);
    const ws = XLSX.utils.aoa_to_sheet(gradeData);
    XLSX.utils.book_append_sheet(wb, ws, `TKB Khối ${g}`);
  }

  // --- SHEET 6: TKB Toàn Trường (Trải Ngang 29 Lớp) ---
  const allGridData: any[][] = [
    [schoolInfo.headerOrg],
    [schoolInfo.name],
    [`THỜI KHOÁ BIỂU TOÀN TRƯỜNG (29 LỚP) - NĂM HỌC ${schoolInfo.year}`],
    [],
  ];
  const allClassRow: any[] = ['Thời gian', 'Tiết'];
  classes.forEach((cls) => {
    allClassRow.push(cls.name, '', '', '', '');
  });
  allGridData.push(allClassRow);
  const allDaysRow: any[] = ['', ''];
  classes.forEach(() => {
    allDaysRow.push('HAI', 'BA', 'TƯ', 'NĂM', 'SÁU');
  });
  allGridData.push(allDaysRow);

  periodsTemplate.forEach((item) => {
    if (item.p <= 0) {
      const breakRow: any[] = [item.label, item.name];
      classes.forEach(() => {
        breakRow.push('-', '-', '-', '-', '-');
      });
      allGridData.push(breakRow);
    } else {
      const pRow: any[] = [item.label, item.name];
      classes.forEach((cls) => {
        for (let d = 2; d <= 6; d++) {
          const slot = slots.find((s) => s.classId === cls.id && s.day === d && s.period === item.p);
          if (slot) {
            const sub = subjectMap.get(slot.subjectId);
            pRow.push(sub ? sub.shortName : slot.subjectId);
          } else {
            pRow.push('');
          }
        }
      });
      allGridData.push(pRow);
    }
  });
  const allGridWs = XLSX.utils.aoa_to_sheet(allGridData);
  XLSX.utils.book_append_sheet(wb, allGridWs, 'TKB Toàn Trường 29 Lớp');

  // --- SHEET 7: BẢNG TỪNG BỘ MÔN TIẾNG ANH (Như Trang 14-15 PDF) ---
  // Mỗi Giáo viên Tiếng Anh / Giáo viên Bản ngữ / GV Toán Khoa có 1 bảng riêng, mỗi ô là 1 lớp!
  const englishTeachers = teachers.filter((t) =>
    (t.subjectIds || []).some((sid) => sid.includes('ta')) || t.id.includes('ta')
  );

  const englishSheetData: any[][] = [
    [schoolInfo.headerOrg],
    [schoolInfo.name],
    [`THỜI KHÓA BIỂU BỘ MÔN TIẾNG ANH (BỘ GD - BẢN NGỮ - TOÁN KHOA) - NĂM HỌC ${schoolInfo.year}`],
    [],
  ];

  englishTeachers.forEach((tch) => {
    englishSheetData.push([`THỜI KHÓA BIỂU GIÁO VIÊN: ${tch.name.toUpperCase()} (${tch.shortName})`]);
    englishSheetData.push(['THỜI GIAN', 'Tiết', 'THỨ HAI', 'THỨ BA', 'THỨ TƯ', 'THỨ NĂM', 'THỨ SÁU']);

    periodsTemplate.forEach((item) => {
      if (item.p <= 0) {
        englishSheetData.push([item.label, item.name, '-', '-', '-', '-', '-']);
      } else {
        const row: any[] = [item.label, item.name];
        for (let d = 2; d <= 6; d++) {
          const slot = slots.find((s) => s.teacherId === tch.id && s.day === d && s.period === item.p);
          if (slot) {
            const cls = classMap.get(slot.classId);
            const isCenter = slot.subjectId === 'sub_tabn' ? ' (BN)' : slot.subjectId === 'sub_tatk' ? ' (TK)' : '';
            row.push(`${cls?.name || slot.classId}${isCenter}`);
          } else {
            row.push('');
          }
        }
        englishSheetData.push(row);
      }
    });

    englishSheetData.push([]);
    englishSheetData.push([]);
  });

  const englishWs = XLSX.utils.aoa_to_sheet(englishSheetData);
  XLSX.utils.book_append_sheet(wb, englishWs, 'TKB Môn Tiếng Anh');

  // --- SHEET 8: BẢNG TỪNG BỘ MÔN THỂ DỤC & ÂM NHẠC (Như Trang 16-17 PDF) ---
  const peAndMusicTeachers = teachers.filter((t) =>
    (t.subjectIds || []).some((sid) => sid === 'sub_gdtc' || sid === 'sub_an') || t.id.includes('gdtc') || t.id.includes('an')
  );

  const peMusicData: any[][] = [
    [schoolInfo.headerOrg],
    [schoolInfo.name],
    [`THỜI KHÓA BIỂU MÔN GIÁO DỤC THỂ CHẤT & ÂM NHẠC - NĂM HỌC ${schoolInfo.year}`],
    [],
  ];

  peAndMusicTeachers.forEach((tch) => {
    const subName = (tch.subjectIds || []).includes('sub_an') ? 'MÔN ÂM NHẠC' : 'MÔN GIÁO DỤC THỂ CHẤT';
    peMusicData.push([`THỜI KHÓA BIỂU ${subName} - GIÁO VIÊN: ${tch.name.toUpperCase()}`]);
    peMusicData.push(['THỜI GIAN', 'Tiết', 'THỨ HAI', 'THỨ BA', 'THỨ TƯ', 'THỨ NĂM', 'THỨ SÁU']);

    periodsTemplate.forEach((item) => {
      if (item.p <= 0) {
        peMusicData.push([item.label, item.name, '-', '-', '-', '-', '-']);
      } else {
        const row: any[] = [item.label, item.name];
        for (let d = 2; d <= 6; d++) {
          const slot = slots.find((s) => s.teacherId === tch.id && s.day === d && s.period === item.p);
          if (slot) {
            const cls = classMap.get(slot.classId);
            row.push(cls?.name || slot.classId);
          } else {
            row.push('');
          }
        }
        peMusicData.push(row);
      }
    });

    peMusicData.push([]);
    peMusicData.push([]);
  });

  const peMusicWs = XLSX.utils.aoa_to_sheet(peMusicData);
  XLSX.utils.book_append_sheet(wb, peMusicWs, 'TKB Thể Dục & Âm Nhạc');

  // --- SHEET 9: BẢNG TIN HỌC & CLB BUỔI CHIỀU (Như Trang 18 -> 23 PDF) ---
  const clbGroups = [
    { title: 'THỜI KHÓA BIỂU MÔN TIN HỌC (GDPT 2018) - THẦY BÙI MINH THÁI', subId: 'sub_th' },
    { title: 'THỜI KHÓA BIỂU CLB STEM - GIÁO VIÊN: TRUNG TÂM GIÁO DỤC SÀI GÒN', subId: 'sub_stem' },
    { title: 'THỜI KHÓA BIỂU CLB TOÁN TƯ DUY - CÔNG TY GD KỸ NĂNG NGÔI SAO', subId: 'sub_toantd' },
    { title: 'THỜI KHÓA BIỂU CLB CÔNG DÂN SỐ (CDS LỚP 1, 2) - GD SÀI GÒN', subId: 'sub_cds' },
    { title: 'THỜI KHÓA BIỂU CLB KỸ NĂNG SỐNG (KNS) - TRUNG TÂM KNS', subId: 'sub_kns' },
  ];

  const clbSheetData: any[][] = [
    [schoolInfo.headerOrg],
    [schoolInfo.name],
    [`THỜI KHÓA BIỂU MÔN TIN HỌC & CÁC CÂU LẠC BỘ LIÊN KẾT - NĂM HỌC ${schoolInfo.year}`],
    [],
  ];

  // A. Tin học IC3 (Dạng 2 phòng máy P1 & P2 như Trang 23 PDF)
  clbSheetData.push(['THỜI KHÓA BIỂU MÔN TIN HỌC IC3 (2 PHÒNG MÁY P1 & P2) - TRUNG TÂM ĐẠI DƯƠNG']);
  clbSheetData.push([
    'THỜI GIAN', 'Tiết',
    'THỨ HAI (P1)', 'THỨ HAI (P2)',
    'THỨ BA (P1)', 'THỨ BA (P2)',
    'THỨ TƯ (P1)', 'THỨ TƯ (P2)',
    'THỨ NĂM (P1)', 'THỨ NĂM (P2)',
    'THỨ SÁU (P1)', 'THỨ SÁU (P2)'
  ]);

  periodsTemplate.forEach((item) => {
    if (item.p <= 0) {
      clbSheetData.push([item.label, item.name, '-', '-', '-', '-', '-', '-', '-', '-', '-', '-']);
    } else {
      const row: any[] = [item.label, item.name];
      for (let d = 2; d <= 6; d++) {
        const ic3Slots = slots.filter((s) => s.subjectId === 'sub_ic3' && s.day === d && s.period === item.p);
        const p1 = ic3Slots[0] ? (classMap.get(ic3Slots[0].classId)?.name || ic3Slots[0].classId) : '';
        const p2 = ic3Slots[1] ? (classMap.get(ic3Slots[1].classId)?.name || ic3Slots[1].classId) : '';
        row.push(p1, p2);
      }
      clbSheetData.push(row);
    }
  });
  clbSheetData.push([]);
  clbSheetData.push([]);

  // B. Các CLB khác (Mỗi ô là danh sách lớp học tiết đó: e.g. "1.3 và 1.5")
  clbGroups.forEach((group) => {
    clbSheetData.push([group.title]);
    clbSheetData.push(['THỜI GIAN', 'Tiết', 'THỨ HAI', 'THỨ BA', 'THỨ TƯ', 'THỨ NĂM', 'THỨ SÁU']);

    periodsTemplate.forEach((item) => {
      if (item.p <= 0) {
        clbSheetData.push([item.label, item.name, '-', '-', '-', '-', '-']);
      } else {
        const row: any[] = [item.label, item.name];
        for (let d = 2; d <= 6; d++) {
          const matchSlots = slots.filter((s) => s.subjectId === group.subId && s.day === d && s.period === item.p);
          if (matchSlots.length > 0) {
            const classNames = matchSlots.map((s) => classMap.get(s.classId)?.name || s.classId).join(' & ');
            row.push(classNames);
          } else {
            row.push('');
          }
        }
        clbSheetData.push(row);
      }
    });

    clbSheetData.push([]);
    clbSheetData.push([]);
  });

  const clbWs = XLSX.utils.aoa_to_sheet(clbSheetData);
  XLSX.utils.book_append_sheet(wb, clbWs, 'TKB Tin Học & CLB');

  // --- SHEET 10: Danh Sách & Phân Công Chuyên Môn 57 Giáo Viên ---
  const assignData: any[][] = [
    [`DANH SÁCH & PHÂN CÔNG CHUYÊN MÔN 57 GIÁO VIÊN - NĂM HỌC ${schoolInfo.year}`],
    [schoolInfo.name],
    [],
    ['STT', 'Mã GV', 'Họ và Tên Giáo Viên', 'Tên Viết Tắt', 'Vai Trò', 'Môn Dạy', 'Lớp Phụ Trách / Giảng Dạy', 'Tổng Tiết/Tuần'],
  ];

  teachers.forEach((tch, idx) => {
    const teacherSlots = slots.filter((s) => s.teacherId === tch.id);
    const assignedClasses = (tch.assignedClassIds || []).map((cid) => {
      const c = classMap.get(cid);
      return c ? c.name : cid;
    }).join(', ');

    const roleName = tch.role === 'homeroom' ? 'GVCN' : tch.role === 'total_leader' ? 'Tổng Phụ Trách' : 'GV Bộ Môn / TT';
    const subNames = (tch.subjectIds || []).map((sid) => subjectMap.get(sid)?.name || sid).join(', ');

    assignData.push([
      idx + 1,
      tch.id,
      tch.name,
      tch.shortName,
      roleName,
      subNames,
      assignedClasses || 'Theo phân công tiết',
      teacherSlots.length,
    ]);
  });

  const assignWs = XLSX.utils.aoa_to_sheet(assignData);
  XLSX.utils.book_append_sheet(wb, assignWs, 'Danh Sách 57 Giáo Viên');

  // Export file
  const fileName = `Thoi_Khoa_Bieu_${schoolInfo.name.replace(/\s+/g, '_')}_2026_2027_Chuan_Tung_O.xlsx`;
  XLSX.writeFile(wb, fileName);
}

export const exportScheduleToExcel = exportTimetableToExcel;
