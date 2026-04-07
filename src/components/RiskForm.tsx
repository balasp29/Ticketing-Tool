import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  X, 
  Shield, 
  AlertTriangle, 
  CheckCircle2, 
  Activity,
  ChevronRight,
  Info
} from 'lucide-react';
import { Risk, Priority } from '../types';
import { ASSIGNMENT_GROUPS } from '../constants';
import { ChevronDown, User, Users } from 'lucide-react';

interface RiskFormProps {
  risk?: Risk | null;
  onClose: () => void;
  onSave: (risk: Partial<Risk>) => void;
}

export function RiskForm({ risk, onClose, onSave }: RiskFormProps) {
  const [formData, setFormData] = useState<Partial<Risk>>(
    risk || {
      name: '',
      category: 'Operational',
      impact: 'Medium',
      likelihood: 'Possible',
      status: 'Draft'
    }
  );

  const IMPACTS = ['Low', 'Medium', 'High', 'Very High'];
  const LIKELIHOODS = ['Rare', 'Possible', 'Likely', 'Almost Certain'];
  const STATUSES = ['Draft', 'Assess', 'Respond', 'Monitor'];
  const CATEGORIES = ['Financial', 'Operational', 'Strategic', 'Compliance'];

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
          <div className="w-80 bg-slate-50 p-10 border-r border-slate-100 flex flex-col justify-between">
            <div className="space-y-8">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-soft flex items-center justify-center text-[#e98404]">
                <Shield size={32} strokeWidth={2.5} />
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-black text-[#002060] tracking-tight leading-none">
                  {risk ? 'Edit Risk' : 'New Risk'}
                </h2>
                <p className="text-slate-400 font-bold text-sm leading-relaxed">
                  Assess and document potential risks to the organization's operations and compliance.
                </p>
              </div>
              <div className="space-y-4 pt-8">
                <div className="flex items-center gap-3 text-[10px] font-black text-[#002060] uppercase tracking-widest">
                  <Activity size={14} className="text-[#e98404]" />
                  Risk Assessment
                </div>
                <div className="p-4 bg-white rounded-2xl border border-slate-100 space-y-3 shadow-sm">
                  <div className="flex justify-between text-[9px] font-black uppercase tracking-widest text-slate-400">
                    <span>Inherent Risk Score</span>
                    <span className="text-[#e98404]">High</span>
                  </div>
                  <div className="h-2 bg-slate-50 rounded-full overflow-hidden">
                    <div className="h-full bg-[#e98404] w-[75%]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-6 bg-[#002060] rounded-3xl text-white space-y-2">
              <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-[0.2em] text-blue-300">
                <Info size={10} />
                Governance Tip
              </div>
              <p className="text-[10px] font-bold leading-relaxed opacity-80">
                Regularly monitor high-impact risks to ensure mitigation strategies remain effective.
              </p>
            </div>
          </div>

          {/* Main Form */}
          <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
            <div className="flex justify-end mb-8">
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
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Risk Name</label>
                  <input 
                    type="text"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Unauthorized access to production database"
                    className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold text-lg shadow-inner"
                  />
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                    <select 
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold shadow-inner"
                    >
                      {CATEGORIES.map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Status</label>
                    <select 
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                      className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold shadow-inner"
                    >
                      {STATUSES.map(stat => (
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
                        className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold shadow-inner appearance-none"
                      >
                        <option value="">-- Select Group --</option>
                        {ASSIGNMENT_GROUPS.map(group => (
                          <option key={group} value={group}>{group}</option>
                        ))}
                      </select>
                      <Users className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors pointer-events-none" size={18} />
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
                        className="w-full px-8 py-5 bg-slate-50 border border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold shadow-inner"
                      />
                      <User className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors pointer-events-none" size={18} />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Impact</label>
                    <div className="flex flex-wrap gap-2">
                      {IMPACTS.map(imp => (
                        <button
                          key={imp}
                          onClick={() => setFormData({ ...formData, impact: imp as any })}
                          className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                            formData.impact === imp 
                              ? 'bg-[#e98404] text-white shadow-lg shadow-orange-500/20' 
                              : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                          }`}
                        >
                          {imp}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Likelihood</label>
                    <div className="flex flex-wrap gap-2">
                      {LIKELIHOODS.map(like => (
                        <button
                          key={like}
                          onClick={() => setFormData({ ...formData, likelihood: like as any })}
                          className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                            formData.likelihood === like 
                              ? 'bg-[#002060] text-white shadow-lg shadow-blue-500/20' 
                              : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                          }`}
                        >
                          {like}
                        </button>
                      ))}
                    </div>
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
                  className="flex-1 btn-primary py-6 rounded-[2rem] text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-strong"
                >
                  <CheckCircle2 size={20} />
                  Save Risk Record
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
