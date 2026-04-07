import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Save, 
  History, 
  MessageSquare, 
  Paperclip,
  ChevronDown,
  User,
  Calendar,
  Tag,
  Shield,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { motion } from 'motion/react';
import { Incident, Priority, Status, User as UserType } from '../types';
import { ASSIGNMENT_GROUPS } from '../constants';

interface IncidentFormProps {
  incident?: Incident;
  activeUser?: UserType | null;
  onBack: () => void;
  onSave: (incident: Partial<Incident>) => void;
}

export const IncidentForm: React.FC<IncidentFormProps> = ({ incident, activeUser, onBack, onSave }) => {
  const [formData, setFormData] = useState<Partial<Incident>>(
    incident || {
      number: 'INC000' + Math.floor(Math.random() * 10000),
      short_description: '',
      description: '',
      caller: activeUser?.name || 'Admin User',
      priority: 'Medium',
      status: 'New',
      category: 'Software',
    }
  );

  const [activeFormTab, setActiveFormTab] = useState<'details' | 'automation'>('details');

  const isNew = !incident;

  return (
    <div className="space-y-10 pb-20 max-w-6xl mx-auto">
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
              <Shield size={14} className="fill-[#e98404]" />
              Incident Intelligence Engine
            </motion.div>
            <h1 className="text-4xl font-black text-[#002060] tracking-tight">
              {isNew ? 'New Incident Record' : incident.number}
            </h1>
            {!isNew && (
              <p className="text-slate-400 font-bold text-sm">
                Synchronized {new Date(incident.sys_updated_on).toLocaleTimeString()} | Active Lifecycle
              </p>
            )}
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
            className="flex items-center gap-3 px-8 py-4 text-[#002060] font-black text-[10px] uppercase tracking-widest hover:bg-white rounded-2xl transition-all border border-transparent hover:border-slate-200 shadow-soft"
          >
            <History size={18} strokeWidth={3} />
            History
          </motion.button>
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
                    <Tag size={14} className="text-[#e98404]" />
                    System Identifier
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
                    Primary Caller
                  </label>
                  <div className="relative group">
                    <input 
                      type="text" 
                      value={formData.caller}
                      onChange={(e) => setFormData({ ...formData, caller: e.target.value })}
                      className="input-premium"
                    />
                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
                  </div>
                </div>

                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Short Description</label>
                  <input 
                    type="text" 
                    placeholder="Identify the core technical disruption..."
                    value={formData.short_description}
                    onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                    className="input-premium"
                  />
                </div>

                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Detailed Technical Context</label>
                  <textarea 
                    rows={6}
                    placeholder="Provide comprehensive technical details and impact analysis..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="input-premium resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-lg font-black text-[#002060] flex items-center gap-3 uppercase tracking-widest">
                  <MessageSquare size={22} className="text-[#e98404]" />
                  Technical Discussion
                </h3>
                <button className="text-[10px] font-black text-[#e98404] uppercase tracking-[0.2em] hover:underline">Full Timeline</button>
              </div>
              <div className="space-y-8">
                {[
                  { user: 'AU', name: 'Admin User', msg: "I've started investigating the server logs. It seems like a memory leak in the main service.", time: '15m ago', color: 'bg-blue-100 text-blue-600' },
                  { user: 'JT', name: 'John Tech', msg: "Confirmed. Restarting the service now to mitigate the immediate impact.", time: '5m ago', color: 'bg-orange-100 text-orange-600' }
                ].map((chat, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className={`w-14 h-14 rounded-2xl ${chat.color} flex items-center justify-center font-black text-sm shadow-soft group-hover:scale-110 transition-transform`}>
                      {chat.user}
                    </div>
                    <div className="flex-1">
                      <div className="bg-slate-50/50 p-8 rounded-[2rem] rounded-tl-none border border-slate-100 group-hover:bg-white group-hover:shadow-strong transition-all">
                        <p className="text-sm font-bold text-slate-700 leading-relaxed">{chat.msg}</p>
                      </div>
                      <div className="flex items-center gap-2 mt-3 ml-2">
                        <span className="text-[10px] font-black text-[#002060] uppercase tracking-widest">{chat.name}</span>
                        <span className="text-slate-300">•</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{chat.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10 pt-10 border-t border-slate-100">
                <div className="flex gap-4 bg-slate-50/50 p-2 rounded-3xl border border-slate-100 shadow-inner group focus-within:bg-white focus-within:border-[#e98404] transition-all">
                  <input 
                    type="text" 
                    placeholder="Post a technical update..."
                    className="flex-1 px-6 py-4 bg-transparent border-none focus:outline-none text-sm font-bold text-slate-700 placeholder:text-slate-300"
                  />
                  <div className="flex items-center gap-2 pr-2">
                    <button className="p-4 text-slate-300 hover:text-[#e98404] transition-colors">
                      <Paperclip size={22} />
                    </button>
                    <button className="p-4 bg-[#002060] text-white rounded-2xl shadow-lg hover:shadow-xl transition-all">
                      <Save size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
              <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest">Classification</h3>
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Priority Level</label>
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
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Lifecycle Status</label>
                  <select 
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as Status })}
                    className="input-premium appearance-none"
                  >
                    <option>New</option>
                    <option>In Progress</option>
                    <option>On Hold</option>
                    <option>Resolved</option>
                    <option>Closed</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Service Category</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="input-premium appearance-none"
                  >
                    <option>Software</option>
                    <option>Hardware</option>
                    <option>Network</option>
                    <option>Database</option>
                    <option>Security</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
              <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest">Ownership</h3>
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
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Assigned Engineer</label>
                  <div className="relative group">
                    <input 
                      type="text" 
                      value={formData.assigned_to || ''}
                      placeholder="Search technical staff..."
                      onChange={(e) => setFormData({ ...formData, assigned_to: e.target.value })}
                      className="input-premium"
                    />
                    <User className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
                  </div>
                </div>
              </div>
            </div>

            <div className="sandeza-card p-10 bg-[#002060] text-white border-none shadow-strong relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-bl-full -mr-10 -mt-10" />
              <h3 className="text-lg font-black mb-8 flex items-center gap-3 relative z-10 uppercase tracking-widest">
                <Calendar size={20} className="text-[#e98404]" />
                SLA Performance
              </h3>
              <div className="space-y-8 relative z-10">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.3em]">
                  <span className="text-blue-200">Response SLA</span>
                  <span className="text-emerald-400">Met (15m)</span>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.3em]">
                    <span className="text-blue-200">Resolution SLA</span>
                    <span className="text-orange-400">2h 15m left</span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden p-1">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '66%' }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-orange-400 rounded-full shadow-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-soft">
              <Shield size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#002060]">Incident Auto-Resolution</h3>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Linked Automation Workflow</p>
            </div>
          </div>
          
          <div className="space-y-10">
            {[
              { label: 'Incident Created', desc: 'Triggered when a new incident is logged', status: 'Completed' },
              { label: 'Identify CI', desc: 'Auto-detect configuration item from description', status: 'Completed' },
              { label: 'Is Known Error?', desc: 'Check knowledge base for existing solutions', status: 'In Progress' },
              { label: 'Apply Fix', desc: 'Execute automated remediation script', status: 'Pending' },
              { label: 'Notify Requestor', desc: 'Send resolution confirmation email to caller', status: 'Pending' }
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
