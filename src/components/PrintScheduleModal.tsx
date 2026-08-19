import React, { useState, useMemo } from 'react';
import {
  Printer,
  X,
  GraduationCap,
  Users,
  CheckCircle2,
  FileSpreadsheet,
  Calendar,
  Layers,
  Sparkles,
  Filter,
  Download,
} from 'lucide-react';
import { SchoolInfo, ClassRoom, Subject, Teacher, ScheduleSlot } from '../types';
import { timeSlots } from '../data/initialData';
import { openPrintWindow, downloadPrintableHtml, printHtmlDirectly } from '../utils/printHelper';

interface PrintScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  schoolInfo: SchoolInfo;
  classes: ClassRoom[];
  subjects: Subject[];
  teachers: Teacher[];
  slots: ScheduleSlot[];
  defaultType?: 'class' | 'teacher' | 'all_classes' | 'all_teachers' | 'grade';
  defaultClassId?: string;
  defaultTeacherId?: string;
}

export const PrintScheduleModal: React.FC<PrintScheduleModalProps> = ({
  isOpen,
  onClose,
  schoolInfo,
  classes,
  subjects,
  teachers,
  slots,
  defaultType = 'class',
  defaultClassId,
  defaultTeacherId,
}) => {
  const [printType, setPrintType] = useState<'class' | 'teacher' | 'all_classes' | 'all_teachers' | 'grade'>(defaultType);
  const [selectedGrade, setSelectedGrade] = useState<number>(1);
  const [selectedClassId, setSelectedClassId] = useState<string>(defaultClassId || classes[0]?.id || '');
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(defaultTeacherId || teachers[0]?.id || '');
  const [onlySubjectName, setOnlySubjectName] = useState<boolean>(true);
  const [includeSignature, setIncludeSignature] = useState<boolean>(true);

  const subjectMap = useMemo(() => {
    const map = new Map<string, Subject>();
    subjects.forEach((s) => map.set(s.id, s));
    return map;
  }, [subjects]);

  const teacherMap = useMemo(() => {
    const map = new Map<string, Teacher>();
    teachers.forEach((t) => map.set(t.id, t));
    return map;
  }, [teachers]);

  const classMap = useMemo(() => {
    const map = new Map<string, ClassRoom>();
    classes.forEach((c) => map.set(c.id, c));
    return map;
  }, [classes]);

  // Classes filtered by selected grade
  const gradeClasses = useMemo(() => {
    return classes.filter((c) => c.grade === selectedGrade);
  }, [classes, selectedGrade]);

  // Determine total pages to be printed
  const totalPagesToPrint = useMemo(() => {
    switch (printType) {
      case 'all_classes':
        return classes.length; // 29 pages
      case 'grade':
        return gradeClasses.length; // 5-6 pages
      case 'all_teachers':
        return teachers.length; // 57 pages
      case 'class':
      case 'teacher':
      default:
        return 1; // 1 page
    }
  }, [printType, classes.length, gradeClasses.length, teachers.length]);

  if (!isOpen) return null;

  const handlePrint = () => {
    printHtmlDirectly(schoolInfo, classes, teachers, subjects, slots, {
      type: printType,
      classId: selectedClassId,
      teacherId: selectedTeacherId,
      grade: selectedGrade,
      onlySubjectName,
      includeSignature,
    });
  };

  const handleDownloadHtml = () => {
    downloadPrintableHtml(schoolInfo, classes, teachers, subjects, slots, {
      type: printType,
      classId: selectedClassId,
      teacherId: selectedTeacherId,
      grade: selectedGrade,
      onlySubjectName,
      includeSignature,
    });
  };

  const selectedClass = classes.find((c) => c.id === selectedClassId) || classes[0];
  const selectedTeacher = teachers.find((t) => t.id === selectedTeacherId) || teachers[0];

  // Render 1 Class Timetable on exactly 1 Landscape A4 Page
  const renderClassTable = (cls: ClassRoom) => {
    const homeroom = teacherMap.get(cls.homeroomTeacherId || '');
    return (
      <div key={cls.id} className="print-single-page bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-slate-900">
        {/* Header Quốc hiệu / Trường */}
        <div>
          <div className="flex justify-between items-start text-xs border-b-2 border-slate-900 pb-2">
            <div className="text-left font-semibold">
              <p className="uppercase font-bold tracking-wider text-[10px] text-slate-700">{schoolInfo.headerOrg}</p>
              <p className="font-extrabold text-xs text-slate-950 uppercase">{schoolInfo.name}</p>
              <p className="text-[10px] text-slate-600">Năm học: {schoolInfo.year}</p>
            </div>
            <div className="text-center font-semibold">
              <p className="font-bold uppercase tracking-wider text-[10px] text-slate-950">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
              <p className="font-bold text-[10px]">Độc lập - Tự do - Hạnh phúc</p>
              <p className="text-[9px] text-slate-400 italic">***</p>
            </div>
          </div>

          {/* Tiêu đề bảng */}
          <div className="text-center my-2">
            <h2 className="text-base font-black uppercase text-indigo-950 tracking-tight">
              THỜI KHÓA BIỂU LỚP {cls.name} (KHỐI {cls.grade})
            </h2>
            <p className="text-[11px] font-semibold text-slate-700">
              Giáo viên chủ nhiệm: <strong className="text-indigo-950">{homeroom?.name || 'Chưa phân công'}</strong>
            </p>
          </div>
        </div>

        {/* Bảng TKB 8 Tiết */}
        <div className="my-auto py-1">
          <table className="w-full text-center border-collapse text-xs border-2 border-slate-900">
            <thead>
              <tr className="bg-slate-100 font-extrabold uppercase text-[10px] border-b-2 border-slate-900">
                <th className="p-1.5 border border-slate-900 w-20">Buổi</th>
                <th className="p-1.5 border border-slate-900 w-28">Tiết / Giờ</th>
                {[2, 3, 4, 5, 6].map((day) => (
                  <th key={day} className="p-1.5 border border-slate-900">
                    Thứ {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Morning */}
              <tr>
                <td rowSpan={4} className="p-1 border border-slate-900 font-black uppercase bg-slate-50 text-[10px]">
                  SÁNG
                </td>
                <td className="p-1 border border-slate-900 font-bold bg-slate-50 text-[10px]">Tiết 1 (7:45 - 8:20)</td>
                {[2, 3, 4, 5, 6].map((day) => {
                  const slot = slots.find((s) => s.classId === cls.id && s.day === day && s.period === 1);
                  const sub = slot ? subjectMap.get(slot.subjectId) : null;
                  const tch = slot?.teacherId ? teacherMap.get(slot.teacherId) : null;
                  return (
                    <td key={day} className="p-1 border border-slate-900 font-bold text-[11px]">
                      <div>{sub?.name || ''}</div>
                      {!onlySubjectName && tch && <div className="text-[9px] text-slate-500 font-medium">({tch.shortName})</div>}
                    </td>
                  );
                })}
              </tr>
              {[2, 3, 4].map((p) => {
                const ts = timeSlots[p - 1];
                return (
                  <tr key={p}>
                    <td className="p-1 border border-slate-900 font-bold bg-slate-50 text-[10px]">{ts?.label} ({ts?.time})</td>
                    {[2, 3, 4, 5, 6].map((day) => {
                      const slot = slots.find((s) => s.classId === cls.id && s.day === day && s.period === p);
                      const sub = slot ? subjectMap.get(slot.subjectId) : null;
                      const tch = slot?.teacherId ? teacherMap.get(slot.teacherId) : null;
                      return (
                        <td key={day} className="p-1 border border-slate-900 font-bold text-[11px]">
                          <div>{sub?.name || ''}</div>
                          {!onlySubjectName && tch && <div className="text-[9px] text-slate-500 font-medium">({tch.shortName})</div>}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}

              {/* Afternoon */}
              <tr>
                <td rowSpan={4} className="p-1 border border-slate-900 font-black uppercase bg-slate-50 text-[10px]">
                  CHIỀU
                </td>
                <td className="p-1 border border-slate-900 font-bold bg-slate-50 text-[10px]">Tiết 5 (13:30 - 14:05)</td>
                {[2, 3, 4, 5, 6].map((day) => {
                  const slot = slots.find((s) => s.classId === cls.id && s.day === day && s.period === 5);
                  const sub = slot ? subjectMap.get(slot.subjectId) : null;
                  const tch = slot?.teacherId ? teacherMap.get(slot.teacherId) : null;
                  return (
                    <td key={day} className="p-1 border border-slate-900 font-bold text-[11px]">
                      <div>{sub?.name || ''}</div>
                      {!onlySubjectName && tch && <div className="text-[9px] text-slate-500 font-medium">({tch.shortName})</div>}
                    </td>
                  );
                })}
              </tr>
              {[6, 7, 8].map((p) => {
                const ts = timeSlots[p - 1];
                return (
                  <tr key={p}>
                    <td className="p-1 border border-slate-900 font-bold bg-slate-50 text-[10px]">{ts?.label} ({ts?.time})</td>
                    {[2, 3, 4, 5, 6].map((day) => {
                      const slot = slots.find((s) => s.classId === cls.id && s.day === day && s.period === p);
                      const sub = slot ? subjectMap.get(slot.subjectId) : null;
                      const tch = slot?.teacherId ? teacherMap.get(slot.teacherId) : null;
                      return (
                        <td key={day} className="p-1 border border-slate-900 font-bold text-[11px]">
                          <div>{sub?.name || ''}</div>
                          {!onlySubjectName && tch && <div className="text-[9px] text-slate-500 font-medium">({tch.shortName})</div>}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Chữ ký */}
        {includeSignature && (
          <div className="grid grid-cols-2 text-center pt-3 text-[11px] font-semibold border-t border-slate-200 mt-2">
            <div>
              <p className="uppercase font-bold text-slate-900">GIÁO VIÊN CHỦ NHIỆM</p>
              <p className="text-[9px] text-slate-500 italic">(Ký và ghi rõ họ tên)</p>
              <div className="h-10"></div>
              <p className="font-extrabold text-xs text-slate-900">{homeroom?.name || '................................'}</p>
            </div>
            <div>
              <p className="text-[9px] text-slate-600 italic">TP. Hồ Chí Minh, ngày ..... tháng ..... năm 2026</p>
              <p className="uppercase font-bold text-slate-900">HIỆU TRƯỞNG</p>
              <p className="text-[9px] text-slate-500 italic">(Ký, đóng dấu)</p>
              <div className="h-10"></div>
              <p className="font-extrabold text-xs text-slate-900">{schoolInfo.principalName || 'Hồ Thị Ngọc Diễm'}</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Render 1 Teacher Timetable on exactly 1 Landscape A4 Page
  const renderTeacherTable = (tch: Teacher) => {
    const teacherSlots = slots.filter((s) => s.teacherId === tch.id);
    const assignedClassNames = (tch.assignedClassIds || [])
      .map((cid) => classMap.get(cid)?.name)
      .filter(Boolean);

    return (
      <div key={tch.id} className="print-single-page bg-white p-6 rounded-2xl border border-slate-200 shadow-xs text-slate-900">
        {/* Header Quốc hiệu / Trường */}
        <div>
          <div className="flex justify-between items-start text-xs border-b-2 border-slate-900 pb-2">
            <div className="text-left font-semibold">
              <p className="uppercase font-bold tracking-wider text-[10px] text-slate-700">{schoolInfo.headerOrg}</p>
              <p className="font-extrabold text-xs text-slate-950 uppercase">{schoolInfo.name}</p>
              <p className="text-[10px] text-slate-600">Năm học: {schoolInfo.year}</p>
            </div>
            <div className="text-center font-semibold">
              <p className="font-bold uppercase tracking-wider text-[10px] text-slate-950">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
              <p className="font-bold text-[10px]">Độc lập - Tự do - Hạnh phúc</p>
              <p className="text-[9px] text-slate-400 italic">***</p>
            </div>
          </div>

          {/* Tiêu đề bảng */}
          <div className="text-center my-2">
            <h2 className="text-base font-black uppercase text-indigo-950 tracking-tight">
              LỊCH GIẢNG DẠY CÁ NHÂN: {tch.name.toUpperCase()}
            </h2>
            <p className="text-[11px] font-semibold text-slate-700">
              Vai trò: <strong>{tch.role === 'homeroom' ? 'Giáo viên chủ nhiệm' : 'Giáo viên bộ môn'}</strong> • Tổng số tiết: <strong className="text-indigo-950">{teacherSlots.length} tiết/tuần</strong>
              {assignedClassNames.length > 0 && (
                <span className="block text-[10px] text-slate-600">
                  Phụ trách các lớp: {assignedClassNames.join(', ')}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Bảng Lịch Giảng Dạy Tuần */}
        <div className="my-auto py-1">
          <table className="w-full text-center border-collapse text-xs border-2 border-slate-900">
            <thead>
              <tr className="bg-slate-100 font-extrabold uppercase text-[10px] border-b-2 border-slate-900">
                <th className="p-1.5 border border-slate-900 w-20">Buổi</th>
                <th className="p-1.5 border border-slate-900 w-28">Tiết / Giờ</th>
                {[2, 3, 4, 5, 6].map((day) => (
                  <th key={day} className="p-1.5 border border-slate-900">
                    Thứ {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map((ts) => {
                return (
                  <tr key={ts.period}>
                    {ts.period === 1 && (
                      <td rowSpan={4} className="p-1 border border-slate-900 font-black uppercase bg-slate-50 text-[10px]">
                        SÁNG
                      </td>
                    )}
                    {ts.period === 5 && (
                      <td rowSpan={4} className="p-1 border border-slate-900 font-black uppercase bg-slate-50 text-[10px]">
                        CHIỀU
                      </td>
                    )}
                    <td className="p-1 border border-slate-900 font-bold bg-slate-50 text-[10px]">{ts.label} ({ts.time})</td>
                    {[2, 3, 4, 5, 6].map((day) => {
                      const matchSlots = slots.filter((s) => s.teacherId === tch.id && s.day === day && s.period === ts.period);
                      return (
                        <td key={day} className="p-1 border border-slate-900 font-bold text-[11px]">
                          {matchSlots.length > 0 ? (
                            matchSlots.map((s, idx) => {
                              const c = classMap.get(s.classId);
                              const sub = subjectMap.get(s.subjectId);
                              return (
                                <div key={idx} className="leading-tight">
                                  <span className="font-extrabold text-indigo-950">Lớp {c?.name}</span>
                                  <span className="text-[10px] text-slate-700 block">({sub?.shortName || s.subjectId})</span>
                                </div>
                              );
                            })
                          ) : (
                            <span className="text-slate-300">-</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Chữ ký */}
        {includeSignature && (
          <div className="grid grid-cols-2 text-center pt-3 text-[11px] font-semibold border-t border-slate-200 mt-2">
            <div>
              <p className="uppercase font-bold text-slate-900">GIÁO VIÊN GIẢNG DẠY</p>
              <p className="text-[9px] text-slate-500 italic">(Ký và ghi rõ họ tên)</p>
              <div className="h-10"></div>
              <p className="font-extrabold text-xs text-slate-900">{tch.name}</p>
            </div>
            <div>
              <p className="text-[9px] text-slate-600 italic">TP. Hồ Chí Minh, ngày ..... tháng ..... năm 2026</p>
              <p className="uppercase font-bold text-slate-900">HIỆU TRƯỞNG</p>
              <p className="text-[9px] text-slate-500 italic">(Ký, đóng dấu)</p>
              <div className="h-10"></div>
              <p className="font-extrabold text-xs text-slate-900">{schoolInfo.principalName || 'Hồ Thị Ngọc Diễm'}</p>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="print-modal-backdrop fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="print-modal-card bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header (Hidden on Print) */}
        <div className="no-print bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-indigo-600 text-white rounded-2xl shadow-sm">
              <Printer className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold flex items-center gap-2">
                In & Xuất PDF Thời Khóa Biểu Khổ A4
              </h2>
              <p className="text-xs text-slate-300 mt-0.5">
                Chuẩn ngắt trang: Mỗi Lớp / Mỗi Giáo viên in đúng <strong>1 trang A4 duy nhất</strong>, không bị lặp trang hay cắt chữ
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-xl transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Options Toolbar (Hidden on Print) */}
        <div className="no-print bg-slate-50 border-b border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Tabs selection */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-200/80 p-1 rounded-2xl">
              <button
                onClick={() => setPrintType('all_classes')}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                  printType === 'all_classes' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-700 hover:bg-white/60'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Tất Cả 29 Lớp (29 Trang)</span>
              </button>

              <button
                onClick={() => setPrintType('grade')}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                  printType === 'grade' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-700 hover:bg-white/60'
                }`}
              >
                <Filter className="w-3.5 h-3.5" />
                <span>In Theo Khối</span>
              </button>

              <button
                onClick={() => setPrintType('class')}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                  printType === 'class' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-700 hover:bg-white/60'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>1 Lớp Cụ Thể (1 Trang)</span>
              </button>

              <button
                onClick={() => setPrintType('teacher')}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                  printType === 'teacher' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-700 hover:bg-white/60'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>1 Giáo Viên (1 Trang)</span>
              </button>

              <button
                onClick={() => setPrintType('all_teachers')}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                  printType === 'all_teachers' ? 'bg-purple-600 text-white shadow-sm' : 'text-slate-700 hover:bg-white/60'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Tất Cả 57 GV</span>
              </button>
            </div>

            {/* Print & Download trigger buttons with page count badge */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-indigo-900 bg-indigo-50 border border-indigo-200 px-3 py-1.5 rounded-xl">
                Tổng: <strong>{totalPagesToPrint} trang A4</strong>
              </span>
              <button
                onClick={handleDownloadHtml}
                className="px-3.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md shadow-emerald-200 transition-all cursor-pointer hover:scale-105 active:scale-95"
                title="Tải về file HTML chuẩn in - Mở trên máy tính là in hoặc lưu PDF ngay lập tức"
              >
                <Download className="w-4 h-4" />
                <span>TẢI FILE BẢN IN (.HTML)</span>
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl flex items-center gap-2 shadow-md shadow-indigo-200 transition-all cursor-pointer hover:scale-105 active:scale-95"
                title="Bấm để mở hộp thoại in / lưu file PDF"
              >
                <Printer className="w-4 h-4" />
                <span>IN / LƯU PDF ({totalPagesToPrint} TRANG)</span>
              </button>
            </div>
          </div>

          {/* Tips for PDF Export */}
          <div className="bg-indigo-50/70 border border-indigo-100 rounded-xl px-3 py-1.5 text-[11px] text-indigo-900 flex items-center justify-between">
            <div>
              💡 <strong>Mẹo xuất PDF chuẩn:</strong> Bấm nút <strong>"IN / LƯU PDF"</strong> $\rightarrow$ Trong hộp thoại in của trình duyệt, chọn Máy in đích: <strong>"Lưu dưới dạng PDF" (Save as PDF)</strong>, Khổ giấy: <strong>A4 Ngang (Landscape)</strong>.
            </div>
            <span className="text-indigo-600 font-semibold hidden md:inline">Đã căn chỉnh đúng 1 trang A4 / người</span>
          </div>

          {/* Sub Controls: Selection of class/teacher & toggles */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
            <div className="flex flex-wrap items-center gap-3">
              {printType === 'grade' && (
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-700">Chọn Khối In:</span>
                  <select
                    value={selectedGrade}
                    onChange={(e) => setSelectedGrade(Number(e.target.value))}
                    className="bg-white border border-slate-300 font-bold text-indigo-950 rounded-xl px-3 py-1.5 focus:outline-none"
                  >
                    <option value={1}>Khối 1 (6 Lớp: 1.1 → 1.6)</option>
                    <option value={2}>Khối 2 (6 Lớp: 2.1 → 2.6)</option>
                    <option value={3}>Khối 3 (6 Lớp: 3.1 → 3.6)</option>
                    <option value={4}>Khối 4 (6 Lớp: 4.1 → 4.6)</option>
                    <option value={5}>Khối 5 (5 Lớp: 5.1 → 5.5)</option>
                  </select>
                </div>
              )}

              {printType === 'class' && (
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-700">Chọn Lớp In:</span>
                  <select
                    value={selectedClassId}
                    onChange={(e) => setSelectedClassId(e.target.value)}
                    className="bg-white border border-slate-300 font-bold text-indigo-950 rounded-xl px-3 py-1.5 focus:outline-none"
                  >
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        Lớp {c.name} (Khối {c.grade})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {printType === 'teacher' && (
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-700">Chọn Giáo Viên In:</span>
                  <select
                    value={selectedTeacherId}
                    onChange={(e) => setSelectedTeacherId(e.target.value)}
                    className="bg-white border border-slate-300 font-bold text-indigo-950 rounded-xl px-3 py-1.5 focus:outline-none max-w-[260px] truncate"
                  >
                    {teachers.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.shortName})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {(printType === 'class' || printType === 'all_classes' || printType === 'grade') && (
                <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer ml-1">
                  <input
                    type="checkbox"
                    checked={onlySubjectName}
                    onChange={(e) => setOnlySubjectName(e.target.checked)}
                    className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Chỉ in Tên Môn Học</span>
                </label>
              )}
            </div>

            <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSignature}
                onChange={(e) => setIncludeSignature(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Bao gồm phần chữ ký BGH & GV</span>
            </label>
          </div>
        </div>

        {/* Printable Content Area */}
        <div className="print-modal-body p-6 overflow-y-auto space-y-8 bg-slate-100 flex-1">
          {printType === 'class' && renderClassTable(selectedClass)}

          {printType === 'grade' && gradeClasses.map((c) => renderClassTable(c))}

          {printType === 'all_classes' && classes.map((c) => renderClassTable(c))}

          {printType === 'teacher' && renderTeacherTable(selectedTeacher)}

          {printType === 'all_teachers' && teachers.map((t) => renderTeacherTable(t))}
        </div>
      </div>
    </div>
  );
};
