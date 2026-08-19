import { SchoolInfo, ClassRoom, Subject, Teacher, ScheduleSlot } from '../types';
import { timeSlots } from '../data/initialData';

export interface PrintOptions {
  type: 'class' | 'teacher' | 'all_classes' | 'all_teachers' | 'grade';
  classId?: string;
  teacherId?: string;
  grade?: number;
  onlySubjectName?: boolean;
  includeSignature?: boolean;
}

export function generatePrintableHtml(
  schoolInfo: SchoolInfo,
  classes: ClassRoom[],
  teachers: Teacher[],
  subjects: Subject[],
  slots: ScheduleSlot[],
  options: PrintOptions
): string {
  const subjectMap = new Map<string, Subject>();
  subjects.forEach((s) => subjectMap.set(s.id, s));

  const teacherMap = new Map<string, Teacher>();
  teachers.forEach((t) => teacherMap.set(t.id, t));

  const classMap = new Map<string, ClassRoom>();
  classes.forEach((c) => classMap.set(c.id, c));

  let classesToPrint: ClassRoom[] = [];
  let teachersToPrint: Teacher[] = [];

  if (options.type === 'class') {
    const target = classes.find((c) => c.id === options.classId) || classes[0];
    if (target) classesToPrint = [target];
  } else if (options.type === 'grade') {
    classesToPrint = classes.filter((c) => c.grade === (options.grade || 1));
  } else if (options.type === 'all_classes') {
    classesToPrint = classes;
  } else if (options.type === 'teacher') {
    const target = teachers.find((t) => t.id === options.teacherId) || teachers[0];
    if (target) teachersToPrint = [target];
  } else if (options.type === 'all_teachers') {
    teachersToPrint = teachers;
  }

  const isTeacherPrint = options.type === 'teacher' || options.type === 'all_teachers';

  const renderClassPage = (cls: ClassRoom) => {
    const homeroom = teacherMap.get(cls.homeroomTeacherId || '');
    let morningRowsHtml = '';
    let afternoonRowsHtml = '';

    // Sáng: Tiết 1..4
    for (let p = 1; p <= 4; p++) {
      const ts = timeSlots[p - 1];
      const periodLabel = ts ? `<strong>${ts.label}</strong><br/><span style="font-size: 7.5pt; color: #475569;">(${ts.time})</span>` : `Tiết ${p}`;
      let cellsHtml = '';

      for (let day = 2; day <= 6; day++) {
        const slot = slots.find((s) => s.classId === cls.id && s.day === day && s.period === p);
        const sub = slot ? subjectMap.get(slot.subjectId) : null;
        const tch = slot?.teacherId ? teacherMap.get(slot.teacherId) : null;
        const subName = sub?.name || '';
        const tchName = !options.onlySubjectName && tch ? `<br/><span style="font-size: 7.5pt; color: #475569; font-weight: normal;">(${tch.shortName})</span>` : '';
        cellsHtml += `<td style="border: 1.5px solid #000; padding: 2px 4px; font-weight: bold; font-size: 9.5pt; text-align: center; height: 30px; vertical-align: middle;">${subName}${tchName}</td>`;
      }

      morningRowsHtml += `
        <tr>
          ${p === 1 ? `<td rowspan="4" style="border: 1.5px solid #000; font-weight: 900; background-color: #f1f5f9; text-align: center; width: 55px; font-size: 9.5pt; vertical-align: middle;">SÁNG</td>` : ''}
          <td style="border: 1.5px solid #000; background-color: #f8fafc; font-size: 8pt; width: 105px; text-align: center; vertical-align: middle;">${periodLabel}</td>
          ${cellsHtml}
        </tr>
      `;
    }

    // Chiều: Tiết 5..8
    for (let p = 5; p <= 8; p++) {
      const ts = timeSlots[p - 1];
      const periodLabel = ts ? `<strong>${ts.label}</strong><br/><span style="font-size: 7.5pt; color: #475569;">(${ts.time})</span>` : `Tiết ${p}`;
      let cellsHtml = '';

      for (let day = 2; day <= 6; day++) {
        const slot = slots.find((s) => s.classId === cls.id && s.day === day && s.period === p);
        const sub = slot ? subjectMap.get(slot.subjectId) : null;
        const tch = slot?.teacherId ? teacherMap.get(slot.teacherId) : null;
        const subName = sub?.name || '';
        const tchName = !options.onlySubjectName && tch ? `<br/><span style="font-size: 7.5pt; color: #475569; font-weight: normal;">(${tch.shortName})</span>` : '';
        cellsHtml += `<td style="border: 1.5px solid #000; padding: 2px 4px; font-weight: bold; font-size: 9.5pt; text-align: center; height: 30px; vertical-align: middle;">${subName}${tchName}</td>`;
      }

      afternoonRowsHtml += `
        <tr>
          ${p === 5 ? `<td rowspan="4" style="border: 1.5px solid #000; font-weight: 900; background-color: #f1f5f9; text-align: center; width: 55px; font-size: 9.5pt; vertical-align: middle;">CHIỀU</td>` : ''}
          <td style="border: 1.5px solid #000; background-color: #f8fafc; font-size: 8pt; width: 105px; text-align: center; vertical-align: middle;">${periodLabel}</td>
          ${cellsHtml}
        </tr>
      `;
    }

    const signatureHtml = options.includeSignature !== false ? `
      <div style="display: flex; justify-content: space-between; text-align: center; margin-top: 10px; font-size: 9pt;">
        <div style="width: 45%;">
          <p style="text-transform: uppercase; font-weight: bold; margin: 0;">GIÁO VIÊN CHỦ NHIỆM</p>
          <p style="font-size: 7.5pt; font-style: italic; color: #64748b; margin: 1px 0 0 0;">(Ký và ghi rõ họ tên)</p>
          <div style="height: 32px;"></div>
          <p style="font-weight: bold; font-size: 9.5pt; margin: 0;">${homeroom?.name || '...........................................'}</p>
        </div>
        <div style="width: 45%;">
          <p style="font-size: 8pt; font-style: italic; color: #475569; margin: 0 0 1px 0;">TP. Hồ Chí Minh, ngày ..... tháng ..... năm 2026</p>
          <p style="text-transform: uppercase; font-weight: bold; margin: 0;">HIỆU TRƯỞNG</p>
          <p style="font-size: 7.5pt; font-style: italic; color: #64748b; margin: 1px 0 0 0;">(Ký và đóng dấu)</p>
          <div style="height: 32px;"></div>
          <p style="font-weight: bold; font-size: 9.5pt; margin: 0;">${schoolInfo.principalName || 'Hồ Thị Ngọc Diễm'}</p>
        </div>
      </div>
    ` : '';

    return `
      <div class="print-page">
        <!-- Header Quốc Hiệu -->
        <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #000; padding-bottom: 3px; margin-bottom: 6px;">
          <div style="text-align: left;">
            <p style="text-transform: uppercase; font-size: 8pt; font-weight: bold; color: #334155; margin: 0;">${schoolInfo.headerOrg}</p>
            <p style="text-transform: uppercase; font-size: 10pt; font-weight: 900; margin: 1px 0 0 0;">${schoolInfo.name}</p>
            <p style="font-size: 8pt; color: #475569; margin: 1px 0 0 0;">Năm học: ${schoolInfo.year}</p>
          </div>
          <div style="text-align: center;">
            <p style="text-transform: uppercase; font-size: 8pt; font-weight: bold; margin: 0;">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
            <p style="font-size: 8.5pt; font-weight: bold; margin: 1px 0 0 0;">Độc lập - Tự do - Hạnh phúc</p>
            <p style="font-size: 7pt; color: #94a3b8; font-style: italic; margin: 0;">***</p>
          </div>
        </div>

        <!-- Tiêu Đề Bảng -->
        <div style="text-align: center; margin-bottom: 6px;">
          <h2 style="text-transform: uppercase; font-size: 12.5pt; font-weight: 900; color: #000; margin: 0; letter-spacing: 0.3px;">
            THỜI KHÓA BIỂU LỚP ${cls.name} (KHỐI ${cls.grade})
          </h2>
          <p style="font-size: 9pt; font-weight: 600; color: #1e293b; margin: 2px 0 0 0;">
            Giáo viên chủ nhiệm: <strong>${homeroom?.name || 'Chưa phân công'}</strong>
          </p>
        </div>

        <!-- Bảng Thời Khóa Biểu -->
        <table style="width: 100%; border-collapse: collapse; border: 2px solid #000; text-align: center; table-layout: fixed;">
          <thead>
            <tr style="background-color: #f1f5f9; border-bottom: 2px solid #000;">
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 8.5pt; text-transform: uppercase; width: 55px;">Buổi</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 8.5pt; text-transform: uppercase; width: 105px;">Tiết / Giờ</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 2</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 3</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 4</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 5</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 6</th>
            </tr>
          </thead>
          <tbody>
            ${morningRowsHtml}
            ${afternoonRowsHtml}
          </tbody>
        </table>

        <!-- Chữ Ký -->
        ${signatureHtml}
      </div>
    `;
  };

  const renderTeacherPage = (tch: Teacher) => {
    const teacherSlots = slots.filter((s) => s.teacherId === tch.id);
    const assignedClassNames = (tch.assignedClassIds || [])
      .map((cid) => classMap.get(cid)?.name)
      .filter(Boolean);

    let morningRowsHtml = '';
    let afternoonRowsHtml = '';

    // Sáng: Tiết 1..4
    for (let p = 1; p <= 4; p++) {
      const ts = timeSlots[p - 1];
      const periodLabel = ts ? `<strong>${ts.label}</strong><br/><span style="font-size: 7.5pt; color: #475569;">(${ts.time})</span>` : `Tiết ${p}`;
      let cellsHtml = '';

      for (let day = 2; day <= 6; day++) {
        const matchSlots = slots.filter((s) => s.teacherId === tch.id && s.day === day && s.period === p);
        if (matchSlots.length > 0) {
          const content = matchSlots.map((s) => {
            const c = classMap.get(s.classId);
            const sub = subjectMap.get(s.subjectId);
            return `<div style="line-height: 1.15;"><span style="font-weight: 900; font-size: 9.5pt; color: #000;">Lớp ${c?.name || s.classId}</span><br/><span style="font-size: 7.5pt; color: #334155; font-weight: 600;">(${sub?.shortName || s.subjectId})</span></div>`;
          }).join('');
          cellsHtml += `<td style="border: 1.5px solid #000; padding: 2px 4px; text-align: center; height: 30px; vertical-align: middle;">${content}</td>`;
        } else {
          cellsHtml += `<td style="border: 1.5px solid #000; padding: 2px 4px; text-align: center; color: #cbd5e1; height: 30px; vertical-align: middle;">-</td>`;
        }
      }

      morningRowsHtml += `
        <tr>
          ${p === 1 ? `<td rowspan="4" style="border: 1.5px solid #000; font-weight: 900; background-color: #f1f5f9; text-align: center; width: 55px; font-size: 9.5pt; vertical-align: middle;">SÁNG</td>` : ''}
          <td style="border: 1.5px solid #000; background-color: #f8fafc; font-size: 8pt; width: 105px; text-align: center; vertical-align: middle;">${periodLabel}</td>
          ${cellsHtml}
        </tr>
      `;
    }

    // Chiều: Tiết 5..8
    for (let p = 5; p <= 8; p++) {
      const ts = timeSlots[p - 1];
      const periodLabel = ts ? `<strong>${ts.label}</strong><br/><span style="font-size: 7.5pt; color: #475569;">(${ts.time})</span>` : `Tiết ${p}`;
      let cellsHtml = '';

      for (let day = 2; day <= 6; day++) {
        const matchSlots = slots.filter((s) => s.teacherId === tch.id && s.day === day && s.period === p);
        if (matchSlots.length > 0) {
          const content = matchSlots.map((s) => {
            const c = classMap.get(s.classId);
            const sub = subjectMap.get(s.subjectId);
            return `<div style="line-height: 1.15;"><span style="font-weight: 900; font-size: 9.5pt; color: #000;">Lớp ${c?.name || s.classId}</span><br/><span style="font-size: 7.5pt; color: #334155; font-weight: 600;">(${sub?.shortName || s.subjectId})</span></div>`;
          }).join('');
          cellsHtml += `<td style="border: 1.5px solid #000; padding: 2px 4px; text-align: center; height: 30px; vertical-align: middle;">${content}</td>`;
        } else {
          cellsHtml += `<td style="border: 1.5px solid #000; padding: 2px 4px; text-align: center; color: #cbd5e1; height: 30px; vertical-align: middle;">-</td>`;
        }
      }

      afternoonRowsHtml += `
        <tr>
          ${p === 5 ? `<td rowspan="4" style="border: 1.5px solid #000; font-weight: 900; background-color: #f1f5f9; text-align: center; width: 55px; font-size: 9.5pt; vertical-align: middle;">CHIỀU</td>` : ''}
          <td style="border: 1.5px solid #000; background-color: #f8fafc; font-size: 8pt; width: 105px; text-align: center; vertical-align: middle;">${periodLabel}</td>
          ${cellsHtml}
        </tr>
      `;
    }

    const signatureHtml = options.includeSignature !== false ? `
      <div style="display: flex; justify-content: space-between; text-align: center; margin-top: 10px; font-size: 9pt;">
        <div style="width: 45%;">
          <p style="text-transform: uppercase; font-weight: bold; margin: 0;">GIÁO VIÊN GIẢNG DẠY</p>
          <p style="font-size: 7.5pt; font-style: italic; color: #64748b; margin: 1px 0 0 0;">(Ký và ghi rõ họ tên)</p>
          <div style="height: 32px;"></div>
          <p style="font-weight: bold; font-size: 9.5pt; margin: 0;">${tch.name}</p>
        </div>
        <div style="width: 45%;">
          <p style="font-size: 8pt; font-style: italic; color: #475569; margin: 0 0 1px 0;">TP. Hồ Chí Minh, ngày ..... tháng ..... năm 2026</p>
          <p style="text-transform: uppercase; font-weight: bold; margin: 0;">HIỆU TRƯỞNG</p>
          <p style="font-size: 7.5pt; font-style: italic; color: #64748b; margin: 1px 0 0 0;">(Ký và đóng dấu)</p>
          <div style="height: 32px;"></div>
          <p style="font-weight: bold; font-size: 9.5pt; margin: 0;">${schoolInfo.principalName || 'Hồ Thị Ngọc Diễm'}</p>
        </div>
      </div>
    ` : '';

    return `
      <div class="print-page">
        <!-- Header -->
        <div style="display: flex; justify-content: space-between; border-bottom: 2px solid #000; padding-bottom: 3px; margin-bottom: 6px;">
          <div style="text-align: left;">
            <p style="text-transform: uppercase; font-size: 8pt; font-weight: bold; color: #334155; margin: 0;">${schoolInfo.headerOrg}</p>
            <p style="text-transform: uppercase; font-size: 10pt; font-weight: 900; margin: 1px 0 0 0;">${schoolInfo.name}</p>
            <p style="font-size: 8pt; color: #475569; margin: 1px 0 0 0;">Năm học: ${schoolInfo.year}</p>
          </div>
          <div style="text-align: center;">
            <p style="text-transform: uppercase; font-size: 8pt; font-weight: bold; margin: 0;">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
            <p style="font-size: 8.5pt; font-weight: bold; margin: 1px 0 0 0;">Độc lập - Tự do - Hạnh phúc</p>
            <p style="font-size: 7pt; color: #94a3b8; font-style: italic; margin: 0;">***</p>
          </div>
        </div>

        <!-- Title -->
        <div style="text-align: center; margin-bottom: 6px;">
          <h2 style="text-transform: uppercase; font-size: 12.5pt; font-weight: 900; color: #000; margin: 0; letter-spacing: 0.3px;">
            LỊCH GIẢNG DẠY CÁ NHÂN: ${tch.name.toUpperCase()}
          </h2>
          <p style="font-size: 8.5pt; font-weight: 600; color: #1e293b; margin: 2px 0 0 0;">
            Vai trò: <strong>${tch.role === 'homeroom' ? 'Giáo viên chủ nhiệm' : 'Giáo viên bộ môn'}</strong> • Tổng số: <strong>${teacherSlots.length} tiết/tuần</strong>
            ${assignedClassNames.length > 0 ? ` &bull; Phụ trách: ${assignedClassNames.slice(0, 10).join(', ')}${assignedClassNames.length > 10 ? '...' : ''}` : ''}
          </p>
        </div>

        <!-- Table -->
        <table style="width: 100%; border-collapse: collapse; border: 2px solid #000; text-align: center; table-layout: fixed;">
          <thead>
            <tr style="background-color: #f1f5f9; border-bottom: 2px solid #000;">
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 8.5pt; text-transform: uppercase; width: 55px;">Buổi</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 8.5pt; text-transform: uppercase; width: 105px;">Tiết / Giờ</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 2</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 3</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 4</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 5</th>
              <th style="border: 1.5px solid #000; padding: 4px; font-size: 9pt; text-transform: uppercase;">Thứ 6</th>
            </tr>
          </thead>
          <tbody>
            ${morningRowsHtml}
            ${afternoonRowsHtml}
          </tbody>
        </table>

        <!-- Signature -->
        ${signatureHtml}
      </div>
    `;
  };

  const pagesHtml = isTeacherPrint
    ? teachersToPrint.map((t) => renderTeacherPage(t)).join('')
    : classesToPrint.map((c) => renderClassPage(c)).join('');

  return `
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <title>In Thời Khóa Biểu - ${schoolInfo.name}</title>
  <style>
    @page {
      size: A4 landscape;
      margin: 6mm 8mm;
    }
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    html, body {
      margin: 0;
      padding: 0;
      background-color: #ffffff;
      color: #000000;
      font-family: Arial, "Times New Roman", sans-serif;
    }
    .print-actions {
      position: fixed;
      top: 12px;
      right: 12px;
      z-index: 9999;
      background: #1e1b4b;
      padding: 10px 16px;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.3);
      display: flex;
      gap: 10px;
    }
    .print-btn {
      background: #4f46e5;
      color: #ffffff;
      border: none;
      padding: 8px 18px;
      font-size: 14px;
      font-weight: bold;
      border-radius: 8px;
      cursor: pointer;
    }
    .print-btn:hover {
      background: #4338ca;
    }
    .print-page {
      background: #ffffff;
      padding: 4mm 6mm;
      width: 100%;
      height: 194mm;
      max-height: 194mm;
      box-sizing: border-box;
      page-break-after: always;
      break-after: page;
      page-break-inside: avoid;
      break-inside: avoid;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .print-page:last-child {
      page-break-after: auto;
      break-after: auto;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      page-break-inside: avoid;
      break-inside: avoid;
    }
    th, td {
      border: 1.5px solid #000000;
    }
    @media print {
      .print-actions {
        display: none !important;
      }
      body {
        margin: 0 !important;
        padding: 0 !important;
      }
      .print-page {
        height: 194mm !important;
        max-height: 194mm !important;
        page-break-after: always !important;
        break-after: page !important;
      }
    }
  </style>
</head>
<body>
  <div class="print-actions">
    <button class="print-btn" onclick="window.print()">🖨️ BẤM ĐỂ IN HOẶC LƯU PDF</button>
  </div>
  ${pagesHtml}
</body>
</html>
  `;
}

/**
 * Downloads a standalone HTML file that can be opened in any browser to print instantly.
 */
export function downloadPrintableHtml(
  schoolInfo: SchoolInfo,
  classes: ClassRoom[],
  teachers: Teacher[],
  subjects: Subject[],
  slots: ScheduleSlot[],
  options: PrintOptions
) {
  const html = generatePrintableHtml(schoolInfo, classes, teachers, subjects, slots, options);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  
  let fileName = `TKB_${schoolInfo.name.replace(/\s+/g, '_')}`;
  if (options.type === 'class') {
    const cls = classes.find((c) => c.id === options.classId);
    fileName += `_Lop_${cls?.name || '1'}`;
  } else if (options.type === 'grade') {
    fileName += `_Khoi_${options.grade || '1'}`;
  } else if (options.type === 'all_classes') {
    fileName += `_TatCa29Lop`;
  } else if (options.type === 'teacher') {
    const tch = teachers.find((t) => t.id === options.teacherId);
    fileName += `_GV_${tch?.shortName || tch?.name || '1'}`;
  } else if (options.type === 'all_teachers') {
    fileName += `_TatCa57GiaoVien`;
  }
  fileName += '.html';

  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Direct silent print via iframe triggering system print / PDF dialog
 */
export function printHtmlDirectly(
  schoolInfo: SchoolInfo,
  classes: ClassRoom[],
  teachers: Teacher[],
  subjects: Subject[],
  slots: ScheduleSlot[],
  options: PrintOptions
) {
  const html = generatePrintableHtml(schoolInfo, classes, teachers, subjects, slots, options);
  
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  iframe.style.zIndex = '-1';
  document.body.appendChild(iframe);

  const doc = iframe.contentWindow?.document || iframe.contentDocument;
  if (doc) {
    doc.open();
    doc.write(html);
    doc.close();

    setTimeout(() => {
      try {
        iframe.contentWindow?.focus();
        iframe.contentWindow?.print();
      } catch (err) {
        console.error('Print iframe error:', err);
      }
      setTimeout(() => {
        try {
          document.body.removeChild(iframe);
        } catch {
          // ignore
        }
      }, 5000);
    }, 400);
  }
}

/**
 * Opens print preview in current or new window.
 */
export function openPrintWindow(
  schoolInfo: SchoolInfo,
  classes: ClassRoom[],
  teachers: Teacher[],
  subjects: Subject[],
  slots: ScheduleSlot[],
  options: PrintOptions
) {
  printHtmlDirectly(schoolInfo, classes, teachers, subjects, slots, options);
}
