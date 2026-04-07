import React from 'react';
import { motion } from 'motion/react';
import { 
  Laptop, 
  FileText, 
  Shield, 
  Monitor, 
  Search, 
  ShoppingCart,
  Clock,
  DollarSign,
  ChevronRight,
  Plus
} from 'lucide-react';
import { CatalogItem } from '../types';
import { INITIAL_CATALOG_ITEMS } from '../constants';

interface ServiceCatalogProps {
  onSelectItem: (item: CatalogItem) => void;
}

const iconMap: Record<string, any> = {
  Laptop,
  FileText,
  Shield,
  Monitor,
  Plus
};

export const ServiceCatalog: React.FC<ServiceCatalogProps> = ({ onSelectItem }) => {
  const [search, setSearch] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState<string>('All');

  const categories = ['All', 'Hardware', 'Software', 'Access', 'Services', 'General'];

  const filteredItems = INITIAL_CATALOG_ITEMS.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) || 
                         item.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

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
            Enterprise Service Portal
          </motion.div>
          <h1 className="text-4xl font-black text-[#002060] tracking-tight">
            Service Catalog
          </h1>
          <p className="text-slate-400 font-bold text-sm">
            Request hardware, software, and enterprise services
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group w-64 md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search catalog items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-premium pl-12"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2 hide-scrollbar">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
              activeCategory === category 
                ? 'bg-[#002060] text-white shadow-lg' 
                : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredItems.map((item, idx) => {
          const Icon = iconMap[item.icon] || ShoppingCart;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ y: -8 }}
              className="sandeza-card p-8 border-none shadow-strong bg-white/80 backdrop-blur-xl flex flex-col group cursor-pointer"
              onClick={() => onSelectItem(item)}
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-[#002060] mb-6 group-hover:bg-[#002060] group-hover:text-white transition-all shadow-soft">
                <Icon size={28} />
              </div>
              
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-[#e98404] uppercase tracking-widest">{item.category}</span>
                  {item.price && (
                    <span className="flex items-center text-xs font-black text-[#002060]">
                      <DollarSign size={12} />
                      {item.price}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-black text-[#002060] leading-tight">{item.name}</h3>
                <p className="text-xs font-bold text-slate-400 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-400">
                  <Clock size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{item.delivery_time || 'N/A'}</span>
                </div>
                <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-[#002060] group-hover:bg-[#e98404] group-hover:text-white transition-all">
                  <ChevronRight size={16} />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20">
          <div className="w-20 h-20 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-300 mx-auto mb-6 border-2 border-dashed border-slate-200">
            <Search size={32} />
          </div>
          <h3 className="text-xl font-black text-[#002060]">No items found</h3>
          <p className="text-slate-400 font-bold">Try adjusting your search or category filters</p>
        </div>
      )}
    </div>
  );
};
