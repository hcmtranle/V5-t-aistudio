import React, { useState, useEffect, useMemo } from 'react';
import {
  SchoolInfo,
  Subject,
  Teacher,
  ClassRoom,
  ScheduleSlot,
  ActiveTab,
} from './types';
import {
  initialSchoolInfo,
  initialSubjects,
  initialTeachers,
  initialClasses,
} from './data/initialData';
import { validateSchedule, autoGenerateSchedule } from './utils/scheduler';
import { exportTimetableToExcel } from './utils/excelExporter';

import { Header } from './components/Header';
import { MasterScheduleTable } from './components/MasterScheduleTable';
import { GoogleSheetLiveView } from './components/GoogleSheetLiveView';
import { ClassScheduleView } from './components/ClassScheduleView';
import { TeacherScheduleView } from './components/TeacherScheduleView';
import { ConflictPanel } from './components/ConflictPanel';
import { GoogleAppsScriptModal } from './components/GoogleAppsScriptModal';
import { ManagementModal } from './components/ManagementModal';
import { AiAssistModal } from './components/AiAssistModal';
import { ShareLinkModal } from './components/ShareLinkModal';
import { PrintScheduleModal } from './components/PrintScheduleModal';
import { AdminPasswordModal } from './components/AdminPasswordModal';
import { ManualEditor } from './components/ManualEditor';
import { ManualPasswordModal } from './components/ManualPasswordModal';
import { Lock } from 'lucide-react';
import {
  getSavedWebAppUrl,
  pullDataFromGoogleSheet,
  pushDataToGoogleSheet,
} from './utils/googleSyncService';

const CURRENT_DATA_VERSION = '2026_2027_v6_0_pristine';

export default function App() {
  // Read URL query params on load
  const urlParams = useMemo(() => {
    if (typeof window !== 'undefined') {
      return new URLSearchParams(window.location.search);
    }
    return new URLSearchParams();
  }, []);

  const urlIsTeacher =
    urlParams.get('view') === 'teacher' ||
    urlParams.get('mode') === 'teacher' ||
    urlParams.get('role') === 'teacher';

  const initialClassParam = urlParams.get('class') || undefined;
  const initialTeacherParam = urlParams.get('teacher') || undefined;

  const [isTeacherMode, setIsTeacherMode] = useState<boolean>(urlIsTeacher);

  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    if (initialTeacherParam) return 'teacher';
    if (initialClassParam) return 'class';
    if (urlIsTeacher) return 'class';
    return 'master';
  });

  const [schoolInfo, setSchoolInfo] = useState<SchoolInfo>(() => {
    try {
      const savedVer = localStorage.getItem('tkb_data_version');
      const saved = localStorage.getItem('tkb_school_info');
      if (savedVer === CURRENT_DATA_VERSION && saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return initialSchoolInfo;
  });

  const [subjects, setSubjects] = useState<Subject[]>(() => {
    try {
      const savedVer = localStorage.getItem('tkb_data_version');
      const saved = localStorage.getItem('tkb_subjects');
      if (savedVer === CURRENT_DATA_VERSION && saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return initialSubjects;
  });

  const [teachers, setTeachers] = useState<Teacher[]>(() => {
    try {
      const savedVer = localStorage.getItem('tkb_data_version');
      const saved = localStorage.getItem('tkb_teachers');
      if (savedVer === CURRENT_DATA_VERSION && saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return initialTeachers;
  });

  const [classes, setClasses] = useState<ClassRoom[]>(() => {
    try {
      const savedVer = localStorage.getItem('tkb_data_version');
      const saved = localStorage.getItem('tkb_classes');
      if (savedVer === CURRENT_DATA_VERSION && saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return initialClasses;
  });

  const [slots, setSlots] = useState<ScheduleSlot[]>(() => {
    try {
      const savedVer = localStorage.getItem('tkb_data_version');
      const saved = localStorage.getItem('tkb_slots');
      if (savedVer === CURRENT_DATA_VERSION && saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return autoGenerateSchedule(initialClasses, initialSubjects, initialTeachers);
  });

  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isAdminPasswordModalOpen, setIsAdminPasswordModalOpen] = useState(false);
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);
  const [isManualPasswordModalOpen, setIsManualPasswordModalOpen] = useState(false);
  const [printModalConfig, setPrintModalConfig] = useState<{
    type: 'class' | 'teacher' | 'all_classes' | 'all_teachers';
    classId?: string;
    teacherId?: string;
  }>({
    type: 'class',
    classId: initialClassParam,
    teacherId: initialTeacherParam,
  });

  const [isSyncing, setIsSyncing] = useState(false);
  const [syncToast, setSyncToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Initialize saved Web App URL with user deployed link
  useEffect(() => {
    getSavedWebAppUrl();
    
    // Auto-pull data for teacher mode if they are opening a shared link
    if (urlIsTeacher) {
      setIsSyncing(true);
      pullDataFromGoogleSheet().then(result => {
        setIsSyncing(false);
        if (result.success) {
          if (result.classes) setClasses(result.classes);
          if (result.teachers) setTeachers(result.teachers);
          if (result.slots) setSlots(result.slots);
          if (result.schoolInfo) setSchoolInfo(result.schoolInfo);
          setSyncToast({ type: 'success', message: 'Đã tải TKB mới nhất từ máy chủ.' });
        } else {
          setSyncToast({ type: 'error', message: 'Không thể tải TKB: ' + result.message });
        }
      });
    }
  }, [urlIsTeacher]);

  // Save to localStorage and record current data version
  useEffect(() => {
    localStorage.setItem('tkb_data_version', CURRENT_DATA_VERSION);
    localStorage.setItem('tkb_school_info', JSON.stringify(schoolInfo));
    localStorage.setItem('tkb_subjects', JSON.stringify(subjects));
    localStorage.setItem('tkb_teachers', JSON.stringify(teachers));
    localStorage.setItem('tkb_classes', JSON.stringify(classes));
    localStorage.setItem('tkb_slots', JSON.stringify(slots));
  }, [schoolInfo, subjects, teachers, classes, slots]);

  // Compute real-time conflicts
  const conflicts = useMemo(() => {
    return validateSchedule(slots, classes, subjects, teachers);
  }, [slots, classes, subjects, teachers]);

  // Auto-Scheduler Trigger
  const handleAutoSchedule = () => {
    const generated = autoGenerateSchedule(classes, subjects, teachers);
    setSlots(generated);
  };

  // Switch teacher view mode and sync browser url
  const handleToggleTeacherMode = (newMode: boolean) => {
    if (newMode) {
      // Lock into teacher view
      setIsTeacherMode(true);
      if (activeTab === 'manage' || activeTab === 'apps_script' || activeTab === 'sheet_tab') {
        setActiveTab('class');
      }
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        url.searchParams.set('view', 'teacher');
        window.history.pushState({}, '', url.toString());
      }
    } else {
      // Prompt for Admin password to unlock
      setIsAdminPasswordModalOpen(true);
    }
  };

  // Callback when admin enters correct password
  const handleUnlockAdminSuccess = () => {
    setIsTeacherMode(false);
    setIsAdminPasswordModalOpen(false);
    setActiveTab('master');
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('view');
      url.searchParams.delete('mode');
      url.searchParams.delete('role');
      window.history.pushState({}, '', url.toString());
    }
    setSyncToast({
      type: 'success',
      message: 'Xác thực thành công! Đã mở toàn bộ quyền Quản trị & Chỉnh sửa cho Ban Giám Hiệu.',
    });
  };

  // Open print modal with specific configuration
  const handleOpenPrintModal = (
    type: 'class' | 'teacher' | 'all_classes' | 'all_teachers' = 'class',
    targetId?: string
  ) => {
    setPrintModalConfig({
      type,
      classId: type === 'class' ? targetId || classes[0]?.id : classes[0]?.id,
      teacherId: type === 'teacher' ? targetId || teachers[0]?.id : teachers[0]?.id,
    });
    setIsPrintModalOpen(true);
  };

  // Pull data from deployed Google Apps Script Web App
  const handlePullFromGoogleSheet = async () => {
    setIsSyncing(true);
    setSyncToast(null);
    try {
      const result = await pullDataFromGoogleSheet();
      if (result.success) {
        if (result.teachers && result.teachers.length > 0) {
          setTeachers(result.teachers);
        }
        if (result.classes && result.classes.length > 0) {
          setClasses(result.classes);
        }
        if (result.slots && result.slots.length > 0) {
          setSlots(result.slots);
        }
        if (result.schoolInfo) {
          setSchoolInfo(result.schoolInfo);
        }
        setSyncToast({ type: 'success', message: result.message });
      } else {
        setSyncToast({ type: 'error', message: result.message });
      }
    } catch (err: any) {
      setSyncToast({ type: 'error', message: `Lỗi kết nối: ${err.message}` });
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncToast(null), 6000);
    }
  };

  // Push data to deployed Google Apps Script Web App
  const handlePushToGoogleSheet = async () => {
    setIsSyncing(true);
    setSyncToast(null);
    try {
      const result = await pushDataToGoogleSheet({
        schoolInfo,
        classes,
        subjects,
        teachers,
        slots,
      });
      if (result.success) {
        setSyncToast({ type: 'success', message: result.message });
      } else {
        setSyncToast({ type: 'error', message: result.message });
      }
    } catch (err: any) {
      setSyncToast({ type: 'error', message: `Lỗi đẩy dữ liệu: ${err.message}` });
    } finally {
      setIsSyncing(false);
      setTimeout(() => setSyncToast(null), 6000);
    }
  };

  // Update single slot
  const handleSlotUpdate = (updatedSlot: ScheduleSlot) => {
    setSlots((prev) => {
      const idx = prev.findIndex(
        (s) =>
          s.classId === updatedSlot.classId &&
          s.day === updatedSlot.day &&
          s.period === updatedSlot.period
      );
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = updatedSlot;
        return copy;
      } else {
        return [...prev, updatedSlot];
      }
    });
  };

  // Export Excel
  const handleExportExcel = () => {
    exportTimetableToExcel(schoolInfo, classes, subjects, teachers, slots);
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-slate-900 flex flex-col font-sans">
      <Header
        schoolInfo={schoolInfo}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        conflicts={conflicts}
        onAutoSchedule={handleAutoSchedule}
        onExportExcel={handleExportExcel}
        onOpenAiAssist={() => setIsAiModalOpen(true)}
        totalClassesCount={classes.length}
        isSyncing={isSyncing}
        onPullData={handlePullFromGoogleSheet}
        onPushData={handlePushToGoogleSheet}
        isTeacherMode={isTeacherMode}
        onToggleTeacherMode={handleToggleTeacherMode}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        onOpenPrintModal={() => handleOpenPrintModal('class')}
        onPromptAdminLogin={() => setIsAdminPasswordModalOpen(true)}
        onOpenChangePasswordModal={() => setIsChangePasswordModalOpen(true)}
        onOpenManualMode={() => setIsManualPasswordModalOpen(true)}
      />

      {/* Sync Toast Notification */}
      {syncToast && (
        <div className="no-print max-w-7xl mx-auto px-4 sm:px-6 w-full pt-3">
          <div
            className={`p-4 rounded-2xl flex items-center justify-between shadow-md border animate-fadeIn text-xs sm:text-sm font-semibold ${
              syncToast.type === 'success'
                ? 'bg-emerald-600 text-white border-emerald-500'
                : 'bg-rose-600 text-white border-rose-500'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="p-1.5 bg-white/20 rounded-xl shrink-0">
                {syncToast.type === 'success' ? '✓' : '✕'}
              </span>
              <span>{syncToast.message}</span>
            </div>
            <button
              onClick={() => setSyncToast(null)}
              className="text-white/80 hover:text-white px-2 py-1 rounded-lg text-xs"
            >
              Đóng
            </button>
          </div>
        </div>
      )}

      <main className="app-main-content flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {activeTab === 'master' && (
          <MasterScheduleTable
            classes={classes}
            subjects={subjects}
            teachers={teachers}
            slots={slots}
            conflicts={conflicts}
            onSlotUpdate={handleSlotUpdate}
            readOnly={isTeacherMode}
          />
        )}

        {activeTab === 'sheet_tab' && !isTeacherMode && (
          <GoogleSheetLiveView
            schoolInfo={schoolInfo}
            classes={classes}
            subjects={subjects}
            teachers={teachers}
            slots={slots}
            onOpenAppsScript={() => setActiveTab('apps_script')}
            onPullData={handlePullFromGoogleSheet}
            onPushData={handlePushToGoogleSheet}
            isSyncing={isSyncing}
          />
        )}

        {activeTab === 'class' && (
          <ClassScheduleView
            schoolInfo={schoolInfo}
            classes={classes}
            subjects={subjects}
            teachers={teachers}
            slots={slots}
            initialClassId={initialClassParam}
            onOpenPrintModal={(type, classId) => handleOpenPrintModal(type, classId)}
          />
        )}

        {activeTab === 'teacher' && (
          <TeacherScheduleView
            schoolInfo={schoolInfo}
            teachers={teachers}
            subjects={subjects}
            classes={classes}
            slots={slots}
            initialTeacherId={initialTeacherParam}
            onOpenPrintModal={(type, teacherId) => handleOpenPrintModal(type, teacherId)}
          />
        )}

        {activeTab === 'conflicts' && !isTeacherMode && (
          <ConflictPanel
            conflicts={conflicts}
            slots={slots}
            classes={classes}
            subjects={subjects}
            teachers={teachers}
            onAutoFix={handleAutoSchedule}
          />
        )}

        {activeTab === 'apps_script' && !isTeacherMode && (
          <GoogleAppsScriptModal
            schoolInfo={schoolInfo}
            classes={classes}
            subjects={subjects}
            teachers={teachers}
            slots={slots}
            onUpdateTeachers={setTeachers}
          />
        )}

        {activeTab === 'manage' && !isTeacherMode && (
          <ManagementModal
            schoolInfo={schoolInfo}
            setSchoolInfo={setSchoolInfo}
            classes={classes}
            setClasses={setClasses}
            teachers={teachers}
            setTeachers={setTeachers}
            subjects={subjects}
            setSubjects={setSubjects}
          />
        )}

        {activeTab === 'manual_edit' && !isTeacherMode && (
          <ManualEditor
            slots={slots}
            classes={classes}
            subjects={subjects}
            teachers={teachers}
            schoolInfo={schoolInfo}
            onSave={(newSlots) => setSlots(newSlots)}
            onExit={() => setActiveTab('master')}
          />
        )}
      </main>

      <ManualPasswordModal
        isOpen={isManualPasswordModalOpen}
        onClose={() => setIsManualPasswordModalOpen(false)}
        onSuccess={() => {
          setIsManualPasswordModalOpen(false);
          setActiveTab('manual_edit');
        }}
      />

      {/* Share Link Modal for Admin to share with teachers */}
      <ShareLinkModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        classes={classes}
        teachers={teachers}
        subjects={subjects}
        slots={slots}
        schoolInfo={schoolInfo}
      />

      {/* Enhanced Print Schedule Modal */}
      <PrintScheduleModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
        schoolInfo={schoolInfo}
        classes={classes}
        subjects={subjects}
        teachers={teachers}
        slots={slots}
        defaultType={printModalConfig.type}
        defaultClassId={printModalConfig.classId}
        defaultTeacherId={printModalConfig.teacherId}
      />

      {/* AI Modal (Admin only) */}
      <AiAssistModal
        isOpen={isAiModalOpen && !isTeacherMode}
        onClose={() => setIsAiModalOpen(false)}
        schoolInfo={schoolInfo}
        classes={classes}
        teachers={teachers}
        subjects={subjects}
        slots={slots}
        conflicts={conflicts}
      />

      {/* Admin Password Login Modal */}
      <AdminPasswordModal
        isOpen={isAdminPasswordModalOpen}
        onClose={() => setIsAdminPasswordModalOpen(false)}
        onSuccess={handleUnlockAdminSuccess}
        isChangePasswordMode={false}
      />

      {/* Admin Change Password Modal */}
      <AdminPasswordModal
        isOpen={isChangePasswordModalOpen}
        onClose={() => setIsChangePasswordModalOpen(false)}
        onSuccess={() => setIsChangePasswordModalOpen(false)}
        isChangePasswordMode={true}
      />

      <footer className="no-print bg-white border-t border-slate-200 text-slate-500 py-4 px-6 text-center text-xs font-medium mt-6">
        <p>
          © 2026-2027 {schoolInfo.name} — Hệ Thống Xếp Thời Khóa Biểu Tiểu Học Bento Grid (CT GDPT 2018)
        </p>
      </footer>
    </div>
  );
}
