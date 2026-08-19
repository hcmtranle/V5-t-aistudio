import { SchoolInfo, ScheduleSlot, ClassRoom, Subject, Teacher } from '../types';

/**
 * Generates ready-to-run Google Apps Script code for Google Sheets.
 * Includes dropdown selector for Class / Teacher, auto-refresh on edit, and Admin permission setup.
 */
export function generateGoogleAppsScript(
  schoolInfo: SchoolInfo,
  classes: ClassRoom[],
  subjects: Subject[],
  teachers: Teacher[],
  slots: ScheduleSlot[]
): string {
  const jsonSlots = JSON.stringify(slots);
  const jsonClasses = JSON.stringify(classes);
  const jsonSubjects = JSON.stringify(subjects);
  const jsonTeachers = JSON.stringify(teachers);

  return `/**
 * ==============================================================================
 * THỜI KHOÁ BIỂU TIỂU HỌC NĂM HỌC 2026-2027 (29 LỚP)
 * Trường: ${schoolInfo.name}
 * Tự động khởi tạo, đồng bộ dữ liệu Giáo viên và phân quyền Google Sheets & Apps Script
 * ==============================================================================
 *
 * 📌 HƯỚNG DẪN TRIỂN KHAI WEB APP ĐỂ KHÔNG BỊ LỖI QUYỀN TRUY CẬP (QUAN TRỌNG):
 * 1. Bấm nút "Triển khai" (Deploy) ở góc trên bên phải > Chọn "Bản triển khai mới" (New deployment).
 * 2. Chọn loại: "Ứng dụng web" (Web app).
 * 3. Mô tả: TKB Web App 2026-2027.
 * 4. Thực thi dưới dạng (Execute as): "Tôi" (Me - ${schoolInfo.name}).
 * 5. ⭐ Ai có quyền truy cập (Who has access): "Bất kỳ ai" (Anyone). (BẮT BUỘC ĐỂ PHẦN MỀM KÉO/ĐẨY DỮ LIỆU ĐƯỢC).
 * 6. Bấm "Triển khai" (Deploy) > Cấp quyền truy cập nếu Google hỏi > Sao chép URL dán vào phần mềm.
 * ==============================================================================
 */

// Dữ liệu cấu hình hệ thống
const SCHOOL_INFO = ${JSON.stringify(schoolInfo)};
const CLASSES = ${jsonClasses};
const SUBJECTS = ${jsonSubjects};
let TEACHERS = ${jsonTeachers};
let SCHEDULE_SLOTS = ${jsonSlots};

/**
 * Hàm chính: Chạy hàm này để khởi tạo toàn bộ Bảng Thời khóa biểu Google Sheet
 */
function setupTimetableSystem() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. Tạo Sheet "TKB Tổng Thể"
  createMasterSheet(ss);
  
  // 2. Tạo Sheet "TKB Chi Tiết Từng Lớp" (Hiển thị thuần tên môn học)
  createDetailedClassSheet(ss);

  // 3. Tạo Sheet "Tra Cứu Lớp & GV"
  createInteractiveViewerSheet(ss);

  // 4. Tạo Sheet "Danh Sách Giáo Viên" (Thầy cô nhập/sửa tên giáo viên ở đây)
  createTeacherListSheet(ss);
  
  // 5. Thiết lập Quyền Admin
  setupAdminPermissions(ss);
  
  SpreadsheetApp.getUi().alert("Khởi tạo Thời khoá biểu 29 Lớp và Trang Quản lý Giáo viên thành công! Vui lòng kiểm tra các trang tính.");
}

/**
 * Tạo Sheet "TKB Chi Tiết Từng Lớp" - Hiển thị tên môn học ở bảng sheet
 */
function createDetailedClassSheet(ss) {
  let sheet = ss.getSheetByName("TKB_Chi_Tiet_Tung_Lop");
  if (!sheet) {
    sheet = ss.insertSheet("TKB_Chi_Tiet_Tung_Lop");
  } else {
    sheet.clear();
  }

  sheet.getRange("A1").setValue(SCHOOL_INFO.headerOrg).setFontWeight("bold");
  sheet.getRange("A2").setValue(SCHOOL_INFO.name).setFontWeight("bold").setFontSize(12);
  sheet.getRange("A3:G3").merge().setValue("THỜI KHOÁ BIỂU CHI TIẾT TỪNG LỚP - NĂM HỌC " + SCHOOL_INFO.year)
    .setFontWeight("bold").setFontSize(15).setHorizontalAlignment("center");

  let currentRow = 5;
  const daysHeader = ["Tiết / Thời Gian", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6"];

  CLASSES.forEach(function(cls) {
    const homeroom = TEACHERS.find(t => t.id === cls.homeroomTeacherId);
    const homeroomName = homeroom ? homeroom.name : "Chưa phân công";

    // Tiêu đề lớp
    sheet.getRange(currentRow, 1, 1, 6).merge()
      .setValue("LỚP " + cls.name + " (Khối " + cls.grade + ") - GVCN: " + homeroomName)
      .setBackground("#e0f2fe").setFontColor("#0369a1").setFontWeight("bold").setFontSize(11);
    currentRow++;

    // Header thứ trong tuần
    sheet.getRange(currentRow, 1, 1, 6).setValues([daysHeader])
      .setBackground("#0284c7").setFontColor("#ffffff").setFontWeight("bold");
    currentRow++;

    // Đổ 8 tiết học (chỉ hiển thị Tên Môn)
    for (let p = 1; p <= 8; p++) {
      const rowValues = ["Tiết " + p];
      for (let day = 2; day <= 6; day++) {
        const slot = SCHEDULE_SLOTS.find(s => s.classId === cls.id && s.day === day && s.period === p);
        if (slot) {
          const sub = SUBJECTS.find(sub => sub.id === slot.subjectId);
          rowValues.push(sub ? sub.name : slot.subjectId);
        } else {
          rowValues.push("");
        }
      }
      sheet.getRange(currentRow, 1, 1, 6).setValues([rowValues]);
      sheet.getRange(currentRow, 1).setFontWeight("bold").setBackground("#f8fafc");
      currentRow++;
    }

    currentRow++; // Khoảng trống giữa các lớp
  });

  sheet.autoResizeColumns(1, 6);
}

/**
 * Tạo Bảng Thời khoá biểu Tổng thể 29 Lớp
 */
function createMasterSheet(ss) {
  let sheet = ss.getSheetByName("TKB_Tong_The");
  if (!sheet) {
    sheet = ss.insertSheet("TKB_Tong_The");
  } else {
    sheet.clear();
  }
  
  sheet.getRange("A1").setValue(SCHOOL_INFO.headerOrg).setFontWeight("bold");
  sheet.getRange("A2").setValue(SCHOOL_INFO.name).setFontWeight("bold").setFontSize(12);
  sheet.getRange("A3:Z3").merge().setValue(SCHOOL_INFO.title + " NĂM HỌC " + SCHOOL_INFO.year)
    .setFontWeight("bold").setFontSize(16).setHorizontalAlignment("center");
    
  // Tiêu đề cột
  const headers = ["Lớp", "Khối", "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6"];
  sheet.getRange(5, 1, 1, headers.length).setValues([headers]).setBackground("#0284c7").setFontColor("#ffffff").setFontWeight("bold");
  
  let row = 6;
  CLASSES.forEach(function(cls) {
    sheet.getRange(row, 1).setValue(cls.name).setFontWeight("bold");
    sheet.getRange(row, 2).setValue("Khối " + cls.grade);
    
    // Đổ dữ liệu các ngày
    for (let day = 2; day <= 6; day++) {
      const daySlots = SCHEDULE_SLOTS.filter(s => s.classId === cls.id && s.day === day)
        .sort((a, b) => a.period - b.period);
        
      const cellText = daySlots.map(s => {
        const sub = SUBJECTS.find(sub => sub.id === s.subjectId);
        return "T" + s.period + ": " + (sub ? sub.shortName : s.subjectId);
      }).join("\n");
      
      sheet.getRange(row, day + 1).setValue(cellText).setWrap(true);
    }
    
    row++;
  });
  
  sheet.autoResizeColumns(1, 7);
}

/**
 * Tạo Sheet Quản lý Danh Sách Giáo Viên
 */
function createTeacherListSheet(ss) {
  let sheet = ss.getSheetByName("Danh_Sach_Giao_Vien");
  if (!sheet) {
    sheet = ss.insertSheet("Danh_Sach_Giao_Vien");
  } else {
    sheet.clear();
  }

  sheet.getRange("A1").setValue("DANH SÁCH & PHÂN CÔNG GIÁO VIÊN").setFontWeight("bold").setFontSize(14).setFontColor("#0369a1");
  sheet.getRange("A2").setValue("Ghi chú: Thầy/Cô có thể trực tiếp nhập, sửa tên Giáo viên và Lớp phụ trách ở sheet này. Sau đó dán URL Web App để tự động đồng bộ qua phần mềm.").setFontStyle("italic").setFontSize(10).setFontColor("#475569");

  const headers = ["Mã GV", "Tên Giáo Viên Full", "Tên Ngắn (Hiển thị)", "Vai Trò", "Môn Phụ Trách", "Danh Sách Lớp Phụ Trách"];
  sheet.getRange(4, 1, 1, 6).setValues([headers]).setBackground("#0d9488").setFontColor("#ffffff").setFontWeight("bold");

  const rows = TEACHERS.map(t => [
    t.id,
    t.name,
    t.shortName,
    t.role === 'homeroom' ? 'GVCN' : (t.role === 'total_leader' ? 'Tổng phụ trách' : 'Bộ môn'),
    (t.subjectIds || []).join(", "),
    (t.assignedClassIds || []).map(cid => {
      const c = CLASSES.find(item => item.id === cid);
      return c ? c.name : cid;
    }).join(", ")
  ]);

  if (rows.length > 0) {
    sheet.getRange(5, 1, rows.length, 6).setValues(rows);
  }

  sheet.autoResizeColumns(1, 6);
}

/**
 * Web App API Endpoint (GET): Tự động phục vụ dữ liệu Giáo viên dạng JSON khi phần mềm gọi đến
 */
function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const teachers = getTeachersFromSheet(ss);
    
    const responseData = {
      status: "success",
      updatedAt: new Date().toISOString(),
      schoolInfo: SCHOOL_INFO,
      teachers: teachers,
      classes: CLASSES,
      slots: SCHEDULE_SLOTS
    };

    return ContentService.createTextOutput(JSON.stringify(responseData))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: err.message
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Đọc danh sách Giáo viên từ Sheet Danh_Sach_Giao_Vien
 */
function getTeachersFromSheet(ss) {
  let sheet = ss.getSheetByName("Danh_Sach_Giao_Vien");
  if (!sheet) {
    return TEACHERS;
  }

  const lastRow = sheet.getLastRow();
  if (lastRow < 5) return TEACHERS;

  const data = sheet.getRange(5, 1, lastRow - 4, 6).getValues();
  const parsedTeachers = [];

  data.forEach(function(row) {
    const id = String(row[0]).trim();
    const name = String(row[1]).trim();
    const shortName = String(row[2]).trim();
    const roleStr = String(row[3]).trim();
    const subStr = String(row[4]).trim();
    const classStr = String(row[5]).trim();

    if (!id || !name) return;

    let role = 'specialist';
    if (roleStr === 'GVCN') role = 'homeroom';
    if (roleStr === 'Tổng phụ trách') role = 'total_leader';

    const subjectIds = subStr ? subStr.split(",").map(s => s.trim()) : [];
    
    // Map class names (1.1, 1.2...) back to class IDs (cls_11, cls_12...)
    const assignedClassIds = [];
    if (classStr) {
      const rawClasses = classStr.split(",").map(c => c.trim());
      rawClasses.forEach(cName => {
        const foundCls = CLASSES.find(item => item.name === cName || item.id === cName);
        if (foundCls) assignedClassIds.push(foundCls.id);
      });
    }

    parsedTeachers.push({
      id: id,
      name: name,
      shortName: shortName || name,
      role: role,
      subjectIds: subjectIds,
      assignedClassIds: assignedClassIds
    });
  });

  return parsedTeachers.length > 0 ? parsedTeachers : TEACHERS;
}

/**
 * Web App API Endpoint POST: Nhận dữ liệu cập nhật từ Phần mềm dán lên Google Sheets
 */
function doPost(e) {
  try {
    const contents = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();

    if (contents.teachers && Array.isArray(contents.teachers)) {
      updateTeachersInSheet(ss, contents.teachers);
    }

    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Đã cập nhật dữ liệu giáo viên và TKB lên Google Sheets thành công!"
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: err.message
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function updateTeachersInSheet(ss, newTeachers) {
  let sheet = ss.getSheetByName("Danh_Sach_Giao_Vien");
  if (!sheet) {
    createTeacherListSheet(ss);
    sheet = ss.getSheetByName("Danh_Sach_Giao_Vien");
  }

  const lastRow = sheet.getLastRow();
  if (lastRow >= 5) {
    sheet.getRange(5, 1, lastRow - 4, 6).clearContent();
  }

  const rows = newTeachers.map(t => [
    t.id,
    t.name,
    t.shortName,
    t.role === 'homeroom' ? 'GVCN' : (t.role === 'total_leader' ? 'Tổng phụ trách' : 'Bộ môn'),
    (t.subjectIds || []).join(", "),
    (t.assignedClassIds || []).map(cid => {
      const c = CLASSES.find(item => item.id === cid);
      return c ? c.name : cid;
    }).join(", ")
  ]);

  if (rows.length > 0) {
    sheet.getRange(5, 1, rows.length, 6).setValues(rows);
  }
}

/**
 * Tạo Sheet Tra Cứu TKB theo Lớp và Giáo Viên dành cho Giáo viên & Học sinh
 */
function createInteractiveViewerSheet(ss) {
  let sheet = ss.getSheetByName("Tra_Cuu_TKB");
  if (!sheet) {
    sheet = ss.insertSheet("Tra_Cuu_TKB");
  } else {
    sheet.clear();
  }
  
  sheet.getRange("A1").setValue("TRA CỨU THỜI KHOÁ BIỂU").setFontWeight("bold").setFontSize(14).setFontColor("#0369a1");
  sheet.getRange("A3").setValue("Chọn Lớp:").setFontWeight("bold");
  sheet.getRange("A4").setValue("Hoặc Chọn Giáo Viên:").setFontWeight("bold");
  
  // Tạo Dropdown chọn Lớp ở B3
  const classNames = CLASSES.map(c => c.name);
  const classRule = SpreadsheetApp.newDataValidation().requireValueInList(classNames).build();
  sheet.getRange("B3").setDataValidation(classRule).setValue(classNames[0] || "1.1");
  
  // Tạo Dropdown chọn GV ở B4
  const teacherNames = TEACHERS.map(t => t.name);
  const teacherRule = SpreadsheetApp.newDataValidation().requireValueInList(teacherNames).build();
  sheet.getRange("B4").setDataValidation(teacherRule).setValue(teacherNames[0] || "");
  
  // Tạo bảng TKB xem chi tiết từ dòng 6
  const daysHeader = ["Tiết / Thời Gian", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu"];
  sheet.getRange(6, 1, 1, 6).setValues([daysHeader]).setBackground("#0f766e").setFontColor("#ffffff").setFontWeight("bold");
  
  const periodsInfo = [
    ["Tiết 1 (7:45 - 8:20)", "", "", "", "", ""],
    ["Tiết 2 (8:25 - 9:00)", "", "", "", "", ""],
    ["Tiết 3 (9:35 - 10:10)", "", "", "", "", ""],
    ["Tiết 4 (10:15 - 10:50)", "", "", "", "", ""],
    ["Tiết 5 (13:30 - 14:05)", "", "", "", "", ""],
    ["Tiết 6 (14:10 - 14:45)", "", "", "", "", ""],
    ["Tiết 7 (15:15 - 15:50)", "", "", "", "", ""],
    ["Tiết 8 (15:55 - 16:30 - CLB)", "", "", "", "", ""]
  ];
  
  sheet.getRange(7, 1, 8, 6).setValues(periodsInfo);
  sheet.getRange(7, 1, 8, 1).setFontWeight("bold").setBackground("#f1f5f9");
}

/**
 * Tự động cập nhật giao diện khi chọn Lớp/Giáo viên trên Google Sheets
 */
function onEdit(e) {
  if (!e) return;
  const range = e.range;
  const sheet = range.getSheet();
  
  if (sheet.getName() === "Tra_Cuu_TKB") {
    if (range.getA1Notation() === "B3") {
      const selectedClass = range.getValue();
      renderClassSchedule(sheet, selectedClass);
    } else if (range.getA1Notation() === "B4") {
      const selectedTeacher = range.getValue();
      renderTeacherSchedule(sheet, selectedTeacher);
    }
  }
}

function renderClassSchedule(sheet, className) {
  const cls = CLASSES.find(c => c.name === String(className));
  if (!cls) return;
  
  // Clear grid
  const gridRange = sheet.getRange(7, 2, 8, 5);
  gridRange.clearContent();
  
  SCHEDULE_SLOTS.filter(s => s.classId === cls.id).forEach(s => {
    const row = 6 + s.period; // Tiết 1..8 -> row 7..14
    const col = s.day; // Thứ 2..6 -> col 2..6
    const sub = SUBJECTS.find(sub => sub.id === s.subjectId);
    const text = sub ? sub.shortName : s.subjectId;
    sheet.getRange(row, col).setValue(text);
  });
}

function renderTeacherSchedule(sheet, teacherName) {
  const teacher = TEACHERS.find(t => t.name === String(teacherName));
  if (!teacher) return;
  
  const gridRange = sheet.getRange(7, 2, 8, 5);
  gridRange.clearContent();
  
  SCHEDULE_SLOTS.filter(s => s.teacherId === teacher.id).forEach(s => {
    const row = 6 + s.period;
    const col = s.day;
    const cls = CLASSES.find(c => c.id === s.classId);
    const sub = SUBJECTS.find(sub => sub.id === s.subjectId);
    const text = (cls ? cls.name : "") + " (" + (sub ? sub.shortName : "") + ")";
    sheet.getRange(row, col).setValue(text);
  });
}

/**
 * Thiết lập Quyền Admin chỉnh sửa, khóa người xem
 */
function setupAdminPermissions(ss) {
  try {
    const masterSheet = ss.getSheetByName("TKB_Tong_The");
    if (masterSheet) {
      const protection = masterSheet.protect().setDescription("Chỉ Admin có quyền sửa Thời khóa biểu gốc");
      const adminEmails = [
        "hcmtranle@gmail.com",
        "taohuonghcm@gmail.com",
        "huongtranq12@gmail.com"
      ];
      adminEmails.forEach(function(email) {
        try {
          protection.addEditor(email);
        } catch(e) {
          Logger.log("Không thể thêm " + email + ": " + e.message);
        }
      });
      if (protection.canDomainEdit()) {
        protection.setDomainEdit(false);
      }
    }
  } catch (err) {
    Logger.log("Lỗi cài đặt phân quyền protection: " + err.message);
  }
}
`;
}
