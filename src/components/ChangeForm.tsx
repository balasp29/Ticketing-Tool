import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Save, 
  History, 
  MessageSquare, 
  Paperclip,
  ChevronDown,
  User,
  RefreshCw,
  Calendar,
  Clock,
  CheckCircle2,
  Loader2,
  Shield
} from 'lucide-react';
import { ChangeRequest, Priority, User as UserType } from '../types';
import { ASSIGNMENT_GROUPS } from '../constants';

interface ChangeFormProps {
  change?: ChangeRequest;
  activeUser?: UserType | null;
  onBack: () => void;
  onSave: (change: Partial<ChangeRequest>) => void;
}

import { motion } from 'motion/react';

export const ChangeForm: React.FC<ChangeFormProps> = ({ change, activeUser, onBack, onSave }) => {
  const [formData, setFormData] = useState<Partial<ChangeRequest>>(
    change || {
      number: 'CHG000' + Math.floor(Math.random() * 10000),
      short_description: '',
      priority: 'Medium',
      type: 'Normal',
      state: 'New',
      assigned_to: activeUser?.name || 'Admin User',
      sys_created_on: new Date().toISOString(),
    }
  );

  const [activeFormTab, setActiveFormTab] = useState<'details' | 'automation'>('details');

  const isNew = !change;

  return (
    <div className="space-y-10 pb-20 max-w-5xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="flex items-center gap-6">
          <motion.button 
            whileHover={{ scale: 1.1, x: -4 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-4 bg-white hover:bg-slate-50 rounded-2xl transition-all shadow-soft border border-slate-100 text-slate-400 hover:text-[#002060]"
          >
            <ArrowLeft size={24} strokeWidth={3} />
          </motion.button>
          <div className="space-y-1">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1"
            >
              <RefreshCw size={14} className="fill-[#e98404]" />
              Change Operations Center
            </motion.div>
            <h1 className="text-4xl font-black text-[#002060] tracking-tight">
              {isNew ? 'New Change Request' : change.number}
            </h1>
            <p className="text-slate-400 font-bold text-sm">
              {isNew ? 'Initialize infrastructure modification' : `Record synchronized on ${new Date(change.sys_created_on).toLocaleString()}`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center gap-1 shadow-inner mr-4">
            <button 
              onClick={() => setActiveFormTab('details')}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeFormTab === 'details' ? 'bg-white text-[#002060] shadow-soft' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Details
            </button>
            <button 
              onClick={() => setActiveFormTab('automation')}
              className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeFormTab === 'automation' ? 'bg-white text-[#002060] shadow-soft' : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              Automation
            </button>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSave(formData)}
            className="btn-primary shadow-strong px-10 py-4"
          >
            <Save size={20} strokeWidth={3} />
            {isNew ? 'Initialize' : 'Commit Changes'}
          </motion.button>
        </div>
      </div>

      {activeFormTab === 'details' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <RefreshCw size={14} className="text-[#e98404]" />
                  Change ID
                </label>
                <input 
                  type="text" 
                  value={formData.number}
                  disabled
                  className="w-full px-6 py-4 bg-slate-50/50 border border-slate-100 rounded-2xl text-slate-400 font-black tracking-wider cursor-not-allowed shadow-inner"
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <User size={14} className="text-[#e98404]" />
                  Change Owner
                </label>
                <div className="relative group">
                  <input 
                    type="text" 
                    value={formData.assigned_to || ''}
                    onChange={(e) => setFormData({ ...formData, assigned_to: e.target.value })}
                    className="input-premium"
                  />
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
                </div>
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Modification Summary</label>
                <input 
                  type="text" 
                  placeholder="Describe the intended change..."
                  value={formData.short_description}
                  onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                  className="input-premium"
                />
              </div>

              <div className="md:col-span-2 grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                    <Calendar size={14} className="text-[#e98404]" />
                    Deployment Start
                  </label>
                  <input 
                    type="datetime-local" 
                    className="input-premium"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                    <Clock size={14} className="text-[#e98404]" />
                    Deployment End
                  </label>
                  <input 
                    type="datetime-local" 
                    className="input-premium"
                  />
                </div>
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Implementation Strategy</label>
                <textarea 
                  rows={6}
                  placeholder="Step-by-step execution plan and rollback procedures..."
                  className="input-premium resize-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
            <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest">Configuration</h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Assignment Group</label>
                <select 
                  value={formData.assignment_group || ''}
                  onChange={(e) => setFormData({ ...formData, assignment_group: e.target.value })}
                  className="input-premium appearance-none"
                >
                  <option value="">-- Select Group --</option>
                  {ASSIGNMENT_GROUPS.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Change Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  className="input-premium appearance-none"
                >
                  <option>Standard</option>
                  <option>Normal</option>
                  <option>Emergency</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Lifecycle State</label>
                <select 
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value as any })}
                  className="input-premium appearance-none"
                >
                  <option>New</option>
                  <option>Assess</option>
                  <option>Authorize</option>
                  <option>Scheduled</option>
                  <option>Implement</option>
                  <option>Review</option>
                  <option>Closed</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Impact Priority</label>
                <select 
                  value={formData.priority}
                  onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
                  className="input-premium appearance-none"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
                </select>
              </div>
            </div>
          </div>

          <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
            <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest">Risk Intelligence</h3>
            <div className="p-8 bg-blue-50/50 border border-blue-100 rounded-[2rem] space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Risk Score</p>
                <span className="px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-[10px] font-black uppercase tracking-widest">Moderate</span>
              </div>
              <div className="h-2 w-full bg-blue-100 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '60%' }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-blue-500"
                />
              </div>
              <p className="text-[10px] font-bold text-blue-600 leading-relaxed">
                Automated assessment suggests moderate risk based on the implementation window and asset complexity.
              </p>
            </div>
          </div>
        </div>
      </div>
      ) : (
        <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 rounded-3xl bg-orange-50 text-orange-600 flex items-center justify-center shadow-soft">
              <RefreshCw size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#002060]">Change Approval Cycle</h3>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Linked Automation Workflow</p>
            </div>
          </div>
          
          <div className="space-y-10">
            {[
              { label: 'Change Submitted', desc: 'Triggered on new change request', status: 'Completed' },
              { label: 'Risk > Moderate?', desc: 'Evaluate risk score for CAB requirement', status: 'Completed' },
              { label: 'CAB Approval', desc: 'Request authorization from Change Advisory Board', status: 'In Progress' },
              { label: 'Approval Notification', desc: 'Notify requestor of approval status', status: 'Pending' },
              { label: 'Schedule Window', desc: 'Allocate deployment time in change calendar', status: 'Pending' }
            ].map((step, idx) => (
              <div key={idx} className="flex gap-8 relative">
                {idx < 4 && <div className="absolute left-7 top-14 w-1 h-10 bg-slate-100 rounded-full" />}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-soft ${
                  step.status === 'Completed' ? 'bg-emerald-500 text-white' :
                  step.status === 'In Progress' ? 'bg-orange-500 text-white' :
                  'bg-slate-100 text-slate-300'
                }`}>
                  {step.status === 'Completed' ? <CheckCircle2 size={24} /> :
                   step.status === 'In Progress' ? <Loader2 size={24} className="animate-spin" /> :
                   <div className="w-2 h-2 bg-slate-300 rounded-full" />}
                </div>
                <div className="flex-1 pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-lg font-black text-[#002060]">{step.label}</h4>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${
                      step.status === 'Completed' ? 'text-emerald-500' :
                      step.status === 'In Progress' ? 'text-orange-500' :
                      'text-slate-300'
                    }`}>{step.status}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
