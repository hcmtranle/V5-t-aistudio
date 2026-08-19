import React, { useState } from 'react';
import { generateGoogleAppsScript } from '../utils/googleAppsScriptGenerator';
import { exportTimetableToExcel } from '../utils/excelExporter';
import { SchoolInfo, ClassRoom, Subject, Teacher, ScheduleSlot } from '../types';
import {
  getSavedWebAppUrl,
  DEFAULT_WEB_APP_URL,
  pullDataFromGoogleSheet,
  pushDataToGoogleSheet,
} from '../utils/googleSyncService';
import {
  Code2,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  FileSpreadsheet,
  RefreshCw,
  Upload,
  Download,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Edit,
  Save,
  Send,
  Table,
  Layers,
  Sparkles,
  HelpCircle,
  Lock,
  Globe,
  Radio,
} from 'lucide-react';

interface GoogleAppsScriptModalProps {
  schoolInfo: SchoolInfo;
  classes: ClassRoom[];
  subjects: Subject[];
  teachers: Teacher[];
  slots: ScheduleSlot[];
  onUpdateTeachers?: (teachers: Teacher[]) => void;
}

export const GoogleAppsScriptModal: React.FC<GoogleAppsScriptModalProps> = ({
  schoolInfo,
  classes,
  subjects,
  teachers,
  slots,
  onUpdateTeachers,
}) => {
  const [copied, setCopied] = useState(false);
  const [webAppUrl, setWebAppUrl] = useState(() => getSavedWebAppUrl());
  const [sheetUrl, setSheetUrl] = useState(() => localStorage.getItem('tkb_google_sheet_url') || '');
  const [isLoading, setIsLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState<{ type: 'success' | 'error'; msg: string; needsAnyone?: boolean } | null>(null);
  const [rawTextData, setRawTextData] = useState('');

  // Form State for Adding / Editing Teacher
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTeacherId, setEditingTeacherId] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formShortName, setFormShortName] = useState('');
  const [formRole, setFormRole] = useState<'homeroom' | 'specialist' | 'total_leader'>('specialist');
  const [formSelectedSubjects, setFormSelectedSubjects] = useState<string[]>([]);
  const [formSelectedClasses, setFormSelectedClasses] = useState<string[]>([]);

  const code = generateGoogleAppsScript(schoolInfo, classes, subjects, teachers, slots);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadScript = () => {
    const blob = new Blob([code], { type: 'text/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Code_AppsScript_${schoolInfo.name.replace(/\s+/g, '_')}_2026_2027.gs`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setSyncStatus({
      type: 'success',
      msg: 'Đã tải file mã nguồn Code.gs về máy tính thành công!',
    });
  };

  const handleExportExcelFile = () => {
    exportTimetableToExcel(schoolInfo, classes, subjects, teachers, slots);
    setSyncStatus({
      type: 'success',
      msg: 'Đã xuất file Excel thời khóa biểu (.xlsx) thành công! Thầy có thể kéo thả vào Google Drive để mở ngay.',
    });
  };

  const handleSaveSheetUrl = () => {
    localStorage.setItem('tkb_google_sheet_url', sheetUrl.trim());
    setSyncStatus({ type: 'success', msg: 'Đã lưu đường dẫn Trang tính Google Sheets thành công!' });
  };

  // 1. Fetch live teachers from Published Google Apps Script Web App URL
  const handleFetchFromWebApp = async () => {
    if (!webAppUrl.trim()) {
      setSyncStatus({ type: 'error', msg: 'Vui lòng nhập URL Web App Google Apps Script!' });
      return;
    }

    setIsLoading(true);
    setSyncStatus(null);
    localStorage.setItem('tkb_apps_script_url', webAppUrl.trim());

    try {
      const result = await pullDataFromGoogleSheet(webAppUrl.trim());
      if (result.success) {
        if (result.teachers && result.teachers.length > 0 && onUpdateTeachers) {
          onUpdateTeachers(result.teachers);
        }
        setSyncStatus({
          type: 'success',
          msg: result.message,
        });
      } else {
        setSyncStatus({
          type: 'error',
          msg: result.message,
          needsAnyone: result.needsAnyonePermission,
        });
      }
    } catch (err: any) {
      setSyncStatus({
        type: 'error',
        msg: `Không thể kéo dữ liệu: ${err.message}`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // 2. Push schedule & teachers directly to Google Sheets via Web App API (POST)
  const handlePushToWebApp = async () => {
    if (!webAppUrl.trim()) {
      setSyncStatus({ type: 'error', msg: 'Vui lòng nhập URL Web App Google Apps Script để đẩy dữ liệu lên Google Sheets!' });
      return;
    }

    setIsLoading(true);
    setSyncStatus(null);
    localStorage.setItem('tkb_apps_script_url', webAppUrl.trim());

    try {
      const result = await pushDataToGoogleSheet(
        {
          schoolInfo,
          classes,
          subjects,
          teachers,
          slots,
        },
        webAppUrl.trim()
      );

      if (result.success) {
        setSyncStatus({
          type: 'success',
          msg: result.message,
        });
      } else {
        setSyncStatus({
          type: 'error',
          msg: result.message,
          needsAnyone: result.needsAnyonePermission,
        });
      }
    } catch (err: any) {
      setSyncStatus({
        type: 'error',
        msg: `Lỗi đẩy dữ liệu lên Google Sheets: ${err.message}`,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // 3. Parse raw text (JSON or CSV/Tab lines) pasted directly by user from Excel / Google Sheets
  const handleParseRawText = () => {
    if (!rawTextData.trim()) {
      setSyncStatus({ type: 'error', msg: 'Vui lòng dán dữ liệu Giáo viên vào ô dán nhập liệu!' });
      return;
    }

    try {
      let parsed: Teacher[] = [];
      if (rawTextData.trim().startsWith('[') || rawTextData.trim().startsWith('{')) {
        const obj = JSON.parse(rawTextData);
        parsed = Array.isArray(obj) ? obj : obj.teachers || [];
      } else {
        // Try CSV / Tab line by line
        const lines = rawTextData.split('\n').map((l) => l.trim()).filter(Boolean);
        parsed = lines.map((line, idx) => {
          const parts = line.split('\t').length > 1 ? line.split('\t') : line.split(',');
          const name = parts[0]?.trim() || `Giáo viên ${idx + 1}`;
          const shortName = parts[1]?.trim() || name;
          const roleStr = parts[2]?.trim() || 'specialist';
          const subsStr = parts[3]?.trim() || '';
          const classStr = parts[4]?.trim() || '';

          let role: 'homeroom' | 'specialist' | 'total_leader' = 'specialist';
          if (roleStr.toLowerCase().includes('cn') || roleStr.toLowerCase().includes('homeroom')) role = 'homeroom';
          if (roleStr.toLowerCase().includes('tổng') || roleStr.toLowerCase().includes('leader')) role = 'total_leader';

          const subjectIds = subsStr ? subsStr.split(';').map((s) => s.trim()) : [];
          const assignedClassIds = classStr
            ? classStr.split(';').map((c) => {
                const cls = classes.find((item) => item.name === c.trim() || item.id === c.trim());
                return cls ? cls.id : c.trim();
              })
            : [];

          return {
            id: `t_custom_${Date.now()}_${idx}`,
            name,
            shortName,
            role,
            subjectIds,
            assignedClassIds,
          };
        });
      }

      if (parsed.length > 0 && onUpdateTeachers) {
        onUpdateTeachers(parsed);
        setSyncStatus({
          type: 'success',
          msg: `Đã cập nhật thành công ${parsed.length} giáo viên vào hệ thống!`,
        });
        setRawTextData('');
      } else {
        throw new Error('Dữ liệu không tìm thấy danh sách giáo viên hợp lệ');
      }
    } catch (err: any) {
      setSyncStatus({
        type: 'error',
        msg: `Lỗi đọc dữ liệu: ${err.message}. Kiểm tra lại định dạng JSON hoặc các dòng CSV/Tab.`,
      });
    }
  };

  // 4. Add or Save Single Teacher
  const handleSaveSingleTeacher = () => {
    if (!formName.trim()) {
      alert('Vui lòng nhập Họ và Tên giáo viên!');
      return;
    }

    const newTeacher: Teacher = {
      id: editingTeacherId || `t_${Date.now()}`,
      name: formName.trim(),
      shortName: formShortName.trim() || formName.trim(),
      role: formRole,
      subjectIds: formSelectedSubjects,
      assignedClassIds: formSelectedClasses,
    };

    let updatedList: Teacher[] = [];
    if (editingTeacherId) {
      updatedList = teachers.map((t) => (t.id === editingTeacherId ? newTeacher : t));
    } else {
      updatedList = [...teachers, newTeacher];
    }

    if (onUpdateTeachers) {
      onUpdateTeachers(updatedList);
    }

    // Reset Form
    setShowAddForm(false);
    setEditingTeacherId(null);
    setFormName('');
    setFormShortName('');
    setFormRole('specialist');
    setFormSelectedSubjects([]);
    setFormSelectedClasses([]);

    setSyncStatus({
      type: 'success',
      msg: editingTeacherId ? `Đã cập nhật thông tin giáo viên "${newTeacher.name}"` : `Đã thêm mới giáo viên "${newTeacher.name}"`,
    });
  };

  const handleEditClick = (t: Teacher) => {
    setEditingTeacherId(t.id);
    setFormName(t.name);
    setFormShortName(t.shortName);
    setFormRole(t.role);
    setFormSelectedSubjects(t.subjectIds || []);
    setFormSelectedClasses(t.assignedClassIds || []);
    setShowAddForm(true);
  };

  const handleDeleteTeacher = (id: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa giáo viên này khỏi danh sách?')) return;
    const updatedList = teachers.filter((t) => t.id !== id);
    if (onUpdateTeachers) {
      onUpdateTeachers(updatedList);
    }
    setSyncStatus({ type: 'success', msg: 'Đã xóa giáo viên khỏi danh sách.' });
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Header */}
      <div className="bg-indigo-950 border border-indigo-900 rounded-2xl p-6 text-white space-y-4 shadow-md shadow-indigo-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="p-3 bg-emerald-500/20 text-emerald-300 rounded-2xl border border-emerald-500/30">
              <FileSpreadsheet className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2 py-0.5 rounded uppercase tracking-wider">
                  Apps Script API v2.4
                </span>
                <span className="text-[10px] text-indigo-300 font-mono">Google Sheets Sync</span>
              </div>
              <h2 className="text-xl font-extrabold text-white tracking-tight mt-0.5">
                Trung Tâm Kết Nối Google Sheet & Apps Script
              </h2>
              <p className="text-xs text-indigo-200 mt-1">
                Quản lý thêm/sửa dữ liệu Giáo viên, Đồng bộ 2 chiều với Trang tính Google và Xuất Mã Code.gs tự động
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleExportExcelFile}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl font-extrabold text-xs transition-all shrink-0 bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-900/40"
              title="Xuất file Excel để nạp trực tiếp vào Google Sheets mà không cần chạy code"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Xuất File Excel (.xlsx)</span>
            </button>

            <button
              onClick={handleDownloadScript}
              className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl font-extrabold text-xs transition-all shrink-0 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-900/40"
              title="Tải file mã nguồn Code.gs về máy để xem hoặc import"
            >
              <Download className="w-4 h-4" />
              <span>Tải File Code.gs</span>
            </button>

            <button
              onClick={copyToClipboard}
              className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl font-extrabold text-xs transition-all shrink-0 ${
                copied
                  ? 'bg-emerald-600 text-white'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-900/40'
              }`}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Đã Sao Chép Code.gs!' : 'Sao Chép Mã Code.gs'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Direct Google Sheet Link & 2-Way Sync Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-100 pb-3 gap-2">
          <div>
            <h3 className="font-extrabold text-sm text-indigo-950 uppercase tracking-wider flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-emerald-600" /> 1. Cố Định 1 File Google Sheet Duy Nhất
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Khắc phục triệt để tình trạng mở ra nhiều bảng khác nhau: Lưu cố định 1 đường dẫn để luôn mở đúng 1 file duy nhất
            </p>
          </div>
          {sheetUrl.trim() ? (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" /> Đã Cố Định 1 File Duy Nhất
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              <AlertCircle className="w-3.5 h-3.5" /> Chưa Lưu Link Cố Định
            </span>
          )}
        </div>

        {/* Instructions Banner */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-2 text-slate-700">
          <div className="font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Cách khắc phục & Cố định 1 file Google Sheets duy nhất cho trường:</span>
          </div>
          <ol className="list-decimal pl-5 space-y-1 text-slate-600">
            <li>
              <strong>Bước 1:</strong> Mở trang tính Google Sheet của Thầy (hoặc bấm nút <em>"Tạo 1 Sheet Mới Lần Đầu"</em> bên dưới).
            </li>
            <li>
              <strong>Bước 2:</strong> Sao chép đường dẫn (URL) trên thanh địa chỉ trình duyệt, dán vào ô bên dưới và bấm <strong>"Lưu & Khóa File Cố Định"</strong>.
            </li>
            <li>
              <strong>Bước 3:</strong> Từ nay về sau, nút <strong>"Mở Google Sheet"</strong> ở Header và ở đây sẽ <em>CHỈ MỞ DUY NHẤT 1 FILE ĐÓ</em>, không bao giờ tạo thêm file rác hay bảng khác!
            </li>
          </ol>
        </div>

        {/* Input Google Sheet URL */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch gap-3">
            <div className="flex-1 relative">
              <FileSpreadsheet className="w-4 h-4 text-emerald-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={sheetUrl}
                onChange={(e) => setSheetUrl(e.target.value)}
                placeholder="Dán đường dẫn trang tính Google Sheets (e.g. https://docs.google.com/spreadsheets/d/.../edit)"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-medium"
              />
            </div>

            <button
              onClick={handleSaveSheetUrl}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm shrink-0"
              title="Lưu lại URL này để lần sau bấm là vào thẳng đúng 1 trang tính duy nhất của trường"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Lưu & Khóa File Cố Định</span>
            </button>

            <a
              href={sheetUrl.trim() || 'https://docs.google.com/spreadsheets'}
              target="nak_google_sheet_tab"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm shrink-0"
              title="Mở đường dẫn Google Sheet cố định đã lưu ở tab kế bên"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Mở File Google Sheet Đã Cố Định (Tab Kế Bên)</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-500 font-medium">Lối tắt:</span>
              <a
                href="https://sheets.new"
                target="nak_google_sheet_tab"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold border border-slate-200 transition-colors flex items-center gap-1"
                title="Chỉ bấm 1 lần đầu tiên nếu Thầy chưa có file trên Google Drive"
              >
                <Plus className="w-3 h-3 text-slate-500" />
                <span>Tạo 1 Sheet Mới Lần Đầu (sheets.new)</span>
              </a>
              <a
                href="https://docs.google.com/spreadsheets"
                target="nak_google_sheet_tab"
                rel="noopener noreferrer"
                className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-medium border border-slate-200 transition-colors flex items-center gap-1"
              >
                <ExternalLink className="w-3 h-3 text-slate-500" />
                <span>Danh Sách File Trên Google Drive</span>
              </a>
            </div>

            <button
              onClick={handleExportExcelFile}
              className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg font-bold border border-blue-200 transition-colors flex items-center gap-1"
            >
              <Download className="w-3 h-3 text-blue-600" />
              <span>Tải 1 File Excel (.xlsx) Cố Định Về Máy</span>
            </button>
          </div>
        </div>

        {/* 2-Way Sync Section */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-indigo-600" /> 2. Đồng Bộ Dữ Liệu 2 Chiều Nhờ Google Apps Script Web App:
            </h4>
            <span className="text-[11px] font-semibold text-slate-500">
              Yêu cầu quyền Web App: <strong className="text-emerald-700 font-black">Anyone (Mọi người)</strong>
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-stretch gap-3">
            <input
              type="text"
              value={webAppUrl}
              onChange={(e) => setWebAppUrl(e.target.value)}
              placeholder="Dán URL Web App Apps Script (e.g. https://script.google.com/macros/s/.../exec)"
              className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />

            <button
              onClick={handleFetchFromWebApp}
              disabled={isLoading}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm shrink-0 cursor-pointer"
            >
              <Download className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? 'Đang kéo...' : 'Kéo Dữ Liệu Từ Sheet'}</span>
            </button>

            <button
              onClick={handlePushToWebApp}
              disabled={isLoading}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm shrink-0 cursor-pointer"
            >
              <Send className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? 'Đang đẩy...' : 'Đẩy 29 Lớp TKB Lên Sheet'}</span>
            </button>
          </div>
        </div>

        {/* Anyone Permission Quick Fix Guide Box */}
        <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-4 text-xs space-y-2.5 text-amber-950">
          <div className="flex items-center gap-2 font-bold text-amber-900">
            <Globe className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Hướng Dẫn Khắc Phục Lỗi "HTML / DOCTYPE / 413 / Cần chọn Anyone" (30 Giây):</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 text-slate-700">
            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <span className="font-extrabold text-indigo-900 block text-[11px]">1. Mở Quản Lý Triển Khai</span>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Trên trang Google Sheet &rarr; Vào <strong>Tiện ích mở rộng &rarr; Apps Script</strong> &rarr; Bấm nút xanh <strong>Triển khai (Deploy)</strong> &rarr; Chọn <strong>Quản lý bản triển khai (Manage deployments)</strong>.
              </p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <span className="font-extrabold text-indigo-900 block text-[11px]">2. Bấm Sửa & Chọn "Anyone"</span>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Bấm icon <strong>Cây Bút (Chỉnh sửa)</strong> ở góc trên bên phải &rarr; Mục <strong>"Ai có quyền truy cập" (Who has access)</strong>: Bắt buộc chọn <strong>"Bất kỳ ai" (Anyone)</strong>.
              </p>
            </div>
            <div className="bg-white p-3 rounded-lg border border-amber-200 shadow-2xs space-y-1">
              <span className="font-extrabold text-indigo-900 block text-[11px]">3. Bấm "Triển Khai" & Dán Lại</span>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Bấm nút <strong>Triển khai (Deploy)</strong> để lưu &rarr; Sao chép đường link URL Web App (đuôi <code>/exec</code>) dán vào ô bên trên và bấm <strong>Kéo Dữ Liệu</strong> là thành công 100%!
              </p>
            </div>
          </div>
        </div>

        {/* Sync Status Alert */}
        {syncStatus && (
          <div
            className={`p-3.5 rounded-xl text-xs font-medium flex items-start space-x-2.5 border ${
              syncStatus.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {syncStatus.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            )}
            <span className="leading-relaxed">{syncStatus.msg}</span>
          </div>
        )}
      </div>

      {/* Sheet Data Entry & Quick Add / Edit Teacher Section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="font-extrabold text-sm text-indigo-950 uppercase tracking-wider flex items-center gap-2">
              <Table className="w-4 h-4 text-indigo-600" /> Quản Lý & Nhập Dữ Liệu Giáo Viên Trực Tiếp (Sheet Input)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Thêm mới, sửa thông tin giáo viên trực tiếp hoặc dán hàng loạt các dòng từ Excel / Google Sheets
            </p>
          </div>

          <button
            onClick={() => {
              setEditingTeacherId(null);
              setFormName('');
              setFormShortName('');
              setFormRole('specialist');
              setFormSelectedSubjects([]);
              setFormSelectedClasses([]);
              setShowAddForm(!showAddForm);
            }}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{showAddForm ? 'Đóng Form' : 'Thêm Giáo Viên Mới'}</span>
          </button>
        </div>

        {/* Add / Edit Form Modal Box */}
        {showAddForm && (
          <div className="bg-slate-50 border border-indigo-200 rounded-2xl p-4 space-y-4 animate-fadeIn">
            <h4 className="text-xs font-extrabold text-indigo-950 uppercase tracking-wider">
              {editingTeacherId ? 'Chỉnh Sửa Thông Tin Giáo Viên' : 'Thêm Giáo Viên Mới Về Hệ Thống'}
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Họ & Tên Giáo Viên *</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Phạm Thị Hồng Châu"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Tên Hiển Thị Ngắn *</label>
                <input
                  type="text"
                  value={formShortName}
                  onChange={(e) => setFormShortName(e.target.value)}
                  placeholder="e.g. Cô Châu (ÂN)"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">Vai Trò / Chức Danh</label>
                <select
                  value={formRole}
                  onChange={(e) => setFormRole(e.target.value as any)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="specialist">Giáo Viên Bộ Môn</option>
                  <option value="homeroom">Giáo Viên Chủ Nhiệm (GVCN)</option>
                  <option value="total_leader">Tổng Phụ Trách Đội</option>
                </select>
              </div>
            </div>

            {/* Select Subjects */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Môn Học Phụ Trách:</label>
              <div className="flex flex-wrap gap-2 max-h-28 overflow-y-auto p-2 bg-white rounded-xl border border-slate-200">
                {subjects.map((sub) => {
                  const isChecked = formSelectedSubjects.includes(sub.id);
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => {
                        if (isChecked) {
                          setFormSelectedSubjects(formSelectedSubjects.filter((id) => id !== sub.id));
                        } else {
                          setFormSelectedSubjects([...formSelectedSubjects, sub.id]);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                        isChecked ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {sub.name} ({sub.shortName})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Select Classes */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Các Lớp Học Phụ Trách (Chọn nhiều):</label>
              <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-2 bg-white rounded-xl border border-slate-200">
                {classes.map((cls) => {
                  const isChecked = formSelectedClasses.includes(cls.id);
                  return (
                    <button
                      key={cls.id}
                      type="button"
                      onClick={() => {
                        if (isChecked) {
                          setFormSelectedClasses(formSelectedClasses.filter((id) => id !== cls.id));
                        } else {
                          setFormSelectedClasses([...formSelectedClasses, cls.id]);
                        }
                      }}
                      className={`px-2 py-0.5 rounded text-xs font-extrabold transition-all ${
                        isChecked ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      Lớp {cls.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-50"
              >
                Hủy Bỏ
              </button>
              <button
                type="button"
                onClick={handleSaveSingleTeacher}
                className="px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{editingTeacherId ? 'Lưu Thay Đổi' : 'Thêm Vào Danh Sách'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Bulk Data Paste Input */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700">
            Dán Hàng Loạt Dữ Liệu Từ Excel / Google Sheet (Mỗi dòng một Giáo viên):
          </label>
          <textarea
            value={rawTextData}
            onChange={(e) => setRawTextData(e.target.value)}
            rows={2}
            placeholder={`Ví dụ các cột copy từ Sheet: Tên Giáo Viên [TAB] Tên Hiển Thị [TAB] Vai Trò [TAB] Mã Môn [TAB] Danh Sách Lớp\nPhạm Thị Hồng Châu\tCô Châu (ÂN)\tspecialist\tsub_an\t1.1;1.2;1.3;2.1;2.2`}
            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={handleParseRawText}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Đọc Dữ Liệu Dán & Cập Nhật Lại Hệ Thống</span>
          </button>
        </div>

        {/* Current Teachers Table Preview */}
        <div className="overflow-x-auto border border-slate-200 rounded-xl max-h-80 overflow-y-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-700 font-extrabold uppercase text-[10px] border-b border-slate-200 sticky top-0 z-10">
                <th className="p-2.5">Mã GV</th>
                <th className="p-2.5">Họ & Tên Giáo Viên</th>
                <th className="p-2.5">Tên Hiển Thị</th>
                <th className="p-2.5">Vai Trò</th>
                <th className="p-2.5">Môn Học</th>
                <th className="p-2.5">Lớp Phụ Trách</th>
                <th className="p-2.5 text-center">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {teachers.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50">
                  <td className="p-2 font-mono text-[10px] text-slate-400 font-bold">{t.id}</td>
                  <td className="p-2 font-extrabold text-slate-900">{t.name}</td>
                  <td className="p-2 font-bold text-indigo-700">{t.shortName}</td>
                  <td className="p-2 text-[11px]">
                    <span
                      className={`px-2 py-0.5 rounded-full font-extrabold text-[10px] ${
                        t.role === 'homeroom'
                          ? 'bg-blue-100 text-blue-800'
                          : t.role === 'total_leader'
                          ? 'bg-purple-100 text-purple-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {t.role === 'homeroom' ? 'GVCN' : t.role === 'total_leader' ? 'Tổng phụ trách' : 'Bộ môn'}
                    </span>
                  </td>
                  <td className="p-2 text-[11px] font-medium text-slate-700">
                    {t.subjectIds.map((sid) => subjects.find((s) => s.id === sid)?.shortName || sid).join(', ')}
                  </td>
                  <td className="p-2 text-[10px] font-bold text-slate-600 max-w-[200px] truncate">
                    {(t.assignedClassIds || [])
                      .map((cid) => classes.find((c) => c.id === cid)?.name || cid)
                      .join(', ') || 'Toàn trường'}
                  </td>
                  <td className="p-2 text-center">
                    <div className="flex items-center justify-center space-x-1">
                      <button
                        onClick={() => handleEditClick(t)}
                        className="p-1 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                        title="Sửa"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteTeacher(t.id)}
                        className="p-1 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded"
                        title="Xóa"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Deployment Instructions Step-by-Step */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="font-extrabold text-sm text-indigo-950 uppercase tracking-wider flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Hướng Dẫn Cài Đặt Mã Google Apps Script Cho Trường (3 Bước):
        </h3>

        <ol className="list-decimal list-inside space-y-2 text-xs text-slate-700 leading-relaxed font-medium">
          <li className="pl-2">
            Mở file <strong>Google Sheets</strong> trống mới trên Google Drive trường bạn (hoặc truy cập <a href="https://sheets.new" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-bold">sheets.new</a>).
          </li>
          <li className="pl-2">
            Trên thanh Menu Google Sheets, chọn <strong>Tiện ích mở rộng (Extensions)</strong> &rarr; <strong>Apps Script</strong>.
          </li>
          <li className="pl-2">
            Dán toàn bộ đoạn mã bên dưới vào file <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-emerald-700 font-bold">Code.gs</code>, chọn hàm <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono font-bold">setupTimetableSystem</code> và nhấn <strong>Chạy (Run)</strong>.
          </li>
        </ol>

        <div className="p-3.5 bg-amber-50 border border-amber-200/80 rounded-xl text-xs text-amber-900 flex items-start space-x-2.5">
          <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            <strong>Bảo Mật Quyền Admin:</strong> Mã Code.gs đã cài sẵn phân quyền Protection cho 3 email Admin (<code>hcmtranle@gmail.com</code>, <code>taohuonghcm@gmail.com</code>, <code>huongtranq12@gmail.com</code>) để ngăn người lạ sửa TKB gốc.
          </span>
        </div>

        {/* Helper for Google 413 Error */}
        <div className="p-4 bg-sky-50 border border-sky-200 rounded-xl text-xs text-sky-950 space-y-2">
          <div className="flex items-center gap-2 font-bold text-sky-900">
            <HelpCircle className="w-4 h-4 text-sky-600 shrink-0" />
            <span>Mẹo Xử Lý Khi Trình Duyệt Báo "413. That's an error. Your client issued a request that was too large":</span>
          </div>
          <p className="text-[11px] text-sky-800 leading-relaxed">
            Lỗi <strong>413 của Google</strong> xuất hiện do bộ nhớ tạm (Cookies/Header) của tài khoản Google trên trình duyệt bị đầy/quá tải khi mở nhiều tab Google Docs/Sheets.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-1 text-[11px]">
            <div className="bg-white/80 p-2.5 rounded-lg border border-sky-200 font-medium">
              <strong className="text-sky-950 block mb-0.5">Cách 1: Mở Tab Ẩn Danh (Khuyên dùng)</strong>
              Nhấn phím <kbd className="bg-slate-200 px-1 rounded font-mono text-slate-900">Ctrl + Shift + N</kbd> (trên Chrome/Edge), đăng nhập Google và mở Sheets bình thường.
            </div>
            <div className="bg-white/80 p-2.5 rounded-lg border border-sky-200 font-medium">
              <strong className="text-sky-950 block mb-0.5">Cách 2: Nạp thẳng file Excel (.xlsx)</strong>
              Bấm nút <strong>"Xuất File Excel (.xlsx)"</strong> ở trên rồi kéo thả vào <a href="https://drive.google.com" target="_blank" rel="noreferrer" className="text-blue-600 underline font-bold">Google Drive</a> để mở ngay mà không cần qua Apps Script.
            </div>
          </div>
        </div>
      </div>

      {/* Code Viewer Box */}
      <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-inner">
        <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 font-mono">
          <span className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-emerald-400" /> Code.gs (Mã Nguồn Google Apps Script)
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleDownloadScript}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg flex items-center gap-1.5 text-[11px] font-sans font-bold transition-all border border-slate-700"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" /> Tải File Code.gs
            </button>
            <button
              onClick={copyToClipboard}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg flex items-center gap-1.5 text-[11px] font-sans font-bold transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Đã Sao Chép!' : 'Sao Chép Mã'}</span>
            </button>
          </div>
        </div>
        <pre className="p-4 text-xs font-mono text-emerald-400 overflow-x-auto max-h-[450px]">
          {code}
        </pre>
      </div>
    </div>
  );
};
