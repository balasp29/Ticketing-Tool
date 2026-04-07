import React from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  BookOpen, 
  FileText, 
  ChevronRight, 
  Star, 
  Clock,
  ThumbsUp,
  MessageSquare,
  HelpCircle
} from 'lucide-react';

interface KBArticle {
  id: string;
  title: string;
  category: string;
  views: number;
  rating: number;
  lastUpdated: string;
  excerpt: string;
}

const ARTICLES: KBArticle[] = [
  {
    id: 'KB00124',
    title: 'Setting up your VPN on macOS',
    category: 'Network',
    views: 1240,
    rating: 4.8,
    lastUpdated: '2 days ago',
    excerpt: 'Follow these steps to configure the corporate VPN on your MacBook...'
  },
  {
    id: 'KB00125',
    title: 'How to reset your SSO password',
    category: 'Security',
    views: 3500,
    rating: 4.5,
    lastUpdated: '1 week ago',
    excerpt: 'If you have forgotten your password or it has expired, follow this guide...'
  },
  {
    id: 'KB00126',
    title: 'Requesting new hardware',
    category: 'Hardware',
    views: 890,
    rating: 4.9,
    lastUpdated: '3 days ago',
    excerpt: 'Learn about the standard hardware packages available for different roles...'
  },
  {
    id: 'KB00127',
    title: 'Email configuration for mobile',
    category: 'Software',
    views: 2100,
    rating: 4.2,
    lastUpdated: '5 days ago',
    excerpt: 'Configure your corporate email on iOS and Android devices safely...'
  }
];

export const KnowledgeBase: React.FC = () => {
  const [search, setSearch] = React.useState('');
  const [activeCategory, setActiveCategory] = React.useState('All');

  const categories = ['All', 'Network', 'Security', 'Hardware', 'Software', 'HR', 'General'];

  const filteredArticles = ARTICLES.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(search.toLowerCase()) || 
                         article.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || article.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-10 pb-20 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1">
            <BookOpen size={12} />
            Knowledge Base
          </div>
          <h1 className="text-4xl font-black text-[#002060] tracking-tight">Self-Service Help</h1>
          <p className="text-slate-400 font-bold">Find answers to common questions and troubleshooting guides.</p>
        </div>
        
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search articles..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-14 pr-6 py-4.5 bg-white border border-slate-100 rounded-2xl focus:outline-none focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-sm font-bold text-[#002060] shadow-soft"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-4 no-scrollbar">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
              activeCategory === cat 
                ? 'bg-[#002060] text-white shadow-lg' 
                : 'bg-white text-slate-400 hover:text-[#002060] border border-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredArticles.map((article, i) => (
          <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="sandeza-card p-8 bg-white border border-slate-100 hover:border-[#e98404] transition-all group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#002060] group-hover:text-white transition-all">
                  <FileText size={20} />
                </div>
                <div>
                  <span className="text-[10px] font-black text-[#e98404] uppercase tracking-widest">{article.id}</span>
                  <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{article.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-orange-400">
                <Star size={12} fill="currentColor" />
                <span className="text-[10px] font-black">{article.rating}</span>
              </div>
            </div>

            <h3 className="text-xl font-black text-[#002060] mb-3 group-hover:text-[#e98404] transition-colors">{article.title}</h3>
            <p className="text-sm font-bold text-slate-400 leading-relaxed mb-6">{article.excerpt}</p>

            <div className="flex items-center justify-between pt-6 border-t border-slate-50">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-300">
                  <Clock size={12} />
                  {article.lastUpdated}
                </div>
                <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-300">
                  <ThumbsUp size={12} />
                  {article.views} views
                </div>
              </div>
              <ChevronRight size={16} className="text-slate-200 group-hover:text-[#e98404] group-hover:translate-x-1 transition-all" />
            </div>
          </motion.div>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="py-20 text-center space-y-4">
          <div className="w-20 h-20 rounded-[2rem] bg-slate-50 flex items-center justify-center mx-auto text-slate-200">
            <HelpCircle size={40} />
          </div>
          <p className="text-sm font-black text-slate-400 uppercase tracking-widest">No articles found matching your search</p>
        </div>
      )}
    </div>
  );
};
