import { LayoutDashboard, Droplet, FileText, CalendarClock, AlertTriangle, BarChart3, Building2, Settings, RefreshCw } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import { demoExpiryItems } from '@/data/demoData';
import { useApp } from '@/context/AppContext';

export default function BloodBankExpiry() {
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

  const priorityColor = {
    urgent: 'bg-primary-100 text-primary-700',
    review: 'bg-warning-100 text-warning-700',
    normal: 'bg-success-100 text-success-700',
  };

  return (
    <DashboardLayout role="blood_bank" sidebarItems={sidebarItems} topBarTitle="Sunrise Blood Bank" verifiedBadge>
      <PageHeader title="Expiry Monitoring" desc="Track blood components nearing expiry" />

      <div className="card p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-200 bg-ink-50">
                <th className="px-4 py-3 text-left font-semibold text-ink-600 text-xs uppercase tracking-wider">Blood / Component</th>
                <th className="px-4 py-3 text-center font-semibold text-ink-600 text-xs uppercase tracking-wider">Units</th>
                <th className="px-4 py-3 text-center font-semibold text-ink-600 text-xs uppercase tracking-wider">Expiry Window</th>
                <th className="px-4 py-3 text-center font-semibold text-ink-600 text-xs uppercase tracking-wider">Priority</th>
                <th className="px-4 py-3 text-right font-semibold text-ink-600 text-xs uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-100">
              {demoExpiryItems.map(item => (
                <tr key={item.id} className="hover:bg-ink-50/50 transition-colors">
                  <td className="px-4 py-3 font-semibold text-ink-800">
                    <span className="text-primary-700 font-bold">{item.bloodGroup}</span> {item.component}
                  </td>
                  <td className="px-4 py-3 text-center text-ink-600">{item.units}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={item.expiryDays <= 1 ? 'text-primary-600 font-bold' : item.expiryDays <= 3 ? 'text-warning-600 font-semibold' : 'text-ink-500'}>
                      {item.expiryDays} {item.expiryDays === 1 ? 'day' : 'days'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`badge text-xs ${priorityColor[item.priority]}`}>{item.priority}</span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => showToast({ type: 'info', title: 'Review initiated', message: `${item.bloodGroup} ${item.component} marked for review (demo).` })}
                      className="text-xs font-medium text-primary-600 hover:text-primary-700"
                    >
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-ink-50 border border-ink-200 p-4">
        <p className="text-xs text-ink-500 leading-relaxed">
          This table visualizes inventory expiry management only. No clinical recommendations are provided. Consult authorized medical staff for disposal protocols.
        </p>
      </div>
    </DashboardLayout>
  );
}
