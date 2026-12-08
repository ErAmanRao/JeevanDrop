import { LayoutDashboard, FileText, Droplet, Network, Bell, BarChart3, Settings, RefreshCw, History } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import BloodInventoryTable from '@/components/BloodInventoryTable';
import { useApp } from '@/context/AppContext';

export default function HospitalInventory() {
  const { showToast } = useApp();

  const sidebarItems = [
    { label: 'Dashboard', path: '/hospital/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: 'Blood Requests', path: '/hospital/requests', icon: <FileText className="h-4 w-4" />, badge: 3 },
    { label: 'Inventory', path: '/hospital/inventory', icon: <Droplet className="h-4 w-4" /> },
    { label: 'Hospital Network', path: '/hospital/network', icon: <Network className="h-4 w-4" /> },
    { label: 'Notifications', path: '/notifications', icon: <Bell className="h-4 w-4" /> },
    { label: 'Analytics', path: '/admin/analytics', icon: <BarChart3 className="h-4 w-4" /> },
    { label: 'Settings', path: '#', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <DashboardLayout role="hospital" sidebarItems={sidebarItems} topBarTitle="CityCare Hospital" verifiedBadge>
      <PageHeader
        title="Hospital Inventory"
        desc="Manage and update blood inventory"
        action={
          <button onClick={() => showToast({ type: 'success', title: 'Inventory updated', message: 'Inventory has been refreshed (demo).' })} className="btn-primary text-sm">
            <RefreshCw className="h-4 w-4" /> Update Inventory
          </button>
        }
      />

      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-ink-900">Current Inventory</h2>
          <button onClick={() => showToast({ type: 'info', title: 'History', message: 'Inventory history would be shown here (demo).' })} className="btn-ghost text-xs">
            <History className="h-3.5 w-3.5" /> View History
          </button>
        </div>
        <BloodInventoryTable showActions />
      </div>
    </DashboardLayout>
  );
}
