import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Save, 
  Database, 
  Server, 
  Cpu, 
  HardDrive, 
  Activity,
  MapPin,
  Calendar,
  DollarSign,
  Tag,
  Monitor,
  CheckCircle2,
  Loader2,
  ChevronDown,
  User
} from 'lucide-react';
import { CI } from '../types';
import { ASSIGNMENT_GROUPS } from '../constants';

interface CIFormProps {
  ci?: CI;
  onBack: () => void;
  onSave: (ci: Partial<CI>) => void;
}

import { motion } from 'framer-motion';

export const CIForm: React.FC<CIFormProps> = ({ ci, onBack, onSave }) => {
  const [formData, setFormData] = useState<Partial<CI>>(
    ci || {
      name: '',
      class: 'Linux Server',
      status: 'Installed',
      manufacturer: '',
      model: '',
    }
  );

  const [activeFormTab, setActiveFormTab] = useState<'details' | 'automation'>('details');

  const isNew = !ci;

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
              <Database size={14} className="fill-[#e98404]" />
              Configuration Intelligence Engine
            </motion.div>
            <h1 className="text-4xl font-black text-[#002060] tracking-tight">
              {isNew ? 'New Asset Registration' : ci.name}
            </h1>
            <p className="text-slate-400 font-bold text-sm">
              {isNew ? 'Register a new technical asset in the CMDB' : `Asset Class: ${ci.class} | Synchronized`}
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
            {isNew ? 'Initialize Asset' : 'Commit Changes'}
          </motion.button>
        </div>
      </div>

      {activeFormTab === 'details' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* General Information */}
          <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
            <h3 className="text-lg font-black text-[#002060] mb-10 flex items-center gap-3 uppercase tracking-widest">
              <Database size={22} className="text-[#e98404]" />
              Core Identity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Asset Identifier</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-premium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Asset Classification</label>
                <select 
                  value={formData.class}
                  onChange={(e) => setFormData({ ...formData, class: e.target.value })}
                  className="input-premium appearance-none"
                >
                  <option>Linux Server</option>
                  <option>Windows Server</option>
                  <option>Database Server</option>
                  <option>Network Switch</option>
                  <option>Firewall</option>
                  <option>MacBook Pro</option>
                  <option>UPS</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Manufacturer</label>
                <input 
                  type="text" 
                  value={formData.manufacturer}
                  onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
                  className="input-premium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Model Specification</label>
                <input 
                  type="text" 
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                  className="input-premium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Serial Number</label>
                <input 
                  type="text" 
                  value={formData.serial_number}
                  onChange={(e) => setFormData({ ...formData, serial_number: e.target.value })}
                  className="input-premium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Network IP Address</label>
                <input 
                  type="text" 
                  value={formData.ip_address}
                  onChange={(e) => setFormData({ ...formData, ip_address: e.target.value })}
                  className="input-premium"
                />
              </div>
            </div>
          </div>

          {/* Technical Specifications */}
          <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
            <h3 className="text-lg font-black text-[#002060] mb-10 flex items-center gap-3 uppercase tracking-widest">
              <Server size={22} className="text-[#e98404]" />
              Technical Blueprint
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <Cpu size={14} className="text-[#e98404]" />
                  CPU Architecture
                </label>
                <input 
                  type="number" 
                  value={formData.cpu_count}
                  onChange={(e) => setFormData({ ...formData, cpu_count: parseInt(e.target.value) })}
                  className="input-premium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <Activity size={14} className="text-[#e98404]" />
                  Memory (GB)
                </label>
                <input 
                  type="number" 
                  value={formData.ram_gb}
                  onChange={(e) => setFormData({ ...formData, ram_gb: parseInt(e.target.value) })}
                  className="input-premium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <HardDrive size={14} className="text-[#e98404]" />
                  Storage (GB)
                </label>
                <input 
                  type="number" 
                  value={formData.disk_gb}
                  onChange={(e) => setFormData({ ...formData, disk_gb: parseInt(e.target.value) })}
                  className="input-premium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <Monitor size={14} className="text-[#e98404]" />
                  OS Environment
                </label>
                <input 
                  type="text" 
                  value={formData.os}
                  onChange={(e) => setFormData({ ...formData, os: e.target.value })}
                  className="input-premium"
                />
              </div>
              <div className="space-y-3 md:col-span-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">OS Version Release</label>
                <input 
                  type="text" 
                  value={formData.os_version}
                  onChange={(e) => setFormData({ ...formData, os_version: e.target.value })}
                  className="input-premium"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-10">
          {/* Status & Lifecycle */}
          <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
            <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest flex items-center gap-3">
              <Tag size={20} className="text-[#e98404]" />
              Lifecycle
            </h3>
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
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Operational Status</label>
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                  className="input-premium appearance-none"
                >
                  <option>Installed</option>
                  <option>Maintenance</option>
                  <option>In Stock</option>
                  <option>Retired</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <MapPin size={12} />
                  Physical Deployment
                </label>
                <input 
                  type="text" 
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="input-premium"
                />
              </div>
            </div>
          </div>

          {/* Financial Information */}
          <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
            <h3 className="text-lg font-black text-[#002060] mb-8 uppercase tracking-widest flex items-center gap-3">
              <DollarSign size={20} className="text-[#e98404]" />
              Financials
            </h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Asset Valuation</label>
                <div className="relative group">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-black">$</span>
                  <input 
                    type="number" 
                    value={formData.cost}
                    onChange={(e) => setFormData({ ...formData, cost: parseFloat(e.target.value) })}
                    className="input-premium pl-12"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <Calendar size={12} />
                  Acquisition Date
                </label>
                <input 
                  type="date" 
                  value={formData.purchase_date}
                  onChange={(e) => setFormData({ ...formData, purchase_date: e.target.value })}
                  className="input-premium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 ml-1">
                  <Calendar size={12} />
                  Warranty Expiration
                </label>
                <input 
                  type="date" 
                  value={formData.warranty_expiration}
                  onChange={(e) => setFormData({ ...formData, warranty_expiration: e.target.value })}
                  className="input-premium"
                />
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
              <h3 className="text-2xl font-black text-[#002060]">Asset Discovery & Compliance</h3>
              <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Linked Automation Workflow</p>
            </div>
          </div>
          
          <div className="space-y-10">
            {[
              { label: 'Discovery Triggered', desc: 'Scan initiated via network segment sweep', status: 'Completed' },
              { label: 'Fingerprinting', desc: 'Identify OS, manufacturer, and model specs', status: 'Completed' },
              { label: 'CMDB Reconciliation', desc: 'Match discovered data with existing records', status: 'In Progress' },
              { label: 'Compliance Audit', desc: 'Verify asset against security baseline policies', status: 'Pending' },
              { label: 'Relationship Mapping', desc: 'Auto-detect dependencies and service links', status: 'Pending' }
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
