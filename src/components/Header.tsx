import React from 'react';
import { ActiveTab, SchoolInfo, ScheduleConflict } from '../types';
import {
  Calendar,
  Users,
  GraduationCap,
  AlertTriangle,
  Code2,
  Settings,
  Download,
  Sparkles,
  RefreshCw,
  FileSpreadsheet,
  Printer,
  Share2,
  Lock,
  Unlock,
  KeyRound,
  Eye,
} from 'lucide-react';

interface HeaderProps {
  schoolInfo: SchoolInfo;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  conflicts: ScheduleConflict[];
  onAutoSchedule: () => void;
  onExportExcel: () => void;
  onOpenAiAssist: () => void;
  totalClassesCount: number;
  isSyncing?: boolean;
  onPullData?: () => void;
  onPushData?: () => void;
  isTeacherMode?: boolean;
  onToggleTeacherMode?: (mode: boolean) => void;
  onOpenShareModal?: () => void;
  onOpenPrintModal?: () => void;
  onPromptAdminLogin?: () => void;
  onOpenChangePasswordModal?: () => void;
  onOpenManualMode?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  schoolInfo,
  activeTab,
  setActiveTab,
  conflicts,
  onAutoSchedule,
  onExportExcel,
  onOpenAiAssist,
  totalClassesCount,
  isSyncing = false,
  onPullData,
  onPushData,
  isTeacherMode = false,
  onToggleTeacherMode,
  onOpenShareModal,
  onOpenPrintModal,
  onPromptAdminLogin,
  onOpenChangePasswordModal,
  onOpenManualMode,
}) => {
  const errorCount = conflicts.filter((c) => c.severity === 'error').length;

  const savedUrl = typeof window !== 'undefined' ? localStorage.getItem('tkb_google_sheet_url') : null;
  const hasSavedUrl = Boolean(savedUrl && savedUrl.trim());

  // -------------------------------------------------------------
  // TEACHER MODE / VIEW-ONLY HEADER
  // -------------------------------------------------------------
  if (isTeacherMode) {
    return (
      <header className="no-print bg-white text-slate-900 border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        {/* Teacher Mode Top Banner */}
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center space-x-3.5">
            <div className="p-2.5 bg-gradient-to-br from-indigo-600 to-indigo-800 text-white rounded-2xl shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-extrabold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded uppercase tracking-wider">
                  {schoolInfo.headerOrg}
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Cổng Tra Cứu Giáo Viên
                </span>
              </div>
              <h1 className="text-lg md:text-xl font-black text-indigo-950 tracking-tight leading-tight mt-0.5">
                {schoolInfo.name} - THỜI KHÓA BIỂU NĂM HỌC {schoolInfo.year}
              </h1>
            </div>
          </div>

          {/* Teacher View Actions */}
          <div className="flex flex-wrap items-center gap-2">
            {onOpenPrintModal && (
              <button
                onClick={onOpenPrintModal}
                className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl transition-all shadow-sm shadow-indigo-200 cursor-pointer"
                title="Mở hộp thoại In TKB khổ A4 cho từng lớp hoặc giáo viên"
              >
                <Printer className="w-4 h-4" />
                <span>In Thời Khóa Biểu</span>
              </button>
            )}

            <button
              onClick={onExportExcel}
              className="flex items-center space-x-2 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer"
              title="Tải file Excel thời khóa biểu"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Tải Excel</span>
            </button>

            {onPromptAdminLogin && (
              <button
                onClick={onPromptAdminLogin}
                className="flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 font-bold text-xs rounded-xl transition-all border border-slate-200 cursor-pointer"
                title="Yêu cầu mật khẩu Admin để truy cập quyền quản trị Ban Giám Hiệu"
              >
                <Lock className="w-3.5 h-3.5 text-slate-500" />
                <span>Đăng Nhập Admin</span>
              </button>
            )}
          </div>
        </div>

        {/* Teacher Navigation Tabs (Strictly Clean & Locked) */}
        <div className="max-w-7xl mx-auto px-4 pb-3">
          <div className="bg-slate-100/90 p-1 rounded-2xl flex items-center space-x-1 overflow-x-auto border border-slate-200/60">
            <button
              onClick={() => setActiveTab('class')}
              className={`flex items-center space-x-2 px-4 py-2 text-xs rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'class'
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50 font-medium'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Thời Khóa Biểu Theo Lớp (29 Lớp)</span>
            </button>

            <button
              onClick={() => setActiveTab('teacher')}
              className={`flex items-center space-x-2 px-4 py-2 text-xs rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'teacher'
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50 font-medium'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Lịch Giảng Dạy Theo Giáo Viên (57 GV)</span>
            </button>

            <button
              onClick={() => setActiveTab('master')}
              className={`flex items-center space-x-2 px-4 py-2 text-xs rounded-xl transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'master'
                  ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 font-bold'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/50 font-medium'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Bảng Tổng Thể Toàn Trường (Chỉ Đọc)</span>
            </button>
          </div>
        </div>
      </header>
    );
  }

  // -------------------------------------------------------------
  // ADMIN MODE HEADER (Full Controls)
  // -------------------------------------------------------------
  return (
    <header className="no-print bg-white text-slate-900 border-b border-slate-200 sticky top-0 z-30 shadow-sm">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center space-x-3.5">
          <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl border border-indigo-100 shadow-sm">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded uppercase tracking-wider">
                {schoolInfo.headerOrg}
              </span>
              <span className="text-[10px] font-mono text-slate-500">v2.7.0</span>
              <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                Quản Trị BGH (Đã Mở Khóa)
              </span>
            </div>
            <h1 className="text-lg md:text-xl font-bold text-indigo-950 tracking-tight leading-tight mt-0.5">
              {schoolInfo.name} - {schoolInfo.title} NĂM HỌC {schoolInfo.year}
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              Hệ thống xếp TKB tự động cho <strong className="text-indigo-900">{totalClassesCount} lớp tiểu học</strong> (Khối 1 - Khối 5)
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Share Link for Teachers */}
          {onOpenShareModal && (
            <button
              onClick={onOpenShareModal}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer"
              title="Lấy đường link khóa chức năng để gửi cho giáo viên xem TKB"
            >
              <Share2 className="w-3.5 h-3.5 text-indigo-600" />
              <span>Link Gửi Giáo Viên</span>
            </button>
          )}

          {/* Print Modal Button */}
          {onOpenPrintModal && (
            <button
              onClick={onOpenPrintModal}
              className="flex items-center space-x-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer"
              title="Mở bảng in TKB từng lớp, từng giáo viên"
            >
              <Printer className="w-3.5 h-3.5 text-slate-600" />
              <span>In TKB</span>
            </button>
          )}

          {onPullData && (
            <button
              onClick={onPullData}
              disabled={isSyncing}
              className={`flex items-center space-x-1.5 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl transition-all shadow-sm cursor-pointer ${
                isSyncing ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              title="Kéo dữ liệu thời khóa biểu mới nhất từ Google Sheets"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-indigo-600 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Đang kéo...' : 'Kéo từ Sheet'}</span>
            </button>
          )}

          {onPushData && (
            <button
              onClick={onPushData}
              disabled={isSyncing}
              className={`flex items-center space-x-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm shadow-emerald-200 cursor-pointer ${
                isSyncing ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              title="Đẩy toàn bộ 29 lớp và 57 giáo viên lên Google Sheets"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-white" />
              <span>Đẩy lên Sheet</span>
            </button>
          )}

          {/* Change Password Button */}
          {onOpenChangePasswordModal && (
            <button
              onClick={onOpenChangePasswordModal}
              className="flex items-center space-x-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl border border-slate-200 transition-all cursor-pointer"
              title="Đổi mật khẩu bảo vệ quyền Ban Giám Hiệu"
            >
              <KeyRound className="w-3.5 h-3.5 text-slate-500" />
              <span>Đổi MK Admin</span>
            </button>
          )}

          {/* Lock to Teacher Mode */}
          {onToggleTeacherMode && (
            <button
              onClick={() => onToggleTeacherMode(true)}
              className="flex items-center space-x-1.5 px-3 py-2 bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 font-bold text-xs rounded-xl transition-all border border-slate-200 cursor-pointer"
              title="Khóa giao diện và chuyển sang chế độ xem an toàn cho giáo viên"
            >
              <Eye className="w-3.5 h-3.5 text-slate-500" />
              <span>Khóa Chế Độ GV</span>
            </button>
          )}

          {/* Auto Schedule */}
          <button
            onClick={onAutoSchedule}
            className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-all shadow-sm shadow-indigo-200 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Tự Động Xếp TKB</span>
          </button>

          <button
            onClick={onExportExcel}
            className="flex items-center space-x-2 px-3.5 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-medium text-xs rounded-xl transition-all shadow-sm cursor-pointer"
            title="Xuất file Excel TKB chuẩn đẹp"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Xuất Excel</span>
          </button>

          <button
            onClick={onOpenAiAssist}
            className="flex items-center space-x-2 px-3.5 py-2 bg-indigo-950 hover:bg-indigo-900 text-white font-medium text-xs rounded-xl transition-all shadow-sm shadow-indigo-100 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span>AI Gemini</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 pb-3">
        <div className="bg-slate-100/90 p-1 rounded-2xl flex items-center space-x-1 overflow-x-auto border border-slate-200/60">
          <button
            onClick={() => setActiveTab('master')}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'master'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>TKB Tổng Thể (29 Lớp)</span>
          </button>

          <button
            onClick={() => setActiveTab('sheet_tab')}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'sheet_tab'
                ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Trang Tính Google Sheet (Cố Định)</span>
          </button>

          <button
            onClick={() => setActiveTab('class')}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'class'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Theo Lớp</span>
          </button>

          <button
            onClick={() => setActiveTab('teacher')}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'teacher'
                ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Theo Giáo Viên</span>
          </button>

          <button
            onClick={() => setActiveTab('conflicts')}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'conflicts'
                ? 'bg-rose-600 text-white shadow-sm shadow-rose-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Kiểm Tra Xung Đột</span>
            {errorCount > 0 && (
              <span className="px-1.5 py-0.5 text-[10px] bg-rose-500 text-white rounded-full font-bold">
                {errorCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('apps_script')}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'apps_script'
                ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Kết Nối Google Apps Script</span>
          </button>

          <button
            onClick={() => setActiveTab('manage')}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'manage'
                ? 'bg-amber-600 text-white shadow-sm shadow-amber-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>Quản Lý Cấu Hình</span>
          </button>

          <button
            onClick={onOpenManualMode}
            className={`flex items-center space-x-2 px-4 py-2 text-xs font-medium rounded-xl transition-all whitespace-nowrap cursor-pointer ${
              activeTab === 'manual_edit'
                ? 'bg-purple-600 text-white shadow-sm shadow-purple-200 font-bold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Thủ Công</span>
          </button>
        </div>
      </div>
    </header>
  );
};
