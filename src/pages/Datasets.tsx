import { useState } from 'react';
import { ChevronDown, Database, Download, Filter, Grid3x3, List, Plus, Search, Upload } from 'lucide-react';
import type { Dataset, PageId, ToastData } from '../types';
import { DATASETS_FULL } from '../data/mock';
import { Badge, Button, Card, Checkbox, Input, StatusDot } from '../components/ui/primitives';
import { Dropdown, Pagination } from '../components/ui/overlays';

interface Props {
  onNavigate: (page: PageId, dataset?: Dataset) => void;
  onToast: (message: string, type?: ToastData['type']) => void;
}

export function AllDatasets({ onNavigate, onToast }: Props) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [view, setView] = useState<'table' | 'grid'>('table');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<number[]>([]);

  const categories = ['All', ...new Set(DATASETS_FULL.map((d) => d.category))];
  const filtered = DATASETS_FULL.filter(
    (d) => d.name.toLowerCase().includes(query.toLowerCase()) && (categoryFilter === 'All' || d.category === categoryFilter),
  );
  const pageSize = 6;
  const paged = filtered.slice((page - 1) * pageSize, page * pageSize);
  const pageAllSelected = paged.length > 0 && paged.every((d) => selected.includes(d.id));

  return (
    <div className="p-5 lg:p-7 max-w-[1400px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-[24px] font-semibold text-[#202722]">All Datasets</h1>
          <p className="text-[13px] text-[#737B75] mt-0.5">Manage, organize, and explore your structured data.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" icon={Download} onClick={() => onToast('Export started')}>
            Export
          </Button>
          <Button variant="secondary" icon={Plus} onClick={() => onToast('Create dataset')}>
            Create
          </Button>
          <Button icon={Upload} onClick={() => onNavigate('import')}>
            Import
          </Button>
        </div>
      </div>

      <Card padded={false}>
        <div className="flex flex-col md:flex-row md:items-center gap-2 p-4 border-b border-[#E5E9E4]">
          <div className="flex-1 max-w-[320px]">
            <Input
              icon={Search}
              placeholder="Search datasets…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Dropdown
              trigger={
                <Button variant="secondary" icon={Filter}>
                  {categoryFilter === 'All' ? 'All categories' : categoryFilter}
                  <ChevronDown size={13} />
                </Button>
              }
              items={categories.map((c) => ({
                label: c,
                onClick: () => {
                  setCategoryFilter(c);
                  setPage(1);
                },
              }))}
            />
            <div className="flex gap-0.5 p-0.5 bg-[#F7F8F6] rounded-md border border-[#E5E9E4]">
              <button
                onClick={() => setView('table')}
                aria-label="Table view"
                className={`p-1.5 rounded cursor-pointer ${view === 'table' ? 'bg-white text-[#202722] shadow-sm' : 'text-[#A0A7A1]'}`}
              >
                <List size={14} />
              </button>
              <button
                onClick={() => setView('grid')}
                aria-label="Grid view"
                className={`p-1.5 rounded cursor-pointer ${view === 'grid' ? 'bg-white text-[#202722] shadow-sm' : 'text-[#A0A7A1]'}`}
              >
                <Grid3x3 size={14} />
              </button>
            </div>
          </div>
        </div>

        {view === 'table' ? (
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]">
              <thead>
                <tr className="border-b border-[#E5E9E4] bg-[#FAFBFA]">
                  <th className="w-9 px-4 py-2.5">
                    <Checkbox
                      checked={pageAllSelected}
                      onChange={() => setSelected(pageAllSelected ? [] : paged.map((d) => d.id))}
                      label="Select all"
                    />
                  </th>
                  <th className="text-left px-3 py-2.5 font-medium text-[#737B75] text-[12px]">Dataset</th>
                  <th className="text-left px-3 py-2.5 font-medium text-[#737B75] text-[12px]">Category</th>
                  <th className="text-right px-3 py-2.5 font-medium text-[#737B75] text-[12px]">Records</th>
                  <th className="text-left px-3 py-2.5 font-medium text-[#737B75] text-[12px]">Format</th>
                  <th className="text-left px-3 py-2.5 font-medium text-[#737B75] text-[12px]">Status</th>
                </tr>
              </thead>
              <tbody>
                {paged.map((d) => (
                  <tr key={d.id} className="border-b border-[#EEF0ED] last:border-0 hover:bg-[#FAFBFA]">
                    <td className="px-4 py-2.5">
                      <Checkbox
                        checked={selected.includes(d.id)}
                        onChange={() => setSelected((s) => (s.includes(d.id) ? s.filter((x) => x !== d.id) : [...s, d.id]))}
                        label={`Select ${d.name}`}
                      />
                    </td>
                    <td className="px-3 py-2.5">
                      <button onClick={() => onNavigate('detail', d)} className="text-left cursor-pointer">
                        <div className="font-medium text-[#202722] hover:text-[#263D35]">{d.name}</div>
                        <div className="text-[11.5px] text-[#A0A7A1] mt-0.5">{d.desc}</div>
                      </button>
                    </td>
                    <td className="px-3 py-2.5">
                      <Badge>{d.category}</Badge>
                    </td>
                    <td className="px-3 py-2.5 text-right tabular-nums text-[#202722]">{d.records.toLocaleString()}</td>
                    <td className="px-3 py-2.5">
                      <span className="text-[11.5px] font-medium text-[#737B75] bg-[#F0F2EF] px-1.5 py-0.5 rounded">{d.format}</span>
                    </td>
                    <td className="px-3 py-2.5">
                      <StatusDot status={d.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
            {paged.map((d) => (
              <button
                key={d.id}
                onClick={() => onNavigate('detail', d)}
                className="text-left p-4 border border-[#E5E9E4] rounded-lg hover:border-[#C9D0C9] transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="w-8 h-8 rounded-md bg-[#E8EFEA] flex items-center justify-center">
                    <Database size={15} className="text-[#263D35]" />
                  </div>
                  <Badge>{d.format}</Badge>
                </div>
                <div className="font-medium text-[13.5px] text-[#202722] mb-1">{d.name}</div>
                <div className="text-[12px] text-[#737B75] mb-3 line-clamp-2">{d.desc}</div>
                <div className="flex items-center justify-between pt-3 border-t border-[#F0F2EF]">
                  <div className="text-[11.5px] text-[#A0A7A1]">{d.records.toLocaleString()} records</div>
                  <StatusDot status={d.status} />
                </div>
              </button>
            ))}
          </div>
        )}

        <Pagination current={page} total={filtered.length} pageSize={pageSize} onChange={setPage} />
      </Card>
    </div>
  );
}
