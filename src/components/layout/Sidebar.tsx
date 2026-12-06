import type { LucideIcon } from 'lucide-react';
import {
  Activity as ActivityIcon,
  Briefcase,
  Building2,
  ChevronsUpDown,
  Database,
  FileBarChart,
  FolderTree,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Server,
  Settings as SettingsIcon,
  Sparkles,
  Upload,
  User,
} from 'lucide-react';
import type { PageId } from '../../types';
import { Dropdown } from '../ui/overlays';

interface NavItem {
  id: PageId;
  label: string;
  icon: LucideIcon;
}

const NAV: { section: string; items: NavItem[] }[] = [
  {
    section: 'Overview',
    items: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'workspace', label: 'My Workspace', icon: Briefcase },
    ],
  },
  {
    section: 'Data Management',
    items: [
      { id: 'datasets', label: 'All Datasets', icon: Database },
      { id: 'categories', label: 'Categories', icon: FolderTree },
      { id: 'sources', label: 'Data Sources', icon: Server },
      { id: 'import', label: 'Import Data', icon: Upload },
    ],
  },
  {
    section: 'Intelligence',
    items: [
      { id: 'analysis', label: 'AI Analysis', icon: Sparkles },
      { id: 'assistant', label: 'AI Assistant', icon: MessageSquare },
      { id: 'reports', label: 'Reports', icon: FileBarChart },
    ],
  },
  {
    section: 'System',
    items: [
      { id: 'activity', label: 'Activity Logs', icon: ActivityIcon },
      { id: 'settings', label: 'Settings', icon: SettingsIcon },
    ],
  },
];

interface SidebarProps {
  page: PageId;
  onNavigate: (page: PageId) => void;
  collapsed: boolean;
  onToggle: () => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function Sidebar({ page, onNavigate, collapsed, onToggle, mobileOpen, onMobileClose }: SidebarProps) {
  const content = (
    <div className="flex flex-col h-full bg-white border-r border-[#E5E9E4]">
      <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} h-14 px-3 border-b border-[#E5E9E4]`}>
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-[#263D35] flex items-center justify-center">
            <Database size={15} className="text-white" />
          </div>
          {!collapsed && <span className="font-semibold text-[14.5px] text-[#202722]">DataCore</span>}
        </div>
      </div>

      {!collapsed && (
        <div className="px-3 py-3 border-b border-[#E5E9E4]">
          <button className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md hover:bg-[#F7F8F6] cursor-pointer">
            <div className="w-6 h-6 rounded bg-[#E8EFEA] flex items-center justify-center">
              <Building2 size={13} className="text-[#263D35]" />
            </div>
            <div className="flex-1 text-left min-w-0">
              <div className="text-[12.5px] font-medium text-[#202722] truncate">Acme Analytics</div>
              <div className="text-[11px] text-[#A0A7A1]">Pro Plan</div>
            </div>
            <ChevronsUpDown size={13} className="text-[#A0A7A1]" />
          </button>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {NAV.map((group) => (
          <div key={group.section} className="mb-4">
            {!collapsed && (
              <div className="px-2 mb-1.5 text-[10.5px] font-semibold text-[#A0A7A1] uppercase tracking-wider">{group.section}</div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = page === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id);
                      onMobileClose();
                    }}
                    title={collapsed ? item.label : undefined}
                    className={`w-full flex items-center ${collapsed ? 'justify-center' : 'gap-2.5'} px-2 py-1.5 rounded-md text-[13px] font-medium cursor-pointer ${active ? 'bg-[#E8EFEA] text-[#263D35]' : 'text-[#737B75] hover:bg-[#F7F8F6] hover:text-[#202722]'}`}
                  >
                    <Icon size={16} />
                    {!collapsed && <span>{item.label}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#E5E9E4] p-2">
        <Dropdown
          align="left"
          trigger={
            <button className={`w-full flex items-center ${collapsed ? 'justify-center' : 'gap-2.5'} px-2 py-1.5 rounded-md hover:bg-[#F7F8F6] cursor-pointer`}>
              <div className="w-7 h-7 rounded-full bg-[#263D35] text-white flex items-center justify-center text-[11.5px] font-semibold">AM</div>
              {!collapsed && (
                <>
                  <div className="flex-1 text-left min-w-0">
                    <div className="text-[12.5px] font-medium text-[#202722] truncate">Alex Morgan</div>
                    <div className="text-[11px] text-[#A0A7A1] truncate">alex@acme.co</div>
                  </div>
                  <ChevronsUpDown size={13} className="text-[#A0A7A1]" />
                </>
              )}
            </button>
          }
          items={[
            { label: 'Profile', icon: User },
            { label: 'Account settings', icon: SettingsIcon },
            { separator: true },
            { label: 'Sign out', icon: LogOut, danger: true },
          ]}
        />
      </div>

      <div className="hidden lg:block border-t border-[#E5E9E4] p-2">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-center gap-2 px-2 py-1.5 rounded-md text-[12px] text-[#A0A7A1] hover:bg-[#F7F8F6] hover:text-[#737B75] cursor-pointer"
        >
          {collapsed ? <PanelLeftOpen size={14} /> : <><PanelLeftClose size={14} /><span>Collapse</span></>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className={`hidden lg:flex flex-shrink-0 transition-all duration-200 ${collapsed ? 'w-16' : 'w-[250px]'}`}>{content}</aside>
      {mobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40 lg:hidden" onClick={onMobileClose} />
          <aside className="fixed inset-y-0 left-0 w-[250px] z-50 lg:hidden animate-[slideRight_200ms_ease-out]">{content}</aside>
        </>
      )}
    </>
  );
}
