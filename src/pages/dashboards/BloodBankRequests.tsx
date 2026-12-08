import { LayoutDashboard, Droplet, FileText, CalendarClock, AlertTriangle, BarChart3, Building2, Settings, RefreshCw, Check, X } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import { demoRequests } from '@/data/demoData';
import { UrgencyBadge } from '@/components/ui/Badges';
import { useApp } from '@/context/AppContext';

export default function BloodBankRequests() {
  const { showToast } = useApp();

  const sidebarItems = [
    { label: 'Dashboard', path: '/blood-bank/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: 'Inventory', path: '/blood-bank/inventory', icon: <Droplet className="h-4 w-4" /> },
    { label: 'Requests', path: '/blood-bank/requests', icon: <FileText className="h-4 w-4" />, badge: 3 },
    { label: 'Reservations', path: '/blood-bank/reservations', icon: <CalendarClock className="h-4 w-4" /> },
    { label: 'Expiry Monitoring', path: '/blood-bank/expiry', icon: <RefreshCw className="h-4 w-4" />, badge: 2 },
    { label: 'Shortage Alerts', path: '/blood-bank/alerts', icon: <AlertTriangle className="h-4 w-4" />, badge: 2 },
    { label: 'Analytics', path: '/admin/analytics', icon: <BarChart3 className="h-4 w-4" /> },
    { label: 'Organization Profile', path: '#', icon: <Building2 className="h-4 w-4" /> },
    { label: 'Settings', path: '#', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <DashboardLayout role="blood_bank" sidebarItems={sidebarItems} topBarTitle="Sunrise Blood Bank" verifiedBadge>
      <PageHeader title="Incoming Requests" desc="Review and manage blood requests from hospitals and patients" />

      <div className="space-y-3">
        {demoRequests.map(req => (
          <div key={req.id} className="card p-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
                  <span className="text-sm font-bold text-primary-700">{req.bloodGroup}</span>
                </div>
                <div>
                  <p className="font-bold text-ink-900 text-sm">{req.id}</p>
                  <p className="text-xs text-ink-500">{req.component} • {req.units} units • {req.hospital} • {req.department || 'General'}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <UrgencyBadge urgency={req.urgency} />
                <span className={`badge text-xs ${req.status === 'completed' ? 'bg-success-100 text-success-700' : 'bg-warning-100 text-warning-700'}`}>
                  {req.status.replace(/_/g, ' ')}
                </span>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={() => showToast({ type: 'success', title: 'Request accepted', message: `${req.id} has been accepted (demo).` })} className="btn-primary text-xs">
                <Check className="h-3.5 w-3.5" /> Accept
              </button>
              <button onClick={() => showToast({ type: 'info', title: 'Temporarily reserved', message: `${req.id} has been temporarily reserved (demo).` })} className="btn-secondary text-xs">
                <CalendarClock className="h-3.5 w-3.5" /> Reserve
              </button>
              <button onClick={() => showToast({ type: 'warning', title: 'Request rejected', message: `${req.id} has been rejected (demo).` })} className="btn-secondary text-xs text-primary-700 border-primary-200">
                <X className="h-3.5 w-3.5" /> Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
