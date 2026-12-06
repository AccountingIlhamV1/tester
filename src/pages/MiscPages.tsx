import type { LucideIcon } from 'lucide-react';
import { ArrowRight, CheckCircle2, FolderTree, MoreHorizontal, Sparkles } from 'lucide-react';
import { ACTIVITIES, ACTIVITY_ICONS } from '../data/mock';
import { Badge, Button, Card, Input } from '../components/ui/primitives';
import { IconButton } from '../components/ui/primitives';

export function ActivityLogs() {
  return (
    <div className="p-5 lg:p-7 max-w-[1400px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-[#202722]">Activity Logs</h1>
        <p className="text-[13px] text-[#737B75] mt-0.5">Every action across your workspace.</p>
      </div>
      <Card padded={false}>
        {[...ACTIVITIES, ...ACTIVITIES].map((a, i) => {
          const Icon = ACTIVITY_ICONS[a.id] || FolderTree;
          return (
            <div key={i} className="flex items-start gap-3 p-4 border-b border-[#F0F2EF] last:border-0 hover:bg-[#FAFBFA]">
              <div className="w-8 h-8 rounded-md bg-[#F0F2EF] flex items-center justify-center">
                <Icon size={14} style={{ color: a.color }} />
              </div>
              <div>
                <div className="text-[13px] text-[#202722]">{a.text}</div>
                <div className="text-[11.5px] text-[#A0A7A1] mt-0.5">{a.time}</div>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

export function CategoriesPage() {
  const counts = [3, 3, 2, 2, 1, 1];
  return (
    <div className="p-5 lg:p-7 max-w-[1400px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-[#202722]">Categories</h1>
        <p className="text-[13px] text-[#737B75] mt-0.5">Organize datasets into logical groups.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {['Sales', 'Marketing', 'Operations', 'Finance', 'HR', 'Product'].map((c, i) => (
          <Card key={c}>
            <div className="flex items-start justify-between mb-3">
              <div className="w-8 h-8 rounded-md bg-[#E8EFEA] flex items-center justify-center">
                <FolderTree size={15} className="text-[#263D35]" />
              </div>
              <IconButton icon={MoreHorizontal} label="More actions" />
            </div>
            <div className="text-[14px] font-semibold text-[#202722]">{c}</div>
            <div className="text-[12px] text-[#A0A7A1]">{counts[i]} datasets</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function DataSourcesPage() {
  return (
    <div className="p-5 lg:p-7 max-w-[1400px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-[#202722]">Data Sources</h1>
        <p className="text-[13px] text-[#737B75] mt-0.5">Manage connections to external systems.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {[
          { n: 'PostgreSQL — Prod', s: 'Connected', d: 'Main production database' },
          { n: 'Google Sheets', s: 'Connected', d: 'Marketing spreadsheets' },
          { n: 'S3 Bucket', s: 'Connected', d: 'Raw data lake' },
          { n: 'Salesforce', s: 'Disconnected', d: 'CRM system' },
        ].map((s) => (
          <Card key={s.n}>
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="text-[13.5px] font-semibold text-[#202722]">{s.n}</div>
                <div className="text-[11.5px] text-[#A0A7A1] mt-0.5">{s.d}</div>
              </div>
              <Badge variant={s.s === 'Connected' ? 'success' : 'neutral'}>{s.s}</Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function SettingsPage() {
  return (
    <div className="p-5 lg:p-7 max-w-[900px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-[#202722]">Settings</h1>
      </div>
      <Card className="mb-3">
        <h2 className="text-[14px] font-semibold text-[#202722] mb-4">Profile</h2>
        <div className="space-y-3">
          <div>
            <label className="block text-[12px] font-medium text-[#737B75] mb-1.5">Full name</label>
            <Input defaultValue="Alex Morgan" />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[#737B75] mb-1.5">Email</label>
            <Input defaultValue="alex@acme.co" />
          </div>
          <div className="pt-1">
            <Button icon={CheckCircle2}>Save changes</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function AssistantPage() {
  return (
    <div className="p-5 lg:p-7 max-w-[900px] mx-auto h-[calc(100vh-56px)] flex flex-col animate-[fadeIn_200ms_ease-out]">
      <div className="mb-5">
        <h1 className="text-[24px] font-semibold text-[#202722]">AI Assistant</h1>
        <p className="text-[13px] text-[#737B75] mt-0.5">Ask anything about your data.</p>
      </div>
      <Card className="flex-1 flex flex-col" padded={false}>
        <div className="flex-1 p-5 space-y-4 overflow-y-auto">
          <div className="flex gap-3">
            <div className="w-7 h-7 rounded-full bg-[#263D35] text-white flex items-center justify-center text-[10.5px] font-semibold">AM</div>
            <div className="bg-[#F7F8F6] rounded-lg px-3 py-2 text-[13px]">Show me the top 3 categories by revenue this month</div>
          </div>
          <div className="flex gap-3">
            <div className="w-7 h-7 rounded-md bg-[#E8EFEA] flex items-center justify-center">
              <Sparkles size={13} className="text-[#263D35]" />
            </div>
            <div className="bg-white border border-[#E5E9E4] rounded-lg p-3 text-[13px] text-[#3D4A42]">
              Here are the top categories by revenue for November 2024:
              {[
                { n: 'Software', v: 14200, p: 42 },
                { n: 'Consulting', v: 9800, p: 29 },
                { n: 'Hardware', v: 6200, p: 18 },
              ].map((r) => (
                <div key={r.n} className="flex items-center gap-2 mt-2">
                  <div className="w-24 text-[12px] text-[#737B75]">{r.n}</div>
                  <div className="flex-1 h-5 bg-[#F0F2EF] rounded overflow-hidden">
                    <div className="h-full bg-[#263D35]" style={{ width: `${r.p}%` }} />
                  </div>
                  <div className="text-[12px] tabular-nums w-16 text-right">${r.v.toLocaleString()}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="p-3 border-t border-[#E5E9E4]">
          <div className="flex gap-2">
            <Input placeholder="Ask the assistant…" className="flex-1" />
            <Button icon={ArrowRight}>Send</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

export function Placeholder({ title, subtitle, icon: Icon }: { title: string; subtitle: string; icon: LucideIcon }) {
  return (
    <div className="p-5 lg:p-7 max-w-[1400px] mx-auto animate-[fadeIn_200ms_ease-out]">
      <div className="mb-6">
        <h1 className="text-[24px] font-semibold text-[#202722]">{title}</h1>
        <p className="text-[13px] text-[#737B75] mt-0.5">{subtitle}</p>
      </div>
      <Card>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="w-12 h-12 rounded-full bg-[#F0F2EF] flex items-center justify-center mb-4">
            <Icon size={22} className="text-[#A0A7A1]" />
          </div>
          <div className="text-[14px] font-medium text-[#202722] mb-1">{title} workspace</div>
          <div className="text-[12.5px] text-[#737B75] max-w-sm">Content will appear here.</div>
        </div>
      </Card>
    </div>
  );
}

