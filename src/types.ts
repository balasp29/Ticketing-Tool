export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';
export type Status = 'New' | 'In Progress' | 'On Hold' | 'Resolved' | 'Closed';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar?: string;
  password?: string;
  mfaEnabled?: boolean;
  mfaSecret?: string;
  mfaType?: 'TOTP' | 'Email' | 'SMS';
  lastPasswordReset?: string;
  ssoEnabled?: boolean;
  ssoProvider?: 'AzureAD' | 'Okta' | 'PingID' | 'Google' | 'OnPremAD';
  status?: 'Active' | 'Inactive' | 'Locked';
  lastLogin?: string;
}

export interface SSOConfig {
  id: string;
  provider: 'AzureAD' | 'Okta' | 'PingID' | 'Google' | 'OnPremAD';
  enabled: boolean;
  clientId?: string;
  clientSecret?: string;
  tenantId?: string;
  issuerUrl?: string;
  adServer?: string;
  adDomain?: string;
}

export interface MFAConfig {
  id: string;
  userId: string;
  type: 'TOTP' | 'Email' | 'SMS';
  active: boolean;
  lastUsed?: string;
}

export interface TableField {
  id: string;
  name: string;
  label: string;
  type: 'string' | 'number' | 'boolean' | 'date' | 'reference' | 'choice';
  required: boolean;
  choices?: string[];
  referenceTable?: string;
}

export interface TableSchema {
  id: string;
  name: string;
  label: string;
  icon: string;
  fields: TableField[];
}

export interface Incident {
  id: string;
  number: string;
  short_description: string;
  description: string;
  caller: string;
  assignment_group?: string;
  assigned_to?: string;
  priority: Priority;
  status: Status;
  category: string;
  subcategory?: string;
  sys_created_on: string;
  sys_updated_on: string;
}

export interface CI {
  id: string;
  name: string;
  class: string;
  status: 'Installed' | 'Retired' | 'In Stock' | 'Maintenance';
  manufacturer: string;
  model?: string;
  serial_number?: string;
  ip_address?: string;
  mac_address?: string;
  location?: string;
  department?: string;
  assignment_group?: string;
  assigned_to?: string;
  managed_by?: string;
  purchase_date?: string;
  warranty_expiration?: string;
  cost?: number;
  cpu_count?: number;
  ram_gb?: number;
  disk_gb?: number;
  os?: string;
  os_version?: string;
}

export interface HRCase {
  id: string;
  number: string;
  subject: string;
  employee: string;
  assignment_group?: string;
  assigned_to?: string;
  category: 'Payroll' | 'Benefits' | 'Onboarding' | 'Relations';
  status: 'Draft' | 'Ready' | 'Work in Progress' | 'Closed';
  priority: Priority;
}

export interface CSMCase {
  id: string;
  number: string;
  account: string;
  contact: string;
  subject: string;
  assignment_group?: string;
  assigned_to?: string;
  priority: Priority;
  status: 'New' | 'Open' | 'Awaiting Info' | 'Resolved' | 'Closed';
}

export interface Risk {
  id: string;
  name: string;
  category: 'Financial' | 'Operational' | 'Strategic' | 'Compliance';
  impact: 'Low' | 'Medium' | 'High' | 'Very High';
  likelihood: 'Rare' | 'Possible' | 'Likely' | 'Almost Certain';
  status: 'Draft' | 'Assess' | 'Respond' | 'Monitor';
  assignment_group?: string;
  assigned_to?: string;
}

export interface Requirement {
  id: string;
  number: string;
  title: string;
  description: string;
  status: 'Draft' | 'Approved' | 'Implemented' | 'Retired';
  priority: Priority;
  owner: string;
  source: string;
  sys_created_on: string;
  sys_updated_on: string;
}

export interface SecurityIncident {
  id: string;
  number: string;
  short_description: string;
  category: 'Malware' | 'Phishing' | 'Unauthorized Access' | 'Data Leak';
  priority: Priority;
  state: 'Analysis' | 'Containment' | 'Eradication' | 'Recovery' | 'Closed';
  assignment_group?: string;
  assigned_to?: string;
}

export interface Problem {
  id: string;
  number: string;
  short_description: string;
  priority: Priority;
  status: 'New' | 'Assess' | 'Root Cause Analysis' | 'Fix in Progress' | 'Resolved' | 'Closed';
  assignment_group?: string;
  assigned_to?: string;
  sys_created_on: string;
}

export interface ChangeRequest {
  id: string;
  number: string;
  short_description: string;
  priority: Priority;
  type: 'Standard' | 'Normal' | 'Emergency';
  state: 'New' | 'Assess' | 'Authorize' | 'Scheduled' | 'Implement' | 'Review' | 'Closed';
  assignment_group?: string;
  assigned_to?: string;
  sys_created_on: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  description: string;
  category: 'Hardware' | 'Software' | 'Access' | 'Services' | 'General';
  price?: number;
  icon: string;
  delivery_time?: string;
}

export interface ServiceRequest {
  id: string;
  number: string;
  opened_by: string;
  requested_for: string;
  short_description: string;
  description: string;
  priority: Priority;
  state: 'Draft' | 'Submitted' | 'Approval' | 'Fulfillment' | 'Closed';
  item_id: string;
  sys_created_on: string;
  sys_updated_on: string;
}

export interface AssignmentGroup {
  id: string;
  name: string;
  description: string;
  members: string[]; // Array of user IDs
  email?: string;
  type: 'Assignment Group' | 'Distribution List';
  dlAssociated?: string;
  sys_created_on: string;
  sys_created_by: string;
  status: 'Active' | 'Inactive';
  services?: string[];
  categories?: string[];
}

export interface WorkflowStep {
  id: string;
  label: string;
  status: Status;
  actions: string[];
}

export interface Workflow {
  id: string;
  name: string;
  tableName: string;
  steps: WorkflowStep[];
}
