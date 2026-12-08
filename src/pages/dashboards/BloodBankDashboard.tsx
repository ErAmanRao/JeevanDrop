import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Droplet, FileText, CalendarClock, AlertTriangle, BarChart3, Building2, Settings, RefreshCw, TrendingUp } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { StatCard, PageHeader } from '@/components/ui/StatCard';
import { demoExpiryItems, demoShortageAlerts, demoRequests } from '@/data/demoData';
import { UrgencyBadge } from '@/components/ui/Badges';

export default function BloodBankDashboard() {
  const navigate = useNavigate();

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
      <PageHeader title="Blood Bank Dashboard" desc="Manage inventory, requests and alerts" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<Droplet className="h-5 w-5" />} label="Total Units" value={48} color="primary" />
        <StatCard icon={<AlertTriangle className="h-5 w-5" />} label="Critical Groups" value={2} color="orange" />
        <StatCard icon={<FileText className="h-5 w-5" />} label="Pending Requests" value={3} color="warning" />
        <StatCard icon={<TrendingUp className="h-5 w-5" />} label="Today's Updates" value={5} color="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent requests */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-ink-900">Recent Requests</h2>
            <button onClick={() => navigate('/blood-bank/requests')} className="text-xs font-semibold text-primary-600">View all</button>
          </div>
          {demoRequests.slice(0, 3).map(req => (
            <div key={req.id} className="card p-4">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
                    <span className="text-sm font-bold text-primary-700">{req.bloodGroup}</span>
                  </div>
                  <div>
                    <p className="font-bold text-ink-900 text-sm">{req.id}</p>
                    <p className="text-xs text-ink-500">{req.component} • {req.units} units • {req.hospital}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <UrgencyBadge urgency={req.urgency} />
                  <span className={`badge text-xs ${req.status === 'completed' ? 'bg-success-100 text-success-700' : 'bg-warning-100 text-warning-700'}`}>
                    {req.status.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Alerts */}
        <div className="space-y-4">
          <div className="card p-4">
            <h3 className="font-bold text-ink-900 text-sm mb-3">Shortage Alerts</h3>
            <div className="space-y-2">
              {demoShortageAlerts.filter(a => a.status !== 'stable').map(alert => (
                <div key={alert.id} className={`rounded-lg p-2.5 text-xs ${alert.status === 'critical' ? 'bg-primary-50 text-primary-700' : 'bg-warning-50 text-warning-700'}`}>
                  <span className="font-bold">{alert.bloodGroup}</span> — {alert.message}
                </div>
              ))}
            </div>
            <button onClick={() => navigate('/blood-bank/alerts')} className="btn-secondary w-full mt-3 text-xs">View All Alerts</button>
          </div>

          <div className="card p-4">
            <h3 className="font-bold text-ink-900 text-sm mb-3">Expiry Watch</h3>
            <div className="space-y-2">
              {demoExpiryItems.filter(e => e.priority !== 'normal').map(item => (
                <div key={item.id} className="flex items-center justify-between text-xs">
                  <span className="text-ink-600">{item.bloodGroup} {item.component}</span>
                  <span className={item.expiryDays <= 1 ? 'text-primary-600 font-bold' : 'text-warning-600 font-medium'}>{item.expiryDays}d</span>
                </div>
              ))}
            </div>
            <button onClick={() => navigate('/blood-bank/expiry')} className="btn-secondary w-full mt-3 text-xs">View Expiry</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
