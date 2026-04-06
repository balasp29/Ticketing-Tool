import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { IncidentList } from './components/IncidentList';
import { IncidentForm } from './components/IncidentForm';
import { ProblemForm } from './components/ProblemForm';
import { ChangeForm } from './components/ChangeForm';
import { ChangeSchedule } from './components/ChangeSchedule';
import { HRCaseForm } from './components/HRCaseForm';
import { CSMCaseForm } from './components/CSMCaseForm';
import { HRSchedule } from './components/HRSchedule';
import { CSMSchedule } from './components/CSMSchedule';
import { CIForm } from './components/CIForm';
import { ModuleView } from './components/ModuleView';
import { Incident, CI, HRCase, CSMCase, Risk, SecurityIncident, Problem, ChangeRequest } from './types';
import { 
  INITIAL_INCIDENTS, 
  INITIAL_CIS, 
  INITIAL_HR_CASES, 
  INITIAL_CSM_CASES, 
  INITIAL_RISKS, 
  INITIAL_SECURITY_INCIDENTS,
  INITIAL_PROBLEMS,
  INITIAL_CHANGES,
  ASSIGNMENT_GROUPS,
  INITIAL_REQUIREMENTS
} from './constants';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Search, 
  HelpCircle, 
  Globe, 
  Layout, 
  Box, 
  Code, 
  Database,
  Ticket,
  AlertTriangle,
  RefreshCw,
  UsersRound,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Plus,
  Cpu,
  List,
  FileText,
  Activity,
  Zap,
  Users,
  Shield,
  Workflow,
  Settings2,
  Settings,
  X,
  Mail,
  CheckCircle,
  Key,
  Link,
  FileCheck,
  ClipboardList,
  Info,
  CheckCircle2,
  AlertCircle,
  Loader2
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [problems, setProblems] = useState<Problem[]>(INITIAL_PROBLEMS);
  const [changes, setChanges] = useState<ChangeRequest[]>(INITIAL_CHANGES);
  const [hrCases, setHrCases] = useState<HRCase[]>(INITIAL_HR_CASES);
  const [csmCases, setCsmCases] = useState<CSMCase[]>(INITIAL_CSM_CASES);
  const [cis, setCis] = useState<CI[]>(INITIAL_CIS);
  
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [selectedChange, setSelectedChange] = useState<ChangeRequest | null>(null);
  const [selectedHRCase, setSelectedHRCase] = useState<HRCase | null>(null);
  const [selectedCSMCase, setSelectedCSMCase] = useState<CSMCase | null>(null);
  const [selectedCI, setSelectedCI] = useState<CI | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSidebarPinned, setIsSidebarPinned] = useState(true);
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<any[]>([]);
  const [activeSettingsTab, setActiveSettingsTab] = useState('general');
  const [selectedIntegration, setSelectedIntegration] = useState<any | null>(null);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [selectedWorkflow, setSelectedWorkflow] = useState<any | null>(null);
  const [isEditingWorkflow, setIsEditingWorkflow] = useState(false);
  const [workflowTab, setWorkflowTab] = useState<'flows' | 'requirements'>('flows');
  const [applications, setApplications] = useState<any[]>([
    { id: '1', name: 'Global Asset Tracker', status: 'Production', users: 450, lastUpdate: '2h ago' },
    { id: '2', name: 'HR Self-Service', status: 'Staging', users: 12, lastUpdate: '1d ago' },
    { id: '3', name: 'Customer Support Portal', status: 'Production', users: 1200, lastUpdate: '5m ago' }
  ]);
  const [workflows, setWorkflows] = useState<any[]>([
    { 
      id: '1', 
      name: 'Incident Auto-Resolution', 
      status: 'Active', 
      triggers: 'New Incident', 
      stepsCount: 12, 
      color: 'emerald',
      requirementId: '1',
      logic: [
        { id: '1', type: 'trigger', label: 'Incident Created', desc: 'Triggered when a new incident is logged' },
        { id: '2', type: 'action', label: 'Identify CI', desc: 'Auto-detect configuration item from description' },
        { id: '3', type: 'condition', label: 'Is Known Error?', desc: 'Check knowledge base for existing solutions' },
        { id: '4', type: 'action', label: 'Apply Fix', desc: 'Execute automated remediation script' },
        { id: '5', type: 'mail', label: 'Notify Requestor', desc: 'Send resolution confirmation email to caller' }
      ]
    },
    { 
      id: '2', 
      name: 'Employee Onboarding', 
      status: 'Active', 
      triggers: 'HR Case Created', 
      stepsCount: 24, 
      color: 'blue',
      requirementId: '2',
      logic: [
        { id: '1', type: 'trigger', label: 'HR Case: Onboarding', desc: 'Triggered on new hire case creation' },
        { id: '2', type: 'action', label: 'Create AD Account', desc: 'Provision Active Directory credentials' },
        { id: '3', type: 'mail', label: 'Welcome Email', desc: 'Send onboarding instructions to new employee' },
        { id: '4', type: 'action', label: 'Order Hardware', desc: 'Trigger procurement workflow for laptop' },
        { id: '5', type: 'action', label: 'Assign Mentor', desc: 'Select team lead for initial guidance' }
      ]
    },
    { 
      id: '3', 
      name: 'Change Approval Cycle', 
      status: 'Draft', 
      triggers: 'Change Request', 
      stepsCount: 8, 
      color: 'orange',
      requirementId: '3',
      logic: [
        { id: '1', type: 'trigger', label: 'Change Submitted', desc: 'Triggered on new change request' },
        { id: '2', type: 'condition', label: 'Risk > Moderate?', desc: 'Evaluate risk score for CAB requirement' },
        { id: '3', type: 'approval', label: 'CAB Approval', desc: 'Request authorization from Change Advisory Board' },
        { id: '4', type: 'mail', label: 'Approval Notification', desc: 'Notify requestor of approval status' },
        { id: '5', type: 'action', label: 'Schedule Window', desc: 'Allocate deployment time in change calendar' }
      ]
    },
    { id: '4', name: 'Security Threat Response', status: 'Active', triggers: 'Security Alert', stepsCount: 15, color: 'rose' },
    { id: '5', name: 'Customer Portal Sync', status: 'Paused', triggers: 'Schedule', stepsCount: 5, color: 'slate' },
    { id: '6', name: 'Database Optimization', status: 'Active', triggers: 'System Health', stepsCount: 3, color: 'indigo' }
  ]);
  const [requirements, setRequirements] = useState<any[]>(INITIAL_REQUIREMENTS);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [activeWorkflowExecution, setActiveWorkflowExecution] = useState<any | null>(null);

  const triggerWorkflow = (triggerName: string, record: any) => {
    const matchingWorkflows = workflows.filter(w => w.triggers === triggerName && w.status === 'Active');
    
    matchingWorkflows.forEach(wf => {
      setActiveWorkflowExecution({
        workflow: wf,
        record: record,
        currentStep: 0,
        status: 'Running'
      });

      const notification = {
        id: Math.random().toString(36).substr(2, 9),
        title: `Workflow Triggered: ${wf.name}`,
        message: `Automation started for ${record.number || record.name || 'new record'}.`,
        type: 'info',
        time: 'Just now'
      };
      setNotifications(prev => [notification, ...prev]);
      
      if (wf.logic) {
        wf.logic.forEach((step: any, idx: number) => {
          setTimeout(() => {
            setActiveWorkflowExecution((prev: any) => prev ? { ...prev, currentStep: idx + 1 } : null);
            
            const stepNotification = {
              id: Math.random().toString(36).substr(2, 9),
              title: `${wf.name}: ${step.label}`,
              message: step.desc,
              type: step.type === 'mail' ? 'success' : 'info',
              time: 'Just now'
            };
            setNotifications(prev => [stepNotification, ...prev]);

            if (idx === wf.logic.length - 1) {
              setTimeout(() => {
                setActiveWorkflowExecution(null);
                setNotifications(prev => [{
                  id: Math.random().toString(36).substr(2, 9),
                  title: `Workflow Completed: ${wf.name}`,
                  message: `All automation steps finished successfully.`,
                  type: 'success',
                  time: 'Just now'
                }, ...prev]);
              }, 2000);
            }
          }, (idx + 1) * 2000);
        });
      } else {
        setTimeout(() => setActiveWorkflowExecution(null), 2000);
      }
    });
  };

  const isSidebarExpanded = isSidebarPinned || isSidebarHovered;

  const handleGlobalSearch = (val: string) => {
    setGlobalSearch(val);
    if (val.length < 2) {
      setSearchSuggestions([]);
      return;
    }

    const suggestions = [
      ...incidents.filter(i => i.number.toLowerCase().includes(val.toLowerCase()) || i.short_description.toLowerCase().includes(val.toLowerCase())).map(i => ({ ...i, type: 'Incident', icon: Ticket })),
      ...problems.filter(p => p.number.toLowerCase().includes(val.toLowerCase()) || p.short_description.toLowerCase().includes(val.toLowerCase())).map(p => ({ ...p, type: 'Problem', icon: AlertTriangle })),
      ...changes.filter(c => c.number.toLowerCase().includes(val.toLowerCase()) || c.short_description.toLowerCase().includes(val.toLowerCase())).map(c => ({ ...c, type: 'Change', icon: RefreshCw })),
      ...hrCases.filter(c => c.number.toLowerCase().includes(val.toLowerCase()) || c.subject.toLowerCase().includes(val.toLowerCase())).map(c => ({ ...c, type: 'HR Case', icon: UsersRound, short_description: c.subject })),
      ...cis.filter(c => c.name.toLowerCase().includes(val.toLowerCase()) || (c.serial_number && c.serial_number.toLowerCase().includes(val.toLowerCase()))).map(c => ({ ...c, type: 'CI', icon: Database, short_description: c.class, number: c.name })),
    ].slice(0, 8);

    setSearchSuggestions(suggestions);
  };

  const handleSelectSuggestion = (suggestion: any) => {
    setGlobalSearch('');
    setSearchSuggestions([]);
    
    if (suggestion.type === 'Incident') {
      setActiveTab('incidents');
      setSelectedIncident(suggestion);
    } else if (suggestion.type === 'Problem') {
      setActiveTab('problems');
      setSelectedProblem(suggestion);
    } else if (suggestion.type === 'Change') {
      setActiveTab('changes');
      setSelectedChange(suggestion);
    } else if (suggestion.type === 'HR Case') {
      setActiveTab('hrsd');
      setSelectedHRCase(suggestion);
    } else if (suggestion.type === 'CI') {
      setActiveTab('cmdb');
      setSelectedCI(suggestion);
    }
  };

  const handleSaveIncident = (data: Partial<Incident>) => {
    if (selectedIncident) {
      setIncidents(prev => prev.map(i => i.id === selectedIncident.id ? { ...i, ...data, sys_updated_on: new Date().toISOString() } as Incident : i));
    } else {
      const newIncident: Incident = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        sys_created_on: new Date().toISOString(),
        sys_updated_on: new Date().toISOString(),
      } as Incident;
      setIncidents(prev => [newIncident, ...prev]);
      triggerWorkflow('New Incident', newIncident);
    }
    setSelectedIncident(null);
    setIsCreating(false);
  };

  const handleSaveProblem = (data: Partial<Problem>) => {
    if (selectedProblem) {
      setProblems(prev => prev.map(p => p.id === selectedProblem.id ? { ...p, ...data } as Problem : p));
    } else {
      const newProblem: Problem = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        sys_created_on: new Date().toISOString(),
      } as Problem;
      setProblems(prev => [newProblem, ...prev]);
    }
    setSelectedProblem(null);
    setIsCreating(false);
  };

  const handleSaveChange = (data: Partial<ChangeRequest>) => {
    if (selectedChange) {
      setChanges(prev => prev.map(c => c.id === selectedChange.id ? { ...c, ...data } as ChangeRequest : c));
    } else {
      const newChange: ChangeRequest = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        sys_created_on: new Date().toISOString(),
      } as ChangeRequest;
      setChanges(prev => [newChange, ...prev]);
      triggerWorkflow('Change Request', newChange);
    }
    setSelectedChange(null);
    setIsCreating(false);
  };

  const handleSaveHRCase = (data: Partial<HRCase>) => {
    if (selectedHRCase) {
      setHrCases(prev => prev.map(c => c.id === selectedHRCase.id ? { ...c, ...data } as HRCase : c));
    } else {
      const newCase: HRCase = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        sys_created_on: new Date().toISOString(),
      } as HRCase;
      setHrCases(prev => [newCase, ...prev]);
      triggerWorkflow('HR Case Created', newCase);
    }
    setSelectedHRCase(null);
    setIsCreating(false);
  };

  const handleSaveCSMCase = (data: Partial<CSMCase>) => {
    if (selectedCSMCase) {
      setCsmCases(prev => prev.map(c => c.id === selectedCSMCase.id ? { ...c, ...data } as CSMCase : c));
    } else {
      const newCase: CSMCase = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        sys_created_on: new Date().toISOString(),
      } as CSMCase;
      setCsmCases(prev => [newCase, ...prev]);
    }
    setSelectedCSMCase(null);
    setIsCreating(false);
  };

  const handleSaveCI = (data: Partial<CI>) => {
    if (selectedCI) {
      setCis(prev => prev.map(c => c.id === selectedCI.id ? { ...c, ...data } as CI : c));
    } else {
      const newCI: CI = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
      } as CI;
      setCis(prev => [newCI, ...prev]);
    }
    setSelectedCI(null);
    setIsCreating(false);
  };

  const renderContent = () => {
    if (activeTab === 'incidents' && (selectedIncident || isCreating)) {
      return (
        <IncidentForm 
          incident={selectedIncident || undefined}
          onBack={() => {
            setSelectedIncident(null);
            setIsCreating(false);
          }}
          onSave={handleSaveIncident}
        />
      );
    }

    if (activeTab === 'problems' && (selectedProblem || isCreating)) {
      return (
        <ProblemForm 
          problem={selectedProblem || undefined}
          onBack={() => {
            setSelectedProblem(null);
            setIsCreating(false);
          }}
          onSave={handleSaveProblem}
        />
      );
    }

    if (activeTab === 'changes' && (selectedChange || isCreating)) {
      return (
        <ChangeForm 
          change={selectedChange || undefined}
          onBack={() => {
            setSelectedChange(null);
            setIsCreating(false);
          }}
          onSave={handleSaveChange}
        />
      );
    }

    if (activeTab === 'hrsd' && (selectedHRCase || isCreating)) {
      return (
        <HRCaseForm 
          hrCase={selectedHRCase || undefined}
          onBack={() => {
            setSelectedHRCase(null);
            setIsCreating(false);
          }}
          onSave={handleSaveHRCase}
        />
      );
    }

    if (activeTab === 'csm' && (selectedCSMCase || isCreating)) {
      return (
        <CSMCaseForm 
          csmCase={selectedCSMCase || undefined}
          onBack={() => {
            setSelectedCSMCase(null);
            setIsCreating(false);
          }}
          onSave={handleSaveCSMCase}
        />
      );
    }

    if (activeTab === 'cmdb' && (selectedCI || isCreating)) {
      return (
        <CIForm 
          ci={selectedCI || undefined}
          onBack={() => {
            setSelectedCI(null);
            setIsCreating(false);
          }}
          onSave={handleSaveCI}
        />
      );
    }

    if (activeTab === 'workflows' && isEditingWorkflow && selectedWorkflow) {
      return (
        <div className="space-y-8 max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsEditingWorkflow(false)}
                className="p-3 bg-white rounded-2xl border border-slate-100 text-slate-400 hover:text-[#002060] transition-all shadow-soft"
              >
                <ChevronLeft size={20} />
              </button>
              <h1 className="text-3xl font-black text-[#002060]">Editing Flow: {selectedWorkflow.name}</h1>
            </div>
            <button 
              onClick={() => setIsEditingWorkflow(false)}
              className="btn-primary px-8 py-4 text-sm font-black uppercase tracking-widest"
            >
              Save & Publish
            </button>
          </div>
          
          <div className="sandeza-card p-1 bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-strong h-[700px] relative">
             <div className="bg-white rounded-[2.2rem] h-full p-10 border border-slate-200/50 relative overflow-y-auto custom-scrollbar">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
                
                <div className="relative z-10 flex flex-col items-center gap-12 py-10">
                  {selectedWorkflow.logic ? (
                    selectedWorkflow.logic.map((node: any, idx: number) => (
                      <React.Fragment key={node.id}>
                        <motion.div 
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className={`w-full max-w-md p-8 rounded-3xl border-2 shadow-lg transition-all hover:scale-105 cursor-pointer ${
                            node.type === 'trigger' ? 'bg-emerald-50 border-emerald-200' :
                            node.type === 'condition' ? 'bg-orange-50 border-orange-200' :
                            'bg-white border-slate-100'
                          }`}
                        >
                          <div className="flex items-start gap-5">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${
                              node.type === 'trigger' ? 'bg-emerald-500 text-white' :
                              node.type === 'condition' ? 'bg-orange-500 text-white' :
                              node.type === 'mail' ? 'bg-blue-500 text-white' :
                              node.type === 'approval' ? 'bg-purple-500 text-white' :
                              'bg-[#002060] text-white'
                            }`}>
                              {node.type === 'trigger' && <Zap size={24} />}
                              {node.type === 'condition' && <Search size={24} />}
                              {node.type === 'mail' && <Mail size={24} />}
                              {node.type === 'approval' && <CheckCircle size={24} />}
                              {node.type === 'action' && <Cpu size={24} />}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{node.type}</span>
                                <span className="text-[10px] font-black text-[#002060]">ID: {node.id}</span>
                              </div>
                              <h4 className="text-lg font-black text-[#002060] mb-1">{node.label}</h4>
                              <p className="text-xs font-bold text-slate-400 leading-relaxed">{node.desc}</p>
                            </div>
                          </div>
                        </motion.div>
                        
                        {idx < selectedWorkflow.logic.length - 1 && (
                          <div className="flex flex-col items-center gap-2">
                            <div className="w-1 h-12 bg-slate-200 rounded-full" />
                            <ChevronDown size={20} className="text-slate-300" />
                          </div>
                        )}
                      </React.Fragment>
                    ))
                  ) : (
                    <div className="text-center space-y-6 mt-20">
                      <div className="w-24 h-24 rounded-3xl bg-slate-50 flex items-center justify-center text-[#e98404] mb-8 border-2 border-dashed border-[#e98404] shadow-lg mx-auto">
                        <Workflow size={40} />
                      </div>
                      <h3 className="text-2xl font-black text-[#002060] mb-4">Interactive Flow Editor</h3>
                      <p className="text-slate-400 font-bold max-w-md mx-auto mb-10">
                        Drag and drop nodes to build your automation logic. This is the live production environment for <span className="text-[#002060]">{selectedWorkflow.name}</span>.
                      </p>
                    </div>
                  )}
                  
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-16 h-16 rounded-full bg-[#002060] text-white shadow-xl flex items-center justify-center hover:bg-[#e98404] transition-all"
                  >
                    <Plus size={32} />
                  </motion.button>
                </div>
             </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'workflows' && selectedWorkflow) {
      return (
        <div className="space-y-8 max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedWorkflow(null)}
                className="p-3 bg-white rounded-2xl border border-slate-100 text-slate-400 hover:text-[#002060] transition-all shadow-soft"
              >
                <ChevronLeft size={20} />
              </button>
              <h1 className="text-3xl font-black text-[#002060]">Workflow: {selectedWorkflow.name}</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="btn-secondary px-6 py-3 text-[10px] font-black uppercase tracking-widest">View History</button>
              <button 
                onClick={() => setIsEditingWorkflow(true)}
                className="btn-primary px-6 py-3 text-[10px] font-black uppercase tracking-widest"
              >
                Edit Flow
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3 space-y-8">
              <div className="sandeza-card p-10 bg-slate-50 min-h-[500px] relative overflow-hidden flex flex-col items-center justify-center border-dashed border-2 border-slate-200">
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-50" />
                <div className="relative z-10 text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-white shadow-strong flex items-center justify-center text-[#002060] mx-auto">
                    <Workflow size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-[#002060]">Visual Flow Designer</h3>
                    <p className="text-slate-400 font-bold max-w-xs mx-auto">Click 'Edit Flow' to modify the automation logic and triggers.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="sandeza-card p-8">
                <h3 className="text-xs font-black text-[#002060] uppercase tracking-widest mb-6">Properties</h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-black uppercase tracking-widest">{selectedWorkflow.status}</span>
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Trigger</p>
                    <p className="text-sm font-bold text-[#002060]">{selectedWorkflow.triggers}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Steps</p>
                    <p className="text-sm font-bold text-[#002060]">{selectedWorkflow.stepsCount} Nodes</p>
                  </div>
                </div>
              </div>

              <div className="sandeza-card p-8 bg-[#002060] text-white">
                <h3 className="text-xs font-black uppercase tracking-widest mb-6">Integrations</h3>
                <div className="space-y-4">
                  {['ServiceNow', 'Slack', 'Jira'].map(int => (
                    <div key={int} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                      <div className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">{int}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'users' && selectedUser) {
      return (
        <div className="space-y-8 max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedUser(null)}
                className="p-3 bg-white rounded-2xl border border-slate-100 text-slate-400 hover:text-[#002060] transition-all shadow-soft"
              >
                <ChevronLeft size={20} />
              </button>
              <h1 className="text-3xl font-black text-[#002060]">User Profile: {selectedUser.name}</h1>
            </div>
            <div className="flex items-center gap-3">
              <button className="btn-secondary px-6 py-3 text-[10px] font-black uppercase tracking-widest">Reset Password</button>
              <button className="btn-primary px-6 py-3 text-[10px] font-black uppercase tracking-widest">Edit Profile</button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-8">
              <div className="sandeza-card p-10 flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-4xl font-black text-white shadow-2xl mb-6">
                  {selectedUser.name.split(' ').map((n: string) => n[0]).join('')}
                </div>
                <h2 className="text-2xl font-black text-[#002060]">{selectedUser.name}</h2>
                <p className="text-slate-400 font-bold mb-6">{selectedUser.email}</p>
                <div className="w-full pt-6 border-t border-slate-50 space-y-4">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-slate-400">Status</span>
                    <span className="text-emerald-500">{selectedUser.status}</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-slate-400">Last Login</span>
                    <span className="text-[#002060]">{selectedUser.lastLogin}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-2 space-y-8">
              <div className="sandeza-card p-10">
                <h3 className="text-xl font-black text-[#002060] uppercase tracking-widest mb-8">Role & Permissions</h3>
                <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#002060] flex items-center justify-center text-white">
                      <Shield size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-[#002060]">{selectedUser.role}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Primary System Role</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-black text-[#e98404] uppercase tracking-widest hover:underline">Change Role</button>
                </div>
                
                <div className="mt-10 space-y-6">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assigned Groups</h4>
                  <div className="flex flex-wrap gap-3">
                    {['Architects', 'IT Managers', 'Security Ops', 'Global Admins'].map(group => (
                      <span key={group} className="px-4 py-2 bg-white border border-slate-100 rounded-xl text-[10px] font-bold text-[#002060] shadow-sm">
                        {group}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (activeTab === 'users' && isCreating) {
      return (
        <div className="space-y-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-[#002060]">New User</h1>
            <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-[#002060] font-bold">Cancel</button>
          </div>
          <div className="sandeza-card p-10 space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Full Name</label>
              <input type="text" className="input-premium" placeholder="e.g. John Doe" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Email Address</label>
              <input type="email" className="input-premium" placeholder="e.g. john@sandeza.io" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Role</label>
              <select className="input-premium">
                <option>Architect</option>
                <option>IT Manager</option>
                <option>Security Analyst</option>
                <option>Support Lead</option>
              </select>
            </div>
            <button 
              onClick={() => {
                setIsCreating(false);
                // In a real app, we'd save here
              }}
              className="btn-primary w-full"
            >
              Create User
            </button>
          </div>
        </div>
      );
    }

    if (activeTab === 'appengine' && isCreating) {
      return (
        <div className="space-y-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-[#002060]">New Application</h1>
            <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-[#002060] font-bold">Cancel</button>
          </div>
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const name = formData.get('name') as string;
              if (name) {
                setApplications(prev => [{
                  id: String(Date.now()),
                  name,
                  status: 'Development',
                  users: 0,
                  lastUpdate: 'Just now'
                }, ...prev]);
                setIsCreating(false);
              }
            }}
            className="sandeza-card p-10 space-y-6"
          >
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Application Name</label>
              <input name="name" type="text" required className="input-premium" placeholder="e.g. Inventory Tracker" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</label>
              <textarea name="description" className="input-premium h-32" placeholder="What does this app do?" />
            </div>
            <button 
              type="submit"
              className="btn-primary w-full"
            >
              Initialize Application
            </button>
          </form>
        </div>
      );
    }

    if (activeTab === 'workflows' && isCreating) {
      return (
        <div className="space-y-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-[#002060]">Create Workflow</h1>
            <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-[#002060] font-bold">Cancel</button>
          </div>
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const name = formData.get('name') as string;
              const triggers = formData.get('trigger') as string;
              if (name) {
                setWorkflows(prev => [{
                  id: String(Date.now()),
                  name,
                  status: 'Draft',
                  triggers: triggers || 'Manual',
                  steps: 1,
                  color: 'slate'
                }, ...prev]);
                setIsCreating(false);
              }
            }}
            className="sandeza-card p-10 space-y-6"
          >
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Workflow Name</label>
              <input name="name" type="text" required className="input-premium" placeholder="e.g. Auto-Approval Flow" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trigger Type</label>
              <select name="trigger" className="input-premium">
                <option value="New Incident">New Incident</option>
                <option value="Record Update">Record Update</option>
                <option value="Schedule">Schedule</option>
                <option value="API Call">API Call</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Integration Endpoint</label>
              <select className="input-premium">
                <option>None</option>
                <option>ServiceNow</option>
                <option>Slack</option>
                <option>Microsoft Teams</option>
                <option>Custom Webhook</option>
              </select>
            </div>
            <button 
              type="submit"
              className="btn-primary w-full"
            >
              Create Workflow
            </button>
          </form>
        </div>
      );
    }

    if (activeTab === 'workflows' && isCreating) {
      return (
        <div className="space-y-8 max-w-2xl mx-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-[#002060]">New Workflow</h1>
            <button onClick={() => setIsCreating(false)} className="text-slate-400 hover:text-[#002060] font-bold">Cancel</button>
          </div>
          <div className="sandeza-card p-10 space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Workflow Name</label>
              <input type="text" className="input-premium" placeholder="e.g. Auto-Approval Flow" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Trigger Type</label>
              <select className="input-premium">
                <option>Record Created</option>
                <option>Record Updated</option>
                <option>Scheduled</option>
                <option>Manual</option>
              </select>
            </div>
            <button 
              onClick={() => {
                setIsCreating(false);
              }}
              className="btn-primary w-full"
            >
              Create Flow
            </button>
          </div>
        </div>
      );
    }

    const handleDashboardAction = (action: string) => {
      switch (action) {
        case 'New Incident':
          setActiveTab('incidents');
          setIsCreating(true);
          break;
        case 'Search CMDB':
          setActiveTab('cmdb');
          break;
        case 'Run Report':
          setActiveTab('analytics');
          break;
        case 'System Health':
          setActiveTab('cmdb');
          break;
      }
    };

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard incidents={incidents} onAction={handleDashboardAction} />;
      case 'incidents':
        return (
          <IncidentList 
            incidents={incidents} 
            onSelect={setSelectedIncident}
            onCreate={() => setIsCreating(true)}
          />
        );
      case 'problems':
        return (
          <ModuleView<Problem>
            title="Problem Management"
            description="Identify and resolve root causes of incidents"
            data={problems}
            onAdd={() => setIsCreating(true)}
            onRowClick={setSelectedProblem}
            columns={[
              { header: 'Number', accessor: 'number', render: (val) => <span className="font-bold text-[#002060]">{val}</span> },
              { header: 'Short Description', accessor: 'short_description' },
              { header: 'Priority', accessor: 'priority' },
              { header: 'Status', accessor: 'status' },
              { header: 'Assigned To', accessor: 'assigned_to' },
            ]}
          />
        );
      case 'changes':
        return (
          <ModuleView<ChangeRequest>
            title="Change Management"
            description="Control the lifecycle of all changes"
            data={changes}
            onAdd={() => setIsCreating(true)}
            onRowClick={setSelectedChange}
            columns={[
              { header: 'Number', accessor: 'number', render: (val) => <span className="font-bold text-[#002060]">{val}</span> },
              { header: 'Short Description', accessor: 'short_description' },
              { header: 'Priority', accessor: 'priority' },
              { header: 'Type', accessor: 'type' },
              { header: 'State', accessor: 'state' },
            ]}
          />
        );
      case 'schedule':
        return <ChangeSchedule changes={changes} />;
      case 'cmdb':
        return (
          <ModuleView<CI>
            title="Configuration Management (CMDB)"
            description="Manage and track all configuration items"
            data={cis}
            onAdd={() => setIsCreating(true)}
            onRowClick={setSelectedCI}
            columns={[
              { header: 'Name', accessor: 'name', render: (val) => <span className="font-bold text-[#002060]">{val}</span> },
              { header: 'Class', accessor: 'class' },
              { header: 'Status', accessor: 'status', render: (val) => (
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                  val === 'Installed' ? 'bg-green-100 text-green-700' : 
                  val === 'Maintenance' ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-100 text-gray-700'
                }`}>{val}</span>
              )},
              { header: 'Manufacturer', accessor: 'manufacturer' },
              { header: 'Location', accessor: 'location' },
              { header: 'IP Address', accessor: 'ip_address' },
            ]}
          />
        );
      case 'hrsd':
        return (
          <ModuleView<HRCase>
            title="HR Service Delivery"
            description="Employee service portal and case management"
            data={hrCases}
            onAdd={() => setIsCreating(true)}
            onRowClick={setSelectedHRCase}
            columns={[
              { header: 'Number', accessor: 'number', render: (val) => <span className="font-bold text-[#002060]">{val}</span> },
              { header: 'Subject', accessor: 'subject' },
              { header: 'Employee', accessor: 'employee' },
              { header: 'Category', accessor: 'category' },
              { header: 'Status', accessor: 'status' },
              { header: 'Priority', accessor: 'priority' },
            ]}
          />
        );
      case 'hr_schedule':
        return <HRSchedule cases={hrCases} />;
      case 'csm':
        return (
          <ModuleView<CSMCase>
            title="Customer Service Management"
            description="Omni-channel support and customer portals"
            data={csmCases}
            onAdd={() => setIsCreating(true)}
            onRowClick={setSelectedCSMCase}
            columns={[
              { header: 'Number', accessor: 'number', render: (val) => <span className="font-bold text-[#002060]">{val}</span> },
              { header: 'Account', accessor: 'account' },
              { header: 'Contact', accessor: 'contact' },
              { header: 'Subject', accessor: 'subject' },
              { header: 'Status', accessor: 'status' },
            ]}
          />
        );
      case 'csm_schedule':
        return <CSMSchedule cases={csmCases} />;
      case 'grc':
        return (
          <ModuleView<Risk>
            title="Governance, Risk & Compliance"
            description="Risk register and policy management"
            data={INITIAL_RISKS}
            columns={[
              { header: 'Name', accessor: 'name', render: (val) => <span className="font-bold text-[#002060]">{val}</span> },
              { header: 'Category', accessor: 'category' },
              { header: 'Impact', accessor: 'impact' },
              { header: 'Likelihood', accessor: 'likelihood' },
              { header: 'Status', accessor: 'status' },
            ]}
          />
        );
      case 'secops':
        return (
          <ModuleView<SecurityIncident>
            title="Security Operations"
            description="Incident response and threat intelligence"
            data={INITIAL_SECURITY_INCIDENTS}
            columns={[
              { header: 'Number', accessor: 'number', render: (val) => <span className="font-bold text-[#002060]">{val}</span> },
              { header: 'Description', accessor: 'short_description' },
              { header: 'Category', accessor: 'category' },
              { header: 'Priority', accessor: 'priority', render: (val) => (
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                  val === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                }`}>{val}</span>
              )},
              { header: 'State', accessor: 'state' },
            ]}
          />
        );
      case 'appengine':
        return (
          <div className="space-y-10 pb-20 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-2">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1"
                >
                  <Cpu size={14} className="fill-[#e98404]" />
                  Low-Code Application Factory
                </motion.div>
                <h1 className="text-6xl font-black text-[#002060] tracking-tighter leading-none">App Engine</h1>
                <p className="text-slate-400 font-bold text-lg max-w-xl">
                  Build, deploy, and scale custom enterprise applications with <span className="text-[#002060]">zero-latency infrastructure</span>.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setIsCreating(true)}
                  className="btn-secondary shadow-strong px-8 py-4 text-sm font-black uppercase tracking-widest flex items-center gap-3"
                >
                  <Plus size={20} strokeWidth={3} />
                  New Application
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3 space-y-8">
                <div className="sandeza-card p-8 border-none shadow-strong bg-white/80 backdrop-blur-xl">
                  <h3 className="text-xs font-black text-[#002060] uppercase tracking-widest mb-6">Active Applications</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {applications.map(app => (
                      <div key={app.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-[#e98404] transition-all group">
                        <div className="flex justify-between items-start mb-4">
                          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#002060] shadow-sm">
                            <Layout size={20} />
                          </div>
                          <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                            app.status === 'Production' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                          }`}>
                            {app.status}
                          </span>
                        </div>
                        <h4 className="text-sm font-black text-[#002060] mb-1">{app.name}</h4>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter mb-4">{app.users} Active Users</p>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                          <span className="text-[9px] font-bold text-slate-300">Updated {app.lastUpdate}</span>
                          <button className="text-[9px] font-black text-[#e98404] uppercase tracking-widest hover:underline">Edit App</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="sandeza-card p-1 bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-strong">
                  <div className="bg-white rounded-[2.2rem] p-10 min-h-[600px] border border-slate-200/50 flex flex-col items-center justify-center text-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
                    <div className="relative z-10">
                      <div className="w-24 h-24 rounded-3xl bg-slate-50 flex items-center justify-center text-slate-200 mb-8 border-2 border-dashed border-slate-200 group-hover:border-[#e98404] group-hover:text-[#e98404] transition-all duration-500">
                        <Layout size={40} />
                      </div>
                      <h3 className="text-2xl font-black text-[#002060] mb-4">Visual Canvas Designer</h3>
                      <p className="text-slate-400 font-bold max-w-md mx-auto mb-10">
                        Drag and drop components from the library to start building your user interface.
                      </p>
                      <div className="flex items-center gap-4 justify-center">
                        <button className="px-8 py-4 bg-[#002060] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:shadow-xl transition-all">
                          Open Designer
                        </button>
                        <button className="px-8 py-4 bg-white border border-slate-100 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all">
                          View Templates
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="sandeza-card p-8 border-none shadow-strong bg-white/80 backdrop-blur-xl">
                  <h3 className="text-xs font-black text-[#002060] uppercase tracking-widest mb-6 flex items-center gap-2">
                    <Box size={16} className="text-[#e98404]" />
                    UI Components
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { name: 'Data Table', icon: List },
                      { name: 'Input Form', icon: FileText },
                      { name: 'Analytics Chart', icon: Activity },
                      { name: 'Action Button', icon: Zap },
                      { name: 'Media Gallery', icon: Globe },
                      { name: 'User Profile', icon: Users }
                    ].map(comp => (
                      <motion.div 
                        key={comp.name} 
                        whileHover={{ x: 5 }}
                        onClick={() => alert(`${comp.name} added to visual canvas designer.`)}
                        className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl flex items-center gap-4 cursor-grab active:cursor-grabbing hover:bg-white hover:border-[#e98404] hover:shadow-soft transition-all group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 group-hover:text-[#e98404] shadow-sm transition-colors">
                          <comp.icon size={18} />
                        </div>
                        <span className="text-xs font-bold text-slate-600 group-hover:text-[#002060]">{comp.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="sandeza-card p-8 border-none shadow-strong bg-white/80 backdrop-blur-xl">
                  <h3 className="text-xs font-black text-[#002060] uppercase tracking-widest mb-6 flex items-center gap-2">
                    <Shield size={16} className="text-[#e98404]" />
                    Logic & Data
                  </h3>
                  <div className="space-y-4">
                    <button className="w-full flex items-center justify-between p-5 bg-blue-50/50 border border-blue-100 text-blue-700 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-100 transition-all group">
                      <div className="flex items-center gap-3">
                        <Code size={18} />
                        Business Rule
                      </div>
                      <Plus size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                    <button className="w-full flex items-center justify-between p-5 bg-orange-50/50 border border-orange-100 text-orange-700 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-orange-100 transition-all group">
                      <div className="flex items-center gap-3">
                        <Database size={18} />
                        Connect Table
                      </div>
                      <Plus size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'workflows':
        return (
          <div className="space-y-10 pb-20 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-2">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1"
                >
                  <Workflow size={14} className="fill-[#e98404]" />
                  Process Orchestration Engine
                </motion.div>
                <h1 className="text-6xl font-black text-[#002060] tracking-tighter leading-none">Workflows</h1>
                <p className="text-slate-400 font-bold text-lg max-w-xl">
                  Automate complex business processes with <span className="text-[#002060]">intelligent flow designers</span>.
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-slate-100 p-1.5 rounded-2xl flex items-center gap-1 shadow-inner">
                  <button 
                    onClick={() => setWorkflowTab('flows')}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      workflowTab === 'flows' ? 'bg-white text-[#002060] shadow-soft' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Automation Flows
                  </button>
                  <button 
                    onClick={() => setWorkflowTab('requirements')}
                    className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      workflowTab === 'requirements' ? 'bg-white text-[#002060] shadow-soft' : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    Business Requirements
                  </button>
                </div>
                <button 
                  onClick={() => setIsCreating(true)}
                  className="btn-secondary shadow-strong px-8 py-4 text-sm font-black uppercase tracking-widest flex items-center gap-3"
                >
                  <Plus size={20} strokeWidth={3} />
                  {workflowTab === 'flows' ? 'Create Workflow' : 'New Requirement'}
                </button>
              </div>
            </div>

            {workflowTab === 'flows' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {workflows.map((flow, idx) => (
                  <motion.div
                    key={flow.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => setSelectedWorkflow(flow)}
                    className="sandeza-card p-8 border-none shadow-strong bg-white/80 backdrop-blur-xl hover:shadow-hover transition-all group cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-8">
                      <div className={`w-12 h-12 rounded-2xl bg-${flow.color}-50 text-${flow.color}-600 flex items-center justify-center group-hover:bg-${flow.color}-600 group-hover:text-white transition-all`}>
                        <Workflow size={24} />
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        flow.status === 'Active' ? 'bg-emerald-50 text-emerald-600' :
                        flow.status === 'Draft' ? 'bg-orange-50 text-orange-600' :
                        'bg-slate-50 text-slate-400'
                      }`}>
                        {flow.status}
                      </span>
                    </div>
                    <h3 className="text-xl font-black text-[#002060] mb-2 group-hover:text-[#e98404] transition-colors">{flow.name}</h3>
                    <p className="text-xs font-bold text-slate-400 mb-6">Trigger: <span className="text-[#002060]">{flow.triggers}</span></p>
                    
                    {flow.requirementId && (
                      <div className="flex items-center gap-2 mb-6 p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <FileCheck size={14} className="text-[#e98404]" />
                        <span className="text-[9px] font-black text-[#002060] uppercase tracking-widest">
                          Linked to {requirements.find(r => r.id === flow.requirementId)?.number}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {[1, 2, 3].map(i => (
                            <div key={i} className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white" />
                          ))}
                        </div>
                        <span className="text-[10px] font-bold text-slate-300">+{flow.stepsCount} steps</span>
                      </div>
                      <button className="p-2 text-slate-300 hover:text-[#002060] transition-colors">
                        <Settings2 size={16} />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="sandeza-card border-none shadow-strong bg-white/80 backdrop-blur-xl overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Identifier</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Requirement Title</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Priority</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Owner</th>
                    </tr>
                  </thead>
                  <tbody>
                    {requirements.map((req, idx) => (
                      <motion.tr 
                        key={req.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        className="border-b border-slate-50 hover:bg-slate-50/50 transition-all cursor-pointer group"
                      >
                        <td className="px-8 py-6">
                          <span className="text-sm font-black text-[#002060]">{req.number}</span>
                        </td>
                        <td className="px-8 py-6">
                          <div>
                            <p className="text-sm font-bold text-[#002060] mb-1">{req.title}</p>
                            <p className="text-[10px] font-bold text-slate-400 truncate max-w-xs">{req.description}</p>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                            req.priority === 'Critical' ? 'bg-red-50 text-red-600' :
                            req.priority === 'High' ? 'bg-orange-50 text-orange-600' :
                            'bg-blue-50 text-blue-600'
                          }`}>
                            {req.priority}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                            req.status === 'Implemented' ? 'bg-emerald-50 text-emerald-600' :
                            req.status === 'Approved' ? 'bg-blue-50 text-blue-600' :
                            'bg-slate-50 text-slate-400'
                          }`}>
                            {req.status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-sm font-bold text-slate-600">{req.owner}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );
      case 'users':
        return (
          <ModuleView<any>
            title="Users & Roles"
            description="Manage platform access, permissions, and organizational hierarchy."
            data={[
              { id: '1', name: 'Admin User', email: 'admin@sandeza.io', role: 'Architect', status: 'Active', lastLogin: '2m ago' },
              { id: '2', name: 'Sarah Jenkins', email: 's.jenkins@sandeza.io', role: 'IT Manager', status: 'Active', lastLogin: '1h ago' },
              { id: '3', name: 'Michael Chen', email: 'm.chen@sandeza.io', role: 'Security Analyst', status: 'Active', lastLogin: '15m ago' },
              { id: '4', name: 'Emma Wilson', email: 'e.wilson@sandeza.io', role: 'HR Specialist', status: 'Inactive', lastLogin: '3d ago' },
              { id: '5', name: 'David Miller', email: 'd.miller@sandeza.io', role: 'Support Lead', status: 'Active', lastLogin: '5m ago' },
            ]}
            onAdd={() => setIsCreating(true)}
            onRowClick={setSelectedUser}
            columns={[
              { header: 'Name', accessor: 'name', render: (val) => (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-[10px] font-black text-[#002060]">
                    {val.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <span className="font-bold text-[#002060]">{val}</span>
                </div>
              )},
              { header: 'Email', accessor: 'email' },
              { header: 'Role', accessor: 'role', render: (val) => (
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest">
                  {val}
                </span>
              )},
              { header: 'Status', accessor: 'status', render: (val) => (
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${val === 'Active' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  <span>{val}</span>
                </div>
              )},
              { header: 'Last Login', accessor: 'lastLogin' },
            ]}
          />
        );
      case 'settings':
        return (
          <div className="space-y-10 pb-20 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="space-y-2">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 text-[#e98404] font-black text-[10px] uppercase tracking-[0.3em] mb-1"
                >
                  <Settings size={14} className="fill-[#e98404]" />
                  Global System Configuration
                </motion.div>
                <h1 className="text-6xl font-black text-[#002060] tracking-tighter leading-none">Settings</h1>
                <p className="text-slate-400 font-bold text-lg max-w-xl">
                  Configure platform behavior, security protocols, and <span className="text-[#002060]">integration endpoints</span>.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-1 space-y-4">
                {[
                  { id: 'general', label: 'General Configuration', icon: Settings2 },
                  { id: 'security', label: 'Security & Privacy', icon: Shield },
                  { id: 'notifications', label: 'Notification Rules', icon: Bell },
                  { id: 'integrations', label: 'API & Integrations', icon: Zap },
                  { id: 'branding', label: 'Branding & UI', icon: Layout },
                  { id: 'advanced', label: 'Advanced System', icon: Cpu }
                ].map((item) => (
                  <button 
                    key={item.id}
                    onClick={() => setActiveSettingsTab(item.id)}
                    className={`w-full flex items-center justify-between p-6 rounded-3xl transition-all border ${
                      activeSettingsTab === item.id 
                        ? 'bg-[#002060] text-white border-[#002060] shadow-lg' 
                        : 'bg-white text-slate-500 border-slate-100 hover:border-[#002060] hover:text-[#002060] shadow-soft'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <item.icon size={20} />
                      <span className="text-sm font-black uppercase tracking-widest">{item.label}</span>
                    </div>
                    <ChevronRight size={16} className={activeSettingsTab === item.id ? 'text-white' : 'text-slate-300'} />
                  </button>
                ))}
              </div>

              <div className="lg:col-span-2 space-y-8">
                <div className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl">
                  <h3 className="text-xl font-black text-[#002060] uppercase tracking-widest mb-10">
                    {activeSettingsTab === 'general' && 'General Configuration'}
                    {activeSettingsTab === 'security' && 'Security & Privacy'}
                    {activeSettingsTab === 'notifications' && 'Notification Rules'}
                    {activeSettingsTab === 'integrations' && 'API & Integrations'}
                    {activeSettingsTab === 'branding' && 'Branding & UI'}
                    {activeSettingsTab === 'advanced' && 'Advanced System'}
                  </h3>
                  
                  <div className="space-y-8">
                    {activeSettingsTab === 'general' && (
                      <>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Instance Name</label>
                            <input type="text" defaultValue="Sandeza Production" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-[#e98404] font-bold text-[#002060]" />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Time Zone</label>
                            <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-[#e98404] font-bold text-[#002060]">
                              <option>UTC (Coordinated Universal Time)</option>
                              <option>EST (Eastern Standard Time)</option>
                              <option>PST (Pacific Standard Time)</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-6 pt-8 border-t border-slate-50">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-black text-[#002060] uppercase tracking-widest">Assignment Groups</h4>
                            <button className="text-[10px] font-black text-[#e98404] uppercase tracking-widest hover:underline">+ Add Group</button>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {ASSIGNMENT_GROUPS.map(group => (
                              <div key={group} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between group">
                                <span className="text-xs font-bold text-[#002060]">{group}</span>
                                <button className="text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all">
                                  <X size={14} />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Banner Message</label>
                          <textarea rows={3} defaultValue="Welcome to the Sandeza Enterprise Platform. All systems are operating within normal parameters." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-[#e98404] font-bold text-[#002060] resize-none" />
                        </div>
                      </>
                    )}

                    {activeSettingsTab === 'integrations' && (
                      <div className="space-y-6">
                        {selectedIntegration ? (
                          <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-8"
                          >
                            <div className="flex items-center justify-between">
                              <button 
                                onClick={() => setSelectedIntegration(null)}
                                className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-[#002060] transition-colors"
                              >
                                <ChevronLeft size={14} />
                                Back to Integrations
                              </button>
                              <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Active Connection</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-6 p-8 bg-[#002060] rounded-[2.5rem] text-white shadow-xl">
                              <div className="w-16 h-16 rounded-3xl bg-white/10 flex items-center justify-center backdrop-blur-md">
                                <selectedIntegration.icon size={32} />
                              </div>
                              <div>
                                <h3 className="text-2xl font-black tracking-tight">{selectedIntegration.name} Configuration</h3>
                                <p className="text-white/60 text-xs font-bold uppercase tracking-widest">Enterprise API Endpoint: v2.4.1</p>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                  <Link size={14} />
                                  API Endpoint URL
                                </label>
                                <input 
                                  type="text" 
                                  defaultValue={`https://api.${selectedIntegration.name.toLowerCase().replace(' ', '')}.com/v1`}
                                  className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-[#e98404] font-bold text-[#002060]" 
                                />
                              </div>
                              <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                  <Key size={14} />
                                  API Secret Key
                                </label>
                                <div className="relative">
                                  <input 
                                    type="password" 
                                    defaultValue="••••••••••••••••"
                                    className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-[#e98404] font-bold text-[#002060]" 
                                  />
                                  <button className="absolute right-5 top-1/2 -translate-y-1/2 text-[10px] font-black text-[#e98404] uppercase tracking-widest">Show</button>
                                </div>
                              </div>
                              <div className="md:col-span-2 space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Authentication Method</label>
                                <div className="grid grid-cols-3 gap-4">
                                  {['OAuth 2.0', 'API Key', 'Bearer Token'].map(method => (
                                    <button 
                                      key={method}
                                      className={`p-4 rounded-2xl border font-black text-[10px] uppercase tracking-widest transition-all ${
                                        method === 'OAuth 2.0' ? 'bg-[#002060] text-white border-[#002060]' : 'bg-white text-slate-400 border-slate-100 hover:border-[#002060]'
                                      }`}
                                    >
                                      {method}
                                    </button>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div className="p-6 bg-emerald-50 rounded-3xl border border-emerald-100 flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                                  <RefreshCw size={20} />
                                </div>
                                <div>
                                  <p className="text-xs font-black text-emerald-700 uppercase tracking-widest">Connection Verified</p>
                                  <p className="text-[10px] font-bold text-emerald-600/60">Last successful sync: 2 minutes ago</p>
                                </div>
                              </div>
                              <button className="px-6 py-3 bg-white text-emerald-600 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm hover:shadow-md transition-all">Test Connection</button>
                            </div>
                          </motion.div>
                        ) : (
                          <div className="space-y-8">
                            <div className="sandeza-card p-8 border-none shadow-soft bg-white/50">
                              <div className="flex items-center justify-between mb-6">
                                <div>
                                  <h4 className="text-sm font-black text-[#002060] uppercase tracking-widest">Platform API Keys</h4>
                                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Manage keys for external access to Sandeza API</p>
                                </div>
                                <button className="btn-secondary px-6 py-2 text-[10px]">Generate New Key</button>
                              </div>
                              <div className="space-y-3">
                                <div className="p-4 bg-white rounded-2xl border border-slate-100 flex items-center justify-between group">
                                  <div className="flex items-center gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-[#002060]">
                                      <Key size={16} />
                                    </div>
                                    <div>
                                      <p className="text-xs font-bold text-[#002060]">Production_Main_Key</p>
                                      <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest">Created 12 days ago • Never expires</p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-3">
                                    <code className="px-3 py-1 bg-slate-50 rounded-lg text-[10px] font-mono text-slate-400">sk_live_••••••••••••••••</code>
                                    <button className="text-slate-300 hover:text-[#002060] transition-colors"><X size={14} /></button>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-6">
                              <h4 className="text-sm font-black text-[#002060] uppercase tracking-widest ml-1">External Integrations</h4>
                              {[
                                { name: 'ServiceNow Hub', status: 'Connected', icon: RefreshCw },
                                { name: 'Azure Active Directory', status: 'Connected', icon: Users },
                                { name: 'Slack Notifications', status: 'Disconnected', icon: Bell },
                                { name: 'Splunk SIEM', status: 'Connected', icon: Shield }
                              ].map(integration => (
                              <div key={integration.name} className="flex items-center justify-between p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:border-[#e98404] transition-all">
                                <div className="flex items-center gap-4">
                                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#002060] shadow-sm group-hover:scale-110 transition-transform">
                                    <integration.icon size={20} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-black text-[#002060]">{integration.name}</p>
                                    <p className={`text-[9px] font-black uppercase tracking-widest ${integration.status === 'Connected' ? 'text-emerald-500' : 'text-rose-500'}`}>
                                      {integration.status}
                                    </p>
                                  </div>
                                </div>
                                <button 
                                  onClick={() => setSelectedIntegration(integration)}
                                  className="px-6 py-2 bg-white border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#002060] hover:text-white hover:border-[#002060] transition-all"
                                >
                                  Configure
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                    {activeSettingsTab !== 'general' && activeSettingsTab !== 'integrations' && (
                      <div className="p-20 flex flex-col items-center justify-center text-center space-y-6">
                        <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center text-slate-200">
                          <Settings2 size={40} />
                        </div>
                        <div>
                          <h4 className="text-lg font-black text-[#002060] uppercase tracking-widest">Module Under Maintenance</h4>
                          <p className="text-slate-400 font-bold">This settings module is being updated for v4.1</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                      <div>
                        <p className="text-sm font-black text-[#002060] mb-1">Maintenance Mode</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Restrict access to administrators only</p>
                      </div>
                      <div className="w-14 h-8 bg-slate-200 rounded-full relative cursor-pointer">
                        <div className="absolute left-1 top-1 w-6 h-6 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                  </div>
                  <div className="mt-12 pt-10 border-t border-slate-100 flex justify-end gap-4">
                    <button className="px-8 py-4 bg-slate-50 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all">Discard Changes</button>
                    <button 
                      onClick={() => {
                        alert('Configuration saved successfully!');
                      }}
                      className="px-8 py-4 bg-[#002060] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg hover:shadow-xl transition-all"
                    >
                      Save Configuration
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard incidents={incidents} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex selection:bg-orange-100 selection:text-[#e98404]">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedIncident(null);
          setSelectedProblem(null);
          setSelectedChange(null);
          setSelectedHRCase(null);
          setSelectedCSMCase(null);
          setSelectedCI(null);
          setSelectedUser(null);
          setSelectedWorkflow(null);
          setIsEditingWorkflow(false);
          setIsCreating(false);
        }} 
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        isPinned={isSidebarPinned}
        setIsPinned={setIsSidebarPinned}
        onHoverChange={setIsSidebarHovered}
      />
      
      <main 
        className="flex-1 min-h-screen flex flex-col relative transition-all duration-300 ease-in-out"
        style={{ marginLeft: isSidebarExpanded ? '260px' : '80px' }}
      >
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#002060] rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-[#002060] rounded-full opacity-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#002060] rounded-full opacity-10" />
        </div>

        {/* Top Header */}
        <header className="h-16 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-8 sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-6 flex-1 max-w-2xl">
            <div className="relative w-full group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#e98404] transition-colors" size={16} />
              <input 
                type="text" 
                placeholder="Search records, people, and knowledge..."
                value={globalSearch}
                onChange={(e) => handleGlobalSearch(e.target.value)}
                className="w-full pl-11 pr-6 py-2 bg-slate-100/50 border border-transparent rounded-xl focus:bg-white focus:border-slate-200 focus:ring-4 focus:ring-orange-500/5 focus:outline-none transition-all text-xs font-medium text-slate-700 placeholder:text-slate-400"
              />

              <AnimatePresence>
                {searchSuggestions.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50"
                  >
                    <div className="p-2">
                      {searchSuggestions.map((s, i) => {
                        const Icon = s.icon;
                        return (
                          <button
                            key={i}
                            onClick={() => handleSelectSuggestion(s)}
                            className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl transition-all group text-left"
                          >
                            <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-[#002060] group-hover:text-white transition-colors">
                              <Icon size={14} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-black text-[#e98404] uppercase tracking-wider">{s.type}</span>
                                <span className="text-xs font-bold text-[#002060]">{s.number}</span>
                              </div>
                              <p className="text-[11px] text-slate-500 truncate">{s.short_description}</p>
                            </div>
                            <ChevronRight size={14} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-all" />
                          </button>
                        );
                      })}
                    </div>
                    <div className="bg-slate-50 p-3 border-t border-slate-100">
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest text-center">
                        Press Enter to see all results
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="relative">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowNotifications(!showNotifications);
                    setShowHelp(false);
                  }}
                  className={`p-2 text-slate-400 hover:text-[#002060] hover:bg-slate-100 rounded-lg transition-all relative group ${showNotifications ? 'bg-slate-100 text-[#002060]' : ''}`}
                >
                  <Bell size={18} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white shadow-sm"></span>
                </button>
                
                <AnimatePresence>
                  {showNotifications && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-bold text-sm text-[#002060]">Notifications</h3>
                          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">3 New</span>
                        </div>
                        <div className="space-y-3">
                          {[
                            { title: 'New Incident Assigned', time: '2m ago', desc: 'INC0010045 has been assigned to your group.' },
                            { title: 'Change Approved', time: '15m ago', desc: 'CHG0030012 has been approved by CAB.' },
                            { title: 'System Alert', time: '1h ago', desc: 'Database latency is higher than normal.' }
                          ].map((n, i) => (
                            <div key={i} className="p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer border border-transparent hover:border-slate-100">
                              <div className="flex justify-between items-start mb-1">
                                <p className="text-xs font-bold text-slate-800">{n.title}</p>
                                <span className="text-[9px] text-slate-400">{n.time}</span>
                              </div>
                              <p className="text-[10px] text-slate-500 leading-relaxed">{n.desc}</p>
                            </div>
                          ))}
                        </div>
                        <button className="w-full mt-4 py-2 text-[10px] font-bold text-slate-400 hover:text-[#e98404] transition-colors uppercase tracking-widest border-t border-slate-100 pt-3">
                          View All Notifications
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowHelp(!showHelp);
                    setShowNotifications(false);
                  }}
                  className={`p-2 text-slate-400 hover:text-[#002060] hover:bg-slate-100 rounded-lg transition-all ${showHelp ? 'bg-slate-100 text-[#002060]' : ''}`}
                >
                  <HelpCircle size={18} />
                </button>

                <AnimatePresence>
                  {showHelp && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setShowHelp(false)} />
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50"
                      >
                        <h3 className="font-bold text-sm text-[#002060] mb-3">Help & Support</h3>
                        <div className="space-y-1">
                          {['Documentation', 'Video Tutorials', 'Community Forum', 'Contact Support', 'Keyboard Shortcuts'].map((item) => (
                            <button key={item} className="w-full text-left px-3 py-2 text-xs text-slate-600 hover:bg-slate-50 hover:text-[#e98404] rounded-lg transition-all">
                              {item}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            </div>
            
            <div className="h-6 w-px bg-slate-200 mx-1"></div>
            
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="text-right hidden xl:block">
                <p className="text-xs font-bold text-[#002060] group-hover:text-[#e98404] transition-colors">Admin User</p>
                <p className="text-[9px] text-slate-400 uppercase font-medium tracking-wider">System Admin</p>
              </div>
              <div className="w-9 h-9 rounded-xl border border-slate-100 p-0.5 group-hover:border-[#e98404] transition-all shadow-sm">
                <img 
                  src="https://api.dicebear.com/7.x/avataaars/svg?seed=Admin" 
                  alt="Avatar" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-[10px] bg-blue-50 object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-10 flex-1 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab + (selectedIncident?.id || '') + isCreating}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="px-10 py-6 bg-white/50 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest relative z-10">
          <p>© 2024 Sandeza Platform • Enterprise Service OS</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-[#e98404] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#e98404] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#e98404] transition-colors">Support</a>
          </div>
        </footer>
      </main>
      <AnimatePresence>
        {activeWorkflowExecution && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] w-full max-w-xl"
          >
            <div className="bg-[#002060] text-white p-6 rounded-[2.5rem] shadow-2xl border border-white/10 backdrop-blur-xl flex items-center gap-6">
              <div className="w-16 h-16 rounded-3xl bg-white/10 flex items-center justify-center relative">
                <Loader2 size={32} className="animate-spin text-[#e98404]" />
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-4 border-[#002060] flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-sm font-black uppercase tracking-widest">Executing: {activeWorkflowExecution.workflow.name}</h4>
                  <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Step {activeWorkflowExecution.currentStep + 1} of {activeWorkflowExecution.workflow.logic?.length || 0}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((activeWorkflowExecution.currentStep + 1) / (activeWorkflowExecution.workflow.logic?.length || 1)) * 100}%` }}
                    className="h-full bg-[#e98404] rounded-full shadow-lg"
                  />
                </div>
                <p className="text-[10px] font-bold text-blue-200 uppercase tracking-tighter">
                  {activeWorkflowExecution.workflow.logic?.[activeWorkflowExecution.currentStep]?.label || 'Initializing automation...'}
                </p>
              </div>
              <button 
                onClick={() => setActiveWorkflowExecution(null)}
                className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed top-24 right-10 z-[90] flex flex-col gap-4 pointer-events-none">
        <AnimatePresence>
          {notifications.slice(0, 5).map((notif, idx) => (
            <motion.div 
              key={notif.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="pointer-events-auto w-80 p-5 bg-white rounded-3xl shadow-strong border border-slate-100 flex gap-4 group"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                notif.type === 'success' ? 'bg-emerald-50 text-emerald-500' :
                notif.type === 'error' ? 'bg-rose-50 text-rose-500' :
                'bg-blue-50 text-blue-500'
              }`}>
                {notif.type === 'success' ? <CheckCircle2 size={20} /> :
                 notif.type === 'error' ? <AlertCircle size={20} /> :
                 <Info size={20} />}
              </div>
              <div className="flex-1 min-w-0">
                <h5 className="text-xs font-black text-[#002060] mb-1 truncate">{notif.title}</h5>
                <p className="text-[10px] font-bold text-slate-400 leading-tight">{notif.message}</p>
              </div>
              <button 
                onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
                className="text-slate-200 hover:text-slate-400 opacity-0 group-hover:opacity-100 transition-all"
              >
                <X size={14} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
