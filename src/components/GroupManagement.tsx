import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  Mail, 
  X,
  Edit,
  UserPlus,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { User, AssignmentGroup } from '../types';

interface GroupManagementProps {
  users: User[];
  groups: AssignmentGroup[];
  onUpdateGroup: (groupId: string, data: Partial<AssignmentGroup>) => void;
  onCreateGroup: (group: Omit<AssignmentGroup, 'id'>) => void;
}

export function GroupManagement({ users, groups, onUpdateGroup, onCreateGroup }: GroupManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<AssignmentGroup | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [newGroupData, setNewGroupData] = useState<Partial<AssignmentGroup>>({ type: 'Assignment Group', members: [] });
  const [success, setSuccess] = useState('');
  const [emailStatus, setEmailStatus] = useState<string | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [editingGroup, setEditingGroup] = useState<AssignmentGroup | null>(null);

  const filteredGroups = groups.filter(g => 
    g.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    g.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEditGroup = (group: AssignmentGroup) => {
    setEditingGroup(group);
    setNewGroupData({ ...group });
    setIsEditing(true);
  };

  const handleSaveEdit = () => {
    if (editingGroup && newGroupData.name && newGroupData.description) {
      onUpdateGroup(editingGroup.id, newGroupData);
      setIsEditing(false);
      setEditingGroup(null);
      setNewGroupData({ type: 'Assignment Group', members: [] });
      setSuccess('Group updated successfully.');
      setTimeout(() => setSuccess(''), 2000);
    }
  };

  const handleSendEmail = (group: AssignmentGroup) => {
    if (group.members.length === 0) {
      setEmailStatus(`No members in ${group.name} to notify.`);
      setTimeout(() => setEmailStatus(null), 3000);
      return;
    }
    setEmailStatus(`Broadcasting to ${group.members.length} members of ${group.name}...`);
    setTimeout(() => {
      setEmailStatus(`Communication successfully dispatched to ${group.email || group.name.toLowerCase().replace(/\s+/g, '-')}@sandeza.com`);
      setTimeout(() => setEmailStatus(null), 4000);
    }, 2000);
  };

  const handleAddUserToGroup = (userId: string) => {
    if (!selectedGroup) return;
    if (selectedGroup.members.includes(userId)) return;

    const updatedMembers = [...selectedGroup.members, userId];
    onUpdateGroup(selectedGroup.id, { members: updatedMembers });
    setSelectedGroup({ ...selectedGroup, members: updatedMembers });
    setSuccess('User added to group and notified via email.');
    setTimeout(() => setSuccess(''), 2000);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1">
            <Users size={14} className="fill-[#e98404]" />
            Group & Distribution Management
          </div>
          <h1 className="text-5xl font-black text-[#002060] tracking-tight leading-none">Group Directory</h1>
          <p className="text-slate-400 font-bold text-lg max-w-xl">Manage assignment groups, distribution lists, and their members.</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="btn-secondary shadow-strong px-8 py-4 text-sm font-black uppercase tracking-widest flex items-center gap-3"
        >
          <Plus size={20} strokeWidth={3} />
          Create Group / DL
        </button>
      </div>

      {emailStatus && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center gap-3 text-emerald-600 font-bold text-sm"
        >
          <CheckCircle2 size={18} />
          {emailStatus}
        </motion.div>
      )}

      <div className="sandeza-card overflow-hidden border-none shadow-strong bg-white/80 backdrop-blur-xl">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center gap-8 bg-white/50">
          <div className="relative flex-1 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search groups by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-8 py-4.5 bg-slate-50/50 border border-transparent rounded-3xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300 shadow-inner"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">
                <th className="px-10 py-8 border-b border-slate-100">Group Details</th>
                <th className="px-10 py-8 border-b border-slate-100">DL Mapping</th>
                <th className="px-10 py-8 border-b border-slate-100">Governance</th>
                <th className="px-10 py-8 border-b border-slate-100">Scope</th>
                <th className="px-10 py-8 border-b border-slate-100">Members</th>
                <th className="px-10 py-8 border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredGroups.map((group, idx) => (
                <motion.tr 
                  key={group.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="hover:bg-white transition-all group relative"
                >
                  <td className="px-10 py-8">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-black text-[#002060]">{group.name}</p>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter ${
                          group.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'
                        }`}>
                          {group.status}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-400 line-clamp-1">{group.description}</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                        group.type === 'Assignment Group' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'
                      }`}>
                        {group.type}
                      </span>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="space-y-1">
                      <p className="text-xs font-black text-[#002060]">{group.email || 'No Primary Email'}</p>
                      {group.dlAssociated && (
                        <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400">
                          <Mail size={10} />
                          {group.dlAssociated}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="space-y-1">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Created {new Date(group.sys_created_on).toLocaleDateString()}</p>
                      <p className="text-xs font-black text-[#002060]">by {group.sys_created_by}</p>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex flex-wrap gap-2">
                      {group.services && group.services.length > 0 ? (
                        group.services.map(s => (
                          <span key={s} className="px-3 py-1 bg-slate-100/80 backdrop-blur-sm rounded-lg text-[9px] font-black text-slate-500 uppercase tracking-wider border border-slate-200/50">{s}</span>
                        ))
                      ) : null}
                      {group.categories && group.categories.length > 0 ? (
                        group.categories.map(c => (
                          <span key={c} className="px-3 py-1 bg-orange-50/80 backdrop-blur-sm rounded-lg text-[9px] font-black text-[#e98404] uppercase tracking-wider border border-orange-100/50">{c}</span>
                        ))
                      ) : null}
                      {(!group.services || group.services.length === 0) && (!group.categories || group.categories.length === 0) && (
                        <span className="px-3 py-1 bg-slate-50 rounded-lg text-[9px] font-black text-slate-300 uppercase tracking-wider italic">Global Scope</span>
                      )}
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {group.members.slice(0, 3).map(memberId => {
                          const user = users.find(u => u.id === memberId);
                          return (
                            <div key={memberId} className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center overflow-hidden shadow-sm" title={user?.name}>
                              {user?.avatar ? <img src={user.avatar} alt={user.name} /> : <Users size={12} />}
                            </div>
                          );
                        })}
                        {group.members.length > 3 && (
                          <div className="w-8 h-8 rounded-full bg-slate-50 border-2 border-white flex items-center justify-center text-[10px] font-black text-slate-400">
                            +{group.members.length - 3}
                          </div>
                        )}
                      </div>
                      <span className="text-xs font-bold text-slate-400 ml-2">{group.members.length} Members</span>
                    </div>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleSendEmail(group)}
                        className="p-3 text-slate-300 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                        title="Send Email to Group"
                      >
                        <Mail size={18} />
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedGroup(group);
                          setIsAddingUser(true);
                        }}
                        className="p-3 text-slate-300 hover:text-[#e98404] hover:bg-orange-50 rounded-xl transition-all"
                        title="Add Members"
                      >
                        <UserPlus size={18} />
                      </button>
                      <button 
                        onClick={() => handleEditGroup(group)}
                        className="p-3 text-slate-300 hover:text-[#002060] hover:bg-slate-50 rounded-xl transition-all"
                        title="Edit Group"
                      >
                        <Edit size={18} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {(isCreating || isEditing) && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsCreating(false);
                setIsEditing(false);
                setEditingGroup(null);
                setNewGroupData({ type: 'Assignment Group', members: [] });
              }}
              className="absolute inset-0 bg-[#002060]/40 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-lg bg-white rounded-[40px] shadow-strong overflow-hidden relative z-10 border border-white/20"
            >
              <div className="p-10 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-[#e98404]">
                    {isEditing ? <Edit size={32} strokeWidth={2.5} /> : <Plus size={32} strokeWidth={2.5} />}
                  </div>
                  <button onClick={() => {
                    setIsCreating(false);
                    setIsEditing(false);
                    setEditingGroup(null);
                    setNewGroupData({ type: 'Assignment Group', members: [] });
                  }} className="p-3 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-2xl transition-all">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-[#002060] tracking-tight">
                    {isEditing ? 'Edit Group / DL' : 'Create New Group / DL'}
                  </h2>
                  <p className="text-slate-400 font-bold">
                    {isEditing ? 'Update the details for this group.' : 'Define a new assignment group or distribution list.'}
                  </p>
                </div>

                <div className="space-y-6 max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Group Name</label>
                      <input 
                        type="text"
                        placeholder="e.g. Cloud Infrastructure Support"
                        value={newGroupData.name || ''}
                        onChange={(e) => setNewGroupData({ ...newGroupData, name: e.target.value })}
                        className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                      />
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Type</label>
                      <select 
                        value={newGroupData.type}
                        onChange={(e) => setNewGroupData({ ...newGroupData, type: e.target.value as any })}
                        className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                      >
                        <option value="Assignment Group">Assignment Group</option>
                        <option value="Distribution List">Distribution List</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Primary Email</label>
                      <input 
                        type="text"
                        placeholder="e.g. cloud-support@sandeza.com"
                        value={newGroupData.email || ''}
                        onChange={(e) => setNewGroupData({ ...newGroupData, email: e.target.value })}
                        className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                      />
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Associated DL</label>
                      <input 
                        type="text"
                        placeholder="e.g. it-alerts@sandeza.com"
                        value={newGroupData.dlAssociated || ''}
                        onChange={(e) => setNewGroupData({ ...newGroupData, dlAssociated: e.target.value })}
                        className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Status</label>
                      <select 
                        value={newGroupData.status || 'Active'}
                        onChange={(e) => setNewGroupData({ ...newGroupData, status: e.target.value as any })}
                        className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                      >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Created By</label>
                      <input 
                        type="text"
                        readOnly
                        value={newGroupData.sys_created_by || 'Admin User'}
                        className="w-full px-6 py-4.5 bg-slate-100 border border-transparent rounded-2xl text-slate-400 font-bold cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                    <textarea 
                      placeholder="Describe the purpose of this group..."
                      value={newGroupData.description || ''}
                      onChange={(e) => setNewGroupData({ ...newGroupData, description: e.target.value })}
                      className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold min-h-[80px]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Services (comma separated)</label>
                      <input 
                        type="text"
                        placeholder="IT Support, Cloud, Security"
                        value={newGroupData.services?.join(', ') || ''}
                        onChange={(e) => setNewGroupData({ ...newGroupData, services: e.target.value.split(',').map(s => s.trim()).filter(s => s !== '') })}
                        className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                      />
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Categories (comma separated)</label>
                      <input 
                        type="text"
                        placeholder="Hardware, Software, Network"
                        value={newGroupData.categories?.join(', ') || ''}
                        onChange={(e) => setNewGroupData({ ...newGroupData, categories: e.target.value.split(',').map(s => s.trim()).filter(s => s !== '') })}
                        className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Members ({newGroupData.members?.length || 0})</label>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {newGroupData.members?.map(memberId => {
                          const user = users.find(u => u.id === memberId);
                          return (
                            <div key={memberId} className="px-3 py-1.5 bg-white rounded-xl border border-slate-100 flex items-center gap-2 shadow-sm animate-in fade-in scale-in-95">
                              <span className="text-[10px] font-bold text-[#002060]">{user?.name}</span>
                              <button 
                                onClick={() => setNewGroupData({
                                  ...newGroupData,
                                  members: newGroupData.members?.filter(id => id !== memberId)
                                })}
                                className="text-slate-300 hover:text-rose-500 transition-colors"
                              >
                                <X size={12} />
                              </button>
                            </div>
                          );
                        })}
                        {(!newGroupData.members || newGroupData.members.length === 0) && (
                          <p className="text-[10px] font-bold text-slate-400 italic">No members selected</p>
                        )}
                      </div>
                      <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={14} />
                        <input 
                          type="text"
                          placeholder="Search users to add..."
                          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-100 rounded-xl focus:outline-none focus:border-[#e98404] text-[10px] font-bold"
                          onChange={(e) => {
                            const term = e.target.value.toLowerCase();
                            if (term.length > 1) {
                              const found = users.find(u => 
                                (u.name.toLowerCase().includes(term) || u.email.toLowerCase().includes(term)) && 
                                !newGroupData.members?.includes(u.id)
                              );
                              if (found) {
                                setNewGroupData({
                                  ...newGroupData,
                                  members: [...(newGroupData.members || []), found.id]
                                });
                                e.target.value = '';
                              }
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={isEditing ? handleSaveEdit : () => {
                      if (newGroupData.name && newGroupData.description) {
                        onCreateGroup(newGroupData as Omit<AssignmentGroup, 'id'>);
                        setIsCreating(false);
                        setNewGroupData({ type: 'Assignment Group', members: [] });
                        setSuccess('Group created successfully.');
                        setTimeout(() => setSuccess(''), 2000);
                      }
                    }}
                    className="w-full btn-primary py-5 rounded-2xl text-sm font-black uppercase tracking-widest shadow-strong"
                  >
                    {isEditing ? 'Save Changes' : 'Create Group'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {isAddingUser && selectedGroup && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingUser(false)}
              className="absolute inset-0 bg-[#002060]/40 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-lg bg-white rounded-[40px] shadow-strong overflow-hidden relative z-10 border border-white/20"
            >
              <div className="p-10 space-y-8">
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                    <UserPlus size={32} strokeWidth={2.5} />
                  </div>
                  <button onClick={() => setIsAddingUser(false)} className="p-3 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-2xl transition-all">
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-[#002060] tracking-tight">Add Members</h2>
                  <p className="text-slate-400 font-bold">Add users to <span className="text-[#002060]">{selectedGroup.name}</span>.</p>
                </div>

                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  <div className="relative group mb-4">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-blue-500 transition-colors" size={16} />
                    <input 
                      type="text"
                      placeholder="Search users to add..."
                      className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-blue-500 transition-all text-sm font-bold"
                      onChange={(e) => {
                        const term = e.target.value.toLowerCase();
                        // This is a simple filter for the list below
                        const items = document.querySelectorAll('.user-add-item');
                        items.forEach((item: any) => {
                          const name = item.getAttribute('data-name').toLowerCase();
                          const email = item.getAttribute('data-email').toLowerCase();
                          if (name.includes(term) || email.includes(term)) {
                            item.style.display = 'flex';
                          } else {
                            item.style.display = 'none';
                          }
                        });
                      }}
                    />
                  </div>
                  {users.filter(u => !selectedGroup.members.includes(u.id)).map(user => (
                    <div 
                      key={user.id} 
                      data-name={user.name}
                      data-email={user.email}
                      className="user-add-item flex items-center justify-between p-4 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition-all group border border-transparent hover:border-blue-100"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 overflow-hidden">
                          <img src={user.avatar} alt={user.name} />
                        </div>
                        <div>
                          <p className="text-sm font-black text-[#002060]">{user.name}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user.role}</p>
                        </div>
                      </div>
                      <button 
                        onClick={() => handleAddUserToGroup(user.id)}
                        className="p-2 bg-white text-slate-300 hover:text-[#e98404] rounded-lg transition-all shadow-sm"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  ))}
                </div>

                {success && (
                  <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl text-xs font-black uppercase tracking-widest text-center animate-bounce">
                    {success}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
