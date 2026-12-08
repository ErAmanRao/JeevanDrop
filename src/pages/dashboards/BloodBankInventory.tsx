import { LayoutDashboard, Droplet, FileText, CalendarClock, AlertTriangle, BarChart3, Building2, Settings, RefreshCw, X, History } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import BloodInventoryTable from '@/components/BloodInventoryTable';
import { useApp } from '@/context/AppContext';

export default function BloodBankInventory() {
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
      <PageHeader
        title="Inventory Management"
        desc="Manage blood stock by group and component"
        action={
          <button onClick={() => showToast({ type: 'success', title: 'Stock updated', message: 'Inventory has been refreshed (demo).' })} className="btn-primary text-sm">
            <RefreshCw className="h-4 w-4" /> Update Stock
          </button>
        }
      />

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-ink-900">Current Inventory</h2>
          <div className="flex gap-2">
            <button onClick={() => showToast({ type: 'info', title: 'Marked unavailable', message: 'Selected items marked as unavailable (demo).' })} className="btn-ghost text-xs border border-ink-200">
              <X className="h-3.5 w-3.5" /> Mark Unavailable
            </button>
            <button onClick={() => showToast({ type: 'info', title: 'History', message: 'Inventory history would be shown here (demo).' })} className="btn-ghost text-xs border border-ink-200">
              <History className="h-3.5 w-3.5" /> View History
            </button>
          </div>
        </div>
        <BloodInventoryTable showActions />
      </div>
    </DashboardLayout>
  );
}
