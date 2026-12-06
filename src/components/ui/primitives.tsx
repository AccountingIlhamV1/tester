import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Check } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
}

export function Button({ variant = 'primary', size = 'md', icon: Icon, children, className = '', ...props }: ButtonProps) {
  const base = 'inline-flex items-center justify-center gap-2 font-medium rounded-md transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263D35]/30 disabled:opacity-50 disabled:pointer-events-none whitespace-nowrap cursor-pointer';
  const sizes = { sm: 'h-8 px-3 text-[12.5px]', md: 'h-9 px-3.5 text-[13px]', lg: 'h-10 px-4 text-[13.5px]' };
  const variants: Record<ButtonVariant, string> = {
    primary: 'bg-[#263D35] text-white hover:bg-[#1D302A] active:bg-[#16241F]',
    secondary: 'bg-white text-[#202722] border border-[#E5E9E4] hover:bg-[#F7F8F6] active:bg-[#F0F2EF]',
    tertiary: 'text-[#737B75] hover:bg-[#F0F2EF] hover:text-[#202722]',
    destructive: 'bg-[#F5E6E6] text-[#8A3D3D] hover:bg-[#F0DCDC] border border-[#EAD4D4]',
    ghost: 'text-[#737B75] hover:bg-[#F0F2EF] hover:text-[#202722]',
  };
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {Icon && <Icon size={size === 'sm' ? 14 : 15} />}
      {children}
    </button>
  );
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  label: string;
  active?: boolean;
}

export function IconButton({ icon: Icon, label, className = '', active = false, ...props }: IconButtonProps) {
  return (
    <button
      aria-label={label}
      className={`inline-flex items-center justify-center h-8 w-8 rounded-md transition-colors cursor-pointer ${active ? 'bg-[#F0F2EF] text-[#202722]' : 'text-[#737B75] hover:bg-[#F0F2EF] hover:text-[#202722]'} ${className}`}
      {...props}
    >
      <Icon size={16} />
    </button>
  );
}

export function Card({ children, className = '', padded = true }: { children: ReactNode; className?: string; padded?: boolean }) {
  return <div className={`bg-white border border-[#E5E9E4] rounded-lg ${padded ? 'p-5' : ''} ${className}`}>{children}</div>;
}

type BadgeVariant = 'neutral' | 'success' | 'warning' | 'error' | 'info';

export function Badge({ variant = 'neutral', children }: { variant?: BadgeVariant; children: ReactNode }) {
  const variants: Record<BadgeVariant, string> = {
    neutral: 'bg-[#F0F2EF] text-[#737B75]',
    success: 'bg-[#E8F0E8] text-[#3D6B3D]',
    warning: 'bg-[#F7F0E0] text-[#8A6A1A]',
    error: 'bg-[#F5E6E6] text-[#8A3D3D]',
    info: 'bg-[#E8EFF5] text-[#3D5B7A]',
  };
  return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11.5px] font-medium ${variants[variant]}`}>{children}</span>;
}

const STATUS_COLORS: Record<string, string> = {
  Active: '#5B8A5B',
  Completed: '#5B8A5B',
  Processing: '#A67C00',
  Pending: '#A67C00',
  Draft: '#A0A7A1',
  Refunded: '#A65B5B',
};

export function StatusDot({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[12.5px] text-[#737B75]">
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[status] || '#A0A7A1' }} />
      {status}
    </span>
  );
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: LucideIcon;
}

export function Input({ icon: Icon, className = '', style, ...props }: InputProps) {
  return (
    <div className="relative">
      {Icon && (
        <div className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#A0A7A1] pointer-events-none">
          <Icon size={15} />
        </div>
      )}
      <input
        className={`w-full h-9 pr-3 text-[13px] bg-white border border-[#E5E9E4] rounded-md placeholder:text-[#A0A7A1] focus:outline-none focus:border-[#263D35] focus:ring-2 focus:ring-[#263D35]/10 ${className}`}
        style={{ ...style, paddingLeft: Icon ? 34 : 12 }}
        {...props}
      />
    </div>
  );
}

interface CheckboxProps {
  checked: boolean;
  onChange: () => void;
  indeterminate?: boolean;
  label?: string;
}

export function Checkbox({ checked, onChange, indeterminate = false, label }: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? 'mixed' : checked}
      aria-label={label}
      onClick={onChange}
      className={`w-4 h-4 rounded border flex items-center justify-center transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-[#263D35]/30 ${checked || indeterminate ? 'bg-[#263D35] border-[#263D35] text-white' : 'border-[#D5DBD5] bg-white hover:border-[#A0A7A1]'}`}
    >
      {checked && <Check size={11} strokeWidth={3} />}
      {indeterminate && !checked && <div className="w-2 h-0.5 bg-white rounded" />}
    </button>
  );
}

interface Tab {
  id: string;
  label: string;
}

export function Tabs({ tabs, active, onChange }: { tabs: Tab[]; active: string; onChange: (id: string) => void }) {
  return (
    <div className="flex gap-1 border-b border-[#E5E9E4]" role="tablist">
      {tabs.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={active === t.id}
          onClick={() => onChange(t.id)}
          className={`px-3 py-2.5 text-[13px] font-medium border-b-2 -mb-px transition-colors cursor-pointer ${active === t.id ? 'border-[#263D35] text-[#202722]' : 'border-transparent text-[#737B75] hover:text-[#202722]'}`}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}
