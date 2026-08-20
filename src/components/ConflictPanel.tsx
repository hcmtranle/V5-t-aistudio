import React, { useState, useMemo } from 'react';
import { ScheduleConflict, ClassRoom, Subject, Teacher, ScheduleSlot, RuleEvaluation } from '../types';
import { evaluateAllSchoolRules } from '../utils/scheduler';
import {
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Info,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
  Layers,
  BookOpen,
  Award,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';

interface ConflictPanelProps {
  conflicts?: ScheduleConflict[];
  slots?: ScheduleSlot[];
  classes: ClassRoom[];
  subjects: Subject[];
  teachers: Teacher[];
  onAutoFix: () => void;
  hideAutoFix?: boolean;
}

export const ConflictPanel: React.FC<ConflictPanelProps> = ({
  slots = [],
  classes,
  subjects,
  teachers,
  onAutoFix,
  hideAutoFix = false,
}) => {
  const [filterCategory, setFilterCategory] = useState<'all' | 'hard' | 'soft' | 'issues'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRules, setExpandedRules] = useState<Record<string, boolean>>({});

  // Evaluate all 20 rules
  const evaluation = useMemo(() => {
    return evaluateAllSchoolRules(slots, classes, subjects, teachers);
  }, [slots, classes, subjects, teachers]);

  const { rules, allConflicts, errors, warnings } = evaluation;

  const hardRules = rules.filter((r) => r.category === 'hard');
  const softRules = rules.filter((r) => r.category === 'soft');

  const hardPassedCount = hardRules.filter((r) => r.status === 'passed').length;
  const softPassedCount = softRules.filter((r) => r.status === 'passed').length;

  const totalRules = rules.length;
  const totalPassed = rules.filter((r) => r.status === 'passed').length;
  const passPercentage = Math.round((totalPassed / totalRules) * 100);

  // Toggle rule expansion
  const toggleRuleExpand = (code: string) => {
    setExpandedRules((prev) => ({
      ...prev,
      [code]: !prev[code],
    }));
  };

  // Expand / Collapse all
  const handleExpandAll = () => {
    const all: Record<string, boolean> = {};
    rules.forEach((r) => (all[r.code] = true));
    setExpandedRules(all);
  };

  const handleCollapseAll = () => {
    setExpandedRules({});
  };

  // Filtered rules
  const filteredRules = useMemo(() => {
    return rules.filter((rule) => {
      // Category filter
      if (filterCategory === 'hard' && rule.category !== 'hard') return false;
      if (filterCategory === 'soft' && rule.category !== 'soft') return false;
      if (filterCategory === 'issues' && rule.status === 'passed') return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchCode = rule.code.toLowerCase().includes(q);
        const matchName = rule.name.toLowerCase().includes(q);
        const matchDesc = rule.description.toLowerCase().includes(q);
        const matchViolations = rule.violations.some((v) => v.message.toLowerCase().includes(q));
        return matchCode || matchName || matchDesc || matchViolations;
      }

      return true;
    });
  }, [rules, filterCategory, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Top Banner with Rich Overview */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-800/40 rounded-3xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center space-x-4">
            <div
              className={`p-4 rounded-2xl border shrink-0 ${
                errors.length > 0
                  ? 'bg-rose-500/20 text-rose-400 border-rose-500/30'
                  : warnings.length > 0
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                  : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
              }`}
            >
              {errors.length > 0 ? (
                <AlertTriangle className="w-9 h-9" />
              ) : (
                <ShieldCheck className="w-9 h-9" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                  Năm học 2026–2027
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Đạt {passPercentage}% tiêu chuẩn
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1.5">
                Bảng Kiểm Tra Toàn Diện 20 Quy Tắc TKB
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                Áp dụng chuẩn phân phối Trường Tiểu học Nguyễn An Khương (29 lớp, 57 giáo viên, hệ thống phòng máy & GV pool liên kết).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-end">
            {!hideAutoFix && (
              <button
                onClick={onAutoFix}
                className="flex items-center justify-center space-x-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm rounded-2xl transition-all shadow-lg shadow-emerald-950/50 hover:scale-[1.02] active:scale-[0.98] w-full sm:w-auto"
              >
                <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span>Tự Động Sinh Lịch Chuẩn 100%</span>
              </button>
            )}
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mt-6 pt-6 border-t border-indigo-800/30">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div className="text-[11px] text-indigo-200 font-semibold">Quy tắc Nhóm A (Cứng)</div>
            <div className="text-lg sm:text-xl font-black mt-1 text-white flex items-baseline gap-1.5">
              <span>{hardPassedCount}/{hardRules.length}</span>
              <span className="text-xs font-medium text-slate-300">đạt chuẩn</span>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div className="text-[11px] text-indigo-200 font-semibold">Quy tắc Nhóm B (Ưu tiên)</div>
            <div className="text-lg sm:text-xl font-black mt-1 text-white flex items-baseline gap-1.5">
              <span>{softPassedCount}/{softRules.length}</span>
              <span className="text-xs font-medium text-slate-300">đạt chuẩn</span>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div className="text-[11px] text-rose-300 font-semibold">Lỗi vi phạm cứng</div>
            <div className="text-lg sm:text-xl font-black mt-1 text-rose-400">
              {errors.length} <span className="text-xs font-normal text-slate-300">vị trí</span>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-3.5">
            <div className="text-[11px] text-amber-200 font-semibold">Lưu ý sư phạm</div>
            <div className="text-lg sm:text-xl font-black mt-1 text-amber-300">
              {warnings.length} <span className="text-xs font-normal text-slate-300">vị trí</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setFilterCategory('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterCategory === 'all'
                ? 'bg-white text-indigo-950 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tất cả (20)
          </button>

          <button
            onClick={() => setFilterCategory('hard')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              filterCategory === 'hard'
                ? 'bg-rose-50 text-rose-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            Nhóm A: Cứng (15)
          </button>

          <button
            onClick={() => setFilterCategory('soft')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              filterCategory === 'soft'
                ? 'bg-amber-50 text-amber-800 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            Nhóm B: Ưu tiên (5)
          </button>

          <button
            onClick={() => setFilterCategory('issues')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              filterCategory === 'issues'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            Cần xử lý ({errors.length + warnings.length > 0 ? rules.filter((r) => r.status !== 'passed').length : 0})
          </button>
        </div>

        {/* Search & Collapse actions */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Tìm mã (R01..R20), tên quy tắc..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            onClick={handleExpandAll}
            className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg font-medium"
            title="Mở rộng tất cả"
          >
            Mở rộng
          </button>
          <button
            onClick={handleCollapseAll}
            className="px-2.5 py-1.5 text-xs text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg font-medium"
            title="Thu gọn tất cả"
          >
            Thu gọn
          </button>
        </div>
      </div>

      {/* Rules List (20 Rule Cards) */}
      <div className="space-y-3">
        {filteredRules.map((rule) => {
          const isExpanded = !!expandedRules[rule.code] || rule.status !== 'passed';
          const isHard = rule.category === 'hard';
          const hasIssues = rule.status !== 'passed';

          return (
            <div
              key={rule.code}
              className={`bg-white border rounded-2xl transition-all shadow-sm overflow-hidden ${
                hasIssues
                  ? isHard
                    ? 'border-rose-300 bg-rose-50/20 ring-1 ring-rose-200'
                    : 'border-amber-300 bg-amber-50/20 ring-1 ring-amber-200'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Header / Clickable row */}
              <div
                onClick={() => toggleRuleExpand(rule.code)}
                className="p-4 sm:p-5 flex items-start sm:items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-start sm:items-center space-x-3.5">
                  <span
                    className={`px-2.5 py-1 rounded-xl text-xs font-black shrink-0 tracking-wide font-mono ${
                      isHard
                        ? 'bg-rose-100 text-rose-800 border border-rose-200'
                        : 'bg-amber-100 text-amber-800 border border-amber-200'
                    }`}
                  >
                    {rule.code}
                  </span>

                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-extrabold text-sm text-slate-900">{rule.name}</h4>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                          isHard
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {isHard ? 'Nhóm A: Cứng tuyệt đối' : 'Nhóm B: Ưu tiên sư phạm'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">{rule.description}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  {rule.status === 'passed' ? (
                    <span className="flex items-center space-x-1.5 px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-full text-xs font-extrabold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Đạt chuẩn</span>
                    </span>
                  ) : (
                    <span
                      className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-black ${
                        isHard
                          ? 'bg-rose-100 text-rose-800 border border-rose-300'
                          : 'bg-amber-100 text-amber-800 border border-amber-300'
                      }`}
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>{rule.violationCount} vi phạm</span>
                    </span>
                  )}

                  <button className="text-slate-400 hover:text-slate-600 p-1">
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Collapsible Violations List */}
              {isExpanded && rule.violations.length > 0 && (
                <div className="px-5 pb-5 pt-2 border-t border-slate-100 bg-slate-50/60 space-y-2">
                  <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                    Chi tiết các vị trí vi phạm quy tắc {rule.code}:
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {rule.violations.map((violation, idx) => (
                      <div
                        key={violation.id || idx}
                        className={`p-3 rounded-xl border text-xs flex items-start space-x-2.5 ${
                          violation.severity === 'error'
                            ? 'bg-white border-rose-200 text-rose-950 shadow-2xs'
                            : 'bg-white border-amber-200 text-amber-950 shadow-2xs'
                        }`}
                      >
                        <AlertCircle
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            violation.severity === 'error' ? 'text-rose-600' : 'text-amber-600'
                          }`}
                        />
                        <div className="space-y-0.5">
                          <p className="font-semibold leading-relaxed">{violation.message}</p>
                          {violation.classId && (
                            <p className="text-[11px] text-slate-500">
                              Lớp: <span className="font-bold text-slate-700">{violation.classId.replace('cls_', '').replace('_', '.')}</span>
                              {violation.day ? ` • Thứ ${violation.day}` : ''}
                              {violation.period ? ` • Tiết ${violation.period}` : ''}
                            </p>
                          )}
                          <p className="text-[11px] text-slate-600 mt-1 italic">
                            💡 Gợi ý: Hãy mở "Thủ Công", tìm lớp {violation.classId ? violation.classId.replace('cls_', '').replace('_', '.') : 'này'} vào Thứ {violation.day} Tiết {violation.period} để đổi giáo viên hoặc môn học khác trống lịch.
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* 5-Grade Quota and Schedule Structure Overview Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-indigo-50 text-indigo-700 rounded-xl">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900">
                Bảng Chuẩn Hóa Cơ Cấu Tiết & Tự Học Cả 5 Khối
              </h3>
              <p className="text-xs text-slate-500">
                Trường TH Nguyễn An Khương — Quy định phân bổ 29 lớp
              </p>
            </div>
          </div>
          <span className="text-xs font-black px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
            Đã chốt & đồng bộ
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
          {/* Khối 1 */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-black text-sm text-indigo-950">Khối 1</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800">6 lớp</span>
            </div>
            <div className="text-xs space-y-1 text-slate-600">
              <div>• Khung: <strong>7 tiết/ngày</strong> (T1–T7)</div>
              <div>• Tiếng Việt: <strong>12 tiết</strong> (2 ngày 3t: 3t liền hoặc 2t cách 1t)</div>
              <div>• Toán: <strong>3 tiết</strong> (không học ngày 3t TV)</div>
              <div>• Môn thật: <strong className="text-emerald-700 font-black">35 tiết</strong></div>
              <div>• Tự học: <strong className="text-slate-500 font-bold">0 tiết</strong></div>
              <div className="pt-1 text-[11px] font-extrabold text-indigo-900 border-t border-slate-200">
                Tổng: 35 tiết/tuần
              </div>
            </div>
          </div>

          {/* Khối 2 */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-black text-sm text-indigo-950">Khối 2</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800">6 lớp</span>
            </div>
            <div className="text-xs space-y-1 text-slate-600">
              <div>• Khung: <strong>7 tiết/ngày</strong> (T1–T7)</div>
              <div>• Tiếng Việt: <strong>10 tiết</strong> (2t × 5 ngày)</div>
              <div>• Toán: <strong>5 tiết</strong> (1t × 5 ngày)</div>
              <div>• Môn thật: <strong className="text-emerald-700 font-black">35 tiết</strong></div>
              <div>• Tự học: <strong className="text-slate-500 font-bold">0 tiết</strong></div>
              <div className="pt-1 text-[11px] font-extrabold text-indigo-900 border-t border-slate-200">
                Tổng: 35 tiết/tuần
              </div>
            </div>
          </div>

          {/* Khối 3 */}
          <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-black text-sm text-indigo-950">Khối 3</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-indigo-200 text-indigo-900">6 lớp</span>
            </div>
            <div className="text-xs space-y-1 text-slate-700">
              <div>• Khung: <strong>8 tiết/ngày</strong> (T1–T8)</div>
              <div>• Tiếng Việt: <strong>7 tiết</strong> + Toán: <strong>5 tiết</strong></div>
              <div>• Thêm: <strong>Công nghệ 1t</strong> + IC3 2t</div>
              <div>• Môn thật: <strong className="text-emerald-700 font-black">37 tiết</strong></div>
              <div>• Tự học: <strong className="text-purple-700 font-black">3 tiết</strong></div>
              <div className="pt-1 text-[11px] font-extrabold text-indigo-950 border-t border-indigo-200">
                Tổng: 40 tiết/tuần
              </div>
            </div>
          </div>

          {/* Khối 4 */}
          <div className="p-4 rounded-2xl bg-purple-50/40 border border-purple-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-black text-sm text-purple-950">Khối 4</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-purple-200 text-purple-900">6 lớp</span>
            </div>
            <div className="text-xs space-y-1 text-slate-700">
              <div>• Khung: <strong>8 tiết/ngày</strong> (T1–T8)</div>
              <div>• TV 7t, Toán 5t, KH 2t, LSĐL 2t</div>
              <div>• CN 1t, IC3 2t, TA chuẩn 4t</div>
              <div>• Môn thật: <strong className="text-emerald-700 font-black">39 tiết</strong></div>
              <div>• Tự học: <strong className="text-purple-700 font-black">1 tiết</strong></div>
              <div className="pt-1 text-[11px] font-extrabold text-purple-950 border-t border-purple-200">
                Tổng: 40 tiết/tuần
              </div>
            </div>
          </div>

          {/* Khối 5 */}
          <div className="p-4 rounded-2xl bg-purple-50/40 border border-purple-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-black text-sm text-purple-950">Khối 5</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-purple-200 text-purple-900">5 lớp</span>
            </div>
            <div className="text-xs space-y-1 text-slate-700">
              <div>• Khung: <strong>8 tiết/ngày</strong> (T1–T8)</div>
              <div>• Cơ cấu môn như Khối 4</div>
              <div>• TA chuẩn: Cô Minh Trang (24t)</div>
              <div>• Môn thật: <strong className="text-emerald-700 font-black">39 tiết</strong></div>
              <div>• Tự học: <strong className="text-purple-700 font-black">1 tiết</strong></div>
              <div className="pt-1 text-[11px] font-extrabold text-purple-950 border-t border-purple-200">
                Tổng: 40 tiết/tuần
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Special Guidelines Reference Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md border border-slate-800 space-y-4">
        <div className="flex items-center space-x-3">
          <BookOpen className="w-6 h-6 text-indigo-400" />
          <h3 className="font-black text-base text-white">
            Ghi Chú Đặc Biệt & Nguyên Tắc Vận Hành Hệ Thống
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 space-y-1.5">
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> 1. Hiển thị ô trống
            </span>
            <p className="text-slate-300 leading-relaxed">
              Tất cả các ô trống trên TKB (tiết 8 Khối 1-2 hoặc tiết trống Khối 3-5) được ghi rõ là <strong>"Tự học"</strong>.
            </p>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 space-y-1.5">
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span> 2. Chào cờ Thứ 2 (Tiết 1)
            </span>
            <p className="text-slate-300 leading-relaxed">
              Tổng phụ trách (Cô Lê Phạm Yến Nhí) điều hành chung 29 lớp. Đây là sinh hoạt tập thể toàn trường, không tính trùng giờ.
            </p>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 space-y-1.5">
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span> 3. TA Bản ngữ & TA Toán-Khoa
            </span>
            <p className="text-slate-300 leading-relaxed">
              Được xếp cả Sáng lẫn Chiều. K1 học GV AVS độc lập; K2-5 học 2 GV iSmart pool; Toàn trường học 3 GV Bản ngữ pool. Xếp 2 tiết liền/buổi.
            </p>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 space-y-1.5">
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span> 4. Phòng máy IC3 (Khối 3, 4, 5)
            </span>
            <p className="text-slate-300 leading-relaxed">
              Bố trí 2 phòng máy song song (GV IC3_1 và GV IC3_2), học 1 buổi/tuần × 2 tiết liền vào buổi chiều.
            </p>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 space-y-1.5">
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span> 5. 4 Giáo viên Tiếng Anh chuẩn
            </span>
            <p className="text-slate-300 leading-relaxed">
              Cô Trang (K5 + 3.6 = 24t), Cô Phượng (K4 = 24t), Cô Thy (K1 + 3.1, 3.2, 2.1 = 22t), Cô Tâm (2.2-2.6 + 3.3-3.5 = 22t).
            </p>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 space-y-1.5">
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span> 6. 5 Lớp tự dạy GDTC & Âm nhạc
            </span>
            <p className="text-slate-300 leading-relaxed">
              Các lớp 2.6, 3.6, 4.5, 4.6, 5.5 do GVCN tự dạy thêm GDTC (2t) và Âm nhạc (1t).
            </p>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 space-y-1.5">
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span> 7. HĐTN Chủ đề (R04)
            </span>
            <p className="text-slate-300 leading-relaxed">
              Do GVCN dạy: Ưu tiên xếp vào Thứ 4; nếu khó khăn về ghép môn có thể xếp linh hoạt sang Thứ 3 hoặc Thứ 5.
            </p>
          </div>

          <div className="p-4 bg-slate-800/60 rounded-2xl border border-slate-700 space-y-1.5">
            <span className="font-extrabold text-white flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> 8. Nguồn sự thật duy nhất
            </span>
            <p className="text-slate-300 leading-relaxed">
              Toàn bộ thuật toán xếp TKB, xuất Excel, PDF và Google Sheets đều đồng bộ tuyệt đối theo 20 quy tắc này.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
