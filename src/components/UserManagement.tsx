import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  MoreVertical, 
  Shield, 
  Mail, 
  Key, 
  RefreshCw, 
  X,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Lock,
  UserCheck,
  UserX,
  Edit
} from 'lucide-react';
import { User } from '../types';

interface UserManagementProps {
  users: User[];
  onUpdateUser: (userId: string, data: Partial<User>) => void;
}

export function UserManagement({ users, onUpdateUser }: UserManagementProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [editData, setEditData] = useState<Partial<User>>({});
  const [newPassword, setNewPassword] = useState('');
  const [success, setSuccess] = useState('');

  const ROLES = [
    'Admin',
    'ITIL',
    'Manager',
    'User',
    'HR Manager',
    'Security Admin',
    'Developer',
    'Auditor'
  ];

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleResetPassword = () => {
    if (!selectedUser || !newPassword) return;
    
    setIsResetting(true);
    setTimeout(() => {
      onUpdateUser(selectedUser.id, { 
        password: newPassword,
        lastPasswordReset: new Date().toISOString()
      });
      setSuccess(`Password for ${selectedUser.name} has been reset successfully.`);
      setIsResetting(false);
      setNewPassword('');
      setTimeout(() => {
        setSuccess('');
        setSelectedUser(null);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1">
            <Users size={14} className="fill-[#e98404]" />
            Identity & Access Management
          </div>
          <h1 className="text-5xl font-black text-[#002060] tracking-tight leading-none">User Directory</h1>
          <p className="text-slate-400 font-bold text-lg max-w-xl">Manage enterprise users, roles, and security credentials.</p>
        </div>
        <button className="btn-secondary shadow-strong px-8 py-4 text-sm font-black uppercase tracking-widest flex items-center gap-3">
          <Plus size={20} strokeWidth={3} />
          Add User
        </button>
      </div>

      <div className="sandeza-card overflow-hidden border-none shadow-strong bg-white/80 backdrop-blur-xl">
        <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center gap-8 bg-white/50">
          <div className="relative flex-1 group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
            <input 
              type="text"
              placeholder="Search users by name or email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-8 py-4.5 bg-slate-50/50 border border-transparent rounded-3xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300 shadow-inner"
            />
          </div>
          <button className="flex items-center gap-3 px-8 py-4.5 bg-white border border-slate-100 rounded-3xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:bg-slate-50 hover:border-slate-200 transition-all shadow-soft group/btn">
            <Filter size={18} className="group-hover/btn:rotate-180 transition-transform" />
            Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase tracking-[0.25em]">
                <th className="px-10 py-8 border-b border-slate-100">User</th>
                <th className="px-10 py-8 border-b border-slate-100">Role</th>
                <th className="px-10 py-8 border-b border-slate-100">SSO Status</th>
                <th className="px-10 py-8 border-b border-slate-100">Last Reset</th>
                <th className="px-10 py-8 border-b border-slate-100 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredUsers.map((user, idx) => (
                <motion.tr 
                  key={user.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="hover:bg-white transition-all group relative"
                >
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center overflow-hidden border-2 border-white shadow-soft group-hover:scale-110 transition-transform">
                        {user.avatar ? (
                          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                          <Users size={20} className="text-slate-400" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-black text-[#002060]">{user.name}</p>
                        <p className="text-xs font-bold text-slate-400">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      user.role === 'Admin' ? 'bg-rose-50 text-rose-600' : 
                      user.role === 'Manager' ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-600'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-2">
                      {user.mfaEnabled ? (
                        <div className="flex items-center gap-2 text-emerald-600">
                          <Shield size={16} />
                          <span className="text-[10px] font-black uppercase tracking-widest">MFA Active</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-slate-300">
                          <Shield size={16} />
                          <span className="text-[10px] font-black uppercase tracking-widest">MFA Disabled</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <p className="text-xs font-bold text-slate-400">
                      {user.lastPasswordReset ? new Date(user.lastPasswordReset).toLocaleDateString() : 'Never'}
                    </p>
                  </td>
                  <td className="px-10 py-8 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => {
                          setSelectedUser(user);
                          setIsEditing(true);
                          setEditData({ name: user.name, email: user.email, role: user.role });
                        }}
                        className="p-3 text-slate-300 hover:text-[#002060] hover:bg-slate-50 rounded-xl transition-all"
                      >
                        <Edit size={18} />
                      </button>
                      <button 
                        onClick={() => {
                          setSelectedUser(user);
                          setIsResetting(true);
                        }}
                        className="p-3 text-slate-300 hover:text-[#e98404] hover:bg-orange-50 rounded-xl transition-all"
                      >
                        <Key size={18} />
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
        {selectedUser && isResetting && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedUser(null);
                setIsResetting(false);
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
                    <Key size={32} strokeWidth={2.5} />
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedUser(null);
                      setIsResetting(false);
                    }}
                    className="p-3 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-2xl transition-all"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-[#002060] tracking-tight">Reset Password</h2>
                  <p className="text-slate-400 font-bold">Provide a new temporary password for <span className="text-[#002060]">{selectedUser.name}</span>.</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">New Password</label>
                    <div className="relative group">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                      <input 
                        type="text"
                        placeholder="Enter new password..."
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300"
                      />
                    </div>
                  </div>

                  {success && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex items-center gap-3 p-4 bg-emerald-50 text-emerald-600 rounded-2xl text-sm font-bold border border-emerald-100"
                    >
                      <CheckCircle2 size={18} />
                      {success}
                    </motion.div>
                  )}

                  <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => {
                        setSelectedUser(null);
                        setIsResetting(false);
                      }}
                      className="flex-1 px-8 py-5 bg-slate-50 rounded-2xl text-sm font-black text-slate-400 uppercase tracking-widest hover:bg-slate-100 transition-all"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handleResetPassword}
                      disabled={isResetting || !newPassword}
                      className="flex-1 btn-secondary py-5 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-strong disabled:opacity-50"
                    >
                      {isResetting ? (
                        <RefreshCw className="animate-spin" size={20} />
                      ) : (
                        <>
                          Reset PWD
                          <ChevronRight size={20} strokeWidth={3} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {selectedUser && isEditing && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedUser(null);
                setIsEditing(false);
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
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600">
                    <Edit size={32} strokeWidth={2.5} />
                  </div>
                  <button 
                    onClick={() => {
                      setSelectedUser(null);
                      setIsEditing(false);
                    }}
                    className="p-3 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-2xl transition-all"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="space-y-2">
                  <h2 className="text-3xl font-black text-[#002060] tracking-tight">Edit User</h2>
                  <p className="text-slate-400 font-bold">Update profile information for <span className="text-[#002060]">{selectedUser.name}</span>.</p>
                </div>

                <div className="space-y-6">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      type="text"
                      value={editData.name || ''}
                      onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                      className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input 
                      type="email"
                      value={editData.email || ''}
                      onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                      className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                    />
                  </div>

                  <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">System Role</label>
                    <select 
                      value={editData.role || ''}
                      onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                      className="w-full px-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] transition-all text-slate-700 font-bold"
                    >
                      {ROLES.map(role => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button 
                      onClick={() => {
                        setSelectedUser(null);
                        setIsEditing(false);
                      }}
                      className="flex-1 px-8 py-5 bg-slate-50 rounded-2xl text-sm font-black text-slate-400 uppercase tracking-widest hover:bg-slate-100 transition-all"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => {
                        onUpdateUser(selectedUser.id, editData);
                        setSuccess('User updated successfully.');
                        setTimeout(() => {
                          setSuccess('');
                          setSelectedUser(null);
                          setIsEditing(false);
                        }, 1500);
                      }}
                      className="flex-1 btn-primary py-5 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-strong"
                    >
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
