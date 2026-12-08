import { LayoutDashboard, FileText, Droplet, Network, Bell, BarChart3, Settings, Send, MapPin } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import { hospitalNetworkData } from '@/data/demoData';
import { useApp } from '@/context/AppContext';
import { StatusBadge } from '@/components/ui/Badges';

export default function HospitalNetwork() {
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
      <PageHeader title="Hospital Network" desc="Coordinate with nearby hospitals for blood availability" />

      <div className="card p-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Network className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold text-ink-900">Current Hospital: CityCare Hospital</p>
            <p className="text-xs text-ink-500">Bhopal • Verified</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {hospitalNetworkData.map(h => {
          const avail = h.units === 0 ? 'unavailable' : h.units <= 2 ? 'limited' : 'available';
          return (
            <div key={h.id} className="card p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-ink-900 text-sm">{h.name}</h3>
                <StatusBadge state={avail as 'available' | 'limited' | 'unavailable'} />
              </div>
              <div className="mt-2 text-xs text-ink-500 space-y-1">
                <p><span className="font-bold text-primary-700">{h.bloodGroup}</span> — {h.units} units</p>
                <p className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {h.distance} km away</p>
              </div>
              <button
                onClick={() => showToast({ type: 'info', title: 'Request sent', message: `Authorized request sent to ${h.name} (demo).` })}
                disabled={h.units === 0}
                className="btn-secondary w-full mt-3 text-xs disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" /> Send Authorized Request
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl bg-ink-50 border border-ink-200 p-4">
        <p className="text-xs text-ink-500 leading-relaxed">
          Prototype demonstrates coordination. Actual transfer follows applicable institutional and regulatory procedures.
        </p>
      </div>
    </DashboardLayout>
  );
}
