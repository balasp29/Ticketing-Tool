import React from 'react';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, UsersRound, Clock } from 'lucide-react';
import { HRCase } from '../types';

interface HRScheduleProps {
  cases: HRCase[];
}

export const HRSchedule: React.FC<HRScheduleProps> = ({ cases }) => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#002060]">HR Event Schedule</h1>
          <p className="text-gray-500 mt-1">Timeline of employee onboarding and HR events.</p>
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
            const dayEvents = cases.filter((_, idx) => (idx + date) % 5 === 0).slice(0, 2);
            
            return (
              <div key={date} className="min-h-[120px] p-2 border-r border-b border-gray-100 last:border-r-0 group hover:bg-orange-50/20 transition-colors">
                <span className="text-sm font-medium text-gray-400 group-hover:text-[#e98404]">{date}</span>
                <div className="mt-2 space-y-1">
                  {dayEvents.map(event => (
                    <div 
                      key={event.id} 
                      className={`px-2 py-1 text-[10px] font-bold rounded border truncate ${
                        event.category === 'Onboarding' ? 'bg-green-50 text-green-700 border-green-100' :
                        event.category === 'Payroll' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                        'bg-orange-50 text-orange-700 border-orange-100'
                      }`}
                    >
                      {event.number} - {event.category}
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
          Upcoming Employee Milestones
        </h3>
        <div className="space-y-4">
          {cases.map(hrCase => (
            <div key={hrCase.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-100">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  hrCase.category === 'Onboarding' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                }`}>
                  <UsersRound size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#002060]">{hrCase.number}</p>
                  <p className="text-xs text-gray-500">{hrCase.subject}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-[#002060]">April {Math.floor(Math.random() * 28) + 1}, 2026</p>
                <p className="text-xs text-gray-400">{hrCase.employee}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
