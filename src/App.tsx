import React, { useState, useEffect } from 'react';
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
import { ServiceCatalog } from './components/ServiceCatalog';
import { KnowledgeBase } from './components/KnowledgeBase';
import { RequestList } from './components/RequestList';
import { RequestForm } from './components/RequestForm';
import { Login } from './components/Login';
import { UserManagement } from './components/UserManagement';
import { ResetPasswordModal } from './components/ResetPasswordModal';
import { ModuleView } from './components/ModuleView';
import { SSOConfiguration } from './components/SSOConfiguration';
import { GroupManagement } from './components/GroupManagement';
import { RiskForm } from './components/RiskForm';
import { SecurityIncidentForm } from './components/SecurityIncidentForm';
import { Incident, CI, HRCase, CSMCase, Risk, SecurityIncident, Problem, ChangeRequest, ServiceRequest, CatalogItem, User, SSOConfig, AssignmentGroup } from './types';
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
  INITIAL_GROUPS,
  INITIAL_REQUIREMENTS,
  INITIAL_CATALOG_ITEMS,
  INITIAL_SERVICE_REQUESTS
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
  Loader2,
  Edit,
  Trash2,
  ShoppingCart
} from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'System Administrator', email: 'admin@sandeza.com', password: 'admin', role: 'Admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin', mfaEnabled: true, status: 'Active', lastLogin: 'Just now' },
    { id: '2', name: 'John Tech', email: 'john.tech@sandeza.com', password: 'password', role: 'ITIL', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john', mfaEnabled: false, status: 'Active', lastLogin: '2h ago' },
    { id: '3', name: 'Sarah Manager', email: 'sarah.manager@sandeza.com', password: 'password', role: 'Manager', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah', mfaEnabled: true, status: 'Active', lastLogin: '1d ago' },
    { id: '4', name: 'HR Specialist', email: 'hr@sandeza.com', password: 'password', role: 'HR Manager', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hr', mfaEnabled: false, status: 'Active', lastLogin: '3h ago' },
    { id: '5', name: 'Security Analyst', email: 'secops@sandeza.com', password: 'password', role: 'Security Admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sec', mfaEnabled: true, status: 'Active', lastLogin: '15m ago' },
    { id: '6', name: 'Dev Ops', email: 'dev@sandeza.com', password: 'password', role: 'Developer', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dev', mfaEnabled: true, status: 'Active', lastLogin: '5m ago' },
    { id: '7', name: 'End User', email: 'user@sandeza.com', password: 'password', role: 'User', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user', mfaEnabled: false, status: 'Active', lastLogin: '1h ago' },
    { id: '8', name: 'Auditor', email: 'auditor@sandeza.com', password: 'password', role: 'Auditor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=audit', mfaEnabled: true, status: 'Active', lastLogin: '2d ago' }
  ]);
  const [activeUser, setActiveUser] = useState<User | null>(null);
  const [groups, setGroups] = useState<AssignmentGroup[]>(INITIAL_GROUPS);
  const [risks, setRisks] = useState<Risk[]>(INITIAL_RISKS);
  const [securityIncidents, setSecurityIncidents] = useState<SecurityIncident[]>(INITIAL_SECURITY_INCIDENTS);
  const [selectedRisk, setSelectedRisk] = useState<Risk | null>(null);
  const [selectedSecurityIncident, setSelectedSecurityIncident] = useState<SecurityIncident | null>(null);

  useEffect(() => {
    if (!activeUser && users.length > 0) {
      setActiveUser(users[0]);
    }
  }, [users, activeUser]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [incidents, setIncidents] = useState<Incident[]>(INITIAL_INCIDENTS);
  const [problems, setProblems] = useState<Problem[]>(INITIAL_PROBLEMS);
  const [changes, setChanges] = useState<ChangeRequest[]>(INITIAL_CHANGES);
  const [hrCases, setHrCases] = useState<HRCase[]>(INITIAL_HR_CASES);
  const [csmCases, setCsmCases] = useState<CSMCase[]>(INITIAL_CSM_CASES);
  const [cis, setCis] = useState<CI[]>(INITIAL_CIS);
  const [requests, setRequests] = useState<ServiceRequest[]>(INITIAL_SERVICE_REQUESTS);
  
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [selectedChange, setSelectedChange] = useState<ChangeRequest | null>(null);
  const [selectedHRCase, setSelectedHRCase] = useState<HRCase | null>(null);
  const [selectedCSMCase, setSelectedCSMCase] = useState<CSMCase | null>(null);
  const [selectedCI, setSelectedCI] = useState<CI | null>(null);
  const [selectedRequest, setSelectedRequest] = useState<ServiceRequest | null>(null);
  const [selectedCatalogItem, setSelectedCatalogItem] = useState<CatalogItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSidebarPinned, setIsSidebarPinned] = useState(true);
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<any[]>([]);
  const [isMaintenanceMode, setIsMaintenanceMode] = useState(false);
  const [activeSettingsTab, setActiveSettingsTab] = useState('general');
  const [ssoConfigs, setSsoConfigs] = useState<SSOConfig[]>([]);
  const [selectedIntegration, setSelectedIntegration] = useState<any | null>(null);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [selectedWorkflow, setSelectedWorkflow] = useState<any | null>(null);
  const [isEditingWorkflow, setIsEditingWorkflow] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedApp, setSelectedApp] = useState<any | null>(null);
  const [isEditingApp, setIsEditingApp] = useState(false);
  const [activeAppStudioTab, setActiveAppStudioTab] = useState<'overview' | 'tables' | 'flows' | 'ui'>('overview');
  const [workflowTab, setWorkflowTab] = useState<'flows' | 'requirements'>('flows');
  const [appTables, setAppTables] = useState<any[]>([
    { 
      id: '1', 
      name: 'Incidents', 
      fields: [
        { id: 'f1', name: 'Number', type: 'String', length: 40 },
        { id: 'f2', name: 'Short Description', type: 'String', length: 160 },
        { id: 'f3', name: 'Priority', type: 'Choice', options: ['Low', 'Medium', 'High', 'Critical'] }
      ] 
    },
    { 
      id: '2', 
      name: 'Assets', 
      fields: [
        { id: 'f4', name: 'Asset Tag', type: 'String', length: 20 },
        { id: 'f5', name: 'Model', type: 'Reference', table: 'Models' },
        { id: 'f6', name: 'Assigned To', type: 'Reference', table: 'Users' }
      ] 
    }
  ]);
  const [appForms, setAppForms] = useState<any[]>([
    {
      id: '1',
      name: 'Incident Form',
      fields: [
        { id: 'ff1', label: 'Short Description', type: 'text', required: true },
        { id: 'ff2', label: 'Category', type: 'dropdown', options: ['Hardware', 'Software', 'Network'] },
        { id: 'ff3', label: 'Priority', type: 'dropdown', options: ['1 - Critical', '2 - High', '3 - Moderate', '4 - Low'] }
      ]
    }
  ]);
  const [isAddingField, setIsAddingField] = useState<string | null>(null); // tableId or formId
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
    { id: '6', name: 'Database Optimization', status: 'Active', triggers: 'System Health', stepsCount: 3, color: 'indigo' },
    { 
      id: '8', 
      name: 'Auto-Incident Creation', 
      status: 'Active', 
      triggers: 'System Health', 
      stepsCount: 5, 
      color: 'rose',
      logic: [
        { id: '1', type: 'trigger', label: 'System Health Alert', desc: 'Critical failure detected in production' },
        { id: '2', type: 'action', label: 'Create Incident', desc: 'Auto-generate incident for on-call rotation' },
        { id: '3', type: 'mail', label: 'Alert On-Call', desc: 'Send urgent notification to SRE team' }
      ]
    },
    { id: '7', name: 'Service Request Fulfillment', status: 'Active', triggers: 'Service Request', stepsCount: 8, color: 'emerald' }
  ]);
  const [requirements, setRequirements] = useState<any[]>(INITIAL_REQUIREMENTS);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [activeWorkflowExecution, setActiveWorkflowExecution] = useState<any | null>(null);
  const [selectedApiEndpoint, setSelectedApiEndpoint] = useState<any | null>(null);
  const [apiResponse, setApiResponse] = useState<any | null>(null);
  const [assignmentGroups, setAssignmentGroups] = useState<string[]>(ASSIGNMENT_GROUPS);
  const [distributionLists, setDistributionLists] = useState<any[]>([
    { name: 'it-alerts@sandeza.com', members: 12 },
    { name: 'hr-notifications@sandeza.com', members: 5 },
    { name: 'security-ops@sandeza.com', members: 8 }
  ]);
  
  // Settings States
  const [primaryColor, setPrimaryColor] = useState('#002060');
  const [accentColor, setAccentColor] = useState('#e98404');
  const [logoUrl, setLogoUrl] = useState('https://api.dicebear.com/7.x/shapes/svg?seed=sandeza&backgroundColor=002060');
  const [isPreviewLogoOpen, setIsPreviewLogoOpen] = useState(false);
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [ssoEnforced, setSsoEnforced] = useState(false);
  const [ipAllowlist, setIpAllowlist] = useState('192.168.1.0/24, 10.0.0.0/8');
  const [sessionTimeout, setSessionTimeout] = useState('30 Minutes');
  const [instanceName, setInstanceName] = useState('Sandeza Production');
  const [timeZone, setTimeZone] = useState('UTC (Coordinated Universal Time)');
  const [notificationRules, setNotificationRules] = useState([
    { name: 'Incident Assigned', trigger: 'Assignment Group Change', status: 'Enabled', icon: 'Mail' },
    { name: 'Approval Required', trigger: 'Workflow State: Pending Approval', status: 'Enabled', icon: 'CheckCircle2' },
    { name: 'SLA Breach Warning', trigger: 'SLA > 75%', status: 'Enabled', icon: 'AlertCircle' },
    { name: 'System Maintenance', trigger: 'Manual Trigger', status: 'Disabled', icon: 'Settings2' }
  ]);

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
            
            let stepType: 'success' | 'info' | 'error' = 'info';
            let customMessage = step.desc;

            if (step.type === 'mail') stepType = 'success';
            if (step.type === 'api') {
              stepType = 'info';
              customMessage = `Calling external API: ${step.config?.endpoint || 'https://api.sandeza.com/v1/sync'}`;
            }
            if (step.type === 'condition') {
              stepType = 'info';
              customMessage = `Evaluating condition: ${step.config?.condition || 'priority == "Critical"'}`;
            }

            const stepNotification = {
              id: Math.random().toString(36).substr(2, 9),
              title: `${wf.name}: ${step.label}`,
              message: customMessage,
              type: stepType,
              time: 'Just now'
            };
            setNotifications(prev => [stepNotification, ...prev]);

            if (idx === wf.logic.length - 1) {
              setTimeout(() => {
                // Perform action based on workflow
                if (wf.name === 'Incident Auto-Resolution' && triggerName === 'New Incident') {
                  setIncidents(prev => prev.map(inc => 
                    inc.id === record.id ? { ...inc, status: 'Resolved', sys_updated_on: new Date().toISOString() } : inc
                  ));
                } else if (wf.name === 'Employee Onboarding' && triggerName === 'HR Case Created') {
                  // Create a new user as part of onboarding
                  const newUser: User = {
                    id: Math.random().toString(),
                    name: record.employee || 'New Employee',
                    email: `${(record.employee || 'employee').toLowerCase().replace(' ', '.')}@sandeza.com`,
                    role: 'User',
                    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${record.employee || 'new'}`,
                    mfaEnabled: false
                  };
                  setUsers(prev => [...prev, newUser]);
                } else if (wf.name === 'Service Request Fulfillment' && triggerName === 'Service Request') {
                  setRequests(prev => prev.map(req => 
                    req.id === record.id ? { ...req, state: 'Fulfillment', sys_updated_on: new Date().toISOString() } : req
                  ));
                } else if (wf.name === 'Auto-Incident Creation' && triggerName === 'System Health') {
                  const newInc: Incident = {
                    id: Math.random().toString(),
                    number: 'INC000' + Math.floor(Math.random() * 10000),
                    short_description: `System Health Alert: ${record.name || 'Critical Failure'}`,
                    description: `Automated incident created by workflow ${wf.name} due to system health alert.`,
                    caller: 'System Automation',
                    priority: 'Critical',
                    status: 'New',
                    category: 'System',
                    sys_created_on: new Date().toISOString(),
                    sys_updated_on: new Date().toISOString()
                  };
                  setIncidents(prev => [newInc, ...prev]);
                }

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

      // Rule Engine Simulation: Auto-Assignment based on Priority
      if (newIncident.priority === 'Critical' || newIncident.priority === 'High') {
        newIncident.assignment_group = 'Service Desk';
        newIncident.assigned_to = activeUser?.name || 'Admin User';
        
        setNotifications(prev => [{
          id: Math.random().toString(36).substr(2, 9),
          title: 'Rule Engine: Auto-Assignment',
          message: `Priority is ${newIncident.priority}. Automatically assigned to Service Desk.`,
          type: 'info',
          time: 'Just now'
        }, ...prev]);
      }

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

  const handleSaveRequest = (data: Partial<ServiceRequest>) => {
    if (selectedRequest) {
      setRequests(prev => prev.map(r => r.id === selectedRequest.id ? { ...r, ...data, sys_updated_on: new Date().toISOString() } as ServiceRequest : r));
    } else {
      const newRequest: ServiceRequest = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        sys_created_on: new Date().toISOString(),
        sys_updated_on: new Date().toISOString(),
      } as ServiceRequest;
      setRequests(prev => [newRequest, ...prev]);
      triggerWorkflow('Service Request', newRequest);
    }
    setSelectedRequest(null);
    setSelectedCatalogItem(null);
    setIsCreating(false);
  };

  const handleUpdateUser = (userId: string, data: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...data } : u));
    if (activeUser?.id === userId) {
      setActiveUser(prev => prev ? { ...prev, ...data } : null);
    }
  };

  const handleUpdateGroup = (groupId: string, data: Partial<AssignmentGroup>) => {
    setGroups(prev => prev.map(g => g.id === groupId ? { ...g, ...data } : g));
  };

  const handleEditGroupFromSettings = (group: AssignmentGroup) => {
    setActiveTab('groups');
    // We need a way to tell GroupManagement to start editing this group
    // For now, we'll just navigate there, but ideally we'd pass state
  };

  const handleCreateGroup = (group: Omit<AssignmentGroup, 'id'>) => {
    const newGroup = { ...group, id: String(Date.now()) };
    setGroups(prev => [newGroup, ...prev]);
  };

  const handleSaveWorkflow = (workflow: any) => {
    setWorkflows(prev => {
      const exists = prev.find(w => w.id === workflow.id);
      if (exists) {
        return prev.map(w => w.id === workflow.id ? workflow : w);
      }
      return [...prev, workflow];
    });
    setIsEditingWorkflow(false);
    setSelectedWorkflow(null);
    setNotifications(prev => [{
      id: Math.random().toString(36).substr(2, 9),
      title: 'Workflow Saved',
      message: `Changes to ${workflow.name} have been published successfully.`,
      type: 'success',
      time: 'Just now'
    }, ...prev]);
  };

  const handleSaveSSOConfigs = (configs: SSOConfig[]) => {
    setSsoConfigs(configs);
    setNotifications(prev => [{
      id: Math.random().toString(36).substr(2, 9),
      title: 'SSO Configuration Saved',
      message: 'Single Sign-On settings have been updated.',
      type: 'success',
      time: 'Just now'
    }, ...prev]);
  };

  const renderContent = () => {
    if (activeTab === 'incidents' && (selectedIncident || isCreating)) {
      return (
        <IncidentForm 
          incident={selectedIncident || undefined}
          activeUser={activeUser}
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
          activeUser={activeUser}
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
          activeUser={activeUser}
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
          activeUser={activeUser}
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

    if (activeTab === 'catalog') {
      if (selectedCatalogItem || isCreating) {
        return (
          <RequestForm 
            catalogItem={selectedCatalogItem || undefined}
            activeUser={activeUser}
            onBack={() => {
              setSelectedCatalogItem(null);
              setIsCreating(false);
            }}
            onSave={handleSaveRequest}
          />
        );
      }
      return (
        <ServiceCatalog 
          onSelectItem={(item) => setSelectedCatalogItem(item)}
        />
      );
    }

    if (activeTab === 'requests') {
      if (selectedRequest || isCreating) {
        return (
          <RequestForm 
            request={selectedRequest || undefined}
            activeUser={activeUser}
            onBack={() => {
              setSelectedRequest(null);
              setIsCreating(false);
            }}
            onSave={handleSaveRequest}
          />
        );
      }
      return (
        <RequestList 
          requests={requests}
          onSelectRequest={(req) => setSelectedRequest(req)}
          onCreateRequest={() => setActiveTab('catalog')}
        />
      );
    }

    if (activeTab === 'users') {
      return (
        <UserManagement 
          users={users}
          onUpdateUser={handleUpdateUser}
        />
      );
    }

    if (activeTab === 'workflows' && isEditingWorkflow && selectedWorkflow) {
      const selectedNode = selectedWorkflow.logic?.find((n: any) => n.id === selectedNodeId);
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
            <div className="flex items-center gap-4">
              <div className="relative group">
                <button 
                  className="btn-secondary px-6 py-4 text-xs font-black uppercase tracking-widest flex items-center gap-2"
                >
                  <Plus size={16} />
                  Add Step
                </button>
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
                  {[
                    { id: 'trigger', label: 'Trigger', icon: Zap, color: 'text-emerald-500' },
                    { id: 'action', label: 'Action', icon: Cpu, color: 'text-[#002060]' },
                    { id: 'condition', label: 'Condition', icon: AlertTriangle, color: 'text-orange-500' },
                    { id: 'mail', label: 'Mail', icon: Mail, color: 'text-blue-500' },
                    { id: 'approval', label: 'Approval', icon: CheckCircle, color: 'text-purple-500' },
                    { id: 'api', label: 'API Call', icon: Globe, color: 'text-indigo-500' },
                    { id: 'form', label: 'Input Form', icon: ClipboardList, color: 'text-rose-500' }
                  ].map(type => (
                    <button
                      key={type.id}
                      onClick={() => {
                        const newNode = {
                          id: Math.random().toString(36).substr(2, 9),
                          type: type.id,
                          label: `New ${type.label}`,
                          desc: `Configure this ${type.id} step`,
                          config: {}
                        };
                        setSelectedWorkflow({
                          ...selectedWorkflow,
                          logic: [...(selectedWorkflow.logic || []), newNode],
                          stepsCount: (selectedWorkflow.logic?.length || 0) + 1
                        });
                        setSelectedNodeId(newNode.id);
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-slate-50 flex items-center gap-3 transition-colors"
                    >
                      <type.icon size={16} className={type.color} />
                      <span className="text-xs font-black text-[#002060] uppercase tracking-wider">{type.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => handleSaveWorkflow(selectedWorkflow)}
                className="btn-primary px-8 py-4 text-sm font-black uppercase tracking-widest"
              >
                Save & Publish
              </button>
            </div>
          </div>
          
          <div className="flex gap-6 h-[750px]">
            <div className="flex-1 sandeza-card p-1 bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-strong relative">
               <div className="bg-white rounded-[2.2rem] h-full p-10 border border-slate-200/50 relative overflow-y-auto custom-scrollbar">
                  <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
                  
                  <div className="relative z-10 flex flex-col items-center gap-0 py-10">
                    {selectedWorkflow.logic?.length > 0 ? (
                      <div className="w-full max-w-2xl space-y-0">
                        {/* Trigger Section */}
                        <div className="mb-12 relative">
                          <div className="absolute left-1/2 -bottom-12 w-0.5 h-12 bg-slate-200 -translate-x-1/2" />
                          <div className="flex items-center gap-4 mb-4">
                            <div className="w-8 h-8 rounded-full bg-[#002060] text-white flex items-center justify-center text-[10px] font-black shadow-lg">T</div>
                            <h3 className="text-xs font-black text-[#002060] uppercase tracking-widest">Trigger</h3>
                          </div>
                          {selectedWorkflow.logic.filter((n: any) => n.type === 'trigger').map((node: any) => (
                            <motion.div 
                              key={node.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              onClick={() => setSelectedNodeId(node.id)}
                              className={`p-8 rounded-3xl border-2 shadow-lg transition-all hover:scale-[1.02] cursor-pointer relative group ${
                                selectedNodeId === node.id ? 'ring-4 ring-[#e98404] ring-offset-4' : ''
                              } bg-emerald-50 border-emerald-200`}
                            >
                              <div className="flex items-start gap-5">
                                <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md">
                                  <Zap size={24} />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Trigger</span>
                                    <span className="text-[10px] font-black text-[#002060]">ID: {node.id}</span>
                                  </div>
                                  <h4 className="text-lg font-black text-[#002060] mb-1">{node.label}</h4>
                                  <p className="text-xs font-bold text-slate-400 leading-relaxed">{node.desc}</p>
                                </div>
                              </div>
                            </motion.div>
                          ))}
                        </div>

                        {/* Actions Section */}
                        <div className="space-y-12">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="w-8 h-8 rounded-full bg-[#002060] text-white flex items-center justify-center text-[10px] font-black shadow-lg">A</div>
                            <h3 className="text-xs font-black text-[#002060] uppercase tracking-widest">Actions</h3>
                          </div>
                          {selectedWorkflow.logic.filter((n: any) => n.type !== 'trigger').map((node: any, idx: number) => (
                            <div key={node.id} className="relative">
                              {idx < selectedWorkflow.logic.filter((n: any) => n.type !== 'trigger').length - 1 && (
                                <div className="absolute left-1/2 -bottom-12 w-0.5 h-12 bg-slate-200 -translate-x-1/2" />
                              )}
                              <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                onClick={() => setSelectedNodeId(node.id)}
                                className={`p-8 rounded-3xl border-2 shadow-lg transition-all hover:scale-[1.02] cursor-pointer relative group ${
                                  selectedNodeId === node.id ? 'ring-4 ring-[#e98404] ring-offset-4' : ''
                                } ${
                                  node.type === 'condition' ? 'bg-orange-50 border-orange-200' :
                                  'bg-white border-slate-100'
                                }`}
                              >
                                <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-[10px] font-black text-slate-400">
                                  {idx + 1}
                                </div>
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const newLogic = selectedWorkflow.logic.filter((n: any) => n.id !== node.id);
                                    setSelectedWorkflow({
                                      ...selectedWorkflow,
                                      logic: newLogic,
                                      stepsCount: newLogic.length
                                    });
                                    if (selectedNodeId === node.id) setSelectedNodeId(null);
                                  }}
                                  className="absolute -right-3 -top-3 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110"
                                >
                                  <X size={14} />
                                </button>
                                <div className="flex items-start gap-5">
                                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-md ${
                                    node.type === 'condition' ? 'bg-orange-500 text-white' :
                                    node.type === 'mail' ? 'bg-blue-500 text-white' :
                                    node.type === 'approval' ? 'bg-purple-500 text-white' :
                                    node.type === 'api' ? 'bg-indigo-500 text-white' :
                                    'bg-[#002060] text-white'
                                  }`}>
                                    {node.type === 'condition' && <AlertTriangle size={24} />}
                                    {node.type === 'mail' && <Mail size={24} />}
                                    {node.type === 'approval' && <CheckCircle size={24} />}
                                    {node.type === 'action' && <Cpu size={24} />}
                                    {node.type === 'api' && <Globe size={24} />}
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
                            </div>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="text-center space-y-6 mt-20">
                        <div className="w-24 h-24 rounded-3xl bg-slate-50 flex items-center justify-center text-[#e98404] mb-8 border-2 border-dashed border-[#e98404] shadow-lg mx-auto">
                          <Workflow size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-[#002060] mb-4">Interactive Flow Editor</h3>
                        <p className="text-slate-400 font-bold max-w-md mx-auto mb-10">
                          Add steps to build your automation logic. Click on a node to configure its properties.
                        </p>
                      </div>
                    )}
                  </div>
               </div>
            </div>

            {selectedNode && (
              <motion.div 
                initial={{ x: 300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="w-96 sandeza-card p-8 bg-white rounded-[2.5rem] shadow-strong border border-slate-200/50 overflow-y-auto custom-scrollbar"
              >
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-black text-[#002060] uppercase tracking-wider">Configure Step</h3>
                  <button onClick={() => setSelectedNodeId(null)} className="text-slate-400 hover:text-rose-500 transition-colors">
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Step Type</label>
                    <div className="grid grid-cols-5 gap-2">
                      {[
                        { id: 'trigger', icon: Zap },
                        { id: 'action', icon: Cpu },
                        { id: 'condition', icon: AlertTriangle },
                        { id: 'mail', icon: Mail },
                        { id: 'approval', icon: CheckCircle },
                        { id: 'api', icon: Globe }
                      ].map(t => (
                        <button
                          key={t.id}
                          onClick={() => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, type: t.id } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className={`p-3 rounded-xl flex items-center justify-center transition-all ${
                            selectedNode.type === t.id 
                              ? 'bg-[#002060] text-white shadow-lg' 
                              : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                          }`}
                        >
                          <t.icon size={18} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Label</label>
                    <input 
                      type="text" 
                      value={selectedNode.label}
                      onChange={(e) => {
                        const newLogic = selectedWorkflow.logic.map((n: any) => 
                          n.id === selectedNodeId ? { ...n, label: e.target.value } : n
                        );
                        setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                      }}
                      className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</label>
                    <textarea 
                      value={selectedNode.desc}
                      onChange={(e) => {
                        const newLogic = selectedWorkflow.logic.map((n: any) => 
                          n.id === selectedNodeId ? { ...n, desc: e.target.value } : n
                        );
                        setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                      }}
                      rows={3}
                      className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all resize-none"
                    />
                  </div>

                  {selectedNode.type === 'condition' && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Field to Evaluate</label>
                        <select 
                          value={selectedNode.config?.field || 'priority'}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, field: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        >
                          <option value="priority">Priority</option>
                          <option value="status">Status</option>
                          <option value="category">Category</option>
                          <option value="assignment_group">Assignment Group</option>
                          <option value="caller">Caller</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Operator</label>
                        <select 
                          value={selectedNode.config?.operator || '=='}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, operator: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        >
                          <option value="==">is</option>
                          <option value="!=">is not</option>
                          <option value="contains">contains</option>
                          <option value="starts_with">starts with</option>
                          <option value="is_empty">is empty</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Value</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Critical"
                          value={selectedNode.config?.value || ''}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, value: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {selectedNode.type === 'api' && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Endpoint URL</label>
                        <input 
                          type="text" 
                          placeholder="https://api.example.com/v1/..."
                          value={selectedNode.config?.endpoint || ''}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, endpoint: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">HTTP Method</label>
                        <select 
                          value={selectedNode.config?.method || 'POST'}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, method: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        >
                          <option value="GET">GET</option>
                          <option value="POST">POST</option>
                          <option value="PUT">PUT</option>
                          <option value="DELETE">DELETE</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {selectedNode.type === 'mail' && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">To</label>
                        <input 
                          type="text" 
                          placeholder="e.g. {{caller_email}}"
                          value={selectedNode.config?.to || ''}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, to: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Subject</label>
                        <input 
                          type="text" 
                          value={selectedNode.config?.subject || ''}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, subject: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {selectedNode.type === 'condition' && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Field</label>
                          <select 
                            value={selectedNode.config?.field || ''}
                            onChange={(e) => {
                              const newLogic = selectedWorkflow.logic.map((n: any) => 
                                n.id === selectedNodeId ? { ...n, config: { ...n.config, field: e.target.value } } : n
                              );
                              setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                            }}
                            className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                          >
                            <option value="priority">Priority</option>
                            <option value="category">Category</option>
                            <option value="state">State</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Operator</label>
                          <select 
                            value={selectedNode.config?.operator || ''}
                            onChange={(e) => {
                              const newLogic = selectedWorkflow.logic.map((n: any) => 
                                n.id === selectedNodeId ? { ...n, config: { ...n.config, operator: e.target.value } } : n
                              );
                              setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                            }}
                            className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                          >
                            <option value="equals">Equals</option>
                            <option value="contains">Contains</option>
                            <option value="exists">Exists</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedNode.type === 'approval' && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Approver Group</label>
                        <select 
                          value={selectedNode.config?.approverGroup || ''}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, approverGroup: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        >
                          <option value="it_managers">IT Managers</option>
                          <option value="security_team">Security Team</option>
                          <option value="hr_admins">HR Admins</option>
                        </select>
                      </div>
                    </div>
                  )}
                   {selectedNode.type === 'form' && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Form Name</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Asset Verification Form"
                          value={selectedNode.config?.formName || ''}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, formName: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Assignee</label>
                        <select 
                          value={selectedNode.config?.assignee || ''}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, assignee: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                        >
                          <option value="caller">Caller</option>
                          <option value="assigned_to">Assigned To</option>
                          <option value="manager">Manager</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Instructions</label>
                        <textarea 
                          placeholder="Please provide additional details..."
                          value={selectedNode.config?.instructions || ''}
                          onChange={(e) => {
                            const newLogic = selectedWorkflow.logic.map((n: any) => 
                              n.id === selectedNodeId ? { ...n, config: { ...n.config, instructions: e.target.value } } : n
                            );
                            setSelectedWorkflow({ ...selectedWorkflow, logic: newLogic });
                          }}
                          className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all min-h-[100px]"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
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
              <button 
                onClick={() => setIsResetModalOpen(true)}
                className="btn-secondary px-6 py-3 text-[10px] font-black uppercase tracking-widest"
              >
                Reset Password
              </button>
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

          <AnimatePresence>
            {isResetModalOpen && (
              <ResetPasswordModal 
                user={selectedUser}
                onClose={() => setIsResetModalOpen(false)}
                onReset={(userId, newPassword) => {
                  handleUpdateUser(userId, { 
                    password: newPassword,
                    lastPasswordReset: new Date().toISOString()
                  });
                }}
              />
            )}
          </AnimatePresence>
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
      case 'portal':
        const recentRequests = [
          ...requests.filter(r => r.requested_for === activeUser?.name || r.opened_by === activeUser?.name).map(r => ({ id: r.number, title: r.short_description, status: r.state, date: r.sys_created_on })),
          ...incidents.filter(i => i.caller === activeUser?.name).map(i => ({ id: i.number, title: i.short_description, status: i.status, date: i.sys_created_on }))
        ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 3);

        return (
          <div className="space-y-12 pb-20 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="relative h-80 rounded-[3rem] overflow-hidden shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
                alt="Portal Hero" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#002060] via-[#002060]/80 to-transparent flex flex-col justify-center px-16">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <h1 className="text-5xl font-black text-white tracking-tighter leading-none">How can we help you today?</h1>
                  <p className="text-white/60 text-lg font-bold max-w-md">Search our knowledge base or request a service from our catalog.</p>
                  <div className="relative max-w-xl mt-8">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40" size={20} />
                    <input 
                      type="text" 
                      placeholder="Search for services, articles, or tickets..."
                      className="w-full pl-14 pr-8 py-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder:text-white/30 focus:outline-none focus:bg-white/20 transition-all text-sm font-bold"
                    />
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Report an Issue', desc: 'Something is broken or not working as expected.', icon: AlertTriangle, color: 'rose', action: () => { setActiveTab('incidents'); setIsCreating(true); } },
                { title: 'Request a Service', desc: 'Order new hardware, software, or access.', icon: ShoppingCart, color: 'emerald', action: () => setActiveTab('catalog') },
                { title: 'Knowledge Base', desc: 'Find answers and troubleshooting guides.', icon: Globe, color: 'blue', action: () => setActiveTab('knowledge') }
              ].map((card, i) => (
                <motion.div
                  key={card.title}
                  onClick={card.action}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="sandeza-card p-10 border-none shadow-strong bg-white/80 backdrop-blur-xl hover:shadow-hover transition-all group cursor-pointer text-center"
                >
                  <div className={`w-20 h-20 rounded-[2rem] bg-${card.color}-50 text-${card.color}-500 flex items-center justify-center mx-auto mb-8 group-hover:bg-${card.color}-500 group-hover:text-white transition-all shadow-sm`}>
                    <card.icon size={32} />
                  </div>
                  <h3 className="text-2xl font-black text-[#002060] mb-3 group-hover:text-[#e98404] transition-colors">{card.title}</h3>
                  <p className="text-sm font-bold text-slate-400 leading-relaxed">{card.desc}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-8">
                <div className="flex items-center justify-between px-2">
                  <h2 className="text-xl font-black text-[#002060] uppercase tracking-widest">My Recent Requests</h2>
                  <button onClick={() => setActiveTab('requests')} className="text-xs font-black text-[#e98404] uppercase tracking-widest hover:underline">View All</button>
                </div>
                <div className="space-y-4">
                  {recentRequests.length > 0 ? recentRequests.map(req => (
                    <div key={req.id} className="p-6 bg-white rounded-[2.5rem] shadow-soft border border-slate-100 flex items-center justify-between hover:border-[#e98404] transition-all group">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-[#002060] group-hover:text-white transition-all">
                          {req.id.startsWith('REQ') ? <ShoppingCart size={20} /> : <Ticket size={20} />}
                        </div>
                        <div>
                          <p className="text-sm font-black text-[#002060]">{req.title}</p>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-[10px] font-black text-[#e98404] uppercase tracking-widest">{req.id}</span>
                            <span className="text-[10px] font-bold text-slate-300">•</span>
                            <span className="text-[10px] font-bold text-slate-400">{new Date(req.date).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        req.status === 'Resolved' || req.status === 'Closed' ? 'bg-emerald-50 text-emerald-600' :
                        req.status === 'In Progress' ? 'bg-blue-50 text-blue-600' :
                        'bg-slate-50 text-slate-400'
                      }`}>
                        {req.status}
                      </span>
                    </div>
                  )) : (
                    <div className="p-10 bg-white rounded-[2.5rem] shadow-soft border border-slate-100 text-center">
                      <p className="text-xs font-black text-slate-300 uppercase tracking-widest">No recent requests found</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-8">
                <h2 className="text-xl font-black text-[#002060] uppercase tracking-widest px-2">Popular Articles</h2>
                <div className="sandeza-card p-8 border-none shadow-strong bg-white/80 backdrop-blur-xl space-y-6">
                  {[
                    'How to reset your SSO password',
                    'Setting up MFA on your mobile device',
                    'Remote work security guidelines',
                    'Ordering office supplies via catalog'
                  ].map((article, i) => (
                    <div key={i} className="flex items-start gap-4 group cursor-pointer">
                      <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-[#e98404] group-hover:text-white transition-all shrink-0">
                        <FileText size={14} />
                      </div>
                      <p className="text-xs font-bold text-slate-600 group-hover:text-[#002060] transition-colors leading-relaxed">{article}</p>
                    </div>
                  ))}
                  <button className="w-full py-4 bg-slate-50 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#002060] hover:text-white transition-all">Browse Knowledge Base</button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'knowledge':
        return <KnowledgeBase />;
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
              { header: 'Assignment Group', accessor: 'assignment_group' },
              { header: 'Assigned To', accessor: 'assigned_to' },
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
              { header: 'Assignment Group', accessor: 'assignment_group' },
              { header: 'Assigned To', accessor: 'assigned_to' },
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
              { header: 'Assignment Group', accessor: 'assignment_group' },
              { header: 'Assigned To', accessor: 'assigned_to' },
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
            data={risks}
            onAdd={() => setIsCreating(true)}
            onRowClick={setSelectedRisk}
            columns={[
              { header: 'Name', accessor: 'name', render: (val) => <span className="font-bold text-[#002060]">{val}</span> },
              { header: 'Category', accessor: 'category' },
              { header: 'Impact', accessor: 'impact' },
              { header: 'Likelihood', accessor: 'likelihood' },
              { header: 'Status', accessor: 'status' },
              { header: 'Assignment Group', accessor: 'assignment_group' },
              { header: 'Assigned To', accessor: 'assigned_to' },
            ]}
          />
        );
      case 'secops':
        return (
          <ModuleView<SecurityIncident>
            title="Security Operations"
            description="Incident response and threat intelligence"
            data={securityIncidents}
            onAdd={() => setIsCreating(true)}
            onRowClick={setSelectedSecurityIncident}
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
              { header: 'Assignment Group', accessor: 'assignment_group' },
              { header: 'Assigned To', accessor: 'assigned_to' },
            ]}
          />
        );
      case 'appengine':
        if (isEditingApp && selectedApp) {
          return (
            <div className="space-y-10 pb-20 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setIsEditingApp(false)}
                    className="p-3 bg-white rounded-2xl border border-slate-100 text-slate-400 hover:text-[#002060] transition-all shadow-soft"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <div>
                    <h1 className="text-3xl font-black text-[#002060] tracking-tight">App Engine Studio</h1>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Editing: {selectedApp.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button className="btn-secondary px-6 py-4 text-xs font-black uppercase tracking-widest">Preview App</button>
                  <button className="btn-primary px-8 py-4 text-sm font-black uppercase tracking-widest">Publish Changes</button>
                </div>
              </div>

              <div className="flex items-center gap-2 border-b border-slate-100 pb-4">
                {[
                  { id: 'overview', label: 'Overview', icon: Layout },
                  { id: 'tables', label: 'Data Models', icon: Database },
                  { id: 'flows', label: 'Workflows', icon: Workflow },
                  { id: 'ui', label: 'User Experience', icon: Globe }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveAppStudioTab(tab.id as any)}
                    className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 ${
                      activeAppStudioTab === tab.id 
                        ? 'bg-[#002060] text-white shadow-lg' 
                        : 'bg-white text-slate-400 hover:bg-slate-50 border border-slate-100'
                    }`}
                  >
                    <tab.icon size={14} />
                    {tab.label}
                  </button>
                ))}
              </div>

              {activeAppStudioTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <div className="sandeza-card p-10 bg-white shadow-strong border-none">
                      <div className="flex items-center justify-between mb-10">
                        <h3 className="text-xl font-black text-[#002060] tracking-tight">Application Components</h3>
                        <button className="btn-secondary px-4 py-2 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                          <Plus size={14} />
                          Add Component
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                          { title: 'Data Models', desc: 'Define tables and fields', icon: Database, color: 'bg-blue-500', count: 4, tab: 'tables' },
                          { title: 'Workflows', desc: 'Automate business logic', icon: Workflow, color: 'bg-emerald-500', count: 2, tab: 'flows' },
                          { title: 'User Interfaces', desc: 'Build forms and portals', icon: Layout, color: 'bg-purple-500', count: 3, tab: 'ui' },
                          { title: 'Security', desc: 'Manage roles and ACLs', icon: Shield, color: 'bg-orange-500', count: 1, tab: 'overview' }
                        ].map(comp => (
                          <div 
                            key={comp.title} 
                            onClick={() => setActiveAppStudioTab(comp.tab as any)}
                            className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-[#e98404] hover:shadow-soft transition-all cursor-pointer group"
                          >
                            <div className="flex items-start justify-between mb-6">
                              <div className={`w-14 h-14 rounded-2xl ${comp.color} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                                <comp.icon size={28} />
                              </div>
                              <span className="text-2xl font-black text-[#002060]/20">{comp.count}</span>
                            </div>
                            <h4 className="text-lg font-black text-[#002060] mb-2">{comp.title}</h4>
                            <p className="text-xs font-bold text-slate-400 leading-relaxed">{comp.desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <div className="sandeza-card p-8 bg-white shadow-strong border-none">
                      <h3 className="text-xs font-black text-[#002060] uppercase tracking-widest mb-6">App Properties</h3>
                      <div className="space-y-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Application Name</label>
                          <input 
                            type="text" 
                            value={selectedApp.name}
                            onChange={(e) => setSelectedApp({ ...selectedApp, name: e.target.value })}
                            className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</label>
                          <select 
                            value={selectedApp.status}
                            onChange={(e) => setSelectedApp({ ...selectedApp, status: e.target.value })}
                            className="w-full p-4 bg-slate-50 border-none rounded-2xl text-sm font-bold text-[#002060] focus:ring-2 focus:ring-[#e98404] transition-all"
                          >
                            <option value="Development">Development</option>
                            <option value="Staging">Staging</option>
                            <option value="Production">Production</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeAppStudioTab === 'tables' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="sandeza-card p-10 bg-white shadow-strong border-none">
                    <div className="flex items-center justify-between mb-10">
                      <div>
                        <h3 className="text-xl font-black text-[#002060] tracking-tight">Table Builder</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Define your data schema</p>
                      </div>
                      <button 
                        onClick={() => {
                          const newTable = {
                            id: Math.random().toString(36).substr(2, 9),
                            name: 'New Table',
                            fields: [{ id: 'f' + Date.now(), name: 'Sys ID', type: 'String', length: 32 }]
                          };
                          setAppTables([...appTables, newTable]);
                        }}
                        className="btn-primary px-6 py-3 text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
                      >
                        <Plus size={14} />
                        Add New Table
                      </button>
                    </div>

                    <div className="space-y-6">
                      {appTables.map(table => (
                        <div key={table.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-[#e98404] transition-all group">
                          <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-[#002060] shadow-sm">
                                <Database size={24} />
                              </div>
                              <div>
                                <input 
                                  type="text" 
                                  value={table.name}
                                  onChange={(e) => {
                                    setAppTables(appTables.map(t => t.id === table.id ? { ...t, name: e.target.value } : t));
                                  }}
                                  className="text-lg font-black text-[#002060] bg-transparent border-none focus:ring-0 p-0"
                                />
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">u_{table.name.toLowerCase().replace(/\s+/g, '_')}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => {
                                  setAppTables(appTables.filter(t => t.id !== table.id));
                                }}
                                className="p-3 bg-white rounded-xl text-slate-400 hover:text-rose-500 transition-colors shadow-sm"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {table.fields.map((field: any) => (
                              <div key={field.id} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm relative group/field">
                                <button 
                                  onClick={() => {
                                    const newFields = table.fields.filter((f: any) => f.id !== field.id);
                                    setAppTables(appTables.map(t => t.id === table.id ? { ...t, fields: newFields } : t));
                                  }}
                                  className="absolute -right-2 -top-2 w-6 h-6 bg-rose-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover/field:opacity-100 transition-opacity shadow-lg"
                                >
                                  <X size={10} />
                                </button>
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{field.type}</p>
                                <p className="text-sm font-black text-[#002060]">{field.name}</p>
                                {field.length && <p className="text-[8px] font-bold text-slate-300">Length: {field.length}</p>}
                                {field.table && <p className="text-[8px] font-bold text-slate-300">Ref: {field.table}</p>}
                              </div>
                            ))}
                            <button 
                              onClick={() => {
                                const newField = { id: 'f' + Date.now(), name: 'New Field', type: 'String', length: 100 };
                                const newFields = [...table.fields, newField];
                                setAppTables(appTables.map(t => t.id === table.id ? { ...t, fields: newFields } : t));
                              }}
                              className="p-4 bg-white border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center text-slate-300 hover:border-[#e98404] hover:text-[#e98404] transition-all"
                            >
                              <Plus size={20} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeAppStudioTab === 'flows' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="sandeza-card p-10 bg-white shadow-strong border-none">
                    <div className="flex items-center justify-between mb-10">
                      <div>
                        <h3 className="text-xl font-black text-[#002060] tracking-tight">Flow Designer</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Automate your application logic</p>
                      </div>
                      <button className="btn-primary px-6 py-3 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                        <Plus size={14} />
                        Create New Flow
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { name: 'Auto-Assign Asset', trigger: 'Record Created', status: 'Active' },
                        { name: 'Approval Notification', trigger: 'Record Updated', status: 'Draft' }
                      ].map(flow => (
                        <div key={flow.name} className="p-8 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-[#e98404] transition-all group cursor-pointer">
                          <div className="flex items-start justify-between mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg">
                              <Workflow size={28} />
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                              flow.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-200 text-slate-500'
                            }`}>
                              {flow.status}
                            </span>
                          </div>
                          <h4 className="text-lg font-black text-[#002060] mb-1">{flow.name}</h4>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Trigger: {flow.trigger}</p>
                          <button className="text-[10px] font-black text-[#e98404] uppercase tracking-widest hover:underline">Open in Flow Designer</button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeAppStudioTab === 'ui' && (
                <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                  <div className="sandeza-card p-10 bg-white shadow-strong border-none">
                    <div className="flex items-center justify-between mb-10">
                      <div>
                        <h3 className="text-xl font-black text-[#002060] tracking-tight">UI Builder</h3>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Design forms and portals</p>
                      </div>
                      <button 
                        onClick={() => {
                          const newForm = {
                            id: Math.random().toString(36).substr(2, 9),
                            name: 'New Form',
                            fields: []
                          };
                          setAppForms([...appForms, newForm]);
                        }}
                        className="btn-primary px-6 py-3 text-[10px] font-black uppercase tracking-widest flex items-center gap-2"
                      >
                        <Plus size={14} />
                        Create Page
                      </button>
                    </div>                    <div className="space-y-12">
                      <div className="p-10 bg-slate-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-10">
                          <Layout size={140} />
                        </div>
                        <div className="relative z-10">
                          <h3 className="text-3xl font-black tracking-tighter mb-2">Visual Page Designer</h3>
                          <p className="text-white/50 text-xs font-bold uppercase tracking-[0.2em]">Drag and drop components to build custom interfaces</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        <div className="lg:col-span-2 space-y-8">
                          {appForms.map(form => (
                            <div key={form.id} className="p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-strong group/form hover:border-[#e98404] transition-all">
                              <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center gap-5">
                                  <div className="w-14 h-14 rounded-2xl bg-[#002060] text-white flex items-center justify-center shadow-lg group-hover/form:bg-[#e98404] transition-colors">
                                    <FileText size={28} />
                                  </div>
                                  <div>
                                    <input 
                                      type="text" 
                                      value={form.name}
                                      onChange={(e) => {
                                        setAppForms(appForms.map(f => f.id === form.id ? { ...f, name: e.target.value } : f));
                                      }}
                                      className="text-xl font-black text-[#002060] bg-transparent border-none focus:ring-0 p-0"
                                    />
                                    <div className="flex items-center gap-2 mt-1">
                                      <span className="text-[9px] font-black text-[#e98404] uppercase tracking-widest">ID: {form.id}</span>
                                      <span className="text-[9px] font-bold text-slate-300">•</span>
                                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Type: Record Form</span>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <button className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-[#002060] transition-colors">
                                    <Settings2 size={18} />
                                  </button>
                                  <button 
                                    onClick={() => setAppForms(appForms.filter(f => f.id !== form.id))}
                                    className="p-3 bg-slate-50 rounded-xl text-slate-400 hover:text-rose-500 transition-colors"
                                  >
                                    <Trash2 size={18} />
                                  </button>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-6">
                                  <div className="flex items-center justify-between px-1">
                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Canvas Layout</h4>
                                    <span className="text-[9px] font-bold text-slate-300">{form.fields.length} Components</span>
                                  </div>
                                  <div className="space-y-3 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-inner min-h-[250px]">
                                    {form.fields.map((field: any) => (
                                      <div key={field.id} className="p-4 bg-white rounded-2xl border border-slate-100 flex items-center justify-between group/field shadow-sm hover:border-[#e98404] transition-all cursor-move">
                                        <div className="flex items-center gap-4">
                                          <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-300 group-hover/field:text-[#e98404] transition-colors">
                                            <Layout size={14} />
                                          </div>
                                          <div>
                                            <p className="text-xs font-black text-[#002060]">{field.label}</p>
                                            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{field.type}</p>
                                          </div>
                                        </div>
                                        <button 
                                          onClick={() => {
                                            const newFields = form.fields.filter((f: any) => f.id !== field.id);
                                            setAppForms(appForms.map(f => f.id === form.id ? { ...f, fields: newFields } : f));
                                          }}
                                          className="text-slate-200 hover:text-rose-500 opacity-0 group-hover/field:opacity-100 transition-all"
                                        >
                                          <X size={14} />
                                        </button>
                                      </div>
                                    ))}
                                    <button 
                                      onClick={() => {
                                        const newField = { id: 'ff' + Date.now(), label: 'New Field', type: 'text' };
                                        const newFields = [...form.fields, newField];
                                        setAppForms(appForms.map(f => f.id === form.id ? { ...f, fields: newFields } : f));
                                      }}
                                      className="w-full p-6 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-300 hover:border-[#e98404] hover:text-[#e98404] transition-all bg-white/50"
                                    >
                                      <Plus size={20} />
                                      <span className="text-[10px] font-black uppercase tracking-widest">Drop Component Here</span>
                                    </button>
                                  </div>
                                </div>

                                <div className="space-y-6">
                                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Live Preview</h4>
                                  <div className="p-8 bg-white rounded-[2rem] border border-slate-100 shadow-xl space-y-6 relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#002060] to-[#e98404]" />
                                    {form.fields.map((field: any) => (
                                      <div key={field.id} className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{field.label}</label>
                                        {field.type === 'dropdown' ? (
                                          <select className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-black text-[#002060] focus:ring-2 focus:ring-[#e98404]/20 focus:outline-none transition-all">
                                            {field.options?.map((opt: string) => <option key={opt}>{opt}</option>)}
                                          </select>
                                        ) : (
                                          <input type="text" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-black text-[#002060] focus:ring-2 focus:ring-[#e98404]/20 focus:outline-none transition-all" placeholder={`Enter ${field.label.toLowerCase()}...`} />
                                        )}
                                      </div>
                                    ))}
                                    {form.fields.length === 0 && (
                                      <div className="text-center py-16 text-slate-200 flex flex-col items-center gap-4">
                                        <Layout size={40} className="opacity-20" />
                                        <p className="text-xs font-bold italic">Canvas is empty. Add components to begin.</p>
                                      </div>
                                    )}
                                    <button className="w-full py-5 bg-[#002060] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-[#002060]/20 hover:bg-[#003080] transition-all">
                                      Submit Request
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-8">
                          <div className="sandeza-card p-8 border-none shadow-strong bg-white/80 backdrop-blur-xl">
                            <h3 className="text-xs font-black text-[#002060] uppercase tracking-widest mb-8 flex items-center gap-3">
                              <Box size={18} className="text-[#e98404]" />
                              Widget Gallery
                            </h3>
                            <div className="grid grid-cols-1 gap-4">
                              {[
                                { name: 'Data Table', icon: List, desc: 'Dynamic record listing' },
                                { name: 'Input Form', icon: FileText, desc: 'User data collection' },
                                { name: 'Analytics', icon: Activity, desc: 'Real-time data visualization' },
                                { name: 'Action Button', icon: Zap, desc: 'Trigger complex flows' },
                                { name: 'Media Gallery', icon: Globe, desc: 'Asset management' },
                                { name: 'User Profile', icon: Users, desc: 'Identity display' }
                              ].map(comp => (
                                <motion.div 
                                  key={comp.name} 
                                  whileHover={{ x: 5 }}
                                  onClick={() => {
                                    if (appForms.length > 0) {
                                      const formToUpdate = appForms[0];
                                      const newField = { id: 'ff' + Date.now(), label: comp.name, type: comp.name === 'Data Table' ? 'table' : comp.name === 'Input Form' ? 'text' : comp.name === 'Action Button' ? 'button' : 'text' };
                                      const newFields = [...formToUpdate.fields, newField];
                                      setAppForms(appForms.map(f => f.id === formToUpdate.id ? { ...f, fields: newFields } : f));
                                    }
                                  }}
                                  className="p-5 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] flex items-center gap-5 cursor-pointer hover:bg-white hover:border-[#e98404] hover:shadow-soft transition-all group"
                                >
                                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:bg-[#002060] group-hover:text-white shadow-sm transition-all">
                                    <comp.icon size={20} />
                                  </div>
                                  <div>
                                    <p className="text-xs font-black text-[#002060]">{comp.name}</p>
                                    <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{comp.desc}</p>
                                  </div>
                                </motion.div>
                              ))}
                            </div>
                          </div>

                          <div className="sandeza-card p-8 border-none shadow-strong bg-white/80 backdrop-blur-xl">
                            <h3 className="text-xs font-black text-[#002060] uppercase tracking-widest mb-8 flex items-center gap-3">
                              <Shield size={18} className="text-[#e98404]" />
                              Security Context
                            </h3>
                            <div className="space-y-4">
                              <div className="p-5 bg-blue-50/50 border border-blue-100 rounded-2xl">
                                <p className="text-[10px] font-black text-blue-700 uppercase tracking-widest mb-1">Role Restriction</p>
                                <p className="text-[11px] font-bold text-blue-900/70">Only users with <span className="text-blue-900 font-black">ITIL</span> role can view this page.</p>
                              </div>
                              <button className="w-full flex items-center justify-between p-5 bg-slate-50 border border-slate-100 text-slate-600 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-white hover:border-[#e98404] transition-all group">
                                <div className="flex items-center gap-3">
                                  <Database size={18} />
                                  Connect Data Source
                                </div>
                                <Plus size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        }

        return (
          <div className="space-y-10 pb-20 max-w-7xl mx-auto animate-in fade-in duration-500">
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
                  onClick={() => {
                    const newApp = {
                      id: Math.random().toString(36).substr(2, 9),
                      name: 'New Application',
                      status: 'Development',
                      users: 0,
                      lastUpdate: 'Just now'
                    };
                    setApplications([...applications, newApp]);
                    setSelectedApp(newApp);
                    setIsEditingApp(true);
                  }}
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
                          <button 
                            onClick={() => {
                              setSelectedApp(app);
                              setIsEditingApp(true);
                            }}
                            className="text-[9px] font-black text-[#e98404] uppercase tracking-widest hover:underline"
                          >
                            Edit App
                          </button>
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
        return <UserManagement users={users} onUpdateUser={handleUpdateUser} />;
      case 'groups':
        return (
          <GroupManagement 
            users={users} 
            groups={groups} 
            onUpdateGroup={handleUpdateGroup}
            onCreateGroup={handleCreateGroup}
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
                            <input 
                              type="text" 
                              value={instanceName} 
                              onChange={(e) => setInstanceName(e.target.value)}
                              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-[#e98404] font-bold text-[#002060]" 
                            />
                          </div>
                          <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Time Zone</label>
                            <select 
                              value={timeZone}
                              onChange={(e) => setTimeZone(e.target.value)}
                              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-[#e98404] font-bold text-[#002060]"
                            >
                              <option>UTC (Coordinated Universal Time)</option>
                              <option>EST (Eastern Standard Time)</option>
                              <option>PST (Pacific Standard Time)</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Banner Message</label>
                          <textarea rows={3} defaultValue="Welcome to the Sandeza Enterprise Platform. All systems are operating within normal parameters." className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:border-[#e98404] font-bold text-[#002060] resize-none" />
                        </div>
                      </>
                    )}

                    {activeSettingsTab === 'integrations' && (
                      <div className="space-y-10 animate-in fade-in duration-500">
                        <div className="p-10 bg-[#002060] rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-12 opacity-10">
                            <Code size={140} />
                          </div>
                          <div className="relative z-10">
                            <h3 className="text-3xl font-black tracking-tighter mb-2">API & Integrations</h3>
                            <p className="text-white/50 text-xs font-bold uppercase tracking-[0.2em]">Connect your workflows to the world</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                          <div className="lg:col-span-1 space-y-6">
                            <div className="sandeza-card p-6 border-none shadow-strong bg-white">
                              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 px-1">Endpoints</h4>
                              <div className="space-y-2">
                                {[
                                  { method: 'GET', path: '/incidents', color: 'text-emerald-500', desc: 'Retrieve a paginated list of all incidents in the system.', params: [{ name: 'limit', type: 'integer', desc: 'Number of records to return (max 100)' }, { name: 'status', type: 'string', desc: 'Filter by incident status' }] },
                                  { method: 'POST', path: '/incidents', color: 'text-blue-500', desc: 'Create a new incident.', params: [{ name: 'title', type: 'string', desc: 'Incident title' }, { name: 'description', type: 'string', desc: 'Detailed description' }] },
                                  { method: 'GET', path: '/users', color: 'text-emerald-500', desc: 'Retrieve a paginated list of users.', params: [{ name: 'limit', type: 'integer', desc: 'Number of records to return' }] },
                                  { method: 'PATCH', path: '/users/{id}', color: 'text-amber-500', desc: 'Update a specific user.', params: [{ name: 'id', type: 'string', desc: 'User ID' }, { name: 'role', type: 'string', desc: 'New role' }] },
                                  { method: 'DELETE', path: '/users/{id}', color: 'text-rose-500', desc: 'Delete a specific user.', params: [{ name: 'id', type: 'string', desc: 'User ID' }] },
                                  { method: 'POST', path: '/workflows/trigger', color: 'text-blue-500', desc: 'Trigger a workflow manually.', params: [{ name: 'workflowId', type: 'string', desc: 'ID of the workflow' }, { name: 'payload', type: 'object', desc: 'Data payload' }] }
                                ].map((api, idx) => (
                                  <button 
                                    key={idx} 
                                    onClick={() => { setSelectedApiEndpoint(api); setApiResponse(null); }}
                                    className={`w-full p-3 rounded-xl flex items-center gap-3 transition-all group text-left ${selectedApiEndpoint?.path === api.path && selectedApiEndpoint?.method === api.method ? 'bg-slate-100 border border-slate-200' : 'hover:bg-slate-50'}`}
                                  >
                                    <span className={`text-[9px] font-black w-10 ${api.color}`}>{api.method}</span>
                                    <span className="text-[11px] font-bold text-[#002060] truncate">{api.path}</span>
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="sandeza-card p-6 border-none shadow-strong bg-slate-900 text-white">
                              <h4 className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-6 px-1">Authentication</h4>
                              <div className="space-y-4">
                                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                                  <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-2">API Key</p>
                                  <div className="flex items-center justify-between gap-2">
                                    <code className="text-[10px] font-mono text-emerald-400 truncate">sk_live_51P...x92</code>
                                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                      <Link size={14} />
                                    </button>
                                  </div>
                                </div>
                                <button className="w-full py-3 bg-[#e98404] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#ff9505] transition-all">
                                  Rotate Key
                                </button>
                              </div>
                            </div>
                          </div>

                          <div className="lg:col-span-3 space-y-8">
                            <div className="sandeza-card p-10 border-none shadow-strong bg-white">
                              <div className="flex items-center justify-between mb-10">
                                <div>
                                  <div className="flex items-center gap-3 mb-2">
                                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black uppercase tracking-widest">GET</span>
                                    <h3 className="text-xl font-black text-[#002060]">/api/v1/incidents</h3>
                                  </div>
                                  <p className="text-sm text-slate-500 font-medium">Retrieve a paginated list of all incidents in the system.</p>
                                </div>
                                <button className="flex items-center gap-2 px-5 py-2.5 bg-slate-50 text-slate-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#002060] hover:text-white transition-all">
                                  <Zap size={14} />
                                  Try it out
                                </button>
                              </div>

                              <div className="space-y-8">
                                <div>
                                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-1">Parameters</h4>
                                  <div className="border border-slate-100 rounded-2xl overflow-hidden">
                                    <table className="w-full text-left">
                                      <thead className="bg-slate-50">
                                        <tr>
                                          <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Name</th>
                                          <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                                          <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Description</th>
                                        </tr>
                                      </thead>
                                      <tbody className="divide-y divide-slate-50">
                                        <tr>
                                          <td className="px-6 py-4 font-mono text-[11px] text-[#002060]">limit</td>
                                          <td className="px-6 py-4 text-[11px] text-slate-500">integer</td>
                                          <td className="px-6 py-4 text-[11px] text-slate-500">Number of records to return (max 100)</td>
                                        </tr>
                                        <tr>
                                          <td className="px-6 py-4 font-mono text-[11px] text-[#002060]">status</td>
                                          <td className="px-6 py-4 text-[11px] text-slate-500">string</td>
                                          <td className="px-6 py-4 text-[11px] text-slate-500">Filter by incident status</td>
                                        </tr>
                                      </tbody>
                                    </table>
                                  </div>
                                </div>

                                <div>
                                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 px-1">Response Example</h4>
                                  <div className="bg-slate-900 rounded-2xl p-6 relative group">
                                    <button className="absolute top-4 right-4 p-2 bg-white/5 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-all opacity-0 group-hover:opacity-100">
                                      <Link size={14} />
                                    </button>
                                    <pre className="text-[11px] font-mono text-blue-300 overflow-x-auto">
{`{
  "status": "success",
  "data": [
    {
      "id": "INC001",
      "title": "Network connectivity issues",
      "status": "In Progress",
      "priority": "High",
      "caller": "John Doe",
      "createdAt": "2024-03-20T10:00:00Z"
    }
  ],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 10
  }
}`}
                                    </pre>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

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
                                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                                  <Key size={18} />
                                </div>
                                <div>
                                  <p className="text-xs font-bold text-[#002060]">Production Integration Key</p>
                                  <p className="text-[9px] text-slate-400">Created on Oct 12, 2023</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <code className="text-[10px] font-mono text-slate-400">sk_live_••••••••••••45d2</code>
                                <button className="text-[9px] font-black text-[#e98404] uppercase tracking-widest hover:underline">Revoke</button>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="pt-8 border-t border-slate-100">
                          <h4 className="text-sm font-black text-[#002060] uppercase tracking-widest mb-6">SSO Configuration</h4>
                          <SSOConfiguration 
                            configs={ssoConfigs}
                            onSave={handleSaveSSOConfigs}
                          />
                        </div>
                      </div>
                    )}

                    {activeSettingsTab === 'security' && (
                      <div className="space-y-10 animate-in fade-in duration-500">
                        <div className="p-10 bg-rose-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-12 opacity-10">
                            <Shield size={140} />
                          </div>
                          <div className="relative z-10">
                            <h3 className="text-3xl font-black tracking-tighter mb-2">Security & Privacy</h3>
                            <p className="text-white/50 text-xs font-bold uppercase tracking-[0.2em]">Harden your enterprise platform</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="sandeza-card p-10 border-none shadow-strong bg-white space-y-8">
                            <h4 className="text-xs font-black text-[#002060] uppercase tracking-widest flex items-center gap-3">
                              <Key size={18} className="text-[#e98404]" />
                              Authentication
                            </h4>
                            <div className="space-y-6">
                              <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <div>
                                  <p className="text-[11px] font-black text-[#002060] uppercase tracking-widest mb-1">Multi-Factor Authentication</p>
                                  <p className="text-[10px] font-bold text-slate-400">Require MFA for all administrative accounts</p>
                                </div>
                                <div 
                                  onClick={() => setMfaEnabled(!mfaEnabled)}
                                  className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${mfaEnabled ? 'bg-[#002060]' : 'bg-slate-200'}`}
                                >
                                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${mfaEnabled ? 'right-1' : 'left-1'}`} />
                                </div>
                              </div>
                              <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <div>
                                  <p className="text-[11px] font-black text-[#002060] uppercase tracking-widest mb-1">SSO Enforcement</p>
                                  <p className="text-[10px] font-bold text-slate-400">Disable local password login for non-admins</p>
                                </div>
                                <div 
                                  onClick={() => setSsoEnforced(!ssoEnforced)}
                                  className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${ssoEnforced ? 'bg-[#002060]' : 'bg-slate-200'}`}
                                >
                                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${ssoEnforced ? 'right-1' : 'left-1'}`} />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="sandeza-card p-10 border-none shadow-strong bg-white space-y-8">
                            <h4 className="text-xs font-black text-[#002060] uppercase tracking-widest flex items-center gap-3">
                              <Globe size={18} className="text-[#e98404]" />
                              Network & Privacy
                            </h4>
                            <div className="space-y-6">
                              <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">IP Allowlist</label>
                                <textarea 
                                  value={ipAllowlist}
                                  onChange={(e) => setIpAllowlist(e.target.value)}
                                  className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl font-mono text-[11px] text-[#002060] focus:outline-none focus:border-[#e98404]" 
                                  rows={2} 
                                />
                              </div>
                              <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <div>
                                  <p className="text-[11px] font-black text-[#002060] uppercase tracking-widest mb-1">Session Timeout</p>
                                  <p className="text-[10px] font-bold text-slate-400">Auto-logout after inactivity</p>
                                </div>
                                <select 
                                  value={sessionTimeout}
                                  onChange={(e) => setSessionTimeout(e.target.value)}
                                  className="bg-transparent text-[11px] font-black text-[#002060] focus:outline-none"
                                >
                                  <option>30 Minutes</option>
                                  <option>1 Hour</option>
                                  <option>4 Hours</option>
                                  <option>Never</option>
                                </select>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSettingsTab === 'notifications' && (
                      <div className="space-y-8 animate-in fade-in duration-300">
                        <div className="space-y-4">
                          <h4 className="text-sm font-black text-[#002060] uppercase tracking-widest ml-1">Email Notification Rules</h4>
                          {notificationRules.map((rule, idx) => {
                            const IconComponent = rule.icon === 'Mail' ? Mail : 
                                                  rule.icon === 'CheckCircle2' ? CheckCircle2 : 
                                                  rule.icon === 'AlertCircle' ? AlertCircle : Settings2;
                            return (
                              <div key={rule.name} className="flex items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100 hover:border-[#e98404] transition-all group">
                                <div className="flex items-center gap-5">
                                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-slate-400 group-hover:text-[#e98404] shadow-sm transition-colors">
                                    <IconComponent size={20} />
                                  </div>
                                  <div>
                                    <p className="text-sm font-black text-[#002060]">{rule.name}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Trigger: {rule.trigger}</p>
                                  </div>
                                </div>
                                <div className="flex items-center gap-6">
                                  <span className={`text-[9px] font-black uppercase tracking-widest ${rule.status === 'Enabled' ? 'text-emerald-500' : 'text-slate-300'}`}>{rule.status}</span>
                                  <div 
                                    onClick={() => {
                                      const newRules = [...notificationRules];
                                      newRules[idx].status = rule.status === 'Enabled' ? 'Disabled' : 'Enabled';
                                      setNotificationRules(newRules);
                                    }}
                                    className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${rule.status === 'Enabled' ? 'bg-emerald-500' : 'bg-slate-200'}`}
                                  >
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${rule.status === 'Enabled' ? 'right-1' : 'left-1'}`} />
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <button 
                          onClick={() => {
                            const name = prompt('Enter new notification rule name:');
                            if (name) {
                              setNotificationRules([...notificationRules, { name, trigger: 'Manual Trigger', status: 'Enabled', icon: 'Mail' }]);
                            }
                          }}
                          className="w-full p-6 border-2 border-dashed border-slate-200 rounded-[2rem] flex items-center justify-center gap-3 text-slate-300 hover:border-[#e98404] hover:text-[#e98404] transition-all"
                        >
                          <Plus size={20} />
                          <span className="text-xs font-black uppercase tracking-widest">Create New Notification Rule</span>
                        </button>
                      </div>
                    )}

                    {activeSettingsTab === 'branding' && (
                      <div className="space-y-10 animate-in fade-in duration-300">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                          <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Primary Brand Color</label>
                            <div className="flex items-center gap-4 p-2 bg-slate-50 rounded-2xl border border-slate-100">
                              <input 
                                type="color" 
                                value={primaryColor}
                                onChange={(e) => setPrimaryColor(e.target.value)}
                                className="w-12 h-12 rounded-xl border-none cursor-pointer bg-transparent"
                              />
                              <input 
                                type="text" 
                                value={primaryColor} 
                                onChange={(e) => setPrimaryColor(e.target.value)}
                                className="flex-1 bg-transparent border-none focus:ring-0 font-mono text-xs font-black text-[#002060]" 
                              />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Accent Color</label>
                            <div className="flex items-center gap-4 p-2 bg-slate-50 rounded-2xl border border-slate-100">
                              <input 
                                type="color" 
                                value={accentColor}
                                onChange={(e) => setAccentColor(e.target.value)}
                                className="w-12 h-12 rounded-xl border-none cursor-pointer bg-transparent"
                              />
                              <input 
                                type="text" 
                                value={accentColor} 
                                onChange={(e) => setAccentColor(e.target.value)}
                                className="flex-1 bg-transparent border-none focus:ring-0 font-mono text-xs font-black text-[#002060]" 
                              />
                            </div>
                          </div>
                        </div>
                        <div className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100">
                          <h4 className="text-sm font-black text-[#002060] uppercase tracking-widest mb-8">Logo Configuration</h4>
                          <div className="flex flex-col md:flex-row items-center gap-10">
                            <div className="w-40 h-40 bg-white rounded-[2.5rem] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-300 hover:border-[#e98404] hover:text-[#e98404] transition-all cursor-pointer group relative overflow-hidden">
                              {logoUrl ? (
                                <img src={logoUrl} alt="Logo" className="w-full h-full object-contain p-4" referrerPolicy="no-referrer" />
                              ) : (
                                <>
                                  <Plus size={32} className="group-hover:scale-110 transition-transform" />
                                  <span className="text-[10px] font-black uppercase mt-3 tracking-widest">Upload Logo</span>
                                </>
                              )}
                              <input 
                                type="file" 
                                className="absolute inset-0 opacity-0 cursor-pointer" 
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const reader = new FileReader();
                                    reader.onloadend = () => setLogoUrl(reader.result as string);
                                    reader.readAsDataURL(file);
                                  }
                                }}
                              />
                            </div>
                            <div className="space-y-4 flex-1">
                              <div>
                                <p className="text-lg font-black text-[#002060]">Sandeza Enterprise Logo</p>
                                <p className="text-xs font-bold text-slate-400">Recommended size: 512x512px. SVG or PNG preferred.</p>
                              </div>
                              <div className="flex gap-3">
                                <button 
                                  onClick={() => setIsPreviewLogoOpen(true)}
                                  className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                                >
                                  Preview on Portal
                                </button>
                                <button 
                                  onClick={() => {
                                    setPrimaryColor('#002060');
                                    setAccentColor('#e98404');
                                    setLogoUrl('https://api.dicebear.com/7.x/shapes/svg?seed=sandeza&backgroundColor=002060');
                                  }}
                                  className="px-6 py-3 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all"
                                >
                                  Reset to Default
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSettingsTab === 'advanced' && (
                      <div className="space-y-8 animate-in fade-in duration-300">
                        <div className="p-10 bg-slate-900 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                          <div className="absolute top-0 right-0 p-12 opacity-10">
                            <Cpu size={140} />
                          </div>
                          <div className="relative z-10">
                            <h3 className="text-3xl font-black tracking-tighter mb-2">System Health & Diagnostics</h3>
                            <p className="text-white/50 text-xs font-bold uppercase tracking-[0.2em]">Real-time platform performance monitoring</p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                          {[
                            { label: 'CPU Load', val: '12%', status: 'Normal', color: 'emerald' },
                            { label: 'Memory', val: '4.2GB', status: 'Normal', color: 'emerald' },
                            { label: 'DB Latency', val: '14ms', status: 'Optimal', color: 'emerald' },
                            { label: 'API Uptime', val: '99.99%', status: 'Normal', color: 'emerald' }
                          ].map(stat => (
                            <div key={stat.label} className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm">
                              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">{stat.label}</p>
                              <p className="text-2xl font-black text-[#002060]">{stat.val}</p>
                              <div className="flex items-center gap-1.5 mt-2">
                                <div className={`w-1.5 h-1.5 rounded-full bg-${stat.color}-500`} />
                                <p className={`text-[9px] font-black text-${stat.color}-500 uppercase tracking-widest`}>{stat.status}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between px-2">
                            <h4 className="text-sm font-black text-[#002060] uppercase tracking-widest">Live System Logs</h4>
                            <button className="text-[10px] font-black text-[#e98404] uppercase tracking-widest hover:underline">Download full log</button>
                          </div>
                          <div className="p-8 bg-slate-900 rounded-[2.5rem] font-mono text-[11px] text-emerald-400/90 space-y-2 overflow-hidden h-56 shadow-inner border border-slate-800">
                            <p className="opacity-50">[2026-04-06 10:51:21] INFO: System heartbeat detected - All nodes healthy</p>
                            <p className="text-orange-400">[2026-04-06 10:51:18] WARN: API rate limit approaching for user_id: 1045 (Sarah Jenkins)</p>
                            <p>[2026-04-06 10:51:15] INFO: Workflow 'Auto-Assign Asset' executed successfully in 245ms</p>
                            <p>[2026-04-06 10:51:12] INFO: Cache cleared for table: incidents (reason: manual trigger)</p>
                            <p>[2026-04-06 10:51:09] INFO: New user session started: admin@sandeza.com (IP: 192.168.1.45)</p>
                            <p className="opacity-50">[2026-04-06 10:51:05] INFO: Background job 'SLA_CHECK' completed in 1.2s</p>
                            <p>[2026-04-06 10:51:02] INFO: Database connection pool refreshed (12 active connections)</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between p-6 bg-slate-50 rounded-[2rem] border border-slate-100">
                      <div>
                        <p className="text-sm font-black text-[#002060] mb-1">Maintenance Mode</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Restrict access to administrators only</p>
                      </div>
                      <div 
                        onClick={() => setIsMaintenanceMode(!isMaintenanceMode)}
                        className={`w-14 h-8 rounded-full relative cursor-pointer transition-colors ${isMaintenanceMode ? 'bg-rose-500' : 'bg-slate-200'}`}
                      >
                        <div className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-sm transition-all ${isMaintenanceMode ? 'right-1' : 'left-1'}`} />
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

  if (!isAuthenticated) {
    return (
      <Login 
        ssoConfigs={ssoConfigs}
        users={users}
        onLogin={(user) => {
          setActiveUser(user);
          setIsAuthenticated(true);
        }}
      />
    );
  }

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
        userRole={activeUser?.role}
        onHoverChange={setIsSidebarHovered}
        onLogout={() => {
          setIsAuthenticated(false);
          setActiveUser(null);
        }}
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

        {isMaintenanceMode && (
          <div className="bg-rose-500 text-white px-4 py-2 text-center text-xs font-bold flex items-center justify-center gap-2 z-50">
            <AlertCircle size={16} />
            System is currently in maintenance mode. Some features may be unavailable.
          </div>
        )}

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
            
            <div className="flex items-center gap-3 group cursor-pointer relative">
              <div 
                onClick={() => setShowUserProfile(!showUserProfile)}
                className="flex items-center gap-3"
              >
                <div className="text-right hidden xl:block">
                  <p className="text-xs font-bold text-[#002060] group-hover:text-[#e98404] transition-colors">{activeUser?.name || 'Admin User'}</p>
                  <p className="text-[9px] text-slate-400 uppercase font-medium tracking-wider">{activeUser?.role || 'System Admin'}</p>
                </div>
                <div className="w-9 h-9 rounded-xl border border-slate-100 p-0.5 group-hover:border-[#e98404] transition-all shadow-sm">
                  <img 
                    src={activeUser?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"} 
                    alt="Avatar" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full rounded-[10px] bg-blue-50 object-cover"
                  />
                </div>
              </div>

              <AnimatePresence>
                {showUserProfile && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowUserProfile(false)} />
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50"
                    >
                      <div className="pb-4 mb-4 border-b border-slate-100">
                        <p className="text-sm font-black text-[#002060]">{activeUser?.name || 'Admin User'}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{activeUser?.role || 'System Admin'}</p>
                      </div>
                      <div className="space-y-1">
                        {[
                          { label: 'My Profile', icon: Users, action: () => { setActiveTab('users'); setSelectedUser(activeUser); } },
                          { label: 'Account Settings', icon: Settings, action: () => { setActiveTab('settings'); setActiveSettingsTab('general'); } },
                          { label: 'Security & MFA', icon: Shield, action: () => { setActiveTab('settings'); setActiveSettingsTab('security'); } },
                          { label: 'API Keys', icon: Key, action: () => { setActiveTab('settings'); setActiveSettingsTab('integrations'); } },
                          { label: 'Logout', icon: X, color: 'text-rose-500', action: () => setIsAuthenticated(false) }
                        ].map((item) => (
                          <button 
                            key={item.label} 
                            onClick={() => {
                              item.action();
                              setShowUserProfile(false);
                            }}
                            className={`w-full text-left px-3 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-3 ${item.color || 'text-slate-600 hover:bg-slate-50 hover:text-[#e98404]'}`}
                          >
                            <item.icon size={14} />
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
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
        {activeTab === 'grc' && isCreating && (
          <RiskForm 
            onClose={() => setIsCreating(false)}
            onSave={(data) => {
              const newRisk = { ...data, id: String(Date.now()) } as Risk;
              setRisks([newRisk, ...risks]);
              setIsCreating(false);
            }}
          />
        )}
        {activeTab === 'grc' && selectedRisk && (
          <RiskForm 
            risk={selectedRisk}
            onClose={() => setSelectedRisk(null)}
            onSave={(data) => {
              setRisks(risks.map(r => r.id === selectedRisk.id ? { ...r, ...data } : r));
              setSelectedRisk(null);
            }}
          />
        )}
        {activeTab === 'secops' && isCreating && (
          <SecurityIncidentForm 
            onClose={() => setIsCreating(false)}
            onSave={(data) => {
              const newIncident = { ...data, id: String(Date.now()) } as SecurityIncident;
              setSecurityIncidents([newIncident, ...securityIncidents]);
              setIsCreating(false);
            }}
          />
        )}
        {activeTab === 'secops' && selectedSecurityIncident && (
          <SecurityIncidentForm 
            incident={selectedSecurityIncident}
            onClose={() => setSelectedSecurityIncident(null)}
            onSave={(data) => {
              setSecurityIncidents(securityIncidents.map(i => i.id === selectedSecurityIncident.id ? { ...i, ...data } : i));
              setSelectedSecurityIncident(null);
            }}
          />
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
      {/* Logo Preview Modal */}
      <AnimatePresence>
        {isPreviewLogoOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPreviewLogoOpen(false)}
              className="absolute inset-0 bg-[#002060]/40 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-2xl bg-white rounded-[40px] shadow-strong overflow-hidden relative z-10 border border-white/20"
            >
              <div className="p-10 space-y-8">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-black text-[#002060] uppercase tracking-widest">Portal Preview</h2>
                  <button onClick={() => setIsPreviewLogoOpen(false)} className="p-3 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-2xl transition-all">
                    <X size={24} />
                  </button>
                </div>
                
                <div className="space-y-6">
                  <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-center min-h-[300px]">
                    <div className="text-center space-y-6">
                      <img src={logoUrl} alt="Portal Logo" className="h-24 mx-auto object-contain" referrerPolicy="no-referrer" />
                      <div className="space-y-2">
                        <h3 className="text-2xl font-black text-[#002060]">Enterprise Portal</h3>
                        <p className="text-slate-400 font-bold">Your custom branding applied successfully.</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-6 rounded-2xl border-2 border-dashed border-slate-100 flex items-center justify-center gap-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: primaryColor }} />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Primary: {primaryColor}</span>
                    </div>
                    <div className="p-6 rounded-2xl border-2 border-dashed border-slate-100 flex items-center justify-center gap-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: accentColor }} />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Accent: {accentColor}</span>
                    </div>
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
