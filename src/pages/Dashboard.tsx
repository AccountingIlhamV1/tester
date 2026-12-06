import { useMemo, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowUpDown,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Database,
  Download,
  Eye,
  FolderTree,
  HardDrive,
  MoreHorizontal,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import type { Dataset, PageId, ToastData } from '../types';
import { ACTIVITIES, ACTIVITY_ICONS, RECENT_DATASETS, chartData } from '../data/mock';
import { Badge, Button, Card, Checkbox, Input, StatusDot } from '../components/ui/primitives';
import { Dropdown } from '../components/ui/overlays';

interface NavigateFn {
  (page: PageId, dataset?: Dataset): void;
}

function MetricCard({ label, value, trend, trendLabel, icon: Icon }: { label: string; value: string; trend?: string; trendLabel?: string; icon: LucideIcon }) {
  const positive = trend?.startsWith('+');
  return (
    <Card>
      <div className="flex items-start justify-between mb-3">
        <span className="text-[12.5px] font-medium text-[#737B75]">{label}</span>
        <Icon size={15} className="text-[#A0A7A1]" />
      </div>
      <div className="text-[26px] font-semibold text-[#202722] leading-none mb-2.5">{value}</div>
      <div className="flex items-center gap-1.5 text-[12px]">
        {trend && (
          <span className={`inline-flex items-center gap-0.5 font-medium ${positive ? 'text-[#5B8A5B]' : 'text-[#A65B5B]'}`}>
            {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
            {trend}
          </span>
        )}
        {trendLabel && <span className="text-[#A0A7A1]">{trendLabel}</span>}
      </div>
    </Card>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#E5E9E4] rounded-md shadow-md px-3 py-2">
      <div className="text-[11px] text-[#A0A7A1] mb-0.5">{label}</div>
      <div className="text-[13px] font-semibold text-[#202722]">{payload[0].value.toLocaleString()} records</div>
    </div>
  );
}

export function Dashboard({ onNavigate, onToast }: { onNavigate: NavigateFn; onToast: (message: string, type?: ToastData['type']) => void }) {
  const [range, setRange] = useState('30d');
  const [sortKey, setSortKey] = useState<'updated' | 'name' | 'records'>('updated');
  const [selected, setSelected] = useState<number[]>([]);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const d = RECENT_DATASETS.filter((d) => d.name.toLowerCase().includes(query.toLowerCase()));
    if (sortKey === 'name') return [...d].sort((a, b) => a.name.localeCompare(b.name));
    if (sortKey === 'records') return [...d].sort((a, b) => b.records - a.records);
    // 'updated': RECENT_DATASETS is already ordered most-recent-first.
    return d;
  }, [sortKey, query]);

  const toggleSelect = (id: number) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const allSelected = filtered.length > 0 && filtered.every((d) => selected.includes(d.id));

  return (
    <div className="p-5 lg:p-7 max-w-[1400px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-[24px] font-semibold text-[#202722]">Good morning, Alex</h1>
          <p className="text-[13px] text-[#737B75] mt-0.5">Here's what's happening with your data today.</p>
        </div>
        <Button icon={Upload} onClick={() => onNavigate('import')}>
          Import Dataset
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 mb-5">
        <MetricCard label="Total Records" value="128,450" trend="+12.8%" trendLabel="this month" icon={Database} />
        <MetricCard label="Total Datasets" value="24" trend="+3" trendLabel="new datasets" icon={FolderTree} />
        <MetricCard label="Storage Used" value="4.8 GB" trendLabel="of 10 GB available" icon={HardDrive} />
        <MetricCard label="AI Analyses" value="186" trend="+18.4%" trendLabel="this month" icon={Sparkles} />
      </div>

      <Card className="mb-5" padded={false}>
        <div className="flex items-center justify-between p-5 pb-3">
          <div>
            <h2 className="text-[15px] font-semibold text-[#202722]">Data Overview</h2>
            <p className="text-[12px] text-[#A0A7A1] mt-0.5">Total records over time</p>
          </div>
          <div className="flex gap-1 bg-[#F7F8F6] p-0.5 rounded-md border border-[#E5E9E4]">
            {['7d', '30d', '90d'].map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-2.5 py-1 text-[11.5px] font-medium rounded cursor-pointer ${range === r ? 'bg-white text-[#202722] shadow-sm' : 'text-[#737B75]'}`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="px-2 pb-4" style={{ height: 280 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: 8, bottom: 5 }}>
              <CartesianGrid strokeDasharray="2 4" stroke="#EEF0ED" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#A0A7A1' }} axisLine={false} tickLine={false} interval={4} />
              <YAxis tick={{ fontSize: 11, fill: '#A0A7A1' }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#E5E9E4', strokeDasharray: '3 3' }} />
              <Line type="monotone" dataKey="records" stroke="#263D35" strokeWidth={2} dot={false} activeDot={{ r: 4, fill: '#263D35', stroke: '#fff', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2">
          <Card padded={false}>
            <div className="flex items-center justify-between p-4 border-b border-[#E5E9E4]">
              <h2 className="text-[15px] font-semibold text-[#202722]">Recent Datasets</h2>
              <div className="flex items-center gap-2">
                <div className="w-[180px]">
                  <Input icon={Search} placeholder="Search…" value={query} onChange={(e) => setQuery(e.target.value)} className="h-8 text-[12px]" />
                </div>
                <Button variant="tertiary" size="sm" onClick={() => onNavigate('datasets')}>
                  View all <ChevronRight size={13} />
                </Button>
              </div>
            </div>

            {selected.length > 0 && (
              <div className="flex items-center gap-3 px-4 py-2 bg-[#E8EFEA] border-b border-[#E5E9E4]">
                <span className="text-[12.5px] text-[#263D35] font-medium">{selected.length} selected</span>
                <Button
                  variant="secondary"
                  size="sm"
                  icon={Download}
                  onClick={() => {
                    onToast('Export started');
                    setSelected([]);
                  }}
                >
                  Export
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  icon={Trash2}
                  onClick={() => {
                    onToast(`Deleted ${selected.length} datasets`, 'error');
                    setSelected([]);
                  }}
                >
                  Delete
                </Button>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="border-b border-[#E5E9E4] bg-[#FAFBFA]">
                    <th className="w-9 px-4 py-2.5">
                      <Checkbox
                        checked={allSelected}
                        indeterminate={selected.length > 0 && !allSelected}
                        onChange={() => setSelected(allSelected ? [] : filtered.map((d) => d.id))}
                        label="Select all"
                      />
                    </th>
                    <th className="text-left px-3 py-2.5 font-medium text-[#737B75] text-[12px]">Dataset</th>
                    <th className="text-left px-3 py-2.5 font-medium text-[#737B75] text-[12px]">Category</th>
                    <th
                      className="text-right px-3 py-2.5 font-medium text-[#737B75] text-[12px] cursor-pointer"
                      onClick={() => setSortKey(sortKey === 'records' ? 'updated' : 'records')}
                    >
                      <span className="inline-flex items-center gap-1">
                        Records <ArrowUpDown size={11} />
                      </span>
                    </th>
                    <th className="text-left px-3 py-2.5 font-medium text-[#737B75] text-[12px]">Status</th>
                    <th className="w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((d) => (
                    <tr key={d.id} className="border-b border-[#EEF0ED] last:border-0 hover:bg-[#FAFBFA] group">
                      <td className="px-4 py-2.5">
                        <Checkbox checked={selected.includes(d.id)} onChange={() => toggleSelect(d.id)} label={`Select ${d.name}`} />
                      </td>
                      <td className="px-3 py-2.5">
                        <button onClick={() => onNavigate('detail', d)} className="text-left cursor-pointer">
                          <div className="font-medium text-[#202722] hover:text-[#263D35]">{d.name}</div>
                          <div className="text-[11.5px] text-[#A0A7A1] mt-0.5">
                            {d.updated} · {d.storage}
                          </div>
                        </button>
                      </td>
                      <td className="px-3 py-2.5">
                        <Badge>{d.category}</Badge>
                      </td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-[#202722]">{d.records.toLocaleString()}</td>
                      <td className="px-3 py-2.5">
                        <StatusDot status={d.status} />
                      </td>
                      <td className="px-3 py-2.5">
                        <Dropdown
                          trigger={
                            <button aria-label="Row actions" className="inline-flex items-center justify-center h-8 w-8 rounded-md text-[#737B75] hover:bg-[#F0F2EF] hover:text-[#202722] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 cursor-pointer">
                              <MoreHorizontal size={16} />
                            </button>
                          }
                          items={[
                            { label: 'View', icon: Eye, onClick: () => onNavigate('detail', d) },
                            { label: 'Export', icon: Download, onClick: () => onToast(`Exported ${d.name}`) },
                            { separator: true },
                            { label: 'Delete', icon: Trash2, danger: true, onClick: () => onToast(`Deleted ${d.name}`, 'error') },
                          ]}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        <Card padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-[#E5E9E4]">
            <h2 className="text-[15px] font-semibold text-[#202722]">Recent Activity</h2>
            <Button variant="tertiary" size="sm" onClick={() => onNavigate('activity')}>
              View all
            </Button>
          </div>
          <div className="p-2">
            {ACTIVITIES.map((a) => {
              const Icon = ACTIVITY_ICONS[a.id] || Database;
              return (
                <div key={a.id} className="flex items-start gap-2.5 px-2 py-2.5 rounded-md hover:bg-[#FAFBFA]">
                  <div className="w-7 h-7 rounded-md bg-[#F0F2EF] flex items-center justify-center flex-shrink-0">
                    <Icon size={13} style={{ color: a.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12.5px] text-[#202722] leading-snug">{a.text}</div>
                    <div className="text-[11px] text-[#A0A7A1] mt-0.5">{a.time}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

