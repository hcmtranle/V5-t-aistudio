import { SchoolInfo, ClassRoom, Subject, Teacher, ScheduleSlot } from '../types';

export function exportOfflineTimetableHtml(
  schoolInfo: SchoolInfo,
  classes: ClassRoom[],
  subjects: Subject[],
  teachers: Teacher[],
  slots: ScheduleSlot[]
) {
  const days = [
    { num: 2, name: 'Thứ Hai' },
    { num: 3, name: 'Thứ Ba' },
    { num: 4, name: 'Thứ Tư' },
    { num: 5, name: 'Thứ Năm' },
    { num: 6, name: 'Thứ Sáu' },
  ];

  const periods = [
    { num: 1, time: '7:45 - 8:20', session: 'Sáng' },
    { num: 2, time: '8:25 - 9:00', session: 'Sáng' },
    { num: 3, time: '9:35 - 10:10', session: 'Sáng' },
    { num: 4, time: '10:15 - 10:50', session: 'Sáng' },
    { num: 5, time: '13:30 - 14:05', session: 'Chiều' },
    { num: 6, time: '14:10 - 14:45', session: 'Chiều' },
    { num: 7, time: '15:15 - 15:50', session: 'Chiều' },
    { num: 8, time: '15:55 - 16:30', session: 'Chiều (CLB)' },
  ];

  const htmlContent = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thời Khóa Biểu - ${schoolInfo.name}</title>
  <style>
    :root {
      --primary: #0284c7;
      --primary-dark: #0369a1;
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --text: #0f172a;
      --border: #e2e8f0;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; }
    body { background-color: var(--bg); color: var(--text); padding: 16px; line-height: 1.5; }
    .container { max-width: 1200px; margin: 0 auto; }
    .header { background: linear-gradient(135deg, #0369a1, #0284c7); color: white; padding: 24px; border-radius: 16px; margin-bottom: 20px; box-shadow: 0 4px 12px rgba(2,132,199,0.15); }
    .header h1 { font-size: 22px; font-weight: 800; margin-bottom: 4px; }
    .header p { font-size: 13px; opacity: 0.9; }
    .controls { background: white; padding: 16px; border-radius: 16px; border: 1px solid var(--border); margin-bottom: 20px; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; }
    .tab-group { display: flex; gap: 8px; }
    .tab-btn { padding: 8px 16px; border-radius: 10px; border: 1px solid var(--border); background: #f1f5f9; color: #475569; font-weight: 700; font-size: 13px; cursor: pointer; transition: all 0.2s; }
    .tab-btn.active { background: #0284c7; color: white; border-color: #0284c7; }
    .select-wrapper { display: flex; align-items: center; gap: 8px; }
    select { padding: 8px 14px; border-radius: 10px; border: 1px solid var(--border); font-size: 13px; font-weight: 600; background: white; color: #0f172a; outline: none; }
    .print-btn { background: #10b981; color: white; border: none; padding: 8px 16px; border-radius: 10px; font-size: 13px; font-weight: 700; cursor: pointer; display: flex; align-items: center; gap: 6px; }
    .print-btn:hover { background: #059669; }
    .timetable-card { background: white; border-radius: 16px; border: 1px solid var(--border); overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.04); }
    .card-title { padding: 16px 20px; background: #f0f9ff; border-bottom: 1px solid #bae6fd; font-weight: 800; color: #0369a1; font-size: 16px; display: flex; justify-content: space-between; align-items: center; }
    table { width: 100%; border-collapse: collapse; text-align: center; }
    th { background: #0284c7; color: white; padding: 12px 8px; font-size: 13px; font-weight: 700; border: 1px solid #0369a1; }
    td { padding: 10px 8px; border: 1px solid #e2e8f0; font-size: 13px; vertical-align: middle; height: 52px; }
    .period-col { background: #f8fafc; font-weight: 700; color: #475569; width: 140px; font-size: 12px; }
    .subject-cell { font-weight: 700; color: #0f172a; }
    .teacher-sub { font-size: 11px; color: #64748b; font-weight: 500; margin-top: 2px; }
    .session-divider { background: #f1f5f9; font-weight: 800; font-size: 12px; color: #64748b; text-transform: uppercase; padding: 6px; }
    @media print {
      body { background: white; padding: 0; }
      .controls, .no-print { display: none !important; }
      .header { box-shadow: none; border: 1px solid #000; color: #000; background: none; }
      .timetable-card { border: 1px solid #000; box-shadow: none; }
      th { background: #f1f5f9 !important; color: #000 !important; border: 1px solid #000 !important; }
      td { border: 1px solid #000 !important; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div style="font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; opacity: 0.85;">${schoolInfo.headerOrg}</div>
      <h1>${schoolInfo.name}</h1>
      <p>THỜI KHÓA BIỂU NĂM HỌC ${schoolInfo.year} (29 LỚP HỌC 2 BUỔI/NGÀY)</p>
    </div>

    <div class="controls">
      <div class="tab-group">
        <button id="tabClass" class="tab-btn active" onclick="switchView('class')">Tra cứu theo Lớp (29 Lớp)</button>
        <button id="tabTeacher" class="tab-btn" onclick="switchView('teacher')">Tra cứu theo Giáo viên (${teachers.length} GV)</button>
      </div>

      <div class="select-wrapper">
        <span id="selectLabel" style="font-size: 13px; font-weight: 700; color: #475569;">Chọn Lớp:</span>
        <select id="dataSelect" onchange="renderSchedule()"></select>
        <button class="print-btn" onclick="window.print()">
          <span>🖨️ In A4</span>
        </button>
      </div>
    </div>

    <div class="timetable-card">
      <div class="card-title">
        <span id="currentTitle">Đang tải...</span>
        <span id="currentSubtitle" style="font-size: 12px; font-weight: 600; color: #0284c7;"></span>
      </div>
      <div style="overflow-x: auto;">
        <table id="scheduleTable">
          <thead>
            <tr>
              <th>Tiết / Thời gian</th>
              <th>Thứ Hai</th>
              <th>Thứ Ba</th>
              <th>Thứ Tư</th>
              <th>Thứ Năm</th>
              <th>Thứ Sáu</th>
            </tr>
          </thead>
          <tbody id="tableBody"></tbody>
        </table>
      </div>
    </div>
  </div>

  <script>
    const CLASSES = ${JSON.stringify(classes)};
    const TEACHERS = ${JSON.stringify(teachers)};
    const SUBJECTS = ${JSON.stringify(subjects)};
    const SLOTS = ${JSON.stringify(slots)};
    const PERIODS = ${JSON.stringify(periods)};

    let currentMode = 'class';

    function init() {
      populateSelect();
      renderSchedule();
    }

    function switchView(mode) {
      currentMode = mode;
      document.getElementById('tabClass').className = mode === 'class' ? 'tab-btn active' : 'tab-btn';
      document.getElementById('tabTeacher').className = mode === 'teacher' ? 'tab-btn active' : 'tab-btn';
      document.getElementById('selectLabel').innerText = mode === 'class' ? 'Chọn Lớp:' : 'Chọn Giáo Viên:';
      populateSelect();
      renderSchedule();
    }

    function populateSelect() {
      const select = document.getElementById('dataSelect');
      select.innerHTML = '';
      if (currentMode === 'class') {
        CLASSES.forEach(c => {
          const opt = document.createElement('option');
          opt.value = c.id;
          opt.innerText = 'Lớp ' + c.name + ' (Khối ' + c.grade + ')';
          select.appendChild(opt);
        });
      } else {
        TEACHERS.forEach(t => {
          const opt = document.createElement('option');
          opt.value = t.id;
          opt.innerText = t.name + ' (' + t.shortName + ')';
          select.appendChild(opt);
        });
      }
    }

    function renderSchedule() {
      const selectedId = document.getElementById('dataSelect').value;
      const tbody = document.getElementById('tableBody');
      tbody.innerHTML = '';

      if (currentMode === 'class') {
        const cls = CLASSES.find(c => c.id === selectedId) || CLASSES[0];
        if (!cls) return;
        const homeroom = TEACHERS.find(t => t.id === cls.homeroomTeacherId);
        document.getElementById('currentTitle').innerText = 'THỜI KHÓA BIỂU LỚP ' + cls.name + ' (Khối ' + cls.grade + ')';
        document.getElementById('currentSubtitle').innerText = 'GVCN: ' + (homeroom ? homeroom.name : 'Chưa phân công');

        PERIODS.forEach(p => {
          if (p.num === 5) {
            const divRow = document.createElement('tr');
            divRow.innerHTML = '<td colspan="6" class="session-divider">Buổi Chiều</td>';
            tbody.appendChild(divRow);
          }
          const tr = document.createElement('tr');
          let rowHtml = '<td class="period-col">Tiết ' + p.num + '<br><span style="font-weight:400;color:#64748b;">' + p.time + '</span></td>';

          for (let d = 2; d <= 6; d++) {
            const slot = SLOTS.find(s => s.classId === cls.id && s.day === d && s.period === p.num);
            if (slot) {
              const sub = SUBJECTS.find(item => item.id === slot.subjectId);
              const teacher = TEACHERS.find(item => item.id === slot.teacherId);
              rowHtml += '<td><div class="subject-cell">' + (sub ? sub.name : slot.subjectId) + '</div><div class="teacher-sub">' + (teacher ? teacher.shortName : '') + '</div></td>';
            } else {
              rowHtml += '<td style="color:#cbd5e1;">-</td>';
            }
          }
          tr.innerHTML = rowHtml;
          tbody.appendChild(tr);
        });
      } else {
        const teacher = TEACHERS.find(t => t.id === selectedId) || TEACHERS[0];
        if (!teacher) return;
        document.getElementById('currentTitle').innerText = 'LỊCH GIẢNG DẠY: ' + teacher.name.toUpperCase();
        document.getElementById('currentSubtitle').innerText = 'Tên viết tắt: ' + teacher.shortName + ' | Vai trò: ' + (teacher.role === 'homeroom' ? 'GVCN' : 'Giáo viên bộ môn');

        PERIODS.forEach(p => {
          if (p.num === 5) {
            const divRow = document.createElement('tr');
            divRow.innerHTML = '<td colspan="6" class="session-divider">Buổi Chiều</td>';
            tbody.appendChild(divRow);
          }
          const tr = document.createElement('tr');
          let rowHtml = '<td class="period-col">Tiết ' + p.num + '<br><span style="font-weight:400;color:#64748b;">' + p.time + '</span></td>';

          for (let d = 2; d <= 6; d++) {
            const slot = SLOTS.find(s => s.teacherId === teacher.id && s.day === d && s.period === p.num);
            if (slot) {
              const cls = CLASSES.find(item => item.id === slot.classId);
              const sub = SUBJECTS.find(item => item.id === slot.subjectId);
              rowHtml += '<td style="background:#f0fdf4;"><div class="subject-cell" style="color:#166534;">Lớp ' + (cls ? cls.name : slot.classId) + '</div><div class="teacher-sub" style="color:#15803d;font-weight:600;">' + (sub ? sub.name : slot.subjectId) + '</div></td>';
            } else {
              rowHtml += '<td style="color:#cbd5e1;">-</td>';
            }
          }
          tr.innerHTML = rowHtml;
          tbody.appendChild(tr);
        });
      }
    }

    window.onload = init;
  </script>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `TKB_${schoolInfo.name.replace(/\s+/g, '_')}_${schoolInfo.year}_Offline.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
