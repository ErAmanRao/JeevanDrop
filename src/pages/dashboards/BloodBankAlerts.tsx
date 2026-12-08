import { LayoutDashboard, Droplet, FileText, CalendarClock, AlertTriangle, BarChart3, Building2, Settings, RefreshCw, MapPin } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { StatCard, PageHeader } from '@/components/ui/StatCard';
import { demoShortageAlerts, regionalData } from '@/data/demoData';

export default function BloodBankAlerts() {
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

  const statusConfig = {
    critical: { color: 'bg-primary-50 border-primary-200 text-primary-700', icon: AlertTriangle, dot: 'bg-primary-500' },
    limited: { color: 'bg-warning-50 border-warning-200 text-warning-700', icon: AlertTriangle, dot: 'bg-warning-500' },
    stable: { color: 'bg-success-50 border-success-200 text-success-700', icon: RefreshCw, dot: 'bg-success-500' },
  };

  return (
    <DashboardLayout role="blood_bank" sidebarItems={sidebarItems} topBarTitle="Sunrise Blood Bank" verifiedBadge>
      <PageHeader title="Regional Blood Watch" desc="Monitor shortage alerts across demo regions" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<AlertTriangle className="h-5 w-5" />} label="Critical Alerts" value={demoShortageAlerts.filter(a => a.status === 'critical').length} color="primary" />
        <StatCard icon={<AlertTriangle className="h-5 w-5" />} label="Limited Stock" value={demoShortageAlerts.filter(a => a.status === 'limited').length} color="warning" />
        <StatCard icon={<RefreshCw className="h-5 w-5" />} label="Stable Groups" value={demoShortageAlerts.filter(a => a.status === 'stable').length} color="success" />
        <StatCard icon={<MapPin className="h-5 w-5" />} label="Regions Monitored" value={regionalData.length} color="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h2 className="font-bold text-ink-900">Active Alerts</h2>
          {demoShortageAlerts.map(alert => {
            const cfg = statusConfig[alert.status];
            const Icon = cfg.icon;
            return (
              <div key={alert.id} className={`rounded-xl border p-4 ${cfg.color}`}>
                <div className="flex items-start gap-3">
                  <Icon className="h-5 w-5 shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-lg">{alert.bloodGroup}</span>
                      <span className={`badge text-xs ${cfg.color}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                        {alert.status}
                      </span>
                    </div>
                    <p className="text-sm mt-1">{alert.message}</p>
                    <p className="text-xs mt-1 opacity-70">{alert.city} • {alert.units} units</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="space-y-4">
          <h2 className="font-bold text-ink-900">Regional Overview</h2>
          {regionalData.map(region => (
            <div key={region.city} className="card p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-ink-900 text-sm flex items-center gap-2"><MapPin className="h-4 w-4 text-primary-600" /> {region.city}</h3>
                <span className="text-sm font-bold text-ink-700">{region.totalUnits} units</span>
              </div>
              <div className="mt-2 flex gap-2">
                <span className="badge text-xs bg-primary-100 text-primary-700">{region.critical} critical</span>
                <span className="badge text-xs bg-success-100 text-success-700">{region.stable} stable</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-ink-50 border border-ink-200 p-4">
        <p className="text-xs text-ink-500 leading-relaxed">Regional visualization uses demo data only. Historical demand patterns could be used in a production system to support inventory planning.</p>
      </div>
    </DashboardLayout>
  );
}
