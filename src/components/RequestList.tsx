import React from 'react';
import { motion } from 'motion/react';
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  Filter, 
  ChevronRight,
  Clock,
  User,
  AlertCircle
} from 'lucide-react';
import { ServiceRequest } from '../types';

interface RequestListProps {
  requests: ServiceRequest[];
  onSelectRequest: (request: ServiceRequest) => void;
  onCreateRequest: () => void;
}

export const RequestList: React.FC<RequestListProps> = ({ requests, onSelectRequest, onCreateRequest }) => {
  const [search, setSearch] = React.useState('');

  const filteredRequests = requests.filter(req => 
    req.number.toLowerCase().includes(search.toLowerCase()) || 
    req.short_description.toLowerCase().includes(search.toLowerCase()) ||
    req.requested_for.toLowerCase().includes(search.toLowerCase())
  );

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
          <div className="relative group w-64 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search requests..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-12"
            />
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

      <div className="sandeza-card overflow-hidden border-none shadow-strong bg-white/80 backdrop-blur-xl">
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
