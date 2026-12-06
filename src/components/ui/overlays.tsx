import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { AlertCircle, CheckCircle2, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ToastData } from '../../types';
import { IconButton } from './primitives';

export interface DropdownItem {
  label?: string;
  icon?: LucideIcon;
  onClick?: () => void;
  danger?: boolean;
  separator?: boolean;
}

export function Dropdown({ trigger, items, align = 'right' }: { trigger: ReactNode; items: DropdownItem[]; align?: 'left' | 'right' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div className={`absolute ${align === 'right' ? 'right-0' : 'left-0'} top-full mt-1 min-w-[180px] bg-white border border-[#E5E9E4] rounded-lg shadow-lg py-1 z-40 animate-[fadeIn_120ms_ease-out]`}>
          {items.map((item, i) =>
            item.separator ? (
              <div key={i} className="h-px bg-[#E5E9E4] my-1" />
            ) : (
              <button
                key={i}
                onClick={() => {
                  setOpen(false);
                  item.onClick?.();
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 text-[13px] text-left cursor-pointer ${item.danger ? 'text-[#A65B5B] hover:bg-[#F5E6E6]' : 'text-[#202722] hover:bg-[#F0F2EF]'}`}
              >
                {item.icon && <item.icon size={14} className="text-[#737B75]" />}
                {item.label}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
}

export function Pagination({ current, total, pageSize = 6, onChange }: { current: number; total: number; pageSize?: number; onChange: (p: number) => void }) {
  const totalPages = Math.ceil(total / pageSize) || 1;
  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-[#E5E9E4]">
      <div className="text-[12.5px] text-[#737B75]">
        Showing <span className="font-medium text-[#202722]">{(current - 1) * pageSize + 1}-{Math.min(current * pageSize, total)}</span> of{' '}
        <span className="font-medium text-[#202722]">{total}</span>
      </div>
      <div className="flex items-center gap-1">
        <IconButton icon={ChevronLeft} label="Previous page" onClick={() => onChange(Math.max(1, current - 1))} className={current === 1 ? 'opacity-40 pointer-events-none' : ''} />
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`h-8 min-w-8 px-2 rounded-md text-[12.5px] font-medium cursor-pointer ${p === current ? 'bg-[#263D35] text-white' : 'text-[#737B75] hover:bg-[#F0F2EF]'}`}
          >
            {p}
          </button>
        ))}
        <IconButton icon={ChevronRight} label="Next page" onClick={() => onChange(Math.min(totalPages, current + 1))} className={current === totalPages ? 'opacity-40 pointer-events-none' : ''} />
      </div>
    </div>
  );
}

export function Toast({ toast, onClose }: { toast: ToastData | null; onClose: () => void }) {
  useEffect(() => {
    if (toast) {
      const t = setTimeout(onClose, 3000);
      return () => clearTimeout(t);
    }
  }, [toast, onClose]);

  if (!toast) return null;

  const config = {
    success: { icon: CheckCircle2, bg: '#E8F0E8', color: '#3D6B3D' },
    error: { icon: AlertCircle, bg: '#F5E6E6', color: '#8A3D3D' },
  }[toast.type];
  const Icon = config.icon;

  return (
    <div className="fixed bottom-5 right-5 z-50 animate-[slideUp_200ms_ease-out]">
      <div className="flex items-center gap-2.5 bg-white border border-[#E5E9E4] rounded-lg shadow-xl px-4 py-3 min-w-[280px]">
        <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: config.bg }}>
          <Icon size={14} style={{ color: config.color }} />
        </div>
        <span className="text-[13px] text-[#202722] flex-1">{toast.message}</span>
        <button onClick={onClose} aria-label="Dismiss" className="text-[#A0A7A1] hover:text-[#202722] cursor-pointer">
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
