import { Bell, ChevronDown, ChevronRight, CloudUpload, HelpCircle, LogOut, Menu, Search, Settings as SettingsIcon, User } from 'lucide-react';
import type { PageId } from '../../types';
import { ACTIVITIES } from '../../data/mock';
import { ACTIVITY_ICONS } from '../../data/mock';
import { Dropdown } from '../ui/overlays';
import { IconButton } from '../ui/primitives';

const PAGE_TITLES: Partial<Record<PageId, string>> = {
  dashboard: 'Dashboard',
  workspace: 'My Workspace',
  datasets: 'All Datasets',
  categories: 'Categories',
  sources: 'Data Sources',
  import: 'Import Data',
  analysis: 'AI Analysis',
  assistant: 'AI Assistant',
  reports: 'Reports',
  activity: 'Activity Logs',
  settings: 'Settings',
  detail: 'Dataset Detail',
};

interface TopBarProps {
  page: PageId;
  onOpenMobile: () => void;
  onSearch: () => void;
}

export function TopBar({ page, onOpenMobile, onSearch }: TopBarProps) {
  return (
    <header className="h-14 bg-white border-b border-[#E5E9E4] flex items-center px-4 gap-3 flex-shrink-0">
      <button onClick={onOpenMobile} aria-label="Open menu" className="lg:hidden p-1.5 rounded-md hover:bg-[#F0F2EF] text-[#737B75] cursor-pointer">
        <Menu size={18} />
      </button>
      <div className="hidden sm:flex items-center gap-1.5 text-[13px]">
        <span className="text-[#A0A7A1]">Acme Analytics</span>
        <ChevronRight size={13} className="text-[#A0A7A1]" />
        <span className="text-[#202722] font-medium">{PAGE_TITLES[page] || 'Dashboard'}</span>
      </div>
      <div className="flex-1" />
      <button
        onClick={onSearch}
        className="hidden md:flex items-center gap-2 h-8 pl-2.5 pr-1.5 bg-[#F7F8F6] hover:bg-[#F0F2EF] border border-[#E5E9E4] rounded-md text-[12.5px] text-[#A0A7A1] w-[240px] cursor-pointer"
      >
        <Search size={14} />
        <span className="flex-1 text-left">Search anything…</span>
        <kbd className="px-1.5 py-0.5 text-[10.5px] bg-white border border-[#E5E9E4] rounded">⌘K</kbd>
      </button>
      <Dropdown
        trigger={<IconButton icon={Bell} label="Notifications" />}
        items={ACTIVITIES.slice(0, 3).map((a) => ({
          label: a.text,
          icon: ACTIVITY_ICONS[a.id] || CloudUpload,
        }))}
      />
      <IconButton icon={HelpCircle} label="Help" className="hidden sm:inline-flex" />
      <Dropdown
        trigger={
          <button className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-md hover:bg-[#F7F8F6] cursor-pointer">
            <div className="w-7 h-7 rounded-full bg-[#263D35] text-white flex items-center justify-center text-[11.5px] font-semibold">AM</div>
            <ChevronDown size={13} className="text-[#A0A7A1] hidden sm:block" />
          </button>
        }
        items={[
          { label: 'Profile', icon: User },
          { label: 'Settings', icon: SettingsIcon },
          { separator: true },
          { label: 'Sign out', icon: LogOut, danger: true },
        ]}
      />
    </header>
  );
}

