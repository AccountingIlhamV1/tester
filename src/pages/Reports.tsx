import { useState } from 'react';
import { Download, Plus } from 'lucide-react';
import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import type { ToastData } from '../types';
import { REPORTS, categoryBreakdown } from '../data/mock';
import { Badge, Button, Card } from '../components/ui/primitives';

export function Reports({ onToast }: { onToast: (message: string, type?: ToastData['type']) => void }) {
  const [activeReport, setActiveReport] = useState(REPORTS[0]);

  return (
    <div className="p-5 lg:p-7 max-w-[1400px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-[24px] font-semibold text-[#202722]">Reports</h1>
          <p className="text-[13px] text-[#737B75] mt-0.5">Generate, manage, and share analytical reports.</p>
        </div>
        <Button icon={Plus} onClick={() => onToast('New report created')}>
          New Report
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card padded={false}>
          <div className="p-4 border-b border-[#E5E9E4]">
            <h2 className="text-[14px] font-semibold text-[#202722]">Saved Reports</h2>
          </div>
          {REPORTS.map((r) => (
            <button
              key={r.id}
              onClick={() => setActiveReport(r)}
              className={`w-full text-left p-3 border-b border-[#F0F2EF] cursor-pointer ${activeReport.id === r.id ? 'bg-[#E8EFEA]' : 'hover:bg-[#FAFBFA]'}`}
            >
              <div className="flex items-start justify-between gap-2 mb-1">
                <div className="text-[13px] font-medium text-[#202722]">{r.name}</div>
                <Badge>{r.category}</Badge>
              </div>
              <div className="text-[11.5px] text-[#A0A7A1]">
                {r.lastGenerated} · {r.owner}
              </div>
            </button>
          ))}
        </Card>

        <Card className="lg:col-span-2" padded={false}>
          <div className="flex items-center justify-between p-4 border-b border-[#E5E9E4]">
            <div>
              <h2 className="text-[15px] font-semibold text-[#202722]">{activeReport.name}</h2>
              <p className="text-[11.5px] text-[#A0A7A1] mt-0.5">Generated {activeReport.lastGenerated}</p>
            </div>
            <div className="flex gap-1.5">
              <Button variant="secondary" size="sm" icon={Download} onClick={() => onToast('Exported PDF')}>
                PDF
              </Button>
              <Button variant="secondary" size="sm" icon={Download} onClick={() => onToast('Exported CSV')}>
                CSV
              </Button>
            </div>
          </div>
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { l: 'Revenue', v: '$287.4k' },
                { l: 'Growth', v: '+35.4%', c: '#5B8A5B' },
                { l: 'Transactions', v: '12,450' },
                { l: 'Avg order', v: '$12.8k' },
              ].map((s) => (
                <div key={s.l} className="p-3 bg-[#FAFBFA] rounded-md border border-[#F0F2EF]">
                  <div className="text-[10.5px] text-[#A0A7A1] mb-1">{s.l}</div>
                  <div className="text-[14px] font-semibold tabular-nums" style={{ color: s.c || '#202722' }}>
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ height: 220 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryBreakdown} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} innerRadius={45}>
                    {categoryBreakdown.map((c, i) => (
                      <Cell key={i} fill={c.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `$${Number(v).toLocaleString()}`} />
                  <Legend iconSize={8} wrapperStyle={{ fontSize: 11, color: '#737B75' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
