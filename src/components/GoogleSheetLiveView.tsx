import React, { useState, useEffect } from 'react';
import {
  FileSpreadsheet,
  ExternalLink,
  Save,
  CheckCircle2,
  Lock,
  Copy,
  RefreshCw,
  Download,
  AlertCircle,
  Code2,
  HelpCircle,
  Upload,
  ArrowDownCircle,
  ArrowUpCircle,
  Zap,
} from 'lucide-react';
import { SchoolInfo, ClassRoom, Subject, Teacher, ScheduleSlot } from '../types';
import { exportTimetableToExcel } from '../utils/excelExporter';
import { DEFAULT_WEB_APP_URL, getSavedWebAppUrl } from '../utils/googleSyncService';

interface GoogleSheetLiveViewProps {
  schoolInfo: SchoolInfo;
  classes: ClassRoom[];
  subjects: Subject[];
  teachers: Teacher[];
  slots: ScheduleSlot[];
  onOpenAppsScript: () => void;
  onPullData?: () => void;
  onPushData?: () => void;
  isSyncing?: boolean;
}

export const GoogleSheetLiveView: React.FC<GoogleSheetLiveViewProps> = ({
  schoolInfo,
  classes,
  subjects,
  teachers,
  slots,
  onOpenAppsScript,
  onPullData,
  onPushData,
  isSyncing = false,
}) => {
  const [sheetUrl, setSheetUrl] = useState<string>(() => {
    return localStorage.getItem('tkb_google_sheet_url') || '';
  });

  const [webAppUrl, setWebAppUrl] = useState<string>(() => {
    return getSavedWebAppUrl();
  });

  const [sheetId, setSheetId] = useState<string>(() => {
    return localStorage.getItem('tkb_google_sheet_id') || '';
  });

  const [isCopied, setIsCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Extract Google Sheet ID from URL if user pastes full URL
  const extractSheetId = (input: string): string => {
    const trimmed = input.trim();
    if (!trimmed) return '';
    const match = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (match && match[1]) {
      return match[1];
    }
    if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) {
      return trimmed;
    }
    return trimmed;
  };

  const handleSaveFixedId = () => {
    const extracted = extractSheetId(sheetUrl);
    const validUrl = sheetUrl.trim().startsWith('http')
      ? sheetUrl.trim()
      : extracted
      ? `https://docs.google.com/spreadsheets/d/${extracted}/edit`
      : '';

    setSheetId(extracted);
    localStorage.setItem('tkb_google_sheet_id', extracted);
    localStorage.setItem('tkb_google_sheet_url', validUrl);

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleSaveWebAppUrl = () => {
    localStorage.setItem('tkb_apps_script_url', webAppUrl.trim());
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleCopyUrl = () => {
    const targetUrl = sheetUrl.trim() || (sheetId ? `https://docs.google.com/spreadsheets/d/${sheetId}/edit` : 'https://docs.google.com/spreadsheets');
    navigator.clipboard.writeText(targetUrl);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const targetLink = sheetUrl.trim() || (sheetId ? `https://docs.google.com/spreadsheets/d/${sheetId}/edit` : 'https://docs.google.com/spreadsheets');
  const embedUrl = sheetId
    ? `https://docs.google.com/spreadsheets/d/${sheetId}/htmlembed?widget=true&headers=true`
    : '';

  return (
    <div className="space-y-6">
      {/* Top Banner: Cố Định 1 ID Duy Nhất */}
      <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-indigo-950 text-white rounded-3xl p-6 shadow-xl border border-emerald-500/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" /> ID File Cố Định 100%
              </span>
              <span className="text-xs text-emerald-200/80 font-mono">
                {schoolInfo.name}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-white">
              Trang Tính Google Sheets Cố Định Của Trường
            </h2>
            <p className="text-xs md:text-sm text-emerald-100/80 leading-relaxed">
              File Google Sheet được gán <strong>ID cố định từ đầu đến cuối</strong>. Khi Thầy nhấp mở, trình duyệt sẽ luôn mở đúng file này ở tab kế bên, tuyệt đối không tạo thêm file mới.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={targetLink}
              target="nak_google_sheet_tab"
              rel="noopener noreferrer"
              className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs md:text-sm rounded-2xl flex items-center gap-2 shadow-lg shadow-emerald-500/30 transition-all hover:scale-105 active:scale-95"
              title="Nhấp để mở trang tính ở tab trình duyệt kế bên (dùng chung 1 tab cố định)"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Mở Ở Tab Kế Bên</span>
            </a>

            <button
              onClick={() => exportTimetableToExcel(schoolInfo, classes, subjects, teachers, slots)}
              className="px-4 py-3 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-2xl flex items-center gap-2 border border-white/20 transition-all backdrop-blur-sm"
              title="Tải file Excel (.xlsx) chuẩn 4 sheet về máy"
            >
              <Download className="w-4 h-4 text-emerald-300" />
              <span>Tải Excel</span>
            </button>

            <button
              onClick={onOpenAppsScript}
              className="px-4 py-3 bg-indigo-600/80 hover:bg-indigo-600 text-white font-bold text-xs rounded-2xl flex items-center gap-2 border border-indigo-400/30 transition-all"
              title="Mở bảng mã Google Apps Script"
            >
              <Code2 className="w-4 h-4 text-indigo-200" />
              <span>Mã Apps Script</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2-Way Sync Engine Card */}
      <div className="bg-white border border-emerald-200 rounded-3xl p-6 shadow-sm space-y-4 bg-gradient-to-b from-emerald-50/40 to-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-emerald-100 pb-3 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-600 text-white rounded-xl shadow-sm">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2">
                Đồng Bộ Dữ Liệu 2 Chiều Trực Tiếp Với Google Sheets
              </h3>
              <p className="text-xs text-slate-500">
                Đã kết nối qua mã Web App triển khai (Quyền: Mọi người / Anyone)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-full border border-emerald-300">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
              Đã Kích Hoạt Endpoint Web App
            </span>
          </div>
        </div>

        {/* Action Controls for Sync */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          {/* Pull Data */}
          <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs hover:border-emerald-300 transition-all">
            <div className="flex items-center gap-2 text-indigo-950 font-bold text-xs">
              <ArrowDownCircle className="w-4 h-4 text-emerald-600" />
              <span>1. KÉO DỮ LIỆU TỪ GOOGLE SHEET VỀ PHẦN MỀM</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Tự động đọc danh sách 57 giáo viên, phân công chuyên môn và các lớp từ trang tính Google Sheets về hệ thống để cập nhật tức thời.
            </p>
            <button
              onClick={onPullData}
              disabled={isSyncing}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Đang kéo dữ liệu...' : 'Kéo Dữ Liệu Từ Google Sheet'}</span>
            </button>
          </div>

          {/* Push Data */}
          <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-3 shadow-xs hover:border-indigo-300 transition-all">
            <div className="flex items-center gap-2 text-indigo-950 font-bold text-xs">
              <ArrowUpCircle className="w-4 h-4 text-indigo-600" />
              <span>2. ĐẨY TOÀN BỘ TKB 29 LỚP LÊN GOOGLE SHEET</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Gửi toàn bộ Thời khóa biểu 29 lớp và danh sách giáo viên lên Google Sheets. File trang tính sẽ tự động điền đầy đủ dữ liệu.
            </p>
            <button
              onClick={onPushData}
              disabled={isSyncing}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-50"
            >
              <Upload className="w-4 h-4" />
              <span>{isSyncing ? 'Đang đẩy dữ liệu...' : 'Đẩy Toàn Bộ TKB Lên Google Sheet'}</span>
            </button>
          </div>
        </div>

        {/* Web App URL detail */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 overflow-hidden w-full sm:w-auto">
            <span className="font-bold text-slate-600 shrink-0">Mã Web App:</span>
            <code className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-emerald-800 font-mono text-[11px] truncate max-w-md">
              {webAppUrl}
            </code>
          </div>
          <button
            onClick={onOpenAppsScript}
            className="px-3 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl font-bold flex items-center gap-1.5 transition-colors shrink-0 text-xs"
          >
            <Code2 className="w-3.5 h-3.5 text-indigo-600" />
            <span>Quản Lý Web App & Apps Script</span>
          </button>
        </div>
      </div>

      {/* ID & Link Configuration Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">
                Cấu Hình ID & Đường Dẫn Cố Định
              </h3>
              <p className="text-xs text-slate-500">
                Nhập đường dẫn (URL) hoặc ID trang tính để lưu khóa vĩnh viễn
              </p>
            </div>
          </div>

          {sheetId ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" /> ID Đã Được Khóa Cố Định
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-200">
              <AlertCircle className="w-3.5 h-3.5" /> Chưa Lưu ID Cố Định
            </span>
          )}
        </div>

        {/* Input Controls */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={sheetUrl}
              onChange={(e) => setSheetUrl(e.target.value)}
              placeholder="Dán link Google Sheet (ví dụ: https://docs.google.com/spreadsheets/d/1BxiMVs0.../edit)"
              className="w-full pl-4 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all font-mono"
            />
          </div>

          <button
            onClick={handleSaveFixedId}
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all shrink-0"
          >
            <Save className="w-4 h-4" />
            <span>Lưu & Khóa ID Cố Định</span>
          </button>

          <a
            href={targetLink}
            target="nak_google_sheet_tab"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs rounded-2xl flex items-center justify-center gap-2 shadow-sm transition-all shrink-0"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Mở Ở Tab Kế Bên</span>
          </a>
        </div>

        {savedSuccess && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl flex items-center gap-2 font-medium animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Đã khóa cố định thành công! Mọi thao tác mở từ nay sẽ mở đúng file này ở tab kế bên.</span>
          </div>
        )}

        {/* ID Details Display */}
        {sheetId && (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="font-bold text-slate-600 shrink-0">ID File Cố Định:</span>
              <code className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-emerald-800 font-mono font-bold truncate">
                {sheetId}
              </code>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleCopyUrl}
                className="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl font-bold flex items-center gap-1.5 transition-colors"
              >
                {isCopied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
                <span>{isCopied ? 'Đã chép link' : 'Sao chép link'}</span>
              </button>

              <a
                href={targetLink}
                target="nak_google_sheet_tab"
                rel="noopener noreferrer"
                className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-xl font-bold flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Mở Tab Kế Bên</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Embedded Live View / Interactive Container */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2 border-b border-slate-100 gap-2">
          <div className="flex items-center gap-2">
            <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider">
              Khung Xem Trực Tiếp Trang Tính
            </h3>
            <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-200">
              Live Preview
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={targetLink}
              target="nak_google_sheet_tab"
              rel="noopener noreferrer"
              className="text-xs font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 hover:bg-emerald-100 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Phóng to sang tab kế bên</span>
            </a>
          </div>
        </div>

        {embedUrl ? (
          <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative min-h-[600px] shadow-inner">
            <iframe
              src={embedUrl}
              title="Google Sheet Live View"
              className="w-full h-[650px] border-0"
              allow="clipboard-write; clipboard-read"
            />
          </div>
        ) : (
          <div className="py-16 px-6 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
              <FileSpreadsheet className="w-8 h-8" />
            </div>
            <div className="max-w-md mx-auto space-y-1">
              <h4 className="font-bold text-slate-900 text-sm">
                Chưa Nhập ID File Google Sheet Cố Định
              </h4>
              <p className="text-xs text-slate-500">
                Thầy vui lòng dán đường dẫn trang tính Google Sheet ở ô phía trên và bấm <strong>"Lưu & Khóa ID Cố Định"</strong> để xem trực tiếp và mở ở tab kế bên.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="https://sheets.new"
                target="nak_google_sheet_tab"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow-sm transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Tạo 1 File Google Sheet Duy Nhất Lần Đầu</span>
              </a>
              <a
                href="https://docs.google.com/spreadsheets"
                target="nak_google_sheet_tab"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-800 font-bold text-xs rounded-xl flex items-center gap-2 border border-slate-200 transition-all shadow-sm"
              >
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                <span>Mở Google Drive</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

