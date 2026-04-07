import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Shield, 
  Mail, 
  Lock, 
  ArrowRight, 
  Globe, 
  AlertCircle, 
  CheckCircle2,
  Key,
  RefreshCw,
  ChevronLeft,
  Plus,
  Users
} from 'lucide-react';

import { SSOConfig } from '../types';

interface LoginProps {
  onLogin: (user: any) => void;
  ssoConfigs?: SSOConfig[];
}

export function Login({ onLogin, ssoConfigs = [] }: LoginProps) {
  const [view, setView] = useState<'login' | 'signup' | 'forgot' | 'mfa' | 'sso' | 'reset-password'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [suggestedPassword, setSuggestedPassword] = useState('');
  const [name, setName] = useState('');
  const [mfaCode, setMfaCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pendingUser, setPendingUser] = useState<any>(null);

  const generateComplexPassword = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
    let pass = "";
    for (let i = 0; i < 16; i++) {
      pass += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setSuggestedPassword(pass);
    setNewPassword(pass);
    setConfirmPassword(pass);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    const USERS = [
      { id: '1', name: 'System Administrator', email: 'admin@sandeza.com', password: 'admin', role: 'Admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin', mfaEnabled: true },
      { id: '2', name: 'John Tech', email: 'john.tech@sandeza.com', password: 'password', role: 'ITIL', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john', mfaEnabled: false },
      { id: '3', name: 'Sarah Manager', email: 'sarah.manager@sandeza.com', password: 'password', role: 'Manager', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah', mfaEnabled: true },
      { id: '4', name: 'HR Specialist', email: 'hr@sandeza.com', password: 'password', role: 'HR Manager', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hr', mfaEnabled: false },
      { id: '5', name: 'Security Analyst', email: 'secops@sandeza.com', password: 'password', role: 'Security Admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sec', mfaEnabled: true },
      { id: '6', name: 'Dev Ops', email: 'dev@sandeza.com', password: 'password', role: 'Developer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dev', mfaEnabled: true },
      { id: '7', name: 'End User', email: 'user@sandeza.com', password: 'password', role: 'User', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user', mfaEnabled: false },
      { id: '8', name: 'Auditor', email: 'auditor@sandeza.com', password: 'password', role: 'Auditor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=audit', mfaEnabled: true }
    ];

    // Mock authentication
    setTimeout(() => {
      const user = USERS.find(u => u.email === email && u.password === password);
      if (user) {
        if (user.mfaEnabled) {
          setPendingUser(user);
          setView('mfa');
          setIsLoading(false);
        } else {
          onLogin(user);
        }
      } else {
        setError('Invalid credentials. Please try again.');
        setIsLoading(false);
      }
    }, 1500);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      onLogin({
        id: Math.random().toString(36).substr(2, 9),
        name: name,
        email: email,
        role: 'User',
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`
      });
    }, 1500);
  };

  const handleMFAVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    setTimeout(() => {
      if (mfaCode === '123456') {
        onLogin(pendingUser);
      } else {
        setError('Invalid verification code. Please try again.');
        setIsLoading(false);
      }
    }, 1500);
  };

  const handleSSOLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      onLogin({
        id: '2',
        name: 'SSO User',
        email: 'sso.user@sandeza.com',
        role: 'User',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sso'
      });
    }, 2000);
  };

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setSuccess('');
    
    try {
      const response = await fetch('/api/send-reset-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('Password reset link has been sent to your email.');
        setTimeout(() => {
          setView('reset-password');
          setSuccess('');
        }, 2000);
      } else {
        setError(data.error || 'Failed to send reset email. Please try again.');
      }
    } catch (err) {
      setError('An error occurred. Please check your connection.');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Password compliance check
    const hasUpperCase = /[A-Z]/.test(newPassword);
    const hasLowerCase = /[a-z]/.test(newPassword);
    const hasNumbers = /\d/.test(newPassword);
    const hasNonalphas = /\W/.test(newPassword);
    
    if (newPassword.length < 8 || !hasUpperCase || !hasLowerCase || !hasNumbers || !hasNonalphas) {
      setError('Password must be at least 8 characters long and contain uppercase, lowercase, numbers, and special characters.');
      setIsLoading(false);
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      setSuccess('Password has been successfully reset. You can now login.');
      setTimeout(() => {
        setView('login');
        setSuccess('');
        setNewPassword('');
        setConfirmPassword('');
        setSuggestedPassword('');
      }, 3000);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#002060] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#e98404] rounded-full blur-[120px] opacity-10 animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#e98404] rounded-full blur-[120px] opacity-10 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white rounded-[40px] shadow-[0_40px_100px_rgba(0,0,0,0.3)] overflow-hidden border border-white/20 backdrop-blur-xl">
          <div className="p-10">
            <div className="flex justify-center mb-10">
              <div className="w-20 h-20 bg-[#002060] rounded-3xl flex items-center justify-center shadow-lg relative group">
                <div className="absolute inset-0 bg-[#e98404] rounded-3xl blur-xl opacity-0 group-hover:opacity-40 transition-opacity" />
                <Shield className="text-white relative z-10" size={40} strokeWidth={2.5} />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {view === 'login' && (
                <motion.div
                  key="login"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h1 className="text-3xl font-black text-[#002060] tracking-tight">Enterprise Login</h1>
                    <p className="text-slate-400 font-bold">Secure Access to Sandeza Platform</p>
                  </div>

                  <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-4">
                      <div className="relative group">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                        <input 
                          type="email"
                          required
                          placeholder="admin@sandeza.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300"
                        />
                      </div>
                      <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                        <input 
                          type="password"
                          required
                          placeholder="admin"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300"
                        />
                      </div>
                    </div>

                    {error && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100"
                      >
                        <AlertCircle size={18} />
                        {error}
                      </motion.div>
                    )}

                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full btn-secondary py-5 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-strong disabled:opacity-50"
                    >
                      {isLoading ? (
                        <RefreshCw className="animate-spin" size={20} />
                      ) : (
                        <>
                          Continue
                          <ArrowRight size={20} strokeWidth={3} />
                        </>
                      )}
                    </button>
                  </form>

                  <div className="space-y-4 pt-4">
                    <div className="relative">
                      <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-100" />
                      </div>
                      <div className="relative flex justify-center text-xs uppercase tracking-widest font-black text-slate-300">
                        <span className="bg-white px-4">Other Options</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {ssoConfigs.some(c => c.enabled) && (
                        <button 
                          onClick={() => setView('sso')}
                          className="flex items-center justify-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] font-black text-[#002060] uppercase tracking-widest hover:bg-white hover:border-[#002060] transition-all group"
                        >
                          <Globe size={16} className="group-hover:rotate-12 transition-transform" />
                          SSO Login
                        </button>
                      )}
                      <button 
                        onClick={() => setView('signup')}
                        className={`flex items-center justify-center gap-3 p-4 bg-slate-50 border border-slate-100 rounded-2xl text-[10px] font-black text-slate-500 uppercase tracking-widest hover:bg-white hover:border-[#e98404] transition-all ${!ssoConfigs.some(c => c.enabled) ? 'col-span-2' : ''}`}
                      >
                        <Plus size={16} />
                        Sign Up
                      </button>
                    </div>
                  </div>

                  <div className="text-center">
                    <button 
                      onClick={() => setView('forgot')}
                      className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-[#e98404] transition-colors"
                    >
                      Forgot Password?
                    </button>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                    <p className="text-[9px] font-black text-blue-400 uppercase tracking-widest mb-1">Demo Credentials</p>
                    <p className="text-[10px] font-bold text-blue-600">User: admin@sandeza.com | Pass: admin</p>
                    <p className="text-[10px] font-bold text-blue-600">MFA Code: 123456</p>
                  </div>
                </motion.div>
              )}

              {view === 'signup' && (
                <motion.div
                  key="signup"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h1 className="text-3xl font-black text-[#002060] tracking-tight">Create Account</h1>
                    <p className="text-slate-400 font-bold">Join the Sandeza Platform</p>
                  </div>

                  <form onSubmit={handleSignup} className="space-y-6">
                    <div className="space-y-4">
                      <div className="relative group">
                        <Users className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                        <input 
                          type="text"
                          required
                          placeholder="Full Name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300"
                        />
                      </div>
                      <div className="relative group">
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                        <input 
                          type="email"
                          required
                          placeholder="Email Address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300"
                        />
                      </div>
                      <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                        <input 
                          type="password"
                          required
                          placeholder="Create Password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full btn-secondary py-5 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-strong disabled:opacity-50"
                    >
                      {isLoading ? (
                        <RefreshCw className="animate-spin" size={20} />
                      ) : (
                        <>
                          Create Account
                          <ArrowRight size={20} strokeWidth={3} />
                        </>
                      )}
                    </button>
                  </form>

                  <button 
                    onClick={() => setView('login')}
                    className="w-full flex items-center justify-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-[#002060] transition-colors"
                  >
                    <ChevronLeft size={16} />
                    Already have an account? Login
                  </button>
                </motion.div>
              )}

              {view === 'sso' && (
                <motion.div
                  key="sso"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h1 className="text-3xl font-black text-[#002060] tracking-tight">Enterprise SSO</h1>
                    <p className="text-slate-400 font-bold">Login with your corporate identity</p>
                  </div>

                  <div className="space-y-4">
                    {ssoConfigs.filter(c => c.enabled).map(config => (
                      <button 
                        key={config.id}
                        onClick={handleSSOLogin}
                        className="w-full flex items-center justify-between p-6 bg-slate-50 border border-slate-100 rounded-[24px] hover:bg-white hover:border-[#002060] hover:shadow-soft transition-all group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                            <Globe size={24} className="text-[#002060]" />
                          </div>
                          <div className="text-left">
                            <p className="text-sm font-black text-[#002060] uppercase tracking-widest">{config.provider}</p>
                            <p className="text-[10px] font-bold text-slate-400">Standard Identity Provider</p>
                          </div>
                        </div>
                        <ArrowRight size={20} className="text-slate-200 group-hover:text-[#002060] group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                    {ssoConfigs.filter(c => c.enabled).length === 0 && (
                      <div className="py-10 text-center space-y-4">
                        <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-200 mx-auto">
                          <Shield size={32} />
                        </div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No SSO providers configured</p>
                      </div>
                    )}
                  </div>

                  <button 
                    onClick={() => setView('login')}
                    className="w-full flex items-center justify-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-[#002060] transition-colors"
                  >
                    <ChevronLeft size={16} />
                    Back to Login
                  </button>
                </motion.div>
              )}

              {view === 'mfa' && (
                <motion.div
                  key="mfa"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h1 className="text-3xl font-black text-[#002060] tracking-tight">2FA Verification</h1>
                    <p className="text-slate-400 font-bold">Enter the 6-digit code from your app</p>
                  </div>

                  <form onSubmit={handleMFAVerify} className="space-y-6">
                    <div className="relative group">
                      <Shield className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                      <input 
                        type="text"
                        required
                        maxLength={6}
                        placeholder="000000"
                        value={mfaCode}
                        onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                        className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-center text-2xl font-black tracking-[0.5em] text-[#002060] placeholder:text-slate-200"
                      />
                    </div>

                    {error && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100"
                      >
                        <AlertCircle size={18} />
                        {error}
                      </motion.div>
                    )}

                    <button 
                      type="submit"
                      disabled={isLoading || mfaCode.length !== 6}
                      className="w-full btn-secondary py-5 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-strong disabled:opacity-50"
                    >
                      {isLoading ? (
                        <RefreshCw className="animate-spin" size={20} />
                      ) : (
                        <>
                          Verify & Sign In
                          <CheckCircle2 size={20} strokeWidth={3} />
                        </>
                      )}
                    </button>
                  </form>

                  <button 
                    onClick={() => {
                      setView('login');
                      setMfaCode('');
                      setError('');
                    }}
                    className="w-full flex items-center justify-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-[#002060] transition-colors"
                  >
                    <ChevronLeft size={16} />
                    Back to Login
                  </button>
                </motion.div>
              )}

              {view === 'forgot' && (
                <motion.div
                  key="forgot"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h1 className="text-3xl font-black text-[#002060] tracking-tight">Reset Password</h1>
                    <p className="text-slate-400 font-bold">Enter your email to receive a reset link</p>
                  </div>

                  <form onSubmit={handleResetRequest} className="space-y-6">
                    <div className="relative group">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                      <input 
                        type="email"
                        required
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300"
                      />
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

                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full btn-secondary py-5 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-strong disabled:opacity-50"
                    >
                      {isLoading ? (
                        <RefreshCw className="animate-spin" size={20} />
                      ) : (
                        <>
                          Send Reset Link
                          <ArrowRight size={20} strokeWidth={3} />
                        </>
                      )}
                    </button>
                  </form>

                  <button 
                    onClick={() => setView('login')}
                    className="w-full flex items-center justify-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-[#002060] transition-colors"
                  >
                    <ChevronLeft size={16} />
                    Back to Login
                  </button>
                </motion.div>
              )}
              {view === 'reset-password' && (
                <motion.div
                  key="reset-password"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="text-center space-y-2">
                    <h1 className="text-3xl font-black text-[#002060] tracking-tight">Set New Password</h1>
                    <p className="text-slate-400 font-bold">Create a strong password for your account</p>
                  </div>

                  <form onSubmit={handlePasswordReset} className="space-y-6">
                    <div className="space-y-4">
                      <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                        <input 
                          type="password"
                          required
                          placeholder="New Password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300"
                        />
                      </div>

                      <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={20} />
                        <input 
                          type="password"
                          required
                          placeholder="Confirm Password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:bg-white focus:border-[#e98404] focus:ring-8 focus:ring-orange-500/5 transition-all text-slate-700 font-bold placeholder:text-slate-300"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={generateComplexPassword}
                        className="text-xs font-bold text-[#e98404] hover:underline self-end"
                      >
                        Suggest Complex Password
                      </button>
                      {suggestedPassword && (
                        <div className="p-3 bg-orange-50 border border-orange-100 rounded-xl text-xs font-mono text-orange-800 break-all">
                          Suggested: {suggestedPassword}
                        </div>
                      )}
                    </div>

                    {error && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100"
                      >
                        <AlertCircle size={18} />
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

                    <button 
                      type="submit"
                      disabled={isLoading}
                      className="w-full btn-secondary py-5 rounded-2xl text-sm font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-strong disabled:opacity-50"
                    >
                      {isLoading ? (
                        <RefreshCw className="animate-spin" size={20} />
                      ) : (
                        <>
                          Reset Password
                          <CheckCircle2 size={20} strokeWidth={3} />
                        </>
                      )}
                    </button>
                  </form>

                  <button 
                    onClick={() => {
                      setView('login');
                      setError('');
                      setSuccess('');
                      setNewPassword('');
                      setConfirmPassword('');
                      setSuggestedPassword('');
                    }}
                    className="w-full flex items-center justify-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest hover:text-[#002060] transition-colors"
                  >
                    <ChevronLeft size={16} />
                    Back to Login
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="p-6 bg-slate-50/50 border-t border-slate-100 text-center">
            <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.3em]">
              Secure <span className="text-[#002060]">Self-Based Authentication</span>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
