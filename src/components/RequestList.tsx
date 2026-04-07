import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  Filter, 
  ChevronRight,
  Clock,
  User,
  AlertCircle,
  Columns,
  List as ListIcon,
  X
} from 'lucide-react';
import { ServiceRequest } from '../types';

interface RequestListProps {
  requests: ServiceRequest[];
  onSelectRequest: (request: ServiceRequest) => void;
  onCreateRequest: () => void;
}

export const RequestList: React.FC<RequestListProps> = ({ requests, onSelectRequest, onCreateRequest }) => {
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'board'>('list');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterPriority, setFilterPriority] = useState<string>('All');
  const [filterState, setFilterState] = useState<string>('All');

  const filteredRequests = requests.filter(req => {
    const matchesSearch = req.number.toLowerCase().includes(search.toLowerCase()) || 
      req.short_description.toLowerCase().includes(search.toLowerCase()) ||
      req.requested_for.toLowerCase().includes(search.toLowerCase());
    
    const matchesPriority = filterPriority === 'All' || req.priority === filterPriority;
    const matchesState = filterState === 'All' || req.state === filterState;

    return matchesSearch && matchesPriority && matchesState;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Draft': return 'bg-slate-100 text-slate-600';
      case 'Submitted': return 'bg-blue-50 text-blue-600';
      case 'Approval': return 'bg-purple-50 text-purple-600';
      case 'Fulfillment': return 'bg-orange-50 text-orange-600';
      case 'Closed': return 'bg-emerald-50 text-emerald-600';
      default: return 'bg-slate-100 text-slate-600';
    }
  };

  return (
    <div className="space-y-10 pb-20 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-1">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1"
          >
            <ShoppingCart size={14} className="fill-[#e98404]" />
            Enterprise Fulfillment Center
          </motion.div>
          <h1 className="text-4xl font-black text-[#002060] tracking-tight">
            Service Requests
          </h1>
          <p className="text-slate-400 font-bold text-sm">
            Manage and track your enterprise service requests
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group flex-1 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search requests..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-12"
            />
          </div>
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`p-4 border rounded-2xl transition-all shadow-soft group/btn ${
              isFilterOpen ? 'bg-[#002060] text-white border-[#002060]' : 'bg-white border-slate-100 text-slate-400 hover:text-[#002060]'
            }`}
          >
            <Filter size={20} />
          </button>
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl">
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'list' ? 'bg-white shadow-sm text-[#002060]' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <ListIcon size={16} />
            </button>
            <button 
              onClick={() => setViewMode('board')}
              className={`p-2.5 rounded-xl transition-all ${viewMode === 'board' ? 'bg-white shadow-sm text-[#002060]' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Columns size={16} />
            </button>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={onCreateRequest}
            className="btn-primary shadow-strong px-8 py-4"
          >
            <Plus size={20} strokeWidth={3} />
            New Request
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isFilterOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="sandeza-card overflow-hidden border-none shadow-strong bg-white/80 backdrop-blur-xl"
          >
            <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Priority</label>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Critical', 'High', 'Medium', 'Low'].map(p => (
                    <button
                      key={p}
                      onClick={() => setFilterPriority(p)}
                      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        filterPriority === p ? 'bg-[#002060] text-white' : 'bg-white text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Lifecycle State</label>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Draft', 'Submitted', 'Approval', 'Fulfillment', 'Closed'].map(s => (
                    <button
                      key={s}
                      onClick={() => setFilterState(s)}
                      className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                        filterState === s ? 'bg-[#002060] text-white' : 'bg-white text-slate-400 hover:bg-slate-100'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex items-end justify-end">
                <button 
                  onClick={() => {
                    setFilterPriority('All');
                    setFilterState('All');
                    setSearch('');
                  }}
                  className="text-[10px] font-black text-rose-500 uppercase tracking-widest hover:underline flex items-center gap-2"
                >
                  <X size={14} />
                  Reset Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="sandeza-card overflow-hidden border-none shadow-strong bg-white/80 backdrop-blur-xl">
        {viewMode === 'list' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-50 bg-slate-50/30">
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Identifier</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Summary</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Requested For</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Priority</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Lifecycle</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredRequests.map((req, idx) => (
                <motion.tr 
                  key={req.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => onSelectRequest(req)}
                  className="group hover:bg-slate-50/50 transition-all cursor-pointer"
                >
                  <td className="px-8 py-6">
                    <span className="text-sm font-black text-[#002060] tracking-wider group-hover:text-[#e98404] transition-colors">
                      {req.number}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-[#002060] line-clamp-1">{req.short_description}</p>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Clock size={12} />
                        <span className="text-[9px] font-black uppercase tracking-widest">
                          {new Date(req.sys_created_on).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-[#002060] font-black text-xs">
                        {req.requested_for.charAt(0)}
                      </div>
                      <span className="text-xs font-bold text-slate-600">{req.requested_for}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${
                        req.priority === 'Critical' ? 'bg-rose-500 animate-pulse' :
                        req.priority === 'High' ? 'bg-orange-500' :
                        req.priority === 'Medium' ? 'bg-blue-500' : 'bg-slate-300'
                      }`} />
                      <span className="text-[10px] font-black text-[#002060] uppercase tracking-widest">{req.priority}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${getStatusColor(req.state)}`}>
                      {req.state}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-slate-50 text-slate-400 group-hover:bg-[#002060] group-hover:text-white transition-all shadow-soft">
                      <ChevronRight size={18} />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        ) : (
          <div className="p-10 flex gap-8 overflow-x-auto no-scrollbar min-h-[600px] bg-slate-50/30">
            {['Draft', 'Submitted', 'Approval', 'Fulfillment', 'Closed'].map(status => (
              <div key={status} className="w-80 shrink-0 flex flex-col gap-6">
                <div className="flex items-center justify-between px-6 py-4 bg-white rounded-[2rem] border border-slate-100 shadow-soft">
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${
                      status === 'Draft' ? 'bg-slate-400' :
                      status === 'Submitted' ? 'bg-blue-500' :
                      status === 'Approval' ? 'bg-purple-500' :
                      status === 'Fulfillment' ? 'bg-orange-500' :
                      'bg-emerald-500'
                    }`} />
                    <span className="text-[10px] font-black text-[#002060] uppercase tracking-widest">{status}</span>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-3 py-1 rounded-full">
                    {filteredRequests.filter(r => r.state === status).length}
                  </span>
                </div>
                <div className="flex-1 space-y-4">
                  <AnimatePresence mode="popLayout">
                    {filteredRequests
                      .filter(r => r.state === status)
                      .map((req, idx) => (
                        <motion.div
                          key={req.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ delay: idx * 0.05 }}
                          onClick={() => onSelectRequest(req)}
                          className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-hover transition-all cursor-pointer group relative overflow-hidden"
                        >
                          <div className="absolute top-0 left-0 w-1 h-full bg-slate-100 group-hover:bg-[#e98404] transition-colors" />
                          <div className="flex justify-between items-start mb-4">
                            <span className="text-[10px] font-black text-[#e98404] uppercase tracking-widest">{req.number}</span>
                            <div className={`w-1.5 h-1.5 rounded-full ${
                              req.priority === 'Critical' ? 'bg-rose-500' :
                              req.priority === 'High' ? 'bg-orange-500' :
                              req.priority === 'Medium' ? 'bg-blue-500' : 'bg-slate-300'
                            }`} />
                          </div>
                          <h4 className="text-sm font-black text-[#002060] mb-4 leading-relaxed group-hover:text-[#e98404] transition-colors">
                            {req.short_description}
                          </h4>
                          <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-lg bg-slate-50 flex items-center justify-center text-[8px] font-black text-slate-400">
                                {req.requested_for.charAt(0)}
                              </div>
                              <span className="text-[10px] font-bold text-slate-400">{req.requested_for}</span>
                            </div>
                            <div className="flex items-center gap-1 text-slate-300">
                              <Clock size={12} />
                              <span className="text-[9px] font-bold uppercase">1h</span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                  </AnimatePresence>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {filteredRequests.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-300 mx-auto mb-6 border-2 border-dashed border-slate-200">
              <ShoppingCart size={32} />
            </div>
            <h3 className="text-xl font-black text-[#002060]">No requests found</h3>
            <p className="text-slate-400 font-bold">Try adjusting your search or create a new request</p>
          </div>
        )}
      </div>
    </div>
  );
};
