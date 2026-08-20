import React, { useState, useMemo } from 'react';
import { ScheduleSlot, ClassRoom, Subject, Teacher, ScheduleConflict, SchoolInfo } from '../types';
import { validateSchedule } from '../utils/scheduler';
import { timeSlots } from '../data/initialData';
import { Download, Lock, Unlock, CheckCircle2, AlertTriangle, Save, ShieldCheck, Sparkles, X, ChevronRight, UserCheck } from 'lucide-react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import { ConflictPanel } from './ConflictPanel';
import { AiAssistModal } from './AiAssistModal';

interface Props {
  slots: ScheduleSlot[];
  classes: ClassRoom[];
  subjects: Subject[];
  teachers: Teacher[];
  onSave: (slots: ScheduleSlot[]) => void;
  onExit: () => void;
  schoolInfo?: SchoolInfo;
}

/**
 * Thuật toán lọc danh sách giáo viên gợi ý theo khối / lớp cho môn học cụ thể.
 * Tuyệt đối không hiển thị tràn lan cả 57 giáo viên cùng lúc.
 */
function getSuggestedTeachers(
  subjectId: string | undefined,
  currentClass: ClassRoom,
  allTeachers: Teacher[]
): { teacher: Teacher; label: string; isPrimary: boolean }[] {
  if (!subjectId) return [];

  const results: { teacher: Teacher; label: string; isPrimary: boolean }[] = [];
  const homeroomTeacher = allTeachers.find((t) => t.id === currentClass.homeroomTeacherId);

  // Danh mục môn GVCN thường phụ trách
  const homeroomSubjectIds = [
    'sub_tv', 'sub_toan', 'sub_daoduc', 'sub_tnxh', 'sub_kh', 'sub_lsdl',
    'sub_hdtn_cd', 'sub_hdtn_shl', 'sub_cn', 'sub_mt', 'sub_clb'
  ];

  // 1. Nếu là Chào cờ
  if (subjectId === 'sub_hdtn_cc') {
    const tpt = allTeachers.find((t) => t.role === 'total_leader' || t.subjectIds?.includes('sub_hdtn_cc'));
    if (tpt) {
      results.push({ teacher: tpt, label: `${tpt.name} (Tổng Phụ Trách)`, isPrimary: true });
    }
    if (homeroomTeacher && homeroomTeacher.id !== tpt?.id) {
      results.push({ teacher: homeroomTeacher, label: `${homeroomTeacher.name} (GVCN ${currentClass.name})`, isPrimary: false });
    }
    return results;
  }

  // 2. Giáo viên được phân công trực tiếp cho Lớp này dạy Môn này
  const directlyAssigned = allTeachers.filter((t) =>
    t.subjectIds?.includes(subjectId) &&
    (t.assignedClassIds?.includes(currentClass.id) || t.homeroomClassId === currentClass.id)
  );

  directlyAssigned.forEach((t) => {
    const isGVCN = t.id === currentClass.homeroomTeacherId;
    results.push({
      teacher: t,
      label: isGVCN
        ? `⭐ ${t.name} (GVCN Lớp ${currentClass.name})`
        : `✓ ${t.name} (Phân công Lớp ${currentClass.name})`,
      isPrimary: true,
    });
  });

  // 3. Nếu là môn GVCN dạy nhưng GVCN chưa nằm trong danh sách
  if (
    homeroomSubjectIds.includes(subjectId) &&
    homeroomTeacher &&
    !results.some((r) => r.teacher.id === homeroomTeacher.id)
  ) {
    results.unshift({
      teacher: homeroomTeacher,
      label: `⭐ ${homeroomTeacher.name} (GVCN Lớp ${currentClass.name})`,
      isPrimary: true,
    });
  }

  // 4. Các giáo viên khác có chuyên môn dạy môn này (Bộ môn / GVCN cùng khối)
  const otherQualifiedTeachers = allTeachers.filter(
    (t) => t.subjectIds?.includes(subjectId) && !results.some((r) => r.teacher.id === t.id)
  );

  otherQualifiedTeachers.forEach((t) => {
    results.push({
      teacher: t,
      label: `${t.name} (${t.shortName || 'Bộ môn'})`,
      isPrimary: false,
    });
  });

  return results;
}

export const ManualEditor: React.FC<Props> = ({
  slots,
  classes,
  subjects,
  teachers,
  onSave,
  onExit,
  schoolInfo,
}) => {
  const [localSlots, setLocalSlots] = useState<ScheduleSlot[]>(slots);
  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || '');
  const [selectedGrade, setSelectedGrade] = useState<number>(1);
  const [isAiAssistOpen, setIsAiAssistOpen] = useState(false);

  const selectedClass = classes.find((c) => c.id === selectedClassId) || classes[0];

  // Subject and Teacher lookup maps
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

  const homeroomTeacher = teacherMap.get(selectedClass?.homeroomTeacherId || '');

  // Real-time conflicts calculation for the manual editor
  const conflicts = useMemo(() => {
    return validateSchedule(localSlots, classes, subjects, teachers);
  }, [localSlots, classes, subjects, teachers]);

  const classConflicts = useMemo(() => {
    return conflicts.filter((c) => c.classId === selectedClass?.id);
  }, [conflicts, selectedClass]);

  const errorCount = conflicts.filter((c) => c.severity === 'error').length;
  const classErrorCount = classConflicts.filter((c) => c.severity === 'error').length;

  const getSlot = (day: number, period: number) => {
    return localSlots.find(
      (s) => s.classId === selectedClass?.id && s.day === day && s.period === period
    );
  };

  const handleUpdateSlot = (
    classId: string,
    day: number,
    period: number,
    field: 'subjectId' | 'teacherId' | 'isLocked',
    value: any
  ) => {
    setLocalSlots((prev) => {
      const copy = [...prev];
      let slotIdx = copy.findIndex(
        (s) => s.classId === classId && s.day === day && s.period === period
      );

      if (slotIdx === -1) {
        if (!value) return prev;
        copy.push({ classId, day, period, subjectId: '', isLocked: false });
        slotIdx = copy.length - 1;
      }

      copy[slotIdx] = { ...copy[slotIdx], [field]: value };
      return copy;
    });
  };

  // When subject changes, automatically set the best suggested teacher
  const handleSubjectChange = (classId: string, day: number, period: number, newSubjectId: string) => {
    setLocalSlots((prev) => {
      const copy = [...prev];
      let slotIdx = copy.findIndex(
        (s) => s.classId === classId && s.day === day && s.period === period
      );

      if (!newSubjectId) {
        // Clear slot
        if (slotIdx !== -1) {
          copy.splice(slotIdx, 1);
        }
        return copy;
      }

      const targetClass = classes.find((c) => c.id === classId) || selectedClass;
      const suggestions = getSuggestedTeachers(newSubjectId, targetClass, teachers);
      const autoTeacherId = suggestions.length > 0 ? suggestions[0].teacher.id : '';

      if (slotIdx === -1) {
        copy.push({
          classId,
          day,
          period,
          subjectId: newSubjectId,
          teacherId: autoTeacherId,
          isLocked: false,
        });
      } else {
        copy[slotIdx] = {
          ...copy[slotIdx],
          subjectId: newSubjectId,
          teacherId: autoTeacherId,
        };
      }

      return copy;
    });
  };

  const handleApplyAiFix = (actions: any[]) => {
    setLocalSlots((prev) => {
      const copy = [...prev];
      actions.forEach((action) => {
        if (action.type === 'update') {
          const slotIdx = copy.findIndex(
            (s) => s.classId === action.classId && s.day === action.day && s.period === action.period
          );

          if (slotIdx === -1) {
            if (action.subjectId) {
              copy.push({
                classId: action.classId,
                day: action.day,
                period: action.period,
                subjectId: action.subjectId,
                teacherId: action.teacherId,
                isLocked: false,
              });
            }
          } else {
            if (!action.subjectId) {
              copy.splice(slotIdx, 1);
            } else {
              copy[slotIdx] = {
                ...copy[slotIdx],
                subjectId: action.subjectId,
                teacherId: action.teacherId,
              };
            }
          }
        }
      });
      return copy;
    });
  };

  const handleLockClass = (lock: boolean) => {
    setLocalSlots((prev) =>
      prev.map((s) => (s.classId === selectedClass?.id ? { ...s, isLocked: lock } : s))
    );
  };

  const handleLockAllSchool = () => {
    setLocalSlots((prev) => prev.map((s) => ({ ...s, isLocked: true })));
  };

  const handleClearClass = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa toàn bộ lịch của Lớp ${selectedClass?.name}?`)) {
      setLocalSlots((prev) => prev.filter((s) => s.classId !== selectedClass?.id));
    }
  };

  const generateZip = async () => {
    const zip = new JSZip();
    const lines = [];
    lines.push(`import { ScheduleSlot } from './types';`);
    lines.push(`export const manualSavedSlots: ScheduleSlot[] = ${JSON.stringify(localSlots, null, 2)};`);

    zip.file('schedule_data.ts', lines.join('\n'));
    zip.file('README.txt', 'Tệp này chứa dữ liệu đã chỉnh sửa thủ công từ hệ thống Thời khóa biểu.');

    const blob = await zip.generateAsync({ type: 'blob' });
    saveAs(blob, 'ThoiKhoaBieu_ThuCong.zip');
  };

  const classesInGrade = classes.filter((c) => c.grade === selectedGrade);

  return (
    <div className="space-y-4 animate-fadeIn">
      {/* Top Action & Navigation Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-100 pb-3.5">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-indigo-100 text-indigo-800 text-xs font-black rounded-lg uppercase">
                Chế độ Thủ Công
              </span>
              <h2 className="text-lg font-black text-slate-800">
                Chỉnh Sửa Thời Khóa Biểu — Lớp {selectedClass?.name}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              GVCN: <strong className="text-slate-800">{homeroomTeacher?.name || 'Chưa phân công'}</strong> • Khối {selectedClass?.grade} •{' '}
              {classErrorCount > 0 ? (
                <span className="text-rose-600 font-bold">Lớp đang có {classErrorCount} lỗi quy tắc</span>
              ) : (
                <span className="text-emerald-600 font-bold">Lớp này đã hoàn toàn hợp lệ ✓</span>
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsAiAssistOpen(true)}
              className="px-3.5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-purple-200 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-purple-200" />
              <span>AI Cố Vấn & Sửa Lỗi</span>
            </button>

            <button
              onClick={() => handleLockClass(true)}
              className="px-3 py-2 bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
              title="Khóa tất cả các tiết của lớp hiện tại"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Khóa Lớp Này</span>
            </button>

            <button
              onClick={() => handleLockClass(false)}
              className="px-3 py-2 bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
              title="Mở khóa tất cả các tiết của lớp hiện tại"
            >
              <Unlock className="w-3.5 h-3.5" />
              <span>Mở Khóa Lớp</span>
            </button>

            <button
              onClick={handleLockAllSchool}
              className="px-3 py-2 bg-stone-100 text-stone-800 hover:bg-stone-200 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
              title="Khóa toàn bộ 29 lớp"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Khóa Toàn Trường</span>
            </button>

            <button
              onClick={generateZip}
              className="px-3 py-2 bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
              title="Tải tệp dữ liệu đã chỉnh sửa"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Tải File Nén</span>
            </button>

            <button
              onClick={() => {
                onSave(localSlots);
                onExit();
              }}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm shadow-emerald-200 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Lưu & Áp Dụng</span>
            </button>

            <button
              onClick={onExit}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>Thoát</span>
            </button>
          </div>
        </div>

        {/* Grade Tabs & Class Selector */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center space-x-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 overflow-x-auto max-w-full">
            {[1, 2, 3, 4, 5].map((g) => (
              <button
                key={g}
                onClick={() => {
                  setSelectedGrade(g);
                  const firstClass = classes.find((c) => c.grade === g);
                  if (firstClass) setSelectedClassId(firstClass.id);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedGrade === g
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Khối {g}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-slate-500 mr-1">Chọn Lớp:</span>
            {classesInGrade.map((cls) => {
              const clsErrors = conflicts.filter((c) => c.classId === cls.id && c.severity === 'error').length;
              return (
                <button
                  key={cls.id}
                  onClick={() => setSelectedClassId(cls.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    selectedClassId === cls.id
                      ? 'bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-300'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200'
                  }`}
                >
                  <span>Lớp {cls.name}</span>
                  {clsErrors > 0 && (
                    <span className="w-2 h-2 rounded-full bg-rose-500" title={`Có ${clsErrors} lỗi`} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Error alert banner if any */}
      {errorCount > 0 && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl text-xs font-semibold flex items-center justify-between shadow-2xs">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            <div>
              <p className="font-bold">
                Toàn trường đang có {errorCount} vi phạm quy tắc ({classErrorCount} lỗi tại Lớp {selectedClass?.name}).
              </p>
              <p className="text-[11px] text-rose-700 font-normal">
                Bấm nút &quot;✨ AI Cố Vấn &amp; Sửa Lỗi&quot; phía trên hoặc kéo xuống cuối trang để xem Báo cáo 20 quy tắc chi tiết.
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsAiAssistOpen(true)}
            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold shrink-0 transition-all cursor-pointer"
          >
            Nhờ AI Sửa Ngay
          </button>
        </div>
      )}

      {/* Timetable Grid Formatted exactly like image.png */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
        <div className="text-center space-y-1 border-b border-slate-100 pb-3">
          <h3 className="text-lg font-extrabold text-indigo-950 uppercase">
            THỜI KHOÁ BIỂU LỚP {selectedClass?.name} (KHỐI {selectedClass?.grade})
          </h3>
          <p className="text-xs text-slate-500">
            Giáo viên chủ nhiệm: <strong className="text-slate-800">{homeroomTeacher?.name || 'Chưa phân công'}</strong> • Năm học 2026-2027
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-700 font-bold uppercase text-[11px] border-b border-slate-200">
                <th className="p-3 border border-slate-200 w-28">Buổi</th>
                <th className="p-3 border border-slate-200 w-32">Tiết / Giờ</th>
                {[2, 3, 4, 5, 6].map((day) => (
                  <th key={day} className="p-3 border border-slate-200 min-w-[170px] w-1/5">
                    Thứ {day}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {/* --- BUỔI SÁNG --- */}
              <tr className="bg-indigo-50/40 font-semibold text-indigo-900">
                <td rowSpan={5} className="p-3 border border-slate-200 font-bold uppercase bg-indigo-50/50">
                  BUỔI SÁNG<br />
                  <span className="text-[10px] font-medium text-slate-500">7:45 - 10:50</span>
                </td>
              </tr>

              {timeSlots.slice(0, 4).map((ts) => (
                <tr key={ts.period} className="hover:bg-slate-50/70 transition-colors">
                  <td className="p-2.5 border border-slate-200 font-medium text-slate-600 bg-slate-50/50">
                    <div className="font-bold text-slate-800">{ts.label}</div>
                    <div className="text-[10px] text-slate-500">{ts.time}</div>
                  </td>

                  {[2, 3, 4, 5, 6].map((day) => {
                    const slot = getSlot(day, ts.period);
                    const subject = slot?.subjectId ? subjectMap.get(slot.subjectId) : null;
                    const suggestedTeachers = getSuggestedTeachers(slot?.subjectId, selectedClass, teachers);

                    return (
                      <td key={day} className="p-2 border border-slate-200 align-top">
                        <div
                          className={`p-2.5 rounded-xl border transition-all relative flex flex-col justify-between min-h-[110px] ${
                            subject ? subject.color : 'bg-slate-50/80 border-dashed border-slate-300'
                          } ${slot?.isLocked ? 'ring-2 ring-rose-500 shadow-sm' : ''}`}
                        >
                          {/* Phía trên: Nút chính (Chọn Môn & Chọn Giáo viên) */}
                          <div className="space-y-1.5 flex-1">
                            {/* Chọn môn học */}
                            <select
                              value={slot?.subjectId || ''}
                              onChange={(e) =>
                                handleSubjectChange(selectedClass.id, day, ts.period, e.target.value)
                              }
                              className="w-full font-extrabold text-xs bg-white/95 border border-slate-300/80 rounded-lg p-1.5 text-slate-900 shadow-2xs focus:outline-indigo-500 cursor-pointer"
                            >
                              <option value="">-- Trống --</option>
                              {subjects.map((s) => (
                                <option key={s.id} value={s.id}>
                                  {s.shortName} ({s.name})
                                </option>
                              ))}
                            </select>

                            {/* Chọn giáo viên (Đã lọc thông minh theo môn & lớp) */}
                            {slot?.subjectId ? (
                              <select
                                value={slot?.teacherId || ''}
                                onChange={(e) =>
                                  handleUpdateSlot(
                                    selectedClass.id,
                                    day,
                                    ts.period,
                                    'teacherId',
                                    e.target.value
                                  )
                                }
                                className="w-full text-[11px] font-semibold bg-white/95 border border-slate-300/80 rounded-lg p-1.5 text-slate-800 shadow-2xs focus:outline-indigo-500 cursor-pointer truncate"
                              >
                                <option value="">-- Chọn GV --</option>
                                {suggestedTeachers.map((item) => (
                                  <option key={item.teacher.id} value={item.teacher.id}>
                                    {item.label}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <div className="text-[10px] text-slate-400 italic text-center py-1">
                                Tiết trống
                              </div>
                            )}
                          </div>

                          {/* Phía dưới: Nút Khóa */}
                          <div className="mt-2 pt-1.5 border-t border-black/10 flex items-center justify-between">
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateSlot(
                                  selectedClass.id,
                                  day,
                                  ts.period,
                                  'isLocked',
                                  !slot?.isLocked
                                )
                              }
                              className={`w-full flex items-center justify-center gap-1.5 py-1 px-2 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                                slot?.isLocked
                                  ? 'bg-rose-500 text-white shadow-xs'
                                  : 'bg-white/80 hover:bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                              }`}
                              title={
                                slot?.isLocked
                                  ? 'Tiết đang bị khóa (Không cho AI tự sửa)'
                                  : 'Bấm để khóa tiết này'
                              }
                            >
                              {slot?.isLocked ? (
                                <>
                                  <Lock className="w-3 h-3 text-white" />
                                  <span>Đã Khóa</span>
                                </>
                              ) : (
                                <>
                                  <Unlock className="w-3 h-3 text-slate-400" />
                                  <span>Mở Khóa</span>
                                </>
                              )}
                            </button>
                          </div>

                          {/* Corner brackets when locked matching image.png */}
                          {slot?.isLocked && (
                            <>
                              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-rose-600 rounded-tr-xs pointer-events-none" />
                              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-rose-600 rounded-br-xs pointer-events-none" />
                            </>
                          )}
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}

              {/* --- NGHỈ TRƯA DIVIDER --- */}
              <tr className="bg-slate-100 text-slate-700 text-[11px] font-bold tracking-wider uppercase">
                <td colSpan={7} className="p-2 border border-slate-200 text-center bg-slate-100/90">
                  NGHỈ TRƯA (10:50 - 13:30)
                </td>
              </tr>

              {/* --- BUỔI CHIỀU --- */}
              <tr className="bg-purple-50/40 font-semibold text-purple-900">
                <td
                  rowSpan={selectedClass.grade <= 2 ? 4 : 5}
                  className="p-3 border border-slate-200 font-bold uppercase bg-purple-50/50"
                >
                  BUỔI CHIỀU<br />
                  <span className="text-[10px] font-medium text-slate-500">13:30 - 16:30</span>
                </td>
              </tr>

              {timeSlots.slice(4, 8).map((ts) => {
                // Rule R02: Khối 1 & 2 tuyệt đối không có Tiết 8
                const isGrade12Period8 = selectedClass.grade <= 2 && ts.period === 8;

                return (
                  <tr key={ts.period} className="hover:bg-slate-50/70 transition-colors">
                    <td className="p-2.5 border border-slate-200 font-medium text-slate-600 bg-slate-50/50">
                      <div className="font-bold text-slate-800">{ts.label}</div>
                      <div className="text-[10px] text-slate-500">{ts.time}</div>
                    </td>

                    {[2, 3, 4, 5, 6].map((day) => {
                      if (isGrade12Period8) {
                        return (
                          <td key={day} className="p-2 border border-slate-200 bg-slate-100/50 text-center">
                            <div className="p-3 rounded-xl border border-dashed border-slate-200 text-[11px] text-slate-400 font-medium italic">
                              Khối 1-2: Không có Tiết 8 (R02)
                            </div>
                          </td>
                        );
                      }

                      const slot = getSlot(day, ts.period);
                      const subject = slot?.subjectId ? subjectMap.get(slot.subjectId) : null;
                      const suggestedTeachers = getSuggestedTeachers(slot?.subjectId, selectedClass, teachers);

                      return (
                        <td key={day} className="p-2 border border-slate-200 align-top">
                          <div
                            className={`p-2.5 rounded-xl border transition-all relative flex flex-col justify-between min-h-[110px] ${
                              subject ? subject.color : 'bg-slate-50/80 border-dashed border-slate-300'
                            } ${slot?.isLocked ? 'ring-2 ring-rose-500 shadow-sm' : ''}`}
                          >
                            {/* Phía trên: Nút chính (Chọn Môn & Chọn Giáo viên) */}
                            <div className="space-y-1.5 flex-1">
                              {/* Chọn môn học */}
                              <select
                                value={slot?.subjectId || ''}
                                onChange={(e) =>
                                  handleSubjectChange(selectedClass.id, day, ts.period, e.target.value)
                                }
                                className="w-full font-extrabold text-xs bg-white/95 border border-slate-300/80 rounded-lg p-1.5 text-slate-900 shadow-2xs focus:outline-indigo-500 cursor-pointer"
                              >
                                <option value="">-- Trống --</option>
                                {subjects.map((s) => (
                                  <option key={s.id} value={s.id}>
                                    {s.shortName} ({s.name})
                                  </option>
                                ))}
                              </select>

                              {/* Chọn giáo viên (Đã lọc thông minh theo môn & lớp) */}
                              {slot?.subjectId ? (
                                <select
                                  value={slot?.teacherId || ''}
                                  onChange={(e) =>
                                    handleUpdateSlot(
                                      selectedClass.id,
                                      day,
                                      ts.period,
                                      'teacherId',
                                      e.target.value
                                    )
                                  }
                                  className="w-full text-[11px] font-semibold bg-white/95 border border-slate-300/80 rounded-lg p-1.5 text-slate-800 shadow-2xs focus:outline-indigo-500 cursor-pointer truncate"
                                >
                                  <option value="">-- Chọn GV --</option>
                                  {suggestedTeachers.map((item) => (
                                    <option key={item.teacher.id} value={item.teacher.id}>
                                      {item.label}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <div className="text-[10px] text-slate-400 italic text-center py-1">
                                  Tiết trống
                                </div>
                              )}
                            </div>

                            {/* Phía dưới: Nút Khóa */}
                            <div className="mt-2 pt-1.5 border-t border-black/10 flex items-center justify-between">
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateSlot(
                                    selectedClass.id,
                                    day,
                                    ts.period,
                                    'isLocked',
                                    !slot?.isLocked
                                  )
                                }
                                className={`w-full flex items-center justify-center gap-1.5 py-1 px-2 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                                  slot?.isLocked
                                    ? 'bg-rose-500 text-white shadow-xs'
                                    : 'bg-white/80 hover:bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
                                }`}
                                title={
                                  slot?.isLocked
                                    ? 'Tiết đang bị khóa (Không cho AI tự sửa)'
                                    : 'Bấm để khóa tiết này'
                                }
                              >
                                {slot?.isLocked ? (
                                  <>
                                    <Lock className="w-3 h-3 text-white" />
                                    <span>Đã Khóa</span>
                                  </>
                                ) : (
                                  <>
                                    <Unlock className="w-3 h-3 text-slate-400" />
                                    <span>Mở Khóa</span>
                                  </>
                                )}
                              </button>
                            </div>

                            {/* Corner brackets when locked matching image.png */}
                            {slot?.isLocked && (
                              <>
                                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-rose-600 rounded-tr-xs pointer-events-none" />
                                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-rose-600 rounded-br-xs pointer-events-none" />
                              </>
                            )}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Conflicts section: Báo cáo 20 quy tắc thời gian thực */}
      <div className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 className="text-xl font-black text-slate-800 mb-4 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-indigo-600" />
          Báo Cáo 20 Quy Tắc Sư Phạm (Thời Gian Thực)
        </h3>
        <ConflictPanel
          slots={localSlots}
          classes={classes}
          subjects={subjects}
          teachers={teachers}
          onAutoFix={() => {}}
          hideAutoFix={true}
        />
      </div>

      {/* AI Assistant Modal for manual schedule co-pilot */}
      <AiAssistModal
        isOpen={isAiAssistOpen}
        onClose={() => setIsAiAssistOpen(false)}
        schoolInfo={schoolInfo || { name: 'Tiểu học Nguyễn An Khương', year: '2026-2027', headerOrg: '', title: '' }}
        classes={classes}
        teachers={teachers}
        subjects={subjects}
        slots={localSlots}
        conflicts={conflicts}
        onApplyFix={handleApplyAiFix}
      />
    </div>
  );
};
