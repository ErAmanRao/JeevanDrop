import { ShieldCheck, AlertCircle, Clock } from 'lucide-react';

export function VerificationBadge({ verified, size = 'sm' }: { verified: boolean; size?: 'sm' | 'xs' }) {
  if (!verified) return null;
  const sizeClass = size === 'xs' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2.5 py-0.5';
  return (
    <span className={`badge ${sizeClass} bg-success-100 text-success-700`}>
      <ShieldCheck className={size === 'xs' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
      Verified
    </span>
  );
}

export function StatusBadge({ state }: { state: 'available' | 'limited' | 'unavailable' }) {
  const config = {
    available: { label: 'Available', className: 'bg-success-100 text-success-700', dot: 'bg-success-500' },
    limited: { label: 'Limited', className: 'bg-warning-100 text-warning-700', dot: 'bg-warning-500' },
    unavailable: { label: 'Unavailable', className: 'bg-ink-100 text-ink-500', dot: 'bg-ink-400' },
  };
  const c = config[state];
  return (
    <span className={`badge ${c.className}`}>
      <span className={`h-2 w-2 rounded-full ${c.dot} ${state !== 'unavailable' ? 'animate-pulse' : ''}`} />
      {c.label}
    </span>
  );
}

export function DemoBadge() {
  return (
    <span className="demo-tag">
      <AlertCircle className="h-2.5 w-2.5" />
      Demo Data
    </span>
  );
}

export function UrgencyBadge({ urgency }: { urgency: string }) {
  const config: Record<string, { label: string; className: string }> = {
    critical: { label: 'Critical', className: 'bg-primary-100 text-primary-700' },
    urgent: { label: 'Urgent', className: 'bg-orange-100 text-orange-700' },
    asap: { label: 'ASAP', className: 'bg-orange-100 text-orange-700' },
    within_3h: { label: 'Within 3 hrs', className: 'bg-warning-100 text-warning-700' },
    today: { label: 'Today', className: 'bg-blue-100 text-blue-700' },
    tomorrow: { label: 'Tomorrow', className: 'bg-ink-100 text-ink-600' },
  };
  const c = config[urgency] || config.today;
  return <span className={`badge ${c.className}`}>{c.label}</span>;
}

export function FreshnessIndicator({ minutes }: { minutes: number }) {
  const label = minutes < 60 ? `${minutes} min ago` : `${Math.floor(minutes / 60)} hr ago`;
  const color = minutes < 30 ? 'text-success-600' : minutes < 120 ? 'text-warning-600' : 'text-ink-400';
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium ${color}`}>
      <Clock className="h-3 w-3" />
      Updated {label}
    </span>
  );
}

export function ConfidenceBar({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 rounded-full bg-ink-100 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-1000"
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-xs font-semibold text-ink-600">{value}%</span>
    </div>
  );
}
