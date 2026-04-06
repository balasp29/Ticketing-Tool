import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight,
  Download,
  Eye,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Incident, Priority, Status } from '../types';

interface IncidentListProps {
  incidents: Incident[];
  onSelect: (incident: Incident) => void;
  onCreate: () => void;
}

export const IncidentList: React.FC<IncidentListProps> = ({ incidents, onSelect, onCreate }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredIncidents = incidents.filter(i => 
    i.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.short_description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.caller.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPriorityStyles = (priority: Priority) => {
    switch (priority) {
      case 'Critical': return 'text-rose-700 bg-rose-50 border-rose-100 shadow-sm shadow-rose-500/5';
      case 'High': return 'text-orange-700 bg-orange-50 border-orange-100 shadow-sm shadow-orange-500/5';
      case 'Medium': return 'text-blue-700 bg-blue-50 border-blue-100 shadow-sm shadow-blue-500/5';
      default: return 'text-slate-500 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="space-y-10 pb-20 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1"
          >
            <Activity size={14} className="fill-[#e98404]" />
            Incident Management Console
          </motion.div>
          <h1 className="text-5xl font-black text-[#002060] tracking-tight leading-none">Service Incidents</h1>
          <p className="text-slate-400 font-bold text-lg max-w-xl">
            Real-time monitoring and resolution of platform disruptions.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-4 text-slate-400 hover:text-[#002060] hover:bg-white rounded-2xl transition-all shadow-soft border border-transparent hover:border-slate-100">
            <Download size={22} />
          </button>
          <motion.button 
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreate}
            className="btn-secondary shadow-strong px-8 py-4 text-sm font-black uppercase tracking-widest flex items-center gap-3"
          >
            <Plus size={20} strokeWidth={3} />
            New Incident
          </motion.button>
        </div>
      </div>

      <div className="sandeza-card overflow-hidden border-none shadow-strong bg-white/80 backdrop-blur-xl group/table">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center gap-8 bg-white/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#002060]/5 to-transparent opacity-0 group-focus-within/table:opacity-100 transition-opacity" />
          <div className="relative flex-1 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search by number, description, or caller..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-8 py-4.5 bg-slate-50/50 border border-transparent rounded-3xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300 shadow-inner"
            />
          </div>
          <div className="flex items-center gap-4 relative z-10">
            <button className="flex items-center gap-3 px-8 py-4.5 bg-white border border-slate-100 rounded-3xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:bg-slate-50 hover:border-slate-200 transition-all shadow-soft group/btn">
              <Filter size={18} className="group-hover/btn:rotate-180 transition-transform" />
              Advanced Filters
            </button>
            <div className="h-10 w-px bg-slate-100 mx-2" />
            <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-2xl">
              <button className="px-4 py-2 rounded-xl bg-white shadow-sm text-[10px] font-black text-[#002060] uppercase tracking-widest">List</button>
              <button className="px-4 py-2 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors">Board</button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e98404] via-[#002060] to-[#e98404] opacity-20" />
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] relative">
                <th className="px-10 py-8 border-b border-slate-100">Number</th>
                <th className="px-10 py-8 border-b border-slate-100">Short Description</th>
                <th className="px-10 py-8 border-b border-slate-100">Caller</th>
                <th className="px-10 py-8 border-b border-slate-100">Priority</th>
                <th className="px-10 py-8 border-b border-slate-100">Status</th>
                <th className="px-10 py-8 border-b border-slate-100">Created</th>
                <th className="px-10 py-8 border-b border-slate-100 w-24"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              <AnimatePresence mode="popLayout">
                {filteredIncidents.map((incident, rowIdx) => (
                  <motion.tr 
                    key={incident.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: rowIdx * 0.03 }}
                    className="hover:bg-white transition-all cursor-pointer group relative hover:shadow-[0_20px_50px_rgba(0,32,96,0.08)] z-0 hover:z-10"
                    onClick={() => onSelect(incident)}
                  >
                    <td className="px-10 py-8 text-sm font-black text-[#002060] tracking-wider group-hover:translate-x-1 transition-transform">{incident.number}</td>
                    <td className="px-10 py-8 text-base font-bold text-slate-500 max-w-xs truncate group-hover:text-[#002060] transition-all group-hover:translate-x-1">
                      {incident.short_description}
                    </td>
                    <td className="px-10 py-8 text-sm font-bold text-slate-400 group-hover:translate-x-1 transition-transform">{incident.caller}</td>
                    <td className="px-10 py-8 group-hover:translate-x-1 transition-transform">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl border ${getPriorityStyles(incident.priority)}`}>
                        {incident.priority}
                      </span>
                    </td>
                    <td className="px-10 py-8 text-sm group-hover:translate-x-1 transition-transform">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full shadow-sm relative ${
                          incident.status === 'New' ? 'bg-blue-500' :
                          incident.status === 'In Progress' ? 'bg-orange-500' :
                          'bg-emerald-500'
                        }`}>
                          <div className={`absolute inset-0 rounded-full animate-ping opacity-20 ${
                            incident.status === 'New' ? 'bg-blue-500' :
                            incident.status === 'In Progress' ? 'bg-orange-500' :
                            'bg-emerald-500'
                          }`} />
                        </div>
                        <span className="font-black text-[#002060] text-[10px] uppercase tracking-widest">{incident.status}</span>
                      </div>
                    </td>
                    <td className="px-10 py-8 text-[10px] font-black text-slate-300 uppercase tracking-tighter group-hover:translate-x-1 transition-transform">
                      {new Date(incident.sys_created_on).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                        <button className="p-3 text-blue-600 hover:bg-blue-50 rounded-2xl transition-all shadow-soft bg-white border border-slate-100">
                          <Eye size={18} />
                        </button>
                        <button className="p-3 text-slate-400 hover:bg-slate-50 rounded-2xl transition-all">
                          <MoreVertical size={18} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>

        <div className="p-8 border-t border-slate-100 flex items-center justify-between bg-white/50">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
            Displaying <span className="text-[#002060]">{filteredIncidents.length}</span> of <span className="text-[#002060]">{incidents.length}</span> records
          </p>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-3 px-6 py-3 border border-slate-100 rounded-2xl text-[10px] font-black text-slate-300 uppercase tracking-widest hover:bg-slate-50 disabled:opacity-30 transition-all" disabled>
              <ChevronLeft size={18} />
              Prev
            </button>
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 flex items-center justify-center rounded-2xl bg-[#002060] text-white text-[10px] font-black shadow-strong">1</span>
              <span className="w-10 h-10 flex items-center justify-center rounded-2xl hover:bg-slate-100 text-slate-400 text-[10px] font-black transition-colors cursor-pointer">2</span>
            </div>
            <button className="flex items-center gap-3 px-6 py-3 border border-slate-100 rounded-2xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:bg-slate-50 disabled:opacity-30 transition-all">
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
