import { Incident, TableSchema, User, CI, HRCase, CSMCase, Risk, SecurityIncident, Problem, ChangeRequest, CatalogItem, ServiceRequest, AssignmentGroup } from './types';

export const USERS: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@sandeza.com', role: 'Admin', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' },
  { id: '2', name: 'John Tech', email: 'john.tech@sandeza.com', role: 'User', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
  { id: '3', name: 'Sarah Manager', email: 'sarah.m@sandeza.com', role: 'Manager', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
];

export const ASSIGNMENT_GROUPS = [
  'Service Desk',
  'Network Support',
  'Software Engineering',
  'HR Operations',
  'CSM Support',
  'Security Operations',
  'Database Administration',
  'IT Infrastructure'
];

export const INITIAL_GROUPS: AssignmentGroup[] = [
  { 
    id: '1', 
    name: 'Service Desk', 
    description: 'Primary support group for all IT incidents', 
    members: ['1', '2'], 
    type: 'Assignment Group', 
    email: 'servicedesk@sandeza.com',
    dlAssociated: 'it-alerts@sandeza.com',
    sys_created_on: '2024-01-10T08:00:00Z',
    sys_created_by: 'Admin User',
    status: 'Active',
    services: ['IT Support', 'Hardware Repair'],
    categories: ['Hardware', 'Software', 'Network']
  },
  { 
    id: '2', 
    name: 'Network Support', 
    description: 'Specialized support for networking issues', 
    members: ['2'], 
    type: 'Assignment Group', 
    email: 'network@sandeza.com',
    dlAssociated: 'it-alerts@sandeza.com',
    sys_created_on: '2024-01-15T09:30:00Z',
    sys_created_by: 'Admin User',
    status: 'Active',
    services: ['Network Connectivity', 'VPN Services'],
    categories: ['Network']
  },
  { 
    id: '3', 
    name: 'IT Leadership', 
    description: 'Executive distribution list for IT management', 
    members: ['1', '3'], 
    type: 'Distribution List', 
    email: 'it-leadership@sandeza.com',
    sys_created_on: '2024-02-01T10:00:00Z',
    sys_created_by: 'Admin User',
    status: 'Active'
  },
];

export const INCIDENT_SCHEMA: TableSchema = {
  id: 'incident',
  name: 'incident',
  label: 'Incidents',
  icon: 'AlertCircle',
  fields: [
    { id: 'number', name: 'number', label: 'Number', type: 'string', required: true },
    { id: 'short_description', name: 'short_description', label: 'Short Description', type: 'string', required: true },
    { id: 'caller', name: 'caller', label: 'Caller', type: 'reference', required: true, referenceTable: 'sys_user' },
    { id: 'assignment_group', name: 'assignment_group', label: 'Assignment Group', type: 'choice', required: false, choices: ['Service Desk', 'Network Support', 'Software Engineering', 'HR Operations', 'CSM Support', 'Security Operations', 'Database Administration', 'IT Infrastructure'] },
    { id: 'priority', name: 'priority', label: 'Priority', type: 'choice', required: true, choices: ['Low', 'Medium', 'High', 'Critical'] },
    { id: 'status', name: 'status', label: 'Status', type: 'choice', required: true, choices: ['New', 'In Progress', 'On Hold', 'Resolved', 'Closed'] },
    { id: 'assigned_to', name: 'assigned_to', label: 'Assigned To', type: 'reference', required: false, referenceTable: 'sys_user' },
  ]
};

export const INITIAL_INCIDENTS: Incident[] = [
  {
    id: '1',
    number: 'INC0001234',
    short_description: 'Email server is down in the London office',
    description: 'Users are reporting they cannot send or receive emails since 8:00 AM GMT.',
    caller: 'Sarah Manager',
    assignment_group: 'Software Engineering',
    assigned_to: 'John Tech',
    priority: 'Critical',
    status: 'In Progress',
    category: 'Software',
    sys_created_on: '2024-03-20T08:15:00Z',
    sys_updated_on: '2024-03-20T09:30:00Z',
  },
  {
    id: '2',
    number: 'INC0001235',
    short_description: 'VPN connection issues for remote workers',
    description: 'Multiple reports of VPN disconnecting every 15 minutes.',
    caller: 'John Tech',
    assignment_group: 'Network Support',
    priority: 'High',
    status: 'New',
    category: 'Network',
    sys_created_on: '2024-03-20T10:00:00Z',
    sys_updated_on: '2024-03-20T10:00:00Z',
  },
  {
    id: '3',
    number: 'INC0001236',
    short_description: 'New laptop request for onboarding',
    description: 'New hire starting next Monday needs a standard developer workstation.',
    caller: 'Sarah Manager',
    assignment_group: 'Service Desk',
    priority: 'Medium',
    status: 'New',
    category: 'Hardware',
    sys_created_on: '2024-03-20T11:30:00Z',
    sys_updated_on: '2024-03-20T11:30:00Z',
  }
];

export const INITIAL_CIS: CI[] = [
  { 
    id: '1', 
    name: 'Server-LON-01', 
    class: 'Linux Server', 
    status: 'Installed', 
    manufacturer: 'Dell', 
    model: 'PowerEdge R740',
    serial_number: 'DELL-LON-001-XYZ',
    ip_address: '10.0.1.45',
    mac_address: '00:14:22:01:23:45',
    location: 'London Data Center',
    department: 'IT Infrastructure',
    assigned_to: 'John Tech',
    managed_by: 'Admin User',
    purchase_date: '2023-01-15',
    warranty_expiration: '2026-01-15',
    cost: 5500,
    cpu_count: 32,
    ram_gb: 128,
    disk_gb: 2000,
    os: 'Ubuntu',
    os_version: '22.04 LTS'
  },
  { 
    id: '2', 
    name: 'Switch-NYC-04', 
    class: 'Network Switch', 
    status: 'Installed', 
    manufacturer: 'Cisco', 
    model: 'Catalyst 9300',
    serial_number: 'CISCO-NYC-9300-ABC',
    ip_address: '10.5.2.1',
    location: 'New York Office',
    department: 'Networking',
    assigned_to: 'John Tech'
  },
  { 
    id: '3', 
    name: 'Laptop-DEV-99', 
    class: 'MacBook Pro', 
    status: 'In Stock', 
    manufacturer: 'Apple',
    model: 'MacBook Pro 16"',
    serial_number: 'APPLE-DEV-99-M1',
    location: 'Main Warehouse',
    department: 'IT Asset Management',
    ram_gb: 32,
    disk_gb: 1000,
    os: 'macOS',
    os_version: 'Sonoma'
  },
  { 
    id: '4', 
    name: 'DB-PROD-01', 
    class: 'Database Server', 
    status: 'Installed', 
    manufacturer: 'HP', 
    model: 'ProLiant DL380',
    ip_address: '10.0.1.50',
    location: 'London Data Center',
    os: 'RedHat Enterprise Linux',
    ram_gb: 256,
    cpu_count: 64
  },
  { 
    id: '5', 
    name: 'Firewall-HQ-01', 
    class: 'Firewall', 
    status: 'Installed', 
    manufacturer: 'Palo Alto', 
    model: 'PA-3220',
    ip_address: '10.0.0.1',
    location: 'HQ Server Room'
  },
  { 
    id: '6', 
    name: 'UPS-LON-01', 
    class: 'UPS', 
    status: 'Maintenance', 
    manufacturer: 'APC', 
    model: 'Smart-UPS 3000',
    location: 'London Data Center'
  }
];

export const INITIAL_HR_CASES: HRCase[] = [
  { id: '1', number: 'HRC0001', subject: 'Payroll discrepancy for March', employee: 'John Tech', category: 'Payroll', status: 'Work in Progress', priority: 'Medium', assignment_group: 'HR Operations' },
  { id: '2', number: 'HRC0002', subject: 'New hire onboarding - Alice Smith', employee: 'Sarah Manager', category: 'Onboarding', status: 'Ready', priority: 'High', assignment_group: 'HR Operations' },
];

export const INITIAL_CSM_CASES: CSMCase[] = [
  { id: '1', number: 'CSM0001', account: 'Acme Corp', contact: 'Bob Jones', subject: 'Unable to access portal', priority: 'High', status: 'Open', assignment_group: 'CSM Support' },
  { id: '2', number: 'CSM0002', account: 'Global Tech', contact: 'Alice Brown', subject: 'Feature request: API v2', priority: 'Medium', status: 'New', assignment_group: 'CSM Support' },
];

export const INITIAL_RISKS: Risk[] = [
  { id: '1', name: 'Data Breach Risk', category: 'Operational', impact: 'Very High', likelihood: 'Possible', status: 'Assess' },
  { id: '2', name: 'Compliance Audit Failure', category: 'Compliance', impact: 'High', likelihood: 'Rare', status: 'Monitor' },
];

export const INITIAL_SECURITY_INCIDENTS: SecurityIncident[] = [
  { id: '1', number: 'SIR0001', short_description: 'Suspicious login attempt from unknown IP', category: 'Unauthorized Access', priority: 'Critical', state: 'Analysis' },
  { id: '2', number: 'SIR0002', short_description: 'Phishing email reported by HR', category: 'Phishing', priority: 'High', state: 'Containment' },
];

export const INITIAL_PROBLEMS: Problem[] = [
  { id: '1', number: 'PRB0001', short_description: 'Recurring email server failures', priority: 'High', status: 'Root Cause Analysis', assignment_group: 'Software Engineering', assigned_to: 'John Tech', sys_created_on: '2024-03-21T09:00:00Z' },
  { id: '2', number: 'PRB0002', short_description: 'Intermittent VPN connectivity issues', priority: 'Medium', status: 'New', assignment_group: 'Network Support', sys_created_on: '2024-03-22T14:30:00Z' },
];

export const INITIAL_CHANGES: ChangeRequest[] = [
  { id: '1', number: 'CHG0001', short_description: 'Upgrade email server memory', priority: 'High', type: 'Normal', state: 'Authorize', assignment_group: 'IT Infrastructure', assigned_to: 'John Tech', sys_created_on: '2024-03-23T10:00:00Z' },
  { id: '2', number: 'CHG0002', short_description: 'Patch VPN gateway firmware', priority: 'Medium', type: 'Standard', state: 'Scheduled', assignment_group: 'Network Support', sys_created_on: '2024-03-24T11:00:00Z' },
];

export const INITIAL_REQUIREMENTS: any[] = [
  { 
    id: '1', 
    number: 'REQ001', 
    title: 'Automated Incident Resolution', 
    description: 'Implement a workflow to auto-resolve common software incidents using known error database.', 
    status: 'Approved', 
    priority: 'High', 
    owner: 'Sarah Product', 
    source: 'IT Operations',
    sys_created_on: '2026-01-15T10:00:00Z',
    sys_updated_on: '2026-03-20T14:30:00Z'
  },
  { 
    id: '2', 
    number: 'REQ002', 
    title: 'Seamless Employee Onboarding', 
    description: 'Automate AD account creation and hardware procurement for new hires.', 
    status: 'Implemented', 
    priority: 'Medium', 
    owner: 'David HR', 
    source: 'Human Resources',
    sys_created_on: '2026-02-01T09:00:00Z',
    sys_updated_on: '2026-04-01T11:00:00Z'
  },
  { 
    id: '3', 
    number: 'REQ003', 
    title: 'Rigorous Change Approval', 
    description: 'Ensure all high-risk changes are approved by the CAB before scheduling.', 
    status: 'Approved', 
    priority: 'Critical', 
    owner: 'Mark Change', 
    source: 'Compliance',
    sys_created_on: '2026-03-10T16:00:00Z',
    sys_updated_on: '2026-04-05T08:00:00Z'
  }
];

export const INITIAL_CATALOG_ITEMS: CatalogItem[] = [
  { id: '1', name: 'MacBook Pro 16"', description: 'High-performance laptop for developers and designers.', category: 'Hardware', price: 2499, icon: 'Laptop', delivery_time: '3-5 business days' },
  { id: '2', name: 'Microsoft 365 License', description: 'Standard productivity suite for business use.', category: 'Software', price: 12.50, icon: 'FileText', delivery_time: 'Immediate' },
  { id: '3', name: 'VPN Access', description: 'Secure remote access to the corporate network.', category: 'Access', icon: 'Shield', delivery_time: '1 business day' },
  { id: '4', name: 'Desk Setup Ergonomics', description: 'Professional assessment and equipment for home office.', category: 'Services', price: 150, icon: 'Monitor', delivery_time: '5-7 business days' },
  { id: '5', name: 'Request Something Else', description: 'Need something not in the catalog? Use this to request a custom item or service.', category: 'General', icon: 'Plus', delivery_time: 'Varies' },
];

export const INITIAL_SERVICE_REQUESTS: ServiceRequest[] = [
  { id: '1', number: 'REQ0001', opened_by: 'Admin User', requested_for: 'John Tech', short_description: 'New MacBook Pro Request', description: 'Need a new laptop for development.', priority: 'Medium', state: 'Submitted', item_id: '1', sys_created_on: '2024-03-25T10:00:00Z', sys_updated_on: '2024-03-25T10:00:00Z' },
  { id: '2', number: 'REQ0002', opened_by: 'Sarah Manager', requested_for: 'Sarah Manager', short_description: 'VPN Access for Sarah', description: 'Requesting VPN access for remote work.', priority: 'Low', state: 'Fulfillment', item_id: '3', sys_created_on: '2024-03-26T11:00:00Z', sys_updated_on: '2024-03-26T11:00:00Z' },
];
