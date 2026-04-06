import React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { ChangeRequest } from '../types';

interface ChangeScheduleProps {
  changes: ChangeRequest[];
}

export const ChangeSchedule: React.FC<ChangeScheduleProps> = ({ changes }) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#002060]">Change Schedule</h1>
          <p className="text-gray-500 mt-1">Timeline of planned infrastructure modifications.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-gray-200 rounded-lg overflow-hidden">
            <button className="p-2 hover:bg-gray-50 border-r border-gray-200"><ChevronLeft size={18} /></button>
            <div className="px-4 py-2 text-sm font-bold text-[#002060]">April 2026</div>
            <button className="p-2 hover:bg-gray-50 border-l border-gray-200"><ChevronRight size={18} /></button>
          </div>
          <button className="btn-primary">
            <CalendarIcon size={18} />
            Today
          </button>
        </div>
      </div>

      <div className="sandeza-card overflow-hidden">
        <div className="grid grid-cols-7 border-b border-gray-100">
          {days.map(day => (
            <div key={day} className="px-4 py-3 text-center text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-50/50 border-r border-gray-100 last:border-r-0">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {dates.map(date => {
            const dayChanges = changes.filter((_, idx) => (idx + date) % 7 === 0).slice(0, 2);
            
            return (
              <div key={date} className="min-h-[120px] p-2 border-r border-b border-gray-100 last:border-r-0 group hover:bg-blue-50/20 transition-colors">
                <span className="text-sm font-medium text-gray-400 group-hover:text-[#002060]">{date}</span>
                <div className="mt-2 space-y-1">
                  {dayChanges.map(change => (
                    <div 
                      key={change.id} 
                      className={`px-2 py-1 text-[10px] font-bold rounded border truncate ${
                        change.type === 'Emergency' ? 'bg-red-50 text-red-700 border-red-100' :
                        change.type === 'Normal' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                        'bg-green-50 text-green-700 border-green-100'
                      }`}
                    >
                      {change.number}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sandeza-card p-6">
        <h3 className="font-bold text-[#002060] mb-4 flex items-center gap-2">
          <Clock size={18} className="text-[#e98404]" />
          Upcoming Maintenance Windows
        </h3>
        <div className="space-y-4">
          {changes.map(change => (
            <div key={change.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  change.type === 'Emergency' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  <CalendarIcon size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#002060]">{change.number}</p>
                  <p className="text-xs text-gray-500">{change.short_description}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[#002060]">April {Math.floor(Math.random() * 28) + 1}, 2026</p>
                <p className="text-xs text-gray-400">02:00 AM - 04:00 AM</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
