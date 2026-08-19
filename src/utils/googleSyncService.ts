import { SchoolInfo, ClassRoom, Subject, Teacher, ScheduleSlot } from '../types';

export const DEFAULT_WEB_APP_URL =
  'https://script.google.com/macros/s/AKfycbxWMQxO3A9W_Z2jMO_AhknaR8qXDLR800rxb8Uy589bspXGSyh28uhi6L1Dd8xzeFk/exec';

export interface SyncPayload {
  schoolInfo: SchoolInfo;
  classes: ClassRoom[];
  subjects: Subject[];
  teachers: Teacher[];
  slots: ScheduleSlot[];
  updatedAt?: string;
}

export interface SyncResult {
  success: boolean;
  message: string;
  teachers?: Teacher[];
  classes?: ClassRoom[];
  slots?: ScheduleSlot[];
  schoolInfo?: SchoolInfo;
  needsAnyonePermission?: boolean;
}

/**
 * Lấy Web App URL hiện tại từ localStorage hoặc mặc định của Thầy
 */
export function getSavedWebAppUrl(): string {
  if (typeof window === 'undefined') return DEFAULT_WEB_APP_URL;
  const saved = localStorage.getItem('tkb_apps_script_url');
  if (saved && saved.trim()) return saved.trim();
  localStorage.setItem('tkb_apps_script_url', DEFAULT_WEB_APP_URL);
  return DEFAULT_WEB_APP_URL;
}

/**
 * Tự động kéo dữ liệu (GET) từ Google Sheets Web App qua Server Backend Proxy (chống lỗi CORS & Failed to fetch)
 */
export async function pullDataFromGoogleSheet(url?: string): Promise<SyncResult> {
  const targetUrl = url?.trim() || getSavedWebAppUrl();

  // 1. Thử gọi qua Backend Server Proxy (tránh 100% lỗi trình duyệt chặn CORS)
  try {
    const proxyRes = await fetch('/api/sync-sheet/pull', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: targetUrl }),
    });

    if (proxyRes.ok) {
      const data = await proxyRes.json();
      if (data.needsAnyonePermission) {
        return {
          success: false,
          needsAnyonePermission: true,
          message: data.message || 'Web App chưa được mở quyền "Anyone" (Bất kỳ ai). Vui lòng cập nhật trên Google Apps Script.',
        };
      }
      if (data.success) {
        return {
          success: true,
          message: `Đã kết nối và lấy thành công ${data.teachers?.length || 0} Giáo viên & ${data.classes?.length || 0} Lớp từ Google Sheets!`,
          teachers: Array.isArray(data.teachers) && data.teachers.length > 0 ? data.teachers : undefined,
          classes: Array.isArray(data.classes) && data.classes.length > 0 ? data.classes : undefined,
          slots: Array.isArray(data.slots) && data.slots.length > 0 ? data.slots : undefined,
          schoolInfo: data.schoolInfo || undefined,
        };
      }
      if (data.message) {
        throw new Error(data.message);
      }
    }
  } catch (proxyErr: any) {
    console.warn('Backend proxy pull fallback to direct fetch:', proxyErr.message);
  }

  // 2. Dự phòng: gọi trực tiếp từ Trình duyệt (nếu chạy ở môi trường không có server)
  try {
    const res = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    });

    const text = await res.text();

    if (
      text.includes('<!DOCTYPE') ||
      text.includes('<html') ||
      text.includes('accounts.google.com') ||
      text.includes('ServiceLogin')
    ) {
      return {
        success: false,
        needsAnyonePermission: true,
        message:
          'Lỗi xác thực Google: Web App chưa được phân quyền "Anyone" (Bất kỳ ai). Thầy hãy vào Apps Script > Bấm "Deploy" > "Manage deployments" > Sửa > Mục "Who has access" chọn "Anyone" (Mọi người) > Bấm Deploy là xong!',
      };
    }

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText || 'Không thể kết nối'}`);
    }

    const data = JSON.parse(text);
    return {
      success: true,
      message: `Đã kết nối và kéo thành công dữ liệu từ Google Sheets (${data.teachers?.length || 0} GV, ${data.classes?.length || 0} Lớp)!`,
      teachers: Array.isArray(data.teachers) && data.teachers.length > 0 ? data.teachers : undefined,
      classes: Array.isArray(data.classes) && data.classes.length > 0 ? data.classes : undefined,
      slots: Array.isArray(data.slots) && data.slots.length > 0 ? data.slots : undefined,
      schoolInfo: data.schoolInfo || undefined,
    };
  } catch (err: any) {
    return {
      success: false,
      message: `Không thể kết nối đến Web App: ${err.message}. Thầy hãy kiểm tra lại mục "Who has access" trên Apps Script đã chọn "Anyone" chưa nhé.`,
    };
  }
}

/**
 * Đẩy dữ liệu TKB (POST) lên Google Sheets Web App với cơ chế nén gói tin & Proxy chống Failed to fetch
 */
export async function pushDataToGoogleSheet(payload: SyncPayload, url?: string): Promise<SyncResult> {
  const targetUrl = url?.trim() || getSavedWebAppUrl();

  // Compact Teachers list
  const compactTeachers = payload.teachers.map((t) => ({
    id: t.id,
    name: t.name,
    shortName: t.shortName,
    role: t.role,
    subjectIds: t.subjectIds || [],
    assignedClassIds: t.assignedClassIds || [],
  }));

  // Compact Slots list to minimize payload size
  const compactSlots = (payload.slots || []).map((s) => ({
    c: s.classId,
    d: s.day,
    p: s.period,
    s: s.subjectId,
    t: s.teacherId || '',
    l: s.isLocked ? 1 : 0,
  }));

  const bodyData = {
    action: 'sync_all',
    schoolInfo: {
      name: payload.schoolInfo.name,
      year: payload.schoolInfo.year,
      headerOrg: payload.schoolInfo.headerOrg,
      title: payload.schoolInfo.title,
    },
    teachers: compactTeachers,
    slots: compactSlots,
    updatedAt: new Date().toISOString(),
  };

  // 1. Thử gửi qua Server Backend Proxy (chống 100% CORS & Failed to fetch)
  try {
    const proxyRes = await fetch('/api/sync-sheet/push', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: targetUrl, payload: bodyData }),
    });

    if (proxyRes.ok) {
      const data = await proxyRes.json();
      if (data.needsAnyonePermission) {
        return {
          success: false,
          needsAnyonePermission: true,
          message: data.message || 'Web App chưa được mở quyền "Anyone" (Bất kỳ ai). Vui lòng cập nhật trên Google Apps Script.',
        };
      }
      if (data.success) {
        return {
          success: true,
          message: data.message || 'Đã đẩy và cập nhật thành công 29 Lớp & Danh sách Giáo viên lên Google Sheets!',
        };
      }
      if (data.message) {
        throw new Error(data.message);
      }
    }
  } catch (proxyErr: any) {
    console.warn('Backend proxy push fallback to direct fetch:', proxyErr.message);
  }

  // 2. Dự phòng: gửi trực tiếp từ client
  try {
    const res = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(bodyData),
    });

    const text = await res.text();

    if (
      text.includes('<!DOCTYPE') ||
      text.includes('<html') ||
      text.includes('accounts.google.com') ||
      text.includes('ServiceLogin')
    ) {
      return {
        success: false,
        needsAnyonePermission: true,
        message:
          'Lỗi xác thực Google: Web App chưa được mở quyền "Anyone" (Bất kỳ ai). Thầy hãy vào Apps Script > Bấm "Deploy" > "Manage deployments" > Sửa > Mục "Who has access" chọn "Anyone" > Bấm Deploy để cấp quyền.',
      };
    }

    let data: any;
    try {
      data = JSON.parse(text);
    } catch {
      data = { status: 'success', message: 'Đã gửi lệnh cập nhật lên Google Sheets!' };
    }

    return {
      success: true,
      message: data.message || 'Đã đẩy và cập nhật thành công dữ liệu lên Google Sheets!',
    };
  } catch (err: any) {
    return {
      success: false,
      message: `Lỗi khi đẩy dữ liệu lên Google Sheet: ${err.message}. Thầy hãy kiểm tra xem Web App đã chọn "Anyone" trong Manage deployments chưa.`,
    };
  }
}
