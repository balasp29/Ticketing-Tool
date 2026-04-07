import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  ShieldAlert, 
  AlertCircle, 
  CheckCircle2, 
  Activity,
  ChevronRight,
  Info,
  Lock,
  Eye
} from 'lucide-react';
import { SecurityIncident, Priority } from '../types';
import { ASSIGNMENT_GROUPS } from '../constants';
import { User, Users } from 'lucide-react';

interface SecurityIncidentFormProps {
  incident?: SecurityIncident | null;
  onClose: () => void;
  onSave: (incident: Partial<SecurityIncident>) => void;
}

export function SecurityIncidentForm({ incident, onClose, onSave }: SecurityIncidentFormProps) {
  const [formData, setFormData] = useState<Partial<SecurityIncident>>(
    incident || {
      number: `SIR${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      short_description: '',
      category: 'Unauthorized Access',
      priority: 'High',
      state: 'Analysis'
    }
  );

  const PRIORITIES: Priority[] = ['Low', 'Medium', 'High', 'Critical'];
  const STATES = ['Analysis', 'Containment', 'Eradication', 'Recovery', 'Closed'];
  const CATEGORIES = ['Malware', 'Phishing', 'Unauthorized Access', 'Data Leak'];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#002060]/40 backdrop-blur-md"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-4xl bg-white rounded-[40px] shadow-strong overflow-hidden relative z-10 border border-white/20"
      >
        <div className="flex h-[80vh]">
          {/* Sidebar Info */}
          <div className="w-80 bg-slate-900 p-10 flex flex-col justify-between text-white">
            <div className="space-y-8">
              <div className="w-16 h-16 bg-rose-500 rounded-2xl shadow-lg flex items-center justify-center text-white">
                <ShieldAlert size={32} strokeWidth={2.5} />
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-black tracking-tight leading-none">
                  {incident ? 'Edit SIR' : 'New SIR'}
                </h2>
                <p className="text-slate-400 font-bold text-sm leading-relaxed">
                  Security Incident Response (SIR) for tracking and resolving security threats.
                </p>
              </div>
              <div className="space-y-4 pt-8">
                <div className="flex items-center gap-3 text-[10px] font-black text-rose-500 uppercase tracking-widest">
                  <Activity size={14} />
                  Threat Level
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10 space-y-3 shadow-sm">
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-500">
                    <span>Criticality Index</span>
                    <span className="text-rose-500">Critical</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-rose-500 w-[90%]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-white/5 rounded-3xl space-y-2 border border-white/5">
              <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-rose-400">
                <Lock size={10} />
                Confidential Data
              </div>
              <p className="text-[10px] font-bold leading-relaxed opacity-60">
                This record contains sensitive security information. Access is restricted to authorized personnel.
              </p>
            </div>
          </div>

          {/* Main Form */}
          <div className="flex-1 overflow-y-auto p-12 custom-scrollbar bg-white">
            <div className="flex justify-between items-center mb-8">
              <div className="px-4 py-2 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs font-black text-[#002060] uppercase tracking-widest">{formData.number}</span>
              </div>
              <button 
                onClick={onClose}
                className="p-3 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-2xl transition-all"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-10">
              <div className="space-y-6">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Short Description</label>
                  <input 
                    type="text"
                    value={formData.short_description || ''}
                    onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                    placeholder="e.g. Brute force attack detected on VPN gateway"
                    className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-rose-500 transition-all text-slate-700 font-bold text-lg shadow-inner"
                  />
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-rose-500 transition-all text-slate-700 font-bold shadow-inner"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">State</label>
                    <select 
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value as any })}
                      className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-rose-500 transition-all text-slate-700 font-bold shadow-inner"
                    >
                      {STATES.map(stat => (
                        <option key={stat} value={stat}>{stat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assignment Group</label>
                    <div className="relative group">
                      <select 
                        value={formData.assignment_group || ''}
                        onChange={(e) => setFormData({ ...formData, assignment_group: e.target.value })}
                        className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-rose-500 transition-all text-slate-700 font-bold shadow-inner appearance-none"
                      >
                        <option value="">-- Select Group --</option>
                        {ASSIGNMENT_GROUPS.map(group => (
                          <option key={group} value={group}>{group}</option>
                        ))}
                      </select>
                      <Users className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-rose-500 transition-colors pointer-events-none" size={18} />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assigned To</label>
                    <div className="relative group">
                      <input 
                        type="text"
                        value={formData.assigned_to || ''}
                        onChange={(e) => setFormData({ ...formData, assigned_to: e.target.value })}
                        placeholder="Search staff..."
                        className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-rose-500 transition-all text-slate-700 font-bold shadow-inner"
                      />
                      <User className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-rose-500 transition-colors pointer-events-none" size={18} />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Priority</label>
                  <div className="flex flex-wrap gap-3">
                    {PRIORITIES.map(prio => (
                      <button
                        key={prio}
                        onClick={() => setFormData({ ...formData, priority: prio })}
                        className={`px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          formData.priority === prio 
                            ? 'bg-rose-500 text-white shadow-lg shadow-rose-500/20' 
                            : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                        }`}
                      >
                        {prio}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4 pt-10">
                <button 
                  onClick={onClose}
                  className="flex-1 px-10 py-6 bg-slate-50 rounded-[2rem] text-sm font-black text-slate-400 uppercase tracking-widest hover:bg-slate-100 transition-all"
                >
                  Discard Changes
                </button>
                <button 
                  onClick={() => onSave(formData)}
                  className="flex-1 bg-rose-500 text-white py-6 rounded-[2rem] text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-lg shadow-rose-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                >
                  <CheckCircle2 size={20} />
                  Finalize SIR Record
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
