export type PageId =
  | 'dashboard'
  | 'workspace'
  | 'datasets'
  | 'categories'
  | 'sources'
  | 'import'
  | 'analysis'
  | 'assistant'
  | 'reports'
  | 'activity'
  | 'settings'
  | 'detail';

export interface Dataset {
  id: number;
  name: string;
  desc: string;
  category: string;
  records: number;
  format: string;
  storage: string;
  updated: string;
  owner: string;
  status: 'Active' | 'Processing' | 'Draft';
}

export interface Transaction {
  id: string;
  date: string;
  customer: string;
  category: string;
  amount: number;
  dept: string;
  status: 'Completed' | 'Pending' | 'Refunded';
}

export interface Report {
  id: number;
  name: string;
  category: string;
  lastGenerated: string;
  owner: string;
}

export interface Activity {
  id: number;
  text: string;
  time: string;
  color: string;
}

export interface ToastData {
  message: string;
  type: 'success' | 'error';
  id: number;
}
