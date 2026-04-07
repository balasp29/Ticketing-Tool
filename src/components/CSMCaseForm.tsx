import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Save, 
  MessageSquare, 
  Paperclip,
  ChevronDown,
  User,
  Headphones,
  Globe,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import { CSMCase, Priority } from '../types';
import { ASSIGNMENT_GROUPS } from '../constants';

interface CSMCaseFormProps {
  csmCase?: CSMCase;
  onBack: () => void;
  onSave: (csmCase: Partial<CSMCase>) => void;
}

import { motion } from 'framer-motion';

export const CSMCaseForm: React.FC<CSMCaseFormProps> = ({ csmCase, onBack, onSave }) => {
  const [formData, setFormData] = useState<Partial<CSMCase>>(
    csmCase || {
      number: 'CSM000' + Math.floor(Math.random() * 10000),
      subject: '',
      account: 'Acme Corp',
      contact: 'Bob Jones',
      priority: 'Medium',
      status: 'New',
    }
  );

  const [activeFormTab, setActiveFormTab] = useState<'details' | 'automation'>('details');

  const isNew = !csmCase;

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
              <Headphones size={14} className="fill-[#e98404]" />
              Customer Success Intelligence
            </motion.div>
            <h1 className="text-4xl font-black text-[#002060] tracking-tight">
              {isNew ? 'New Customer Case' : csmCase.number}
            </h1>
            <p className="text-slate-400 font-bold text-sm">
              {isNew ? 'Initiate customer support request' : 'Manage synchronized customer success record'}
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
                  <Headphones size={14} className="text-[#e98404]" />
                  Case ID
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
                  <Globe size={14} className="text-[#e98404]" />
                  Enterprise Account
                </label>
                <div className="relative group">
                  <input 
                    type="text" 
                    value={formData.account}
                    onChange={(e) => setFormData({ ...formData, account: e.target.value })}
                    className="input-premium"
                  />
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
                </div>
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Service Subject</label>
                <input 
                  type="text" 
                  placeholder="Identify the core customer issue..."
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="input-premium"
                />
              </div>

              <div className="md:col-span-2 space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Resolution Intelligence</label>
                <textarea 
                  rows={6}
                  placeholder="Document technical resolution steps and customer feedback..."
                  className="input-premium resize-none"
                />
              </div>
            </div>
          </div>

          <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-lg font-black text-[#002060] flex items-center gap-3 uppercase tracking-widest">
                <MessageSquare size={20} className="text-[#e98404]" />
                Customer Omni-channel Chat
              </h3>
              <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Active Session</span>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4 p-2 bg-slate-50/50 rounded-3xl border border-slate-100 shadow-inner group focus-within:bg-white focus-within:border-[#e98404] transition-all">
                <input 
                  type="text" 
                  placeholder="Type a message to the customer..."
                  className="flex-1 px-6 py-4 bg-transparent border-none focus:outline-none text-sm font-bold text-slate-700 placeholder:text-slate-300"
                />
                <button className="p-4 text-slate-300 hover:text-[#e98404] transition-colors">
                  <Paperclip size={22} />
                </button>
                <button className="px-8 py-4 bg-[#002060] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:shadow-xl transition-all">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
            <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest">Case Status</h3>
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
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Assigned To</label>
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
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Lifecycle State</label>
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="input-premium appearance-none"
                >
                  <option>New</option>
                  <option>Open</option>
                  <option>Awaiting Info</option>
                  <option>Resolved</option>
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
            <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest">Customer Profile</h3>
            <div className="p-8 bg-slate-50/50 border border-slate-100 rounded-[2rem] space-y-4">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#002060] flex items-center justify-center text-white font-black text-lg">
                  {formData.contact?.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-black text-[#002060]">{formData.contact}</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{formData.account}</p>
                </div>
              </div>
              <div className="space-y-2 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Email</span>
                  <span className="text-xs font-bold text-slate-600">bob.jones@acmecorp.com</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Phone</span>
                  <span className="text-xs font-bold text-slate-600">+1 (555) 123-4567</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      ) : (
        <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 rounded-3xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-soft">
              <Globe size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#002060]">Customer Sentiment & Routing</h3>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Linked Automation Workflow</p>
            </div>
          </div>
          
          <div className="space-y-10">
            {[
              { label: 'Case Received', desc: 'Triggered on new customer case entry', status: 'Completed' },
              { label: 'Sentiment Analysis', desc: 'Evaluate tone and urgency via NLP engine', status: 'Completed' },
              { label: 'Intelligent Routing', desc: 'Match case with best-fit agent based on skill-set', status: 'In Progress' },
              { label: 'SLA Initialization', desc: 'Set response targets based on account tier', status: 'Pending' },
              { label: 'Auto-Response', desc: 'Send initial acknowledgment with relevant KB articles', status: 'Pending' }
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
