import React, { useState } from 'react';
import {
  Link,
  Copy,
  CheckCircle2,
  ExternalLink,
  Users,
  GraduationCap,
  ShieldCheck,
  Eye,
  Share2,
  X,
  Sparkles,
  Download,
  Globe,
  FileCode,
  Smartphone,
} from 'lucide-react';
import { ClassRoom, Teacher, SchoolInfo, Subject, ScheduleSlot } from '../types';
import { exportOfflineTimetableHtml } from '../utils/offlineHtmlExporter';

interface ShareLinkModalProps {
  isOpen: boolean;
  onClose: () => void;
  classes: ClassRoom[];
  teachers: Teacher[];
  subjects?: Subject[];
  slots?: ScheduleSlot[];
  schoolInfo: SchoolInfo;
}

export const ShareLinkModal: React.FC<ShareLinkModalProps> = ({
  isOpen,
  onClose,
  classes,
  teachers,
  subjects = [],
  slots = [],
  schoolInfo,
}) => {
  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || '');
  const [selectedTeacherId, setSelectedTeacherId] = useState<string>(teachers[0]?.id || '');
  const [copiedType, setCopiedType] = useState<string | null>(null);

  if (!isOpen) return null;

  // Ensure we use the exact current URL. 
  // If they are in dev, it's ais-dev. If they are in public, it's ais-pre.
  const rawOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  const baseUrl = typeof window !== 'undefined' ? `${rawOrigin}${window.location.pathname}` : '';

  const generalTeacherUrl = `${baseUrl}?view=teacher`;
  const classDirectUrl = `${baseUrl}?view=teacher&class=${selectedClassId}`;
  const teacherDirectUrl = `${baseUrl}?view=teacher&teacher=${selectedTeacherId}`;

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 3000);
  };

  const handleDownloadOfflineHtml = () => {
    exportOfflineTimetableHtml(schoolInfo, classes, subjects, teachers, slots);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-indigo-800 text-white p-5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white/15 rounded-2xl backdrop-blur-md">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold flex items-center gap-2">
                Chia Sẻ Thời Khóa Biểu Cho Bất Kỳ Ai
              </h2>
              <p className="text-xs text-indigo-100 mt-0.5">
                Mở link để xem lịch (Yêu cầu phải Share ứng dụng trước)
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

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto">
          {rawOrigin.includes('ais-dev-') && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="text-xs text-rose-950 space-y-1">
                <p className="font-bold text-rose-900 text-sm">
                  ⚠️ CẢNH BÁO QUAN TRỌNG: Link hiện tại sẽ bị lỗi 404 hoặc bắt đăng nhập!
                </p>
                <p className="text-rose-800">
                  Thầy đang mở bảng chia sẻ ở chế độ <strong>Viết Code (Dev)</strong>. Nếu copy link lúc này, người khác mở sẽ bị lỗi <strong>"Page not found"</strong> hoặc yêu cầu đăng nhập.
                </p>
                <p className="font-bold text-rose-900 mt-2">Cách khắc phục:</p>
                <ul className="list-decimal list-inside space-y-1 text-rose-900/90 font-medium ml-1">
                  <li>Đóng bảng này lại.</li>
                  <li>Nhìn lên góc <strong>trên cùng bên phải</strong> màn hình AI Studio, bấm vào nút <strong>Share</strong> (Chia sẻ).</li>
                  <li>Mở đường link Public (link có chữ <code>ais-pre</code>) mà hệ thống vừa tạo.</li>
                  <li>Tại trang web mới mở ra, bấm lại nút <strong>"Gửi Giáo Viên"</strong> để lấy link chuẩn!</li>
                </ul>
              </div>
            </div>
          )}

          {/* Public Access Badge */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
            <Globe className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-950 space-y-1">
              <p className="font-bold text-emerald-900">
                🌐 Chế độ Công Khai 100% (Không Yêu Cầu Tài Khoản Google Hay Admin):
              </p>
              <ul className="list-disc list-inside space-y-0.5 text-emerald-900/90 font-medium">
                <li>
                  Đường link bên dưới đã được mở quyền truy cập <strong>Công khai (Public)</strong> cho toàn bộ giáo viên và phụ huynh.
                </li>
                <li>Khóa an toàn các nút cấu hình Admin, chỉ hiển thị bảng tra cứu lịch sạch sẽ và nút in ấn.</li>
                <li>Xem hoàn hảo trên mọi điện thoại di động (iPhone, Android) và máy tính.</li>
              </ul>
            </div>
          </div>

          {/* Option A: Offline HTML File Export (Zero-login, 100% reliable) */}
          <div className="bg-amber-50/90 border border-amber-200 rounded-2xl p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-xs text-amber-950 uppercase tracking-wider">
                <FileCode className="w-4 h-4 text-amber-600" />
                <span>⭐ Giải Pháp 1: Xuất 1 File Web TKB Offline Độc Lập (.html)</span>
              </div>
              <span className="text-[10px] font-bold bg-amber-200 text-amber-900 px-2.5 py-0.5 rounded-full">
                Khuyên Dùng Gửi Zalo
              </span>
            </div>

            <p className="text-xs text-amber-900 leading-relaxed">
              Tải về 1 file <code>.html</code> duy nhất chứa toàn bộ 29 Lớp và 57 Giáo viên. Thầy có thể gửi file này vào nhóm <strong>Zalo / Email</strong> của trường. Giáo viên chỉ cần bấm đúp vào file là mở xem & in được ngay mà <strong>KHÔNG CẦN TÀI KHOẢN, KHÔNG CẦN CẤP QUYỀN, KHÔNG CẦN INTERNET!</strong>
            </p>

            <button
              onClick={handleDownloadOfflineHtml}
              className="w-full py-3 bg-amber-600 hover:bg-amber-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Tải File Web TKB Offline (.html) Ngay Bây Giờ</span>
            </button>
          </div>

          {/* Option B: Online Public Links */}
          <div className="space-y-4 pt-1">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Link className="w-4 h-4 text-indigo-600" /> Giải Pháp 2: Các Đường Link Tra Cứu Trực Tuyến Công Khai:
            </h3>

            {/* 1. Main Link: General Teacher Portal */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xs text-indigo-950">
                  <Eye className="w-4 h-4 text-indigo-600" />
                  <span>1. Link Xem Chung Toàn Trường (Tự chọn lớp hoặc GV)</span>
                </div>
                <span className="text-[10px] font-bold bg-indigo-100 text-indigo-800 px-2.5 py-0.5 rounded-full">
                  Link Chung
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={generalTeacherUrl}
                  className="flex-1 bg-white border border-slate-200 text-slate-700 font-mono text-xs px-3.5 py-2.5 rounded-xl focus:outline-none select-all"
                />
                <button
                  onClick={() => handleCopy(generalTeacherUrl, 'general')}
                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-sm shrink-0 cursor-pointer"
                >
                  {copiedType === 'general' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      <span>Đã Chép!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Sao Chép</span>
                    </>
                  )}
                </button>
                <a
                  href={generalTeacherUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl transition-all shrink-0 cursor-pointer"
                  title="Mở xem thử giao diện công khai"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* 2. Direct Link to Specific Class */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xs text-indigo-950">
                  <GraduationCap className="w-4 h-4 text-blue-600" />
                  <span>2. Link Trực Tiếp Lớp Học Cụ Thể (Gửi Phụ Huynh / Học Sinh)</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-600 font-bold shrink-0">Chọn lớp:</span>
                <select
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  className="bg-white border border-slate-200 text-slate-900 font-bold text-xs rounded-xl px-3 py-1.5 focus:outline-none"
                >
                  {classes.map((c) => (
                    <option key={c.id} value={c.id}>
                      Lớp {c.name} (Khối {c.grade})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={classDirectUrl}
                  className="flex-1 bg-white border border-slate-200 text-slate-700 font-mono text-xs px-3.5 py-2.5 rounded-xl focus:outline-none select-all"
                />
                <button
                  onClick={() => handleCopy(classDirectUrl, 'class')}
                  className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-sm shrink-0 cursor-pointer"
                >
                  {copiedType === 'class' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      <span>Đã Chép!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Sao Chép</span>
                    </>
                  )}
                </button>
                <a
                  href={classDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl transition-all shrink-0 cursor-pointer"
                  title="Mở xem thử link lớp này"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* 3. Direct Link to Specific Teacher */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-bold text-xs text-indigo-950">
                  <Users className="w-4 h-4 text-purple-600" />
                  <span>3. Link Riêng Từng Giáo Viên (Gửi riêng thầy cô)</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-600 font-bold shrink-0">Chọn giáo viên:</span>
                <select
                  value={selectedTeacherId}
                  onChange={(e) => setSelectedTeacherId(e.target.value)}
                  className="bg-white border border-slate-200 text-slate-900 font-bold text-xs rounded-xl px-3 py-1.5 focus:outline-none max-w-[280px] truncate"
                >
                  {teachers.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.shortName})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={teacherDirectUrl}
                  className="flex-1 bg-white border border-slate-200 text-slate-700 font-mono text-xs px-3.5 py-2.5 rounded-xl focus:outline-none select-all"
                />
                <button
                  onClick={() => handleCopy(teacherDirectUrl, 'teacher')}
                  className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-all shadow-sm shrink-0 cursor-pointer"
                >
                  {copiedType === 'teacher' ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                      <span>Đã Chép!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Sao Chép</span>
                    </>
                  )}
                </button>
                <a
                  href={teacherDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 rounded-xl transition-all shrink-0 cursor-pointer"
                  title="Mở xem thử link giáo viên này"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          <p className="text-xs text-slate-500">
            Mẹo: Giáo viên có thể xem trực tiếp trên điện thoại, máy tính bảng hoặc in ra giấy A4.
          </p>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded-xl transition-all cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
