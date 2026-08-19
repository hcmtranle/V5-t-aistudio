import React, { useState, useMemo } from 'react';
import { ScheduleSlot, ClassRoom, Subject, Teacher, ScheduleConflict } from '../types';
import { validateSchedule } from '../utils/scheduler';
import { Download, Lock, CheckCircle2, AlertTriangle, Save } from 'lucide-react';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

interface Props {
  slots: ScheduleSlot[];
  classes: ClassRoom[];
  subjects: Subject[];
  teachers: Teacher[];
  onSave: (slots: ScheduleSlot[]) => void;
  onExit: () => void;
}

export const ManualEditor: React.FC<Props> = ({ slots, classes, subjects, teachers, onSave, onExit }) => {
  const [localSlots, setLocalSlots] = useState<ScheduleSlot[]>(slots);
  const [selectedClass, setSelectedClass] = useState<string>(classes[0].id);

  const conflicts = useMemo(() => {
    return validateSchedule(localSlots, classes, subjects, teachers);
  }, [localSlots, classes, subjects, teachers]);

  const errorCount = conflicts.filter(c => c.severity === 'error').length;

  const handleUpdateSlot = (classId: string, day: number, period: number, field: 'subjectId' | 'teacherId' | 'isLocked', value: any) => {
    setLocalSlots(prev => {
      const copy = [...prev];
      let slotIdx = copy.findIndex(s => s.classId === classId && s.day === day && s.period === period);
      if (slotIdx === -1) {
        if (!value) return prev;
        copy.push({ classId, day, period, subjectId: '', isLocked: false });
        slotIdx = copy.length - 1;
      }
      copy[slotIdx] = { ...copy[slotIdx], [field]: value };
      return copy;
    });
  };

  const lockAll = () => {
    setLocalSlots(prev => prev.map(s => ({ ...s, isLocked: true })));
  };

  const generateZip = async () => {
    const zip = new JSZip();
    
    // Save to initialData.ts format
    const lines = [];
    lines.push(`import { ScheduleSlot } from './types';`);
    lines.push(`export const manualSavedSlots: ScheduleSlot[] = ${JSON.stringify(localSlots, null, 2)};`);
    
    zip.file("schedule_data.ts", lines.join('\n'));
    zip.file("README.txt", "Tệp này chứa dữ liệu đã chỉnh sửa thủ công.");

    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, "ThoiKhoaBieu_ThuCong.zip");
  };

  const getSlot = (day: number, period: number) => localSlots.find(s => s.classId === selectedClass && s.day === day && s.period === period);

  return (
    <div className="p-4 max-w-7xl mx-auto animate-fadeIn bg-white rounded-2xl shadow-sm border border-slate-200 mt-4">
      <div className="flex items-center justify-between mb-4 border-b pb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Chỉnh Sửa Thủ Công</h2>
          <p className="text-xs text-slate-500">Mọi thay đổi ở đây tách biệt với hệ thống chính cho đến khi bạn Lưu Lại.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={lockAll} className="px-3 py-1.5 bg-amber-100 text-amber-700 hover:bg-amber-200 rounded-lg text-xs font-bold flex items-center gap-1"><Lock className="w-4 h-4"/> Khóa Toàn Bộ</button>
          <button onClick={generateZip} className="px-3 py-1.5 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 rounded-lg text-xs font-bold flex items-center gap-1"><Download className="w-4 h-4"/> Tải File Nén (Zip)</button>
          <button onClick={() => { onSave(localSlots); onExit(); }} className="px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-lg text-xs font-bold flex items-center gap-1"><Save className="w-4 h-4"/> Áp Dụng Lên Hệ Thống</button>
        </div>
      </div>

      <div className="flex gap-4">
        {/* Lớp selector */}
        <div className="w-48 flex-shrink-0 flex flex-col gap-1 border-r pr-4 h-[600px] overflow-y-auto">
          {classes.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedClass(c.id)}
              className={`px-3 py-2 text-left rounded-lg text-sm font-bold ${selectedClass === c.id ? 'bg-indigo-600 text-white' : 'hover:bg-slate-100 text-slate-700'}`}
            >
              Lớp {c.name}
            </button>
          ))}
        </div>

        {/* Bảng edit */}
        <div className="flex-1 overflow-x-auto">
          {errorCount > 0 && (
            <div className="mb-4 p-3 bg-rose-50 text-rose-800 rounded-xl text-sm font-semibold flex items-center gap-2">
              <AlertTriangle className="w-5 h-5"/>
              <span>Có {errorCount} xung đột trong lịch hiện tại. Kéo xuống dưới cùng để xem chi tiết.</span>
            </div>
          )}
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr>
                <th className="border p-2 bg-slate-50">Thứ</th>
                <th className="border p-2 bg-slate-50">Tiết</th>
                <th className="border p-2 bg-slate-50">Môn học</th>
                <th className="border p-2 bg-slate-50">Giáo viên</th>
                <th className="border p-2 bg-slate-50 text-center">Khóa</th>
              </tr>
            </thead>
            <tbody>
              {[2,3,4,5,6].map(day => (
                <React.Fragment key={day}>
                  {[1,2,3,4,5,6,7,8].map((period, idx) => {
                    const slot = getSlot(day, period);
                    return (
                      <tr key={`${day}-${period}`} className="hover:bg-slate-50">
                        {idx === 0 && <td rowSpan={8} className="border p-2 font-bold text-center align-top bg-slate-50 w-16">Thứ {day}</td>}
                        <td className="border p-2 w-16 text-center text-sm font-medium text-slate-500">T{period}</td>
                        <td className="border p-1 w-48">
                          <select 
                            value={slot?.subjectId || ''} 
                            onChange={e => handleUpdateSlot(selectedClass, day, period, 'subjectId', e.target.value)}
                            className="w-full p-1 border rounded text-xs"
                          >
                            <option value="">-- Trống --</option>
                            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                          </select>
                        </td>
                        <td className="border p-1 w-48">
                          <select 
                            value={slot?.teacherId || ''} 
                            onChange={e => handleUpdateSlot(selectedClass, day, period, 'teacherId', e.target.value)}
                            className="w-full p-1 border rounded text-xs"
                            disabled={!slot?.subjectId}
                          >
                            <option value="">-- Chọn GV --</option>
                            {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                          </select>
                        </td>
                        <td className="border p-1 w-16 text-center">
                          <input 
                            type="checkbox" 
                            checked={slot?.isLocked || false}
                            onChange={e => handleUpdateSlot(selectedClass, day, period, 'isLocked', e.target.checked)}
                          />
                        </td>
                      </tr>
                    );
                  })}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Conflicts section */}
      {conflicts.length > 0 && (
         <div className="mt-8 border-t pt-4">
           <h3 className="text-lg font-bold text-slate-800 mb-2">Chi Tiết Xung Đột</h3>
           <div className="grid gap-2">
              {conflicts.map(c => (
                <div key={c.id} className={`p-3 rounded-lg border text-sm flex items-start gap-2 ${c.severity === 'error' ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-amber-50 border-amber-200 text-amber-800'}`}>
                  <AlertTriangle className={`w-4 h-4 shrink-0 mt-0.5 ${c.severity === 'error' ? 'text-rose-600' : 'text-amber-600'}`}/>
                  <div>
                    <p className="font-bold">{c.message}</p>
                    <p className="text-xs mt-1 opacity-80">
                      Gợi ý: Hãy đổi môn hoặc giáo viên ở lớp này vào {c.day ? `Thứ ${c.day}` : ''} {c.period ? `Tiết ${c.period}` : ''} để giải quyết xung đột.
                    </p>
                  </div>
                </div>
              ))}
           </div>
         </div>
      )}
    </div>
  );
};
