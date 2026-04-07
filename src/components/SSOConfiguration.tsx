import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Globe, 
  Shield, 
  Lock, 
  Server, 
  CheckCircle2, 
  AlertCircle,
  ChevronRight,
  Plus,
  Trash2,
  Save,
  Database
} from 'lucide-react';
import { SSOConfig } from '../types';

interface SSOConfigurationProps {
  configs: SSOConfig[];
  onSave: (configs: SSOConfig[]) => void;
}

export const SSOConfiguration: React.FC<SSOConfigurationProps> = ({ configs, onSave }) => {
  const [localConfigs, setLocalConfigs] = useState<SSOConfig[]>(configs);
  const [selectedConfig, setSelectedConfig] = useState<SSOConfig | null>(null);

  const providers = [
    { id: 'AzureAD', name: 'Azure Active Directory', icon: Globe, color: 'blue' },
    { id: 'Okta', name: 'Okta Identity', icon: Shield, color: 'indigo' },
    { id: 'PingID', name: 'Ping ID', icon: Lock, color: 'rose' },
    { id: 'Google', name: 'Google Workspace', icon: Globe, color: 'emerald' },
    { id: 'OnPremAD', name: 'On-Prem Active Directory', icon: Server, color: 'slate' }
  ];

  const handleAddProvider = (providerId: string) => {
    const provider = providers.find(p => p.id === providerId);
    if (!provider) return;

    const newConfig: SSOConfig = {
      id: Math.random().toString(36).substr(2, 9),
      provider: providerId as any,
      enabled: false,
      clientId: '',
      clientSecret: '',
      tenantId: '',
      issuerUrl: '',
      adServer: '',
      adDomain: ''
    };

    setLocalConfigs([...localConfigs, newConfig]);
    setSelectedConfig(newConfig);
  };

  const handleUpdateConfig = (id: string, updates: Partial<SSOConfig>) => {
    const updated = localConfigs.map(c => c.id === id ? { ...c, ...updates } : c);
    setLocalConfigs(updated);
    if (selectedConfig?.id === id) {
      setSelectedConfig({ ...selectedConfig, ...updates });
    }
  };

  const handleDeleteConfig = (id: string) => {
    setLocalConfigs(localConfigs.filter(c => c.id !== id));
    if (selectedConfig?.id === id) {
      setSelectedConfig(null);
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Provider List */}
        <div className="lg:col-span-1 space-y-6">
          <div className="sandeza-card p-6 border-none shadow-soft bg-white/50">
            <h4 className="text-xs font-black text-[#002060] uppercase tracking-widest mb-6 flex items-center gap-2">
              <Plus size={14} className="text-[#e98404]" />
              Add SSO Provider
            </h4>
            <div className="space-y-2">
              {providers.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleAddProvider(p.id)}
                  className="w-full flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:border-[#e98404] hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg bg-${p.color}-50 text-${p.color}-600 flex items-center justify-center`}>
                      <p.icon size={16} />
                    </div>
                    <span className="text-xs font-bold text-slate-600 group-hover:text-[#002060]">{p.name}</span>
                  </div>
                  <Plus size={14} className="text-slate-300 group-hover:text-[#e98404]" />
                </button>
              ))}
            </div>
          </div>

          <div className="sandeza-card p-6 border-none shadow-soft bg-white/50">
            <h4 className="text-xs font-black text-[#002060] uppercase tracking-widest mb-6">Configured Providers</h4>
            <div className="space-y-3">
              {localConfigs.map(config => {
                const provider = providers.find(p => p.id === config.provider);
                return (
                  <button
                    key={config.id}
                    onClick={() => setSelectedConfig(config)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all group ${
                      selectedConfig?.id === config.id 
                        ? 'bg-[#002060] border-[#002060] text-white shadow-lg' 
                        : 'bg-white border-slate-100 text-slate-600 hover:border-[#e98404]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        selectedConfig?.id === config.id ? 'bg-white/10' : `bg-${provider?.color}-50 text-${provider?.color}-600`
                      }`}>
                        {provider && <provider.icon size={16} />}
                      </div>
                      <div className="text-left">
                        <p className="text-xs font-black uppercase tracking-widest">{provider?.name}</p>
                        <p className={`text-[8px] font-bold uppercase tracking-tighter ${
                          selectedConfig?.id === config.id ? 'text-white/60' : 'text-slate-400'
                        }`}>
                          {config.enabled ? 'Enabled' : 'Disabled'}
                        </p>
                      </div>
                    </div>
                    <ChevronRight size={14} className={selectedConfig?.id === config.id ? 'text-white' : 'text-slate-300'} />
                  </button>
                );
              })}
              {localConfigs.length === 0 && (
                <div className="py-10 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-200 mx-auto">
                    <Shield size={24} />
                  </div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">No providers configured</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="lg:col-span-2">
          {selectedConfig ? (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl space-y-10"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-[#002060]`}>
                    {providers.find(p => p.id === selectedConfig.provider)?.icon({ size: 28 })}
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-[#002060]">{providers.find(p => p.id === selectedConfig.provider)?.name}</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">SSO Configuration Settings</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => handleDeleteConfig(selectedConfig.id)}
                    className="p-3 text-slate-300 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                  <div 
                    onClick={() => handleUpdateConfig(selectedConfig.id, { enabled: !selectedConfig.enabled })}
                    className={`w-14 h-8 rounded-full relative cursor-pointer transition-all ${selectedConfig.enabled ? 'bg-emerald-500' : 'bg-slate-200'}`}
                  >
                    <motion.div 
                      animate={{ x: selectedConfig.enabled ? 24 : 4 }}
                      className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-sm" 
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {selectedConfig.provider === 'OnPremAD' ? (
                  <>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">AD Server URL</label>
                      <div className="relative group">
                        <Server className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
                        <input 
                          type="text" 
                          value={selectedConfig.adServer}
                          onChange={(e) => handleUpdateConfig(selectedConfig.id, { adServer: e.target.value })}
                          placeholder="ldap://ad.company.com"
                          className="input-premium pl-14"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">AD Domain</label>
                      <div className="relative group">
                        <Database className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
                        <input 
                          type="text" 
                          value={selectedConfig.adDomain}
                          onChange={(e) => handleUpdateConfig(selectedConfig.id, { adDomain: e.target.value })}
                          placeholder="COMPANY.LOCAL"
                          className="input-premium pl-14"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Client ID</label>
                      <input 
                        type="text" 
                        value={selectedConfig.clientId}
                        onChange={(e) => handleUpdateConfig(selectedConfig.id, { clientId: e.target.value })}
                        className="input-premium"
                        placeholder="Enter Client ID"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Client Secret</label>
                      <div className="relative group">
                        <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#e98404] transition-colors" size={18} />
                        <input 
                          type="password" 
                          value={selectedConfig.clientSecret}
                          onChange={(e) => handleUpdateConfig(selectedConfig.id, { clientSecret: e.target.value })}
                          className="input-premium pl-14"
                          placeholder="••••••••••••••••"
                        />
                      </div>
                    </div>
                    {selectedConfig.provider === 'AzureAD' && (
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Tenant ID</label>
                        <input 
                          type="text" 
                          value={selectedConfig.tenantId}
                          onChange={(e) => handleUpdateConfig(selectedConfig.id, { tenantId: e.target.value })}
                          className="input-premium"
                          placeholder="Enter Tenant ID"
                        />
                      </div>
                    )}
                    {(selectedConfig.provider === 'Okta' || selectedConfig.provider === 'PingID') && (
                      <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Issuer URL</label>
                        <input 
                          type="text" 
                          value={selectedConfig.issuerUrl}
                          onChange={(e) => handleUpdateConfig(selectedConfig.id, { issuerUrl: e.target.value })}
                          className="input-premium"
                          placeholder="https://company.okta.com"
                        />
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="p-6 bg-blue-50 rounded-3xl border border-blue-100 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#002060] text-white flex items-center justify-center">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-[#002060] uppercase tracking-widest">Configuration Ready</p>
                    <p className="text-[10px] font-bold text-blue-600/60">Ensure redirect URIs are configured in your provider portal</p>
                  </div>
                </div>
                <button 
                  onClick={() => onSave(localConfigs)}
                  className="px-8 py-4 bg-[#002060] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:shadow-xl transition-all flex items-center gap-2"
                >
                  <Save size={14} />
                  Save Changes
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="h-full min-h-[500px] sandeza-card border-none shadow-strong bg-white/40 backdrop-blur-xl flex flex-col items-center justify-center text-center p-20 space-y-6">
              <div className="w-24 h-24 rounded-[2.5rem] bg-white shadow-soft flex items-center justify-center text-slate-200">
                <Shield size={48} />
              </div>
              <div className="max-w-xs">
                <h3 className="text-xl font-black text-[#002060] uppercase tracking-widest">Select a Provider</h3>
                <p className="text-slate-400 font-bold text-sm">Configure Single Sign-On to enable secure, unified access for your enterprise users.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
