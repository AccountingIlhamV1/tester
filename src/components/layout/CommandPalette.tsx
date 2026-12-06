import { useEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Database, FileBarChart, LayoutDashboard, Search, Settings as SettingsIcon, Sparkles, Upload } from 'lucide-react';
import type { PageId } from '../../types';

const ITEMS: { label: string; page: PageId; icon: LucideIcon }[] = [
  { label: 'Dashboard', page: 'dashboard', icon: LayoutDashboard },
  { label: 'All Datasets', page: 'datasets', icon: Database },
  { label: 'Import Data', page: 'import', icon: Upload },
  { label: 'AI Analysis', page: 'analysis', icon: Sparkles },
  { label: 'Reports', page: 'reports', icon: FileBarChart },
  { label: 'Settings', page: 'settings', icon: SettingsIcon },
];

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function CommandPalette({ open, onClose, onNavigate }: CommandPaletteProps) {
  const [q, setQ] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(t);
    }
    setQ('');
  }, [open]);

  if (!open) return null;

  const items = ITEMS.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 bg-black/20 animate-[fadeIn_120ms_ease-out]" onClick={onClose}>
      <div
        className="w-full max-w-[560px] bg-white rounded-lg border border-[#E5E9E4] shadow-2xl overflow-hidden animate-[slideDown_160ms_ease-out]"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Search pages"
      >
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#E5E9E4]">
          <Search size={16} className="text-[#A0A7A1]" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search pages…"
            className="flex-1 bg-transparent text-[13.5px] focus:outline-none"
          />
          <kbd className="text-[10.5px] text-[#A0A7A1] px-1.5 py-0.5 border border-[#E5E9E4] rounded">ESC</kbd>
        </div>
        <div className="max-h-[340px] overflow-y-auto py-1">
          {items.map((i) => (
            <button
              key={i.page}
              onClick={() => {
                onNavigate(i.page);
                onClose();
              }}
              className="w-full flex items-center gap-2.5 px-4 py-2 text-[13px] text-[#202722] hover:bg-[#F7F8F6] cursor-pointer"
            >
              <i.icon size={14} className="text-[#737B75]" />
              {i.label}
            </button>
          ))}
          {items.length === 0 && <div className="px-4 py-6 text-center text-[12.5px] text-[#A0A7A1]">No results found</div>}
        </div>
      </div>
    </div>
  );
}
