import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Save, 
  ShoppingCart, 
  User, 
  Clock, 
  DollarSign,
  ChevronDown,
  CheckCircle2,
  Loader2,
  Activity
} from 'lucide-react';
import { motion } from 'motion/react';
import { ServiceRequest, CatalogItem, Priority, User as UserType } from '../types';
import { ASSIGNMENT_GROUPS } from '../constants';

interface RequestFormProps {
  request?: ServiceRequest;
  catalogItem?: CatalogItem;
  activeUser?: UserType | null;
  onBack: () => void;
  onSave: (request: Partial<ServiceRequest>) => void;
}

export const RequestForm: React.FC<RequestFormProps> = ({ request, catalogItem, activeUser, onBack, onSave }) => {
  const [activeFormTab, setActiveFormTab] = useState<'details' | 'automation'>('details');
  const [formData, setFormData] = useState<Partial<ServiceRequest>>(
    request || {
      number: 'REQ000' + Math.floor(Math.random() * 10000),
      short_description: catalogItem ? `Request for ${catalogItem.name}` : '',
      description: '',
      priority: 'Medium',
      state: 'Draft',
      requested_for: activeUser?.name || 'Admin User',
      opened_by: activeUser?.name || 'Admin User',
      item_id: catalogItem?.id || '',
    }
  );

  const isNew = !request;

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
              <ShoppingCart size={14} className="fill-[#e98404]" />
              Service Request Engine
            </motion.div>
            <h1 className="text-4xl font-black text-[#002060] tracking-tight">
              {isNew ? 'New Service Request' : request.number}
            </h1>
            <p className="text-slate-400 font-bold text-sm">
              {isNew ? 'Initialize a new service fulfillment request' : `Request synchronized on ${new Date(request.sys_created_on).toLocaleString()}`}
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
            {isNew ? 'Submit Request' : 'Commit Changes'}
          </motion.button>
        </div>
      </div>

      {activeFormTab === 'details' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
              <h3 className="text-lg font-black text-[#002060] mb-10 flex items-center gap-3 uppercase tracking-widest">
                <ShoppingCart size={22} className="text-[#e98404]" />
                Request Details
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Request Identifier</label>
                  <input 
                    type="text" 
                    value={formData.number}
                    disabled
                    className="w-full px-6 py-4 bg-slate-50/50 border border-slate-100 rounded-2xl text-slate-400 font-black tracking-wider cursor-not-allowed shadow-inner"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Requested For</label>
                  <div className="relative group">
                    <input 
                      type="text" 
                      value={formData.requested_for}
                      onChange={(e) => setFormData({ ...formData, requested_for: e.target.value })}
                      className="input-premium"
                    />
                    <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
                  </div>
                </div>
                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Short Description</label>
                  <input 
                    type="text" 
                    value={formData.short_description}
                    onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
                    className="input-premium"
                    placeholder={catalogItem?.id === '5' ? "What are you requesting?" : ""}
                  />
                </div>
                {catalogItem?.id === '5' && (
                  <div className="md:col-span-2 space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Custom Item Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter the name of the item or service you need..."
                      className="input-premium"
                      onChange={(e) => setFormData({ ...formData, short_description: `Request for ${e.target.value}` })}
                    />
                  </div>
                )}
                <div className="md:col-span-2 space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Detailed Requirements</label>
                  <textarea 
                    rows={6}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="input-premium resize-none"
                    placeholder="Provide additional context for your request..."
                  />
                </div>
              </div>
            </div>

            {catalogItem && (
              <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
                <h3 className="text-lg font-black text-[#002060] mb-8 flex items-center gap-3 uppercase tracking-widest">
                  <Activity size={22} className="text-[#e98404]" />
                  Item Specification
                </h3>
                <div className="p-8 bg-slate-50/50 border border-slate-100 rounded-[2rem] flex items-center gap-8">
                  <div className="w-20 h-20 rounded-3xl bg-white shadow-soft flex items-center justify-center text-[#002060]">
                    <ShoppingCart size={32} />
                  </div>
                  <div className="flex-1 space-y-2">
                    <h4 className="text-xl font-black text-[#002060]">{catalogItem.name}</h4>
                    <p className="text-sm font-bold text-slate-400">{catalogItem.description}</p>
                    <div className="flex items-center gap-6 pt-2">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Clock size={14} />
                        <span className="text-[10px] font-black uppercase tracking-widest">{catalogItem.delivery_time}</span>
                      </div>
                      {catalogItem.price && (
                        <div className="flex items-center gap-2 text-slate-400">
                          <DollarSign size={14} />
                          <span className="text-[10px] font-black uppercase tracking-widest">{catalogItem.price}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-10">
            <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
              <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest">Status & Impact</h3>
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
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Request State</label>
                  <select 
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value as any })}
                    className="input-premium appearance-none"
                  >
                    <option>Draft</option>
                    <option>Submitted</option>
                    <option>Approval</option>
                    <option>Fulfillment</option>
                    <option>Closed</option>
                  </select>
                </div>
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
              </div>
            </div>

            <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
              <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest">Stakeholders</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#002060] flex items-center justify-center text-white font-black text-sm">
                    {formData.opened_by?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#002060]">{formData.opened_by}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Opened By</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#e98404] flex items-center justify-center text-white font-black text-sm">
                    {formData.requested_for?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#002060]">{formData.requested_for}</p>
                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Requested For</p>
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
              <Activity size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#002060]">Fulfillment Intelligence</h3>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Linked Automation Workflow</p>
            </div>
          </div>
          
          <div className="space-y-10">
            {[
              { label: 'Request Submitted', desc: 'Triggered on new service request entry', status: 'Completed' },
              { label: 'Manager Approval', desc: 'Auto-route to direct manager for authorization', status: 'Completed' },
              { label: 'Inventory Check', desc: 'Verify stock availability in local warehouse', status: 'In Progress' },
              { label: 'Provisioning', desc: 'Automated software deployment or hardware prep', status: 'Pending' },
              { label: 'Delivery Logistics', desc: 'Initiate shipping or desk-side delivery task', status: 'Pending' }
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
