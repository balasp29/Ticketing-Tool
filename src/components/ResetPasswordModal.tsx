import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Key, X, Lock, CheckCircle2, RefreshCw, ChevronRight } from 'lucide-react';
import { User } from '../types';

interface ResetPasswordModalProps {
  user: User;
  onClose: () => void;
  onReset: (userId: string, newPassword: string) => void;
}

export function ResetPasswordModal({ user, onClose, onReset }: ResetPasswordModalProps) {
  const [newPassword, setNewPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const generateComplexPassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
    let pass = "";
    for (let i = 0; i < 16; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setNewPassword(pass);
  };

  const handleReset = () => {
    if (!newPassword) {
      setError('Please enter a new password.');
      return;
    }

    // Password compliance check
    const hasUpperCase = /[A-Z]/.test(newPassword);
    const hasLowerCase = /[a-z]/.test(newPassword);
    const hasNumbers = /\d/.test(newPassword);
    const hasNonalphas = /\W/.test(newPassword);
    
    if (newPassword.length < 8 || !hasUpperCase || !hasLowerCase || !hasNumbers || !hasNonalphas) {
      setError('Password must be at least 8 characters long and contain uppercase, lowercase, numbers, and special characters.');
      return;
    }

    setIsSubmitting(true);
    setError('');
    
    setTimeout(() => {
      onReset(user.id, newPassword);
      setSuccess(`Password for ${user.name} has been reset successfully.`);
      setIsSubmitting(false);
      setNewPassword('');
      setTimeout(() => {
        setSuccess('');
        onClose();
      }, 2000);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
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
              onClick={onClose}
              className="p-3 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-2xl transition-all"
            >
              <X size={24} />
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-black text-[#002060] tracking-tight">Reset Password</h2>
            <p className="text-slate-400 font-bold">Provide a new temporary password for <span className="text-[#002060]">{user.name}</span>.</p>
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
              <button
                type="button"
                onClick={generateComplexPassword}
                className="text-[10px] font-black text-[#e98404] uppercase tracking-widest hover:underline ml-1"
              >
                Suggest Complex Password
              </button>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100"
              >
                <Lock size={18} className="text-red-400" />
                {error}
              </motion.div>
            )}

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
                onClick={onClose}
                className="flex-1 px-8 py-5 bg-slate-50 rounded-2xl text-sm font-black text-slate-400 uppercase tracking-widest hover:bg-slate-100 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={handleReset}
                disabled={isSubmitting || !newPassword}
                className="flex-1 btn-secondary py-5 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-strong disabled:opacity-50"
              >
                {isSubmitting ? (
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
  );
}
