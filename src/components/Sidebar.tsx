import React from 'react';
import { 
  LayoutDashboard, 
  Ticket, 
  Database, 
  Workflow, 
  Users, 
  Settings, 
  ShieldCheck, 
  HelpCircle,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  LogOut,
  UsersRound,
  Headphones,
  Scale,
  Cpu,
  RefreshCw,
  AlertTriangle,
  Calendar,
  Search,
  Shield,
  Zap,
  Pin,
  PinOff,
  ShoppingCart,
  ClipboardList,
  Globe,
  BookOpen,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isPinned: boolean;
  setIsPinned: (pinned: boolean) => void;
  userRole?: string;
  onHoverChange?: (isHovered: boolean) => void;
  onLogout?: () => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, category: 'Core', roles: ['Admin', 'Manager', 'Developer'] },
  { id: 'portal', label: 'User Portal', icon: Globe, category: 'Core', roles: ['Admin', 'ITIL', 'Manager', 'User', 'HR Manager', 'Security Admin', 'Developer', 'Auditor'] },
  { id: 'knowledge', label: 'Knowledge Base', icon: BookOpen, category: 'Core', roles: ['Admin', 'ITIL', 'Manager', 'User', 'HR Manager', 'Security Admin', 'Developer', 'Auditor'] },
  { id: 'incidents', label: 'ITSM (Incidents)', icon: Ticket, category: 'Service', roles: ['Admin', 'ITIL', 'Manager', 'User'] },
  { id: 'catalog', label: 'Service Catalog', icon: ShoppingCart, category: 'Service', roles: ['Admin', 'ITIL', 'Manager', 'User'] },
  { id: 'requests', label: 'Request Management', icon: ClipboardList, category: 'Service', roles: ['Admin', 'ITIL', 'Manager', 'User'] },
  { id: 'problems', label: 'Problem Management', icon: AlertTriangle, category: 'Service', roles: ['Admin', 'ITIL', 'Manager'] },
  { id: 'changes', label: 'Change Management', icon: RefreshCw, category: 'Service', roles: ['Admin', 'ITIL', 'Manager'] },
  { id: 'schedule', label: 'Change Schedule', icon: Calendar, category: 'Service', roles: ['Admin', 'ITIL', 'Manager'] },
  { id: 'cmdb', label: 'ITOM (CMDB)', icon: Database, category: 'Infrastructure', roles: ['Admin', 'ITIL', 'Developer'] },
  { id: 'hrsd', label: 'HR Service Delivery', icon: UsersRound, category: 'Business', roles: ['Admin', 'HR Manager', 'Manager'] },
  { id: 'hr_schedule', label: 'HR Schedule', icon: Calendar, category: 'Business', roles: ['Admin', 'HR Manager'] },
  { id: 'csm', label: 'Customer Service', icon: Headphones, category: 'Business', roles: ['Admin', 'CSM Agent', 'Manager'] },
  { id: 'csm_schedule', label: 'Support Schedule', icon: Calendar, category: 'Business', roles: ['Admin', 'CSM Agent'] },
  { id: 'grc', label: 'GRC', icon: Scale, category: 'Governance', roles: ['Admin', 'Security Admin', 'Auditor'] },
  { id: 'secops', label: 'Security Ops', icon: ShieldCheck, category: 'Governance', roles: ['Admin', 'Security Admin'] },
  { id: 'appengine', label: 'App Engine', icon: Cpu, category: 'Platform', roles: ['Admin', 'Developer'] },
  { id: 'workflows', label: 'Workflows', icon: Workflow, category: 'Platform', roles: ['Admin', 'Developer'] },
  { id: 'users', label: 'User Directory', icon: Users, category: 'Platform', roles: ['Admin', 'HR Manager'] },
  { id: 'groups', label: 'Group Directory', icon: UsersRound, category: 'Platform', roles: ['Admin', 'HR Manager'] },
  { id: 'settings', label: 'Settings', icon: Settings, category: 'Platform', roles: ['Admin', 'Developer'] },
];

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  isCollapsed, 
  setIsCollapsed,
  isPinned,
  setIsPinned,
  userRole = 'Admin',
  onHoverChange,
  onLogout
}) => {
  const [search, setSearch] = React.useState('');
  const [isHovered, setIsHovered] = React.useState(false);
  const [collapsedCategories, setCollapsedCategories] = React.useState<string[]>([]);

  // The sidebar is effectively expanded if it's pinned OR hovered
  const isExpanded = isPinned || isHovered;

  const toggleCategory = (category: string) => {
    setCollapsedCategories(prev => 
      prev.includes(category) 
        ? prev.filter(c => c !== category) 
        : [...prev, category]
    );
  };

  const handleHoverChange = (hovered: boolean) => {
    setIsHovered(hovered);
    onHoverChange?.(hovered);
  };

  const filteredMenu = menuItems.filter(item => {
    const matchesSearch = item.label.toLowerCase().includes(search.toLowerCase());
    const hasPermission = item.roles.includes(userRole) || userRole === 'Admin';
    return matchesSearch && hasPermission;
  });

  const categories = Array.from(new Set(filteredMenu.map(item => item.category)));

  return (
    <motion.div 
      animate={{ width: isExpanded ? 260 : 80 }}
      onMouseEnter={() => handleHoverChange(true)}
      onMouseLeave={() => handleHoverChange(false)}
      className="fixed left-0 top-0 bottom-0 bg-[#002060] text-white flex flex-col z-50 shadow-2xl border-r border-white/5 overflow-hidden transition-all duration-300 ease-in-out"
    >
      {/* Brand Header */}
      <div className={`p-5 flex items-center justify-between ${!isExpanded ? 'flex-col gap-4' : 'gap-3'}`}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-[#e98404] to-[#ff9933] rounded-lg flex items-center justify-center font-semibold text-lg shadow-lg shadow-orange-500/10 transform -rotate-3 hover:rotate-0 transition-transform cursor-pointer shrink-0">
            S
          </div>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-lg font-semibold tracking-tight block leading-none">Sandeza</span>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[7px] font-medium uppercase tracking-[0.15em] text-blue-300/30 block">Live System</span>
              </div>
            </motion.div>
          )}
        </div>
        
        <button 
          onClick={() => {
            setIsPinned(!isPinned);
            setIsCollapsed(isPinned); // Sync with App's collapsed state for margin
          }}
          className={`p-1.5 rounded-lg hover:bg-white/10 text-blue-300/40 hover:text-white transition-all ${!isExpanded ? 'mt-2' : ''}`}
          title={isPinned ? "Unpin Sidebar" : "Pin Sidebar"}
        >
          {isPinned ? <Pin size={14} className="text-[#e98404]" /> : <PinOff size={14} />}
        </button>
      </div>

      {/* Quick Search */}
      {isExpanded && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-4 mb-5"
        >
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300/10 group-focus-within:text-[#e98404] transition-colors" size={12} />
            <input 
              type="text"
              placeholder="Jump to..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-transparent rounded-lg py-2 pl-9 pr-3 text-[11px] focus:outline-none focus:bg-white/10 focus:border-white/5 transition-all placeholder:text-blue-300/10 font-normal"
            />
          </div>
        </motion.div>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2.5 space-y-5 hide-scrollbar pb-4">
        {categories.map((category) => {
          const items = filteredMenu.filter(item => item.category === category);
          if (items.length === 0) return null;

          const isCollapsed = collapsedCategories.includes(category);

          return (
            <div key={category} className="space-y-1">
              {isExpanded && (
                <button 
                  onClick={() => toggleCategory(category)}
                  className="w-full px-3 flex items-center justify-between group/cat mb-1.5"
                >
                  <h4 className="text-[8px] font-medium text-blue-300/20 uppercase tracking-[0.2em] group-hover/cat:text-blue-300/40 transition-colors">
                    {category}
                  </h4>
                  {isCollapsed ? (
                    <ChevronDown size={10} className="text-blue-300/10 group-hover/cat:text-blue-300/30" />
                  ) : (
                    <ChevronUp size={10} className="text-blue-300/10 group-hover/cat:text-blue-300/30" />
                  )}
                </button>
              )}
              
              <AnimatePresence initial={false}>
                {(!isCollapsed || !isExpanded) && (
                  <motion.div 
                    initial={isExpanded ? { height: 0, opacity: 0 } : false}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="space-y-0.5 overflow-hidden"
                  >
                    {items.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeTab === item.id;
                      
                      return (
                        <motion.button
                          key={item.id}
                          onClick={() => setActiveTab(item.id)}
                          className={`w-full flex items-center rounded-lg transition-all duration-200 group relative ${
                            !isExpanded ? 'justify-center p-2.5' : 'gap-2.5 px-3 py-2'
                          } ${
                            isActive 
                              ? 'bg-white/10 text-white' 
                              : 'hover:bg-white/5 text-blue-200/40 hover:text-white'
                          }`}
                          title={!isExpanded ? item.label : ''}
                        >
                          {isActive && (
                            <motion.div 
                              layoutId="active-glow"
                              className="absolute left-0 w-0.5 h-3 bg-[#e98404] rounded-r-full"
                            />
                          )}
                          <div className={`transition-colors shrink-0 ${isActive ? 'text-[#e98404]' : 'text-blue-300/20 group-hover:text-blue-200'}`}>
                            <Icon size={16} />
                          </div>
                          {isExpanded && (
                            <span className={`text-[12px] font-normal tracking-tight ${isActive ? 'translate-x-0.5' : ''} transition-transform truncate`}>
                              {item.label}
                            </span>
                          )}
                        </motion.button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </nav>

      {/* System Status & User Profile */}
      <div className="p-4 mt-auto">
        <div className={`bg-white/5 rounded-2xl border border-white/5 backdrop-blur-sm ${!isExpanded ? 'p-2' : 'p-3'}`}>
          <div className={`flex items-center ${!isExpanded ? 'flex-col gap-2' : 'gap-2.5'} mb-3`}>
            <div className="relative group cursor-pointer shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-400/80 to-indigo-600/80 flex items-center justify-center text-xs font-medium shadow-lg group-hover:scale-105 transition-transform">
                AU
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#002060] rounded-full" />
            </div>
            {isExpanded && (
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-medium truncate">Admin User</p>
                <div className="flex items-center gap-2 text-[8px] text-blue-300/20 uppercase tracking-wider">
                  <span>Architect</span>
                  <span className="w-1 h-1 rounded-full bg-blue-300/20" />
                  <span className="flex items-center gap-1">
                    <Zap size={10} className="text-orange-400 fill-orange-400/20" />
                    <span className="text-emerald-400 font-black">12ms</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          <button 
            onClick={onLogout}
            className={`w-full flex items-center justify-center bg-white/5 hover:bg-white/10 rounded-lg transition-all border border-white/5 group ${!isExpanded ? 'p-2' : 'gap-2 py-2 text-[8px] font-medium uppercase tracking-widest'}`}
          >
            <LogOut size={12} className="text-blue-300/40 group-hover:text-red-400 transition-colors" />
            {isExpanded && <span>Sign Out</span>}
          </button>
        </div>
      </div>
    </motion.div>
  );
};
