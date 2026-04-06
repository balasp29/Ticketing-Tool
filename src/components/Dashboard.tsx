import React, { useState } from 'react';
import { 
  AlertCircle, 
  CheckCircle2, 
  Clock, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Plus,
  Search,
  FileText,
  Activity,
  Shield,
  Globe,
  Users,
  Settings2,
  GripVertical,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Incident } from '../types';

interface DashboardProps {
  incidents: Incident[];
  onAction?: (action: string) => void;
}

interface Widget {
  id: string;
  label: string;
  visible: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ incidents, onAction }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [widgets, setWidgets] = useState<Widget[]>(() => {
    const saved = localStorage.getItem('sandeza_dashboard_widgets');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse dashboard widgets', e);
      }
    }
    return [
      { id: 'stats', label: 'Key Statistics', visible: true },
      { id: 'shortcuts', label: 'Command Shortcuts', visible: true },
      { id: 'feed', label: 'Intelligence Feed', visible: true },
      { id: 'integrity', label: 'Node Integrity', visible: true },
      { id: 'velocity', label: 'Workflow Velocity', visible: true },
    ];
  });

  React.useEffect(() => {
    localStorage.setItem('sandeza_dashboard_widgets', JSON.stringify(widgets));
  }, [widgets]);

  const stats = [
    { label: 'Total Incidents', value: incidents.length, icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+12.5%', up: true },
    { label: 'Resolved', value: incidents.filter(i => i.status === 'Resolved').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '+5.2%', up: true },
    { label: 'In Progress', value: incidents.filter(i => i.status === 'In Progress').length, icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50', trend: '-2.1%', up: false },
    { label: 'Critical', value: incidents.filter(i => i.priority === 'Critical').length, icon: TrendingUp, color: 'text-rose-600', bg: 'bg-rose-50', trend: '+0.8%', up: true },
  ];

  const quickActions = [
    { label: 'New Incident', icon: Plus, color: 'bg-[#002060]', desc: 'Report disruption' },
    { label: 'Search CMDB', icon: Search, color: 'bg-[#e98404]', desc: 'Find assets' },
    { label: 'Run Report', icon: FileText, color: 'bg-slate-700', desc: 'Analytics' },
    { label: 'System Health', icon: Activity, color: 'bg-emerald-600', desc: 'Live status' },
  ];

  const toggleWidget = (id: string) => {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, visible: !w.visible } : w));
  };

  const moveWidget = (id: string, direction: 'up' | 'down') => {
    const index = widgets.findIndex(w => w.id === id);
    if (direction === 'up' && index > 0) {
      const newWidgets = [...widgets];
      [newWidgets[index - 1], newWidgets[index]] = [newWidgets[index], newWidgets[index - 1]];
      setWidgets(newWidgets);
    } else if (direction === 'down' && index < widgets.length - 1) {
      const newWidgets = [...widgets];
      [newWidgets[index + 1], newWidgets[index]] = [newWidgets[index], newWidgets[index + 1]];
      setWidgets(newWidgets);
    }
  };

  const isVisible = (id: string) => widgets.find(w => w.id === id)?.visible;

  return (
    <div className="space-y-12 pb-20 max-w-7xl mx-auto">
      {/* Premium Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1"
          >
            <Zap size={14} className="fill-[#e98404]" />
            Sandeza Command Center v4.0
          </motion.div>
          <h1 className="text-6xl font-black text-[#002060] tracking-tighter leading-none">Platform Overview</h1>
          <p className="text-slate-400 font-bold text-lg max-w-xl">
            Welcome back, <span className="text-[#002060]">Admin</span>. System diagnostics indicate <span className="text-emerald-500">optimal performance</span> across all nodes.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`flex items-center gap-3 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${
              isEditing 
                ? 'bg-[#002060] text-white border-[#002060] shadow-lg' 
                : 'bg-white text-slate-500 border-slate-100 hover:border-[#002060] hover:text-[#002060] shadow-soft'
            }`}
          >
            <Settings2 size={16} className={isEditing ? 'animate-spin-slow' : ''} />
            {isEditing ? 'Save Layout' : 'Customize Dashboard'}
          </button>

          <div className="flex items-center gap-4 bg-white p-3 rounded-3xl shadow-strong border border-slate-100/50 backdrop-blur-sm relative group overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex items-center gap-3 px-6 py-2 border-r border-slate-100 relative z-10">
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping absolute inset-0" />
                <div className="w-3 h-3 rounded-full bg-emerald-500 relative z-10 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              </div>
              <span className="text-xs font-black text-[#002060] uppercase tracking-widest">System Online</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-2 relative z-10">
              <Globe size={18} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Region: US-East-1</span>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white p-6 rounded-[2.5rem] border border-blue-100 shadow-2xl flex flex-wrap gap-4 items-center"
          >
            <span className="text-[10px] font-black text-[#002060] uppercase tracking-[0.2em] mr-4">Manage Widgets:</span>
            {widgets.map(w => (
              <div key={w.id} className="flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-xl border border-slate-100">
                <button onClick={() => toggleWidget(w.id)} className="text-slate-400 hover:text-[#002060] transition-colors">
                  {w.visible ? <Eye size={14} /> : <EyeOff size={14} className="text-rose-400" />}
                </button>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${w.visible ? 'text-[#002060]' : 'text-slate-300 line-through'}`}>{w.label}</span>
                <div className="flex items-center gap-1 ml-2 border-l border-slate-200 pl-2">
                  <button onClick={() => moveWidget(w.id, 'up')} className="text-slate-300 hover:text-[#e98404] transition-colors">
                    <ArrowUpRight size={12} className="-rotate-45" />
                  </button>
                  <button onClick={() => moveWidget(w.id, 'down')} className="text-slate-300 hover:text-[#e98404] transition-colors">
                    <ArrowDownRight size={12} className="-rotate-45" />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Stats Bar */}
      <div className="flex items-center gap-6 overflow-x-auto pb-4 no-scrollbar">
        {[
          { label: 'Active Users', val: '1,248', icon: Users, color: 'text-blue-500' },
          { label: 'Global Latency', val: '12ms', icon: Globe, color: 'text-emerald-500' },
          { label: 'Security Score', val: '98%', icon: Shield, color: 'text-indigo-500' },
          { label: 'API Requests', val: '45.2k', icon: Zap, color: 'text-orange-500' },
        ].map((qstat) => (
          <div key={qstat.label} className="flex items-center gap-3 px-6 py-3 bg-white rounded-2xl shadow-soft border border-slate-100/50 shrink-0">
            <qstat.icon size={14} className={qstat.color} />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{qstat.label}</span>
            <span className="text-xs font-black text-[#002060]">{qstat.val}</span>
          </div>
        ))}
      </div>

      <div className="space-y-12">
        {widgets.map(widget => {
          if (!widget.visible) return null;

          switch (widget.id) {
            case 'stats':
              return (
                <div key="stats" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {stats.map((stat, idx) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="sandeza-card p-8 relative overflow-hidden group border-none shadow-strong hover:shadow-hover transition-all bg-white/80 backdrop-blur-xl"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-12 -mt-12 transition-all group-hover:bg-slate-100 group-hover:scale-110" />
                      <div className="relative z-10">
                        <div className="flex justify-between items-start">
                          <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} shadow-sm group-hover:scale-110 group-hover:rotate-3 transition-all`}>
                            <stat.icon size={24} />
                          </div>
                          <div className={`flex items-center gap-1 text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-tighter ${stat.up ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'} shadow-sm`}>
                            {stat.trend}
                            {stat.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                          </div>
                        </div>
                        <div className="mt-8">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">{stat.label}</p>
                          <div className="flex items-baseline gap-2">
                            <p className="text-6xl font-black text-[#002060] mt-2 tracking-tighter">{stat.value}</p>
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              );
            
            case 'shortcuts':
              return (
                <div key="shortcuts" className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl relative overflow-hidden">
                  <div className="absolute -top-24 -left-24 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50" />
                  <div className="flex items-center justify-between mb-10 relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#002060] flex items-center justify-center text-white shadow-lg">
                        <Zap size={20} />
                      </div>
                      <h3 className="text-xl font-black text-[#002060] uppercase tracking-widest">Command Shortcuts</h3>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
                    {quickActions.map((action) => (
                      <motion.button
                        key={action.label}
                        whileHover={{ scale: 1.05, y: -8 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onAction?.(action.label)}
                        className="flex flex-col items-center gap-5 p-8 rounded-[2.5rem] bg-slate-50/50 hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-soft transition-all group"
                      >
                        <div className={`p-6 rounded-2xl ${action.color} text-white shadow-xl group-hover:shadow-2xl group-hover:rotate-6 transition-all`}>
                          <action.icon size={32} />
                        </div>
                        <div className="text-center">
                          <span className="text-sm font-black text-[#002060] block mb-1">{action.label}</span>
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter leading-tight block">{action.desc}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              );

            case 'feed':
              return (
                <div key="feed" className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#e98404] flex items-center justify-center text-white shadow-lg">
                        <Activity size={20} />
                      </div>
                      <h3 className="text-xl font-black text-[#002060] uppercase tracking-widest">Live Intelligence Feed</h3>
                    </div>
                  </div>
                  <div className="space-y-4">
                    {incidents.slice(0, 4).map((incident, idx) => (
                      <motion.div 
                        key={incident.id} 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center gap-8 p-6 rounded-[2rem] hover:bg-white transition-all border border-transparent hover:border-slate-100 group hover:shadow-soft"
                      >
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 group-hover:-rotate-3 transition-all ${
                          incident.priority === 'Critical' ? 'bg-rose-100 text-rose-600 shadow-rose-100' : 
                          incident.priority === 'High' ? 'bg-orange-100 text-orange-600 shadow-orange-100' : 'bg-blue-100 text-blue-600 shadow-blue-100'
                        }`}>
                          <Shield size={28} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-4 mb-2">
                            <span className="text-sm font-black text-[#002060] tracking-wider">{incident.number}</span>
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full bg-slate-100 text-slate-400 group-hover:bg-[#002060] group-hover:text-white transition-colors">
                              {incident.category}
                            </span>
                          </div>
                          <p className="text-lg font-bold text-slate-500 truncate group-hover:text-[#002060] transition-colors">
                            {incident.short_description}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="flex items-center justify-end gap-3 mb-3">
                            <div className={`w-2 h-2 rounded-full animate-pulse ${
                              incident.status === 'New' ? 'bg-blue-500' :
                              incident.status === 'In Progress' ? 'bg-orange-500' :
                              'bg-emerald-500'
                            }`} />
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                              incident.status === 'New' ? 'bg-blue-50 border-blue-100 text-blue-700' :
                              incident.status === 'In Progress' ? 'bg-orange-50 border-orange-100 text-orange-700' :
                              'bg-emerald-50 border-emerald-100 text-emerald-700'
                            }`}>
                              {incident.status}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );

            case 'integrity':
              return (
                <div key="integrity" className="sandeza-card p-10 bg-[#002060] text-white border-none shadow-strong relative overflow-hidden group">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-bl-full -mr-24 -mt-24 transition-transform group-hover:scale-110" />
                  <h3 className="text-xl font-black mb-10 flex items-center gap-3 relative z-10 uppercase tracking-widest">
                    <Activity size={22} className="text-[#e98404] animate-pulse" />
                    Node Integrity Pulse
                  </h3>
                  <div className="h-24 flex items-end gap-1 mb-10 relative z-10 px-2">
                    {[40, 70, 45, 90, 65, 80, 40, 55, 95, 70, 50, 85, 60, 75, 40, 90, 50, 65, 80, 40].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ 
                          repeat: Infinity, 
                          repeatType: "reverse", 
                          duration: 0.8 + Math.random(),
                          delay: i * 0.05
                        }}
                        className={`flex-1 rounded-t-sm ${h > 80 ? 'bg-[#e98404]' : 'bg-blue-400/40'}`}
                      />
                    ))}
                  </div>
                  <div className="space-y-8 relative z-10">
                    {[
                      { name: 'Core API Cluster', status: 'Operational', val: 100 },
                      { name: 'Database Mesh', status: 'Operational', val: 99.9 },
                      { name: 'Storage Fabric', status: 'Degraded', val: 94.2 },
                      { name: 'Auth Gateway', status: 'Operational', val: 100 },
                    ].map((service) => (
                      <div key={service.name} className="space-y-3">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                          <span className="text-blue-200">{service.name}</span>
                          <span className={service.val < 95 ? 'text-orange-400' : 'text-emerald-400'}>
                            {service.val}%
                          </span>
                        </div>
                        <div className="h-2.5 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/5">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${service.val}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className={`h-full rounded-full ${service.val < 95 ? 'bg-orange-400' : 'bg-emerald-400'}`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );

            case 'velocity':
              return (
                <div key="velocity" className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
                  <div className="flex items-center gap-3 mb-10">
                    <div className="w-10 h-10 rounded-xl bg-slate-700 flex items-center justify-center text-white shadow-lg">
                      <TrendingUp size={20} />
                    </div>
                    <h3 className="text-xl font-black text-[#002060] uppercase tracking-widest">Workflow Velocity</h3>
                  </div>
                  <div className="space-y-8">
                    {[
                      { label: 'Incident SLA', val: 85, color: 'sandeza-gradient-orange' },
                      { label: 'Change Approval', val: 70, color: 'bg-blue-600' },
                      { label: 'HR Onboarding', val: 55, color: 'bg-slate-700' }
                    ].map((wf) => (
                      <div key={wf.label} className="space-y-4">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                          <span className="text-slate-400">{wf.label}</span>
                          <span className="text-[#002060]">{wf.val}%</span>
                        </div>
                        <div className="h-4 bg-slate-50 rounded-full overflow-hidden p-1 border border-slate-100 shadow-inner">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${wf.val}%` }}
                            transition={{ duration: 2, ease: "easeOut" }}
                            className={`h-full ${wf.color} rounded-full relative overflow-hidden`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};
