import React, { useState } from 'react';
import { Search, Filter, Plus, Download, ChevronLeft, ChevronRight, Box, LayoutGrid, List as ListIcon, Columns, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Column<T> {
  header: string;
  accessor: keyof T;
  render?: (value: any, item: T) => React.ReactNode;
}

interface ModuleViewProps<T> {
  title: string;
  description: string;
  data: T[];
  columns: Column<T>[];
  onAdd?: () => void;
  onRowClick?: (item: T) => void;
}

type ViewType = 'list' | 'grid' | 'board';

export function ModuleView<T extends { id: string }>({ 
  title, 
  description, 
  data, 
  columns, 
  onAdd,
  onRowClick 
}: ModuleViewProps<T>) {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewType, setViewType] = useState<ViewType>('list');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({});

  const filteredData = data.filter(item => {
    const matchesSearch = Object.values(item as any).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    );

    const matchesFilters = Object.entries(activeFilters).every(([key, value]) => {
      if (value === 'All') return true;
      return String((item as any)[key]) === value;
    });

    return matchesSearch && matchesFilters;
  });

  const filterableColumns = columns.filter(col => 
    ['priority', 'status', 'category', 'state', 'urgency', 'impact', 'likelihood', 'risk_level'].includes(String(col.accessor).toLowerCase())
  );

  const renderListView = () => (
    <div className="overflow-x-auto relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e98404] via-[#002060] to-[#e98404] opacity-20" />
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] relative">
            {columns.map((col, idx) => (
              <th key={idx} className="px-10 py-8 border-b border-slate-100 relative">
                <div className="flex items-center gap-2">
                  {col.header}
                  <div className="w-1 h-1 rounded-full bg-slate-200" />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          <AnimatePresence mode="popLayout">
            {filteredData.map((item, rowIdx) => (
              <motion.tr 
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: rowIdx * 0.03 }}
                className="hover:bg-white transition-all cursor-pointer group relative hover:shadow-[0_20px_50px_rgba(0,32,96,0.08)] z-0 hover:z-10"
                onClick={() => onRowClick?.(item)}
              >
                {columns.map((col, idx) => (
                  <td key={idx} className="px-10 py-8 text-sm font-bold text-slate-500 group-hover:text-[#002060] transition-all group-hover:translate-x-1">
                    {col.render ? col.render(item[col.accessor], item) : String(item[col.accessor])}
                  </td>
                ))}
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );

  const renderGridView = () => (
    <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredData.map((item, idx) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.05 }}
          onClick={() => onRowClick?.(item)}
          className="bg-white p-6 rounded-3xl border border-slate-100 shadow-soft hover:shadow-hover transition-all cursor-pointer group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-[#002060] group-hover:bg-[#002060] group-hover:text-white transition-all">
              <Box size={20} />
            </div>
            <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{String((item as any).number || item.id)}</span>
          </div>
          <div className="space-y-4">
            {columns.slice(0, 3).map((col, cidx) => (
              <div key={cidx}>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{col.header}</p>
                <div className="text-sm font-bold text-[#002060]">
                  {col.render ? col.render(item[col.accessor], item) : String(item[col.accessor])}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );

  const renderBoardView = () => {
    // Group by status if available, otherwise just show one column
    const statusField = columns.find(c => 
      ['status', 'state', 'stage', 'phase', 'category'].includes(c.header.toLowerCase())
    )?.accessor;
    const statuses = statusField ? Array.from(new Set(data.map(item => String(item[statusField])))) : ['All Records'];
    
    return (
      <div className="p-8 flex gap-8 overflow-x-auto no-scrollbar min-h-[600px]">
        {statuses.map(status => (
          <div key={status} className="w-80 shrink-0 flex flex-col gap-4">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-50 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-black text-[#002060] uppercase tracking-widest">{status}</span>
              <span className="text-[10px] font-black text-slate-400 bg-white px-2 py-0.5 rounded-full shadow-sm">
                {filteredData.filter(item => !statusField || String(item[statusField]) === status).length}
              </span>
            </div>
            <div className="flex-1 space-y-4">
              {filteredData
                .filter(item => !statusField || String(item[statusField]) === status)
                .map(item => (
                  <motion.div
                    key={item.id}
                    layout
                    onClick={() => onRowClick?.(item)}
                    className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-soft transition-all cursor-pointer group"
                  >
                    <p className="text-[9px] font-black text-[#e98404] uppercase tracking-widest mb-2">
                      {String((item as any).number || item.id)}
                    </p>
                    <p className="text-xs font-bold text-[#002060] mb-4 leading-relaxed">
                      {String((item as any).short_description || (item as any).name || 'No Description')}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                      <div className="flex -space-x-2">
                        {[1, 2].map(i => (
                          <div key={i} className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[8px] font-bold text-slate-400">
                            U{i}
                          </div>
                        ))}
                      </div>
                      <span className="text-[9px] font-bold text-slate-300">2m ago</span>
                    </div>
                  </motion.div>
                ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-10 pb-20 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1"
          >
            <Box size={14} className="fill-[#e98404]" />
            Enterprise Module Console
          </motion.div>
          <h1 className="text-5xl font-black text-[#002060] tracking-tight leading-none">{title}</h1>
          <p className="text-slate-400 font-bold text-lg max-w-xl">{description}</p>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-4 text-slate-400 hover:text-[#002060] hover:bg-white rounded-2xl transition-all shadow-soft border border-transparent hover:border-slate-100">
            <Download size={22} />
          </button>
          {onAdd && (
            <motion.button 
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={onAdd}
              className="btn-secondary shadow-strong px-8 py-4 text-sm font-black uppercase tracking-widest flex items-center gap-3"
            >
              <Plus size={20} strokeWidth={3} />
              New Record
            </motion.button>
          )}
        </div>
      </div>

      <div className="sandeza-card overflow-hidden border-none shadow-strong bg-white/80 backdrop-blur-xl group/table">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center gap-8 bg-white/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#002060]/5 to-transparent opacity-0 group-focus-within/table:opacity-100 transition-opacity" />
          <div className="relative flex-1 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
            <input 
              type="text"
              placeholder={`Search across ${title.toLowerCase()}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-8 py-4.5 bg-slate-50/50 border border-transparent rounded-3xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300 shadow-inner"
            />
          </div>
          <div className="flex items-center gap-4 relative z-10">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className={`flex items-center gap-3 px-8 py-4.5 border rounded-3xl text-[10px] font-black uppercase tracking-widest transition-all shadow-soft group/btn ${
                isFilterOpen ? 'bg-[#002060] text-white border-[#002060]' : 'bg-white border-slate-100 text-slate-500 hover:bg-slate-50 hover:border-slate-200'
              }`}
            >
              <Filter size={18} className={isFilterOpen ? '' : 'group-hover/btn:rotate-180 transition-transform'} />
              Advanced Filters
            </button>
            <div className="h-10 w-px bg-slate-100 mx-2" />
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl">
              {[
                { id: 'list', icon: ListIcon },
                { id: 'grid', icon: LayoutGrid },
                { id: 'board', icon: Columns }
              ].map(type => (
                <button 
                  key={type.id}
                  onClick={() => setViewType(type.id as ViewType)}
                  className={`p-2.5 rounded-xl transition-all ${viewType === type.id ? 'bg-white shadow-sm text-[#002060]' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  <type.icon size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isFilterOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-b border-slate-100 bg-slate-50/30"
            >
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filterableColumns.map(col => {
                  const options = ['All', ...Array.from(new Set(data.map(item => String(item[col.accessor]))))];
                  return (
                    <div key={String(col.accessor)} className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{col.header}</label>
                      <div className="flex flex-wrap gap-2">
                        {options.map(opt => (
                          <button
                            key={opt}
                            onClick={() => setActiveFilters(prev => ({ ...prev, [String(col.accessor)]: opt }))}
                            className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                              (activeFilters[String(col.accessor)] || 'All') === opt ? 'bg-[#002060] text-white' : 'bg-white text-slate-400 hover:bg-slate-100'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <div className="flex items-end justify-end lg:col-start-3">
                  <button 
                    onClick={() => {
                      setActiveFilters({});
                      setSearchTerm('');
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

        {viewType === 'list' && renderListView()}
        {viewType === 'grid' && renderGridView()}
        {viewType === 'board' && renderBoardView()}

        <div className="p-8 border-t border-slate-100 flex items-center justify-between bg-white/50">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em]">
            Displaying <span className="text-[#002060]">{filteredData.length}</span> of <span className="text-[#002060]">{data.length}</span> records
          </p>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-3 px-6 py-3 border border-slate-100 rounded-2xl text-[10px] font-black text-slate-300 uppercase tracking-widest hover:bg-slate-50 disabled:opacity-30 transition-all" disabled>
              <ChevronLeft size={18} />
              Prev
            </button>
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 flex items-center justify-center rounded-2xl bg-[#002060] text-white text-[10px] font-black shadow-strong">1</span>
              <span className="w-10 h-10 flex items-center justify-center rounded-2xl hover:bg-slate-100 text-slate-400 text-[10px] font-black transition-colors cursor-pointer">2</span>
              <span className="w-10 h-10 flex items-center justify-center rounded-2xl hover:bg-slate-100 text-slate-400 text-[10px] font-black transition-colors cursor-pointer">3</span>
            </div>
            <button className="flex items-center gap-3 px-6 py-3 border border-slate-100 rounded-2xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:bg-slate-50 disabled:opacity-30 transition-all">
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
