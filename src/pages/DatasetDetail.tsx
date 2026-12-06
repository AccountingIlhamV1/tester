import { useState } from 'react';
import { ArrowLeft, Clock, CloudUpload, Database, Download, Filter, RefreshCw, Search, Sparkles } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Dataset, ToastData } from '../types';
import { TX_DATA } from '../data/mock';
import { Badge, Button, Card, Input, StatusDot, Tabs } from '../components/ui/primitives';
import { Pagination } from '../components/ui/overlays';

const SCHEMA = [
  { n: 'Transaction ID', t: 'string', nu: false, u: true, m: 0 },
  { n: 'Date', t: 'date', nu: false, u: false, m: 0 },
  { n: 'Customer', t: 'string', nu: false, u: false, m: 12 },
  { n: 'Category', t: 'enum', nu: false, u: false, m: 0 },
  { n: 'Amount', t: 'decimal', nu: false, u: false, m: 300 },
  { n: 'Department', t: 'string', nu: true, u: false, m: 0 },
  { n: 'Status', t: 'enum', nu: false, u: false, m: 0 },
];

const DISTRIBUTION = [
  { name: 'Software', value: 4200 },
  { name: 'Consulting', value: 3100 },
  { name: 'Hardware', value: 2600 },
  { name: 'Support', value: 1650 },
  { name: 'Other', value: 900 },
];

interface Props {
  dataset: Dataset | null;
  onBack: () => void;
  onToast: (message: string, type?: ToastData['type']) => void;
}

export function DatasetDetail({ dataset, onBack, onToast }: Props) {
  const [tab, setTab] = useState('preview');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = TX_DATA.filter((r) => Object.values(r).some((v) => String(v).toLowerCase().includes(search.toLowerCase())));
  const pageSize = 6;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  const tabs = [
    { id: 'preview', label: 'Data Preview' },
    { id: 'overview', label: 'Overview' },
    { id: 'schema', label: 'Schema' },
    { id: 'analysis', label: 'Analysis' },
    { id: 'history', label: 'History' },
  ];

  return (
    <div className="p-5 lg:p-7 max-w-[1400px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <button onClick={onBack} className="flex items-center gap-1.5 text-[12.5px] text-[#737B75] hover:text-[#202722] mb-4 cursor-pointer">
        <ArrowLeft size={14} /> Back to datasets
      </button>

      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-5">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#E8EFEA] flex items-center justify-center">
            <Database size={18} className="text-[#263D35]" />
          </div>
          <div>
            <h1 className="text-[22px] font-semibold text-[#202722]">{dataset?.name || 'Monthly Sales Report'}</h1>
            <p className="text-[13px] text-[#737B75] mt-0.5">{dataset?.desc || 'Aggregated monthly sales by region and product line'}</p>
            <div className="flex items-center gap-3 mt-2 text-[12px] text-[#A0A7A1] flex-wrap">
              <span className="inline-flex items-center gap-1">
                <Clock size={11} /> Updated {dataset?.updated || '2h ago'}
              </span>
              <span>·</span>
              <span>{(dataset?.records || 12450).toLocaleString()} records</span>
              <span>·</span>
              <span>{dataset?.format || 'CSV'}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon={Download} onClick={() => onToast('Export started')}>
            Export
          </Button>
          <Button icon={Sparkles} onClick={() => onToast('Opening in AI Analysis')}>
            Analyze
          </Button>
        </div>
      </div>

      <Card padded={false}>
        <div className="px-4">
          <Tabs tabs={tabs} active={tab} onChange={setTab} />
        </div>

        {tab === 'preview' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 p-4 border-b border-[#E5E9E4]">
              <div className="flex-1 max-w-[280px]">
                <Input
                  icon={Search}
                  placeholder="Search records…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="h-8 text-[12.5px]"
                />
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#737B75] ml-auto">
                <Filter size={12} /> {filtered.length} rows
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-[#E5E9E4] bg-[#FAFBFA]">
                    {['Transaction ID', 'Date', 'Customer', 'Category', 'Amount', 'Department', 'Status'].map((h) => (
                      <th key={h} className={`px-3 py-2.5 font-medium text-[#737B75] text-[12px] ${h === 'Amount' ? 'text-right' : 'text-left'}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paged.map((r) => (
                    <tr key={r.id} className="border-b border-[#EEF0ED] last:border-0 hover:bg-[#FAFBFA]">
                      <td className="px-3 py-2.5 font-medium text-[#202722]">{r.id}</td>
                      <td className="px-3 py-2.5 text-[#737B75]">{r.date}</td>
                      <td className="px-3 py-2.5 text-[#202722]">{r.customer}</td>
                      <td className="px-3 py-2.5">
                        <Badge>{r.category}</Badge>
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums">${r.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                      <td className="px-3 py-2.5 text-[#737B75]">{r.dept}</td>
                      <td className="px-3 py-2.5">
                        <StatusDot status={r.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Pagination current={page} total={filtered.length} pageSize={pageSize} onChange={setPage} />
          </>
        )}

        {tab === 'overview' && (
          <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <Card>
                <h3 className="text-[14px] font-semibold text-[#202722] mb-3">Record distribution</h3>
                <div style={{ height: 220 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DISTRIBUTION} margin={{ top: 5, right: 8, left: -12, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="2 4" stroke="#EEF0ED" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#A0A7A1' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: '#A0A7A1' }} axisLine={false} tickLine={false} />
                      <Tooltip cursor={{ fill: '#F7F8F6' }} />
                      <Bar dataKey="value" fill="#263D35" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            </div>
            <Card>
              <h3 className="text-[14px] font-semibold text-[#202722] mb-3">Data quality</h3>
              <div className="text-center py-3 mb-3">
                <div className="text-[34px] font-semibold text-[#263D35] leading-none">96.4</div>
                <div className="text-[11.5px] text-[#A0A7A1] mt-1">Quality score</div>
              </div>
              {[
                { l: 'Total rows', v: '12,450' },
                { l: 'Total columns', v: '7' },
                { l: 'Missing values', v: '312', c: '#A67C00' },
                { l: 'Duplicate records', v: '48', c: '#A65B5B' },
              ].map((r) => (
                <div key={r.l} className="flex justify-between text-[12.5px] py-1.5">
                  <span className="text-[#737B75]">{r.l}</span>
                  <span className="font-medium tabular-nums" style={{ color: r.c || '#202722' }}>
                    {r.v}
                  </span>
                </div>
              ))}
            </Card>
          </div>
        )}

        {tab === 'schema' && (
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="bg-[#FAFBFA] border-b border-[#E5E9E4]">
                  {['Column', 'Type', 'Nullable', 'Unique', 'Missing'].map((h) => (
                    <th key={h} className="text-left px-4 py-2.5 font-medium text-[#737B75] text-[12px]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SCHEMA.map((c) => (
                  <tr key={c.n} className="border-b border-[#EEF0ED] last:border-0 hover:bg-[#FAFBFA]">
                    <td className="px-4 py-2.5 font-medium text-[#202722]">{c.n}</td>
                    <td className="px-4 py-2.5">
                      <span className="text-[11.5px] font-mono text-[#737B75] bg-[#F0F2EF] px-1.5 py-0.5 rounded">{c.t}</span>
                    </td>
                    <td className="px-4 py-2.5 text-[#737B75]">{c.nu ? 'Yes' : 'No'}</td>
                    <td className="px-4 py-2.5 text-[#737B75]">{c.u ? 'Yes' : 'No'}</td>
                    <td className="px-4 py-2.5 tabular-nums text-[#737B75]">{c.m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === 'analysis' && (
          <div className="p-5 space-y-4">
            <div className="flex items-start gap-3 p-4 bg-[#E8EFEA] rounded-lg border border-[#D5E0D7]">
              <Sparkles size={16} className="text-[#263D35] flex-shrink-0 mt-0.5" />
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[13px] font-semibold text-[#263D35]">AI Insight</span>
                  <Badge variant="info">AI generated</Badge>
                </div>
                <p className="text-[12.5px] text-[#3D4A42] leading-relaxed">
                  This dataset shows a healthy distribution across software and consulting categories. Amount column has 300 missing values (2.4%) which may need attention before financial reporting.
                </p>
              </div>
            </div>
          </div>
        )}

        {tab === 'history' && (
          <div className="p-5">
            {[
              { a: 'Sarah Chen', t: 'Updated 312 records', time: '2h ago', icon: RefreshCw },
              { a: 'AI Analysis', t: 'Ran revenue trend analysis', time: '3h ago', icon: Sparkles },
              { a: 'Alex Morgan', t: 'Imported new file (v3)', time: '1d ago', icon: CloudUpload },
            ].map((h, i) => (
              <div key={i} className="flex gap-3 py-2">
                <div className="w-7 h-7 rounded-full bg-[#F0F2EF] flex items-center justify-center">
                  <h.icon size={12} className="text-[#737B75]" />
                </div>
                <div>
                  <div className="text-[12.5px] text-[#202722]">
                    <span className="font-medium">{h.a}</span> · {h.t}
                  </div>
                  <div className="text-[11px] text-[#A0A7A1] mt-0.5">{h.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
