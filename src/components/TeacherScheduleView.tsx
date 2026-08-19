import React, { useState, useMemo, useEffect } from 'react';
import { Teacher, Subject, ClassRoom, ScheduleSlot, SchoolInfo } from '../types';
import { timeSlots } from '../data/initialData';
import {
  Users,
  Clock,
  BookOpen,
  CheckCircle,
  AlertCircle,
  Sparkles,
  GraduationCap,
  Award,
  Calendar,
  Layers,
  Search,
  Dumbbell,
  Music,
  Laptop,
  Languages,
  UserCheck,
  Printer,
} from 'lucide-react';

interface TeacherScheduleViewProps {
  schoolInfo: SchoolInfo;
  teachers: Teacher[];
  subjects: Subject[];
  classes: ClassRoom[];
  slots: ScheduleSlot[];
  initialTeacherId?: string;
  onOpenPrintModal?: (type: 'teacher' | 'all_teachers', teacherId?: string) => void;
}

type TeacherGroupFilter = 'all' | 'english' | 'pe' | 'it' | 'music' | 'homeroom' | 'partner';

export const TeacherScheduleView: React.FC<TeacherScheduleViewProps> = ({
  schoolInfo,
  teachers,
  subjects,
  classes,
  slots,
  initialTeacherId,
  onOpenPrintModal,
}) => {
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(
    initialTeacherId || teachers[0]?.id || ''
  );
  const [activeGroupFilter, setActiveGroupFilter] = useState<TeacherGroupFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (initialTeacherId && teachers.some((t) => t.id === initialTeacherId)) {
      setSelectedTeacherId(initialTeacherId);
    }
  }, [initialTeacherId, teachers]);

  const subjectMap = useMemo(() => {
    const map = new Map<string, Subject>();
    subjects.forEach((s) => map.set(s.id, s));
    return map;
  }, [subjects]);

  const classMap = useMemo(() => {
    const map = new Map<string, ClassRoom>();
    classes.forEach((c) => map.set(c.id, c));
    return map;
  }, [classes]);

  // Compute total periods for each teacher in advance
  const teacherPeriodsCountMap = useMemo(() => {
    const map = new Map<string, number>();
    slots.forEach((s) => {
      if (s.teacherId) {
        map.set(s.teacherId, (map.get(s.teacherId) || 0) + 1);
      }
    });
    return map;
  }, [slots]);

  // Grouping teachers
  const englishTeachers = useMemo(() => {
    return teachers.filter(
      (t) =>
        !t.id.includes('t_lk_') &&
        (t.id.includes('t_ta_') || (t.name.toLowerCase().includes('tiếng anh') && !t.name.toLowerCase().includes('bản ngữ') && !t.name.toLowerCase().includes('toán-khoa')) || t.subjectIds.includes('sub_ta'))
    );
  }, [teachers]);

  const peTeachers = useMemo(() => {
    return teachers.filter(
      (t) =>
        t.id.includes('gdtc') ||
        t.name.toLowerCase().includes('gdtc') ||
        t.name.toLowerCase().includes('thể chất') ||
        t.subjectIds.includes('sub_gdtc')
    );
  }, [teachers]);

  const itTeachers = useMemo(() => {
    return teachers.filter(
      (t) =>
        t.id.includes('t_th_') ||
        t.subjectIds.includes('sub_th') ||
        t.subjectIds.includes('sub_ic3') ||
        t.name.toLowerCase().includes('tin học')
    );
  }, [teachers]);

  const musicTeachers = useMemo(() => {
    return teachers.filter(
      (t) =>
        t.subjectIds.includes('sub_an') ||
        t.name.toLowerCase().includes('âm nhạc')
    );
  }, [teachers]);

  const partnerTeachers = useMemo(() => {
    return teachers.filter(
      (t) =>
        t.id.includes('t_lk_') ||
        t.name.toLowerCase().includes('liên kết') ||
        t.name.toLowerCase().includes('bản ngữ') ||
        t.name.toLowerCase().includes('toán-khoa')
    );
  }, [teachers]);

  const homeroomTeachers = useMemo(() => {
    return teachers.filter((t) => t.role === 'homeroom');
  }, [teachers]);

  // Filtered teachers list based on group tab & search term
  const filteredTeachers = useMemo(() => {
    let list = teachers;
    if (activeGroupFilter === 'english') list = englishTeachers;
    if (activeGroupFilter === 'pe') list = peTeachers;
    if (activeGroupFilter === 'it') list = itTeachers;
    if (activeGroupFilter === 'music') list = musicTeachers;
    if (activeGroupFilter === 'partner') list = partnerTeachers;
    if (activeGroupFilter === 'homeroom') list = homeroomTeachers;

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      list = list.filter(
        (t) =>
          t.name.toLowerCase().includes(term) ||
          t.shortName.toLowerCase().includes(term) ||
          (t.assignedClassIds || []).some((cid) => classMap.get(cid)?.name.includes(term))
      );
    }
    return list;
  }, [teachers, activeGroupFilter, searchTerm, englishTeachers, peTeachers, itTeachers, musicTeachers, partnerTeachers, homeroomTeachers, classMap]);

  const selectedTeacher = teachers.find((t) => t.id === selectedTeacherId) || teachers[0];

  // Find all slots for selected teacher
  const selectedTeacherSlots = useMemo(() => {
    return slots.filter((s) => s.teacherId === selectedTeacher?.id);
  }, [slots, selectedTeacher]);

  const totalPeriods = selectedTeacherSlots.length;

  // Periods per day breakdown for selected teacher
  const dailyWorkload = useMemo(() => {
    const counts: { [day: number]: number } = { 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    selectedTeacherSlots.forEach((s) => {
      if (counts[s.day] !== undefined) {
        counts[s.day]++;
      }
    });
    return counts;
  }, [selectedTeacherSlots]);

  const getSlot = (day: number, period: number) => {
    return selectedTeacherSlots.filter((s) => s.day === day && s.period === period);
  };

  return (
    <div className="space-y-6">
      {/* Overview Stat Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Widget 1: Tiếng Anh */}
        <div className="bg-white border border-purple-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -right-3 -bottom-3 w-20 h-20 bg-purple-50 rounded-full flex items-center justify-center opacity-60 pointer-events-none">
            <Languages className="w-12 h-12 text-purple-300" />
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-purple-100 text-purple-700 rounded-xl">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Giáo Viên Tiếng Anh</span>
              <span className="text-xl font-extrabold text-purple-950">4 Cô Giáo</span>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-purple-50 text-[11px] text-slate-600 space-y-1">
            <p className="font-semibold text-purple-900">Cô Trang (24t), Cô Phượng (24t), Cô Thy (22t), Cô Tâm (22t)</p>
            <p className="text-slate-500">Chuyên trách Tiếng Anh chính khóa (TA), đảm bảo không trùng giờ</p>
          </div>
        </div>

        {/* Widget 2: GDTC */}
        <div className="bg-white border border-lime-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -right-3 -bottom-3 w-20 h-20 bg-lime-50 rounded-full flex items-center justify-center opacity-60 pointer-events-none">
            <Dumbbell className="w-12 h-12 text-lime-300" />
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-lime-100 text-lime-800 rounded-xl">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">GD Thể Chất (GDTC)</span>
              <span className="text-xl font-extrabold text-lime-950">3 Thầy / Cô</span>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-lime-50 text-[11px] text-slate-600 space-y-1">
            <p className="font-semibold text-lime-900">Thầy Phong (12 lớp = 24t) • Thầy Tiến (11 lớp = 22t) • Cô Yến Nhi (3.1 & Chào cờ)</p>
            <p className="text-slate-500">5 lớp 2.6, 3.6, 4.5, 4.6, 5.5 do GVCN dạy</p>
          </div>
        </div>

        {/* Widget 3: Âm Nhạc & Tin Học */}
        <div className="bg-white border border-cyan-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -right-3 -bottom-3 w-20 h-20 bg-cyan-50 rounded-full flex items-center justify-center opacity-60 pointer-events-none">
            <Laptop className="w-12 h-12 text-cyan-300" />
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-cyan-100 text-cyan-800 rounded-xl">
              <Laptop className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Tin Học & Âm Nhạc</span>
              <span className="text-xl font-extrabold text-cyan-950">1 GV Tin • 1 GV Âm Nhạc</span>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-cyan-50 text-[11px] text-slate-600 space-y-1">
            <p className="font-semibold text-cyan-900">Thầy Thái (Tin học 25 lớp) • Cô Châu (Âm nhạc 24 lớp)</p>
            <p className="text-slate-500">5 lớp 2.6, 3.6, 4.5, 4.6, 5.5 do GVCN dạy môn Âm nhạc</p>
          </div>
        </div>

        {/* Widget 4: GVCN */}
        <div className="bg-white border border-indigo-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute -right-3 -bottom-3 w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center opacity-60 pointer-events-none">
            <UserCheck className="w-12 h-12 text-indigo-300" />
          </div>
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-indigo-100 text-indigo-800 rounded-xl">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Giáo Viên Chủ Nhiệm</span>
              <span className="text-xl font-extrabold text-indigo-950">29 Lớp Học</span>
            </div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-indigo-50 text-[11px] text-slate-600 space-y-1">
            <p className="font-semibold text-indigo-900">GVCN Khối 1 đến Khối 5</p>
            <p className="text-slate-500">Giảng dạy môn cơ bản + Quản lý lớp</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="no-print bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex items-center overflow-x-auto pb-1 md:pb-0 space-x-1.5 scrollbar-thin">
            {[
              { id: 'all', label: `Tất Cả (${teachers.length} GV)`, icon: Users },
              { id: 'english', label: `Tiếng Anh (${englishTeachers.length} Cô)`, icon: Languages },
              { id: 'pe', label: `GD Thể Chất (${peTeachers.length} Thầy/Cô)`, icon: Dumbbell },
              { id: 'it', label: `Tin Học (${itTeachers.length} Thầy)`, icon: Laptop },
              { id: 'music', label: `Âm Nhạc (${musicTeachers.length} Cô)`, icon: Music },
              { id: 'partner', label: `Môn Liên Kết (${partnerTeachers.length} GV)`, icon: Sparkles },
              { id: 'homeroom', label: `GVCN (${homeroomTeachers.length} Lớp)`, icon: GraduationCap },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeGroupFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveGroupFilter(tab.id as TeacherGroupFilter)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition-all whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Box & Quick Selector */}
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 sm:w-60">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Tìm tên giáo viên, lớp..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <select
              value={selectedTeacherId}
              onChange={(e) => setSelectedTeacherId(e.target.value)}
              className="bg-indigo-50 border border-indigo-200 text-indigo-950 font-extrabold text-xs rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 max-w-[200px] truncate cursor-pointer"
            >
              {teachers.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.shortName} ({teacherPeriodsCountMap.get(t.id) || 0} tiết)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Teacher Cards Carousel / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 pt-2 max-h-[420px] overflow-y-auto pr-1 scrollbar-thin">
          {filteredTeachers.map((t) => {
            const isSelected = t.id === selectedTeacher?.id;
            const periodCount = teacherPeriodsCountMap.get(t.id) || 0;
            const assignedClassNames = (t.assignedClassIds || [])
              .map((cid) => classMap.get(cid)?.name)
              .filter(Boolean);

            return (
              <div
                key={t.id}
                onClick={() => setSelectedTeacherId(t.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-indigo-50/90 border-indigo-400 shadow-sm ring-2 ring-indigo-500/20'
                    : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-xs ${
                        t.role === 'homeroom'
                          ? 'bg-blue-100 text-blue-700'
                          : t.subjectIds.includes('sub_ta')
                          ? 'bg-purple-100 text-purple-700'
                          : t.subjectIds.includes('sub_gdtc')
                          ? 'bg-lime-100 text-lime-800'
                          : 'bg-cyan-100 text-cyan-800'
                      }`}
                    >
                      {t.shortName.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-900 truncate max-w-[130px]">
                        {t.name}
                      </h4>
                      <span className="text-[10px] text-slate-500 font-semibold block">
                        {t.role === 'homeroom' ? 'GVCN' : 'GV Bộ môn'}
                      </span>
                    </div>
                  </div>

                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {periodCount} tiết
                  </span>
                </div>

                {/* Assigned Classes Badges */}
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {assignedClassNames.length > 0 ? (
                    assignedClassNames.slice(0, 5).map((cName, idx) => (
                      <span
                        key={idx}
                        className="px-1.5 py-0.5 bg-slate-100 text-slate-800 font-bold text-[10px] rounded border border-slate-200"
                      >
                        {cName}
                      </span>
                    ))
                  ) : (
                    <span className="text-[10px] text-slate-400 italic">29 Lớp trong toàn trường</span>
                  )}
                  {assignedClassNames.length > 5 && (
                    <span className="px-1 py-0.5 bg-indigo-100 text-indigo-800 font-bold text-[9px] rounded">
                      +{assignedClassNames.length - 5}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center text-[11px] text-slate-500 font-medium pt-1">
          Đang hiển thị tất cả <strong>{filteredTeachers.length}</strong> giáo viên. Nhấp vào giáo viên bất kỳ để xem thời khóa biểu chi tiết!
        </div>
      </div>

      {/* Selected Teacher Profile Header & Workload Analysis */}
      <div className="print-area bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-700 text-white rounded-2xl flex items-center justify-center font-extrabold text-xl shadow-md shrink-0">
              {selectedTeacher?.shortName.substring(0, 2).toUpperCase()}
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-extrabold text-indigo-950">
                  {selectedTeacher?.name} ({selectedTeacher?.shortName})
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  {selectedTeacher?.role === 'homeroom' ? 'Giáo Viên Chủ Nhiệm' : 'Giáo Viên Bộ Môn'}
                </span>
              </div>

              <p className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                <span>Môn dạy chính:</span>
                <span className="font-bold text-slate-800">
                  {selectedTeacher?.subjectIds.map((id) => subjectMap.get(id)?.name).join(', ') || 'Nhiều môn'}
                </span>
              </p>
            </div>
          </div>

          {/* Stats Badges & Actions */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="px-4 py-2 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center space-x-2">
              <Clock className="w-4 h-4 text-indigo-600" />
              <div className="text-xs">
                <span className="text-slate-500 block text-[10px] font-bold uppercase">Tổng Tải Giảng Dạy</span>
                <strong className="text-indigo-950 text-sm font-black">{totalPeriods} tiết / tuần</strong>
              </div>
            </div>

            <div className="no-print flex items-center gap-2">
              <button
                onClick={() => {
                  if (onOpenPrintModal) {
                    onOpenPrintModal('teacher', selectedTeacher?.id);
                  } else {
                    window.print();
                  }
                }}
                className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl transition-all shadow-sm shadow-indigo-200 cursor-pointer"
                title="In lịch giảng dạy cá nhân của giáo viên đang chọn"
              >
                <Printer className="w-4 h-4" />
                <span>In TKB Giáo Viên</span>
              </button>

              {onOpenPrintModal && (
                <button
                  onClick={() => onOpenPrintModal('all_teachers')}
                  className="flex items-center space-x-2 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl transition-all border border-slate-200 cursor-pointer"
                  title="In hàng loạt toàn bộ 57 giáo viên"
                >
                  <Printer className="w-4 h-4 text-slate-600" />
                  <span>In 57 GV</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Workload Bar per Day */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-indigo-600" /> Phân Bổ Tiết Dạy Trong Tuần:
          </h3>
          <div className="grid grid-cols-5 gap-3 text-center">
            {[2, 3, 4, 5, 6].map((day) => {
              const count = dailyWorkload[day] || 0;
              return (
                <div key={day} className="bg-white border border-slate-200 rounded-xl p-2.5 shadow-2xs">
                  <span className="text-[11px] font-extrabold text-slate-500 block">THỨ {day}</span>
                  <span className="text-lg font-black text-indigo-950">{count}</span>
                  <span className="text-[10px] text-slate-400 block font-medium">tiết</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Weekly Timetable Matrix */}
        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-extrabold uppercase text-[11px] border-b border-slate-200">
                <th className="p-3 border border-slate-200 w-28">Buổi</th>
                <th className="p-3 border border-slate-200 w-28">Tiết</th>
                {[2, 3, 4, 5, 6].map((day) => (
                  <th key={day} className="p-3 border border-slate-200 min-w-[150px]">
                    Thứ {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {timeSlots.map((ts) => (
                <tr key={ts.period} className="hover:bg-slate-50">
                  <td className="p-2 border border-slate-200 font-extrabold text-slate-500 bg-slate-50/50">
                    {ts.session === 'morning' ? 'SÁNG' : 'CHIỀU'}
                  </td>
                  <td className="p-2 border border-slate-200 font-bold text-slate-700 bg-slate-50/50">
                    {ts.label} <span className="text-[10px] text-slate-400 block font-normal">{ts.time}</span>
                  </td>

                  {[2, 3, 4, 5, 6].map((day) => {
                    const matchingSlots = getSlot(day, ts.period);
                    const isDoubleBooked = matchingSlots.length > 1;

                    return (
                      <td key={day} className="p-2 border border-slate-200">
                        {matchingSlots.length > 0 ? (
                          <div
                            className={`p-2 rounded-xl text-center border font-bold shadow-2xs ${
                              isDoubleBooked
                                ? 'bg-rose-100 text-rose-900 border-rose-300 animate-pulse'
                                : 'bg-indigo-50 text-indigo-950 border-indigo-200'
                            }`}
                          >
                            {matchingSlots.map((s, idx) => {
                              const cls = classMap.get(s.classId);
                              const sub = subjectMap.get(s.subjectId);
                              return (
                                <div key={idx} className="text-xs">
                                  Lớp <span className="text-indigo-600 font-extrabold text-sm">{cls?.name}</span>
                                  <span className="text-slate-600 block text-[11px] font-bold">
                                    ({sub?.shortName || s.subjectId})
                                  </span>
                                </div>
                              );
                            })}
                            {isDoubleBooked && (
                              <div className="text-[9px] text-rose-600 font-extrabold mt-1">TRÙNG GIỜ DẠY!</div>
                            )}
                          </div>
                        ) : (
                          <span className="text-slate-300 italic text-[11px]">Trống</span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

