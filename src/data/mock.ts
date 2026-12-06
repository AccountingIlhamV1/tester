import { CloudUpload, FolderTree, RefreshCw, Sparkles } from 'lucide-react';
import type { Activity, Dataset, Report, Transaction } from '../types';

// Deterministic pseudo-random (seeded) so chart data is stable across reloads.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const chartData = Array.from({ length: 30 }, (_, i) => {
  const rand = mulberry32(i * 97 + 13);
  return {
    date: `Nov ${i + 1}`,
    records: Math.floor(96000 + i * 1080 + Math.sin(i / 2) * 2200 + rand() * 1800),
  };
});

export const DATASETS_FULL: Dataset[] = [
  { id: 1, name: 'Monthly Sales Report', desc: 'Aggregated monthly sales by region and product line', category: 'Sales', records: 12450, format: 'CSV', storage: '245 MB', updated: '2h ago', owner: 'Sarah Chen', status: 'Active' },
  { id: 2, name: 'Customer Database', desc: 'Master customer records with contact and account data', category: 'Marketing', records: 45230, format: 'XLSX', storage: '890 MB', updated: '5h ago', owner: 'Alex Morgan', status: 'Active' },
  { id: 3, name: 'Inventory Management', desc: 'Real-time inventory levels across all warehouses', category: 'Operations', records: 8920, format: 'CSV', storage: '178 MB', updated: '1d ago', owner: 'Mike Johnson', status: 'Active' },
  { id: 4, name: 'Financial Transactions', desc: 'All financial transactions with reconciliation status', category: 'Finance', records: 32100, format: 'JSON', storage: '654 MB', updated: '2d ago', owner: 'Priya Patel', status: 'Processing' },
  { id: 5, name: 'Employee Records', desc: 'HR records including roles, departments, and salaries', category: 'HR', records: 2340, format: 'XLSX', storage: '45 MB', updated: '3d ago', owner: 'Sarah Chen', status: 'Active' },
  { id: 6, name: 'Marketing Performance', desc: 'Campaign performance across channels and segments', category: 'Marketing', records: 15670, format: 'CSV', storage: '312 MB', updated: '4d ago', owner: 'Alex Morgan', status: 'Active' },
  { id: 7, name: 'Product Catalog', desc: 'Product master data with SKUs, pricing, and attributes', category: 'Operations', records: 5670, format: 'JSON', storage: '128 MB', updated: '5d ago', owner: 'Mike Johnson', status: 'Active' },
  { id: 8, name: 'Vendor Directory', desc: 'Approved vendor list with contracts and contacts', category: 'Operations', records: 890, format: 'CSV', storage: '22 MB', updated: '1w ago', owner: 'Priya Patel', status: 'Active' },
  { id: 9, name: 'Support Tickets', desc: 'Customer support tickets with resolution status', category: 'Operations', records: 18340, format: 'CSV', storage: '398 MB', updated: '1w ago', owner: 'Alex Morgan', status: 'Active' },
  { id: 10, name: 'Website Analytics', desc: 'Traffic, conversion, and engagement metrics', category: 'Marketing', records: 89200, format: 'JSON', storage: '1.2 GB', updated: '1w ago', owner: 'Sarah Chen', status: 'Active' },
];

export const RECENT_DATASETS = DATASETS_FULL.slice(0, 6);

export const ACTIVITIES: Activity[] = [
  { id: 1, text: 'Sarah Chen uploaded "Monthly Sales Report"', time: '2h ago', color: '#5B7BA6' },
  { id: 2, text: 'AI analysis "Revenue trends Q4" completed', time: '3h ago', color: '#7B6BA6' },
  { id: 3, text: 'Alex Morgan updated "Customer Database"', time: '5h ago', color: '#5B8A5B' },
  { id: 4, text: 'New category "Q4 2024" created', time: '1d ago', color: '#A67C00' },
  { id: 5, text: 'Priya Patel uploaded "Financial Transactions"', time: '2d ago', color: '#5B7BA6' },
];

export const ACTIVITY_ICONS: Record<number, typeof CloudUpload> = {
  1: CloudUpload,
  2: Sparkles,
  3: RefreshCw,
  4: FolderTree,
  5: CloudUpload,
};

export const TX_DATA: Transaction[] = [
  { id: 'TXN-10234', date: '2024-11-28', customer: 'Acme Corporation', category: 'Software', amount: 12450.0, dept: 'Engineering', status: 'Completed' },
  { id: 'TXN-10235', date: '2024-11-28', customer: 'Globex Industries', category: 'Consulting', amount: 8750.5, dept: 'Sales', status: 'Completed' },
  { id: 'TXN-10236', date: '2024-11-27', customer: 'Initech Solutions', category: 'Hardware', amount: 3420.0, dept: 'IT', status: 'Pending' },
  { id: 'TXN-10237', date: '2024-11-27', customer: 'Umbrella Corp', category: 'Software', amount: 18200.0, dept: 'Engineering', status: 'Completed' },
  { id: 'TXN-10238', date: '2024-11-27', customer: 'Stark Industries', category: 'Consulting', amount: 24600.0, dept: 'Sales', status: 'Completed' },
  { id: 'TXN-10239', date: '2024-11-26', customer: 'Wayne Enterprises', category: 'Hardware', amount: 5600.0, dept: 'IT', status: 'Refunded' },
  { id: 'TXN-10240', date: '2024-11-26', customer: 'Soylent Corp', category: 'Software', amount: 9800.0, dept: 'Engineering', status: 'Completed' },
  { id: 'TXN-10241', date: '2024-11-26', customer: 'Cyberdyne Systems', category: 'Consulting', amount: 15600.0, dept: 'Sales', status: 'Pending' },
];

export const REPORTS: Report[] = [
  { id: 1, name: 'Q4 Revenue Summary', category: 'Finance', lastGenerated: '2h ago', owner: 'Sarah Chen' },
  { id: 2, name: 'Monthly Sales Performance', category: 'Sales', lastGenerated: '1d ago', owner: 'Alex Morgan' },
  { id: 3, name: 'Customer Acquisition Report', category: 'Marketing', lastGenerated: '3d ago', owner: 'Sarah Chen' },
  { id: 4, name: 'Inventory Health Check', category: 'Operations', lastGenerated: '5d ago', owner: 'Mike Johnson' },
  { id: 5, name: 'Employee Performance Review', category: 'HR', lastGenerated: '1w ago', owner: 'Priya Patel' },
];

export const AI_HISTORY = [
  { id: 1, query: 'Analyze monthly revenue trends', dataset: 'Monthly Sales Report', time: '2h ago' },
  { id: 2, query: 'Identify unusual transactions', dataset: 'Financial Transactions', time: '5h ago' },
  { id: 3, query: 'Group expenses by department', dataset: 'Financial Transactions', time: '1d ago' },
  { id: 4, query: 'Compare performance across categories', dataset: 'Marketing Performance', time: '2d ago' },
];

export const revenueTrend = [
  { month: 'Jun', revenue: 42000 },
  { month: 'Jul', revenue: 45000 },
  { month: 'Aug', revenue: 43500 },
  { month: 'Sep', revenue: 48200 },
  { month: 'Oct', revenue: 51800 },
  { month: 'Nov', revenue: 56900 },
];

export const categoryBreakdown = [
  { name: 'Software', value: 42000, color: '#263D35' },
  { name: 'Consulting', value: 28000, color: '#5B8A5B' },
  { name: 'Hardware', value: 18000, color: '#A67C00' },
  { name: 'Support', value: 12000, color: '#5B7BA6' },
];
