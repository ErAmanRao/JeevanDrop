import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, FileText, Droplet, Network, Bell, BarChart3, Settings, Siren, Plus } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { StatCard, PageHeader } from '@/components/ui/StatCard';
import { demoRequests } from '@/data/demoData';
import { UrgencyBadge } from '@/components/ui/Badges';
import { useApp } from '@/context/AppContext';

export default function HospitalDashboard() {
  const navigate = useNavigate();
  const { unreadCount } = useApp();

  const sidebarItems = [
    { label: 'Dashboard', path: '/hospital/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: 'Blood Requests', path: '/hospital/requests', icon: <FileText className="h-4 w-4" />, badge: 3 },
    { label: 'Inventory', path: '/hospital/inventory', icon: <Droplet className="h-4 w-4" /> },
    { label: 'Hospital Network', path: '/hospital/network', icon: <Network className="h-4 w-4" /> },
    { label: 'Notifications', path: '/notifications', icon: <Bell className="h-4 w-4" />, badge: unreadCount },
    { label: 'Analytics', path: '/admin/analytics', icon: <BarChart3 className="h-4 w-4" /> },
    { label: 'Settings', path: '#', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <DashboardLayout role="hospital" sidebarItems={sidebarItems} topBarTitle="CityCare Hospital" verifiedBadge>
      <PageHeader
        title="Hospital Dashboard"
        desc="Manage blood requests, inventory and coordination"
        action={<button onClick={() => navigate('/hospital/requests')} className="btn-primary text-sm"><Plus className="h-4 w-4" /> Create Request</button>}
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<FileText className="h-5 w-5" />} label="Active Requests" value={3} color="primary" />
        <StatCard icon={<Siren className="h-5 w-5" />} label="Critical Requests" value={1} color="orange" />
        <StatCard icon={<Droplet className="h-5 w-5" />} label="Available Units" value={42} color="success" />
        <StatCard icon={<Bell className="h-5 w-5" />} label="Pending Confirmations" value={2} color="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="font-bold text-ink-900">Recent Requests</h2>
          {demoRequests.map(req => (
            <button key={req.id} onClick={() => navigate(`/request/${req.id}`)} className="card card-hover p-4 w-full text-left">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50">
                    <span className="text-sm font-bold text-primary-700">{req.bloodGroup}</span>
                  </div>
                  <div>
                    <p className="font-bold text-ink-900 text-sm">{req.id}</p>
                    <p className="text-xs text-ink-500">{req.component} • {req.units} units • {req.department || 'General'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <UrgencyBadge urgency={req.urgency} />
                  <span className={`badge text-xs ${req.status === 'completed' ? 'bg-success-100 text-success-700' : 'bg-warning-100 text-warning-700'}`}>
                    {req.status.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div className="card p-4">
            <h3 className="font-bold text-ink-900 text-sm mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button onClick={() => navigate('/hospital/requests')} className="btn-primary w-full text-xs justify-start"><Plus className="h-3.5 w-3.5" /> Create Request</button>
              <button onClick={() => navigate('/hospital/inventory')} className="btn-secondary w-full text-xs justify-start"><Droplet className="h-3.5 w-3.5" /> Update Inventory</button>
              <button onClick={() => navigate('/hospital/network')} className="btn-secondary w-full text-xs justify-start"><Network className="h-3.5 w-3.5" /> Hospital Network</button>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="font-bold text-ink-900 text-sm mb-3">Inventory Summary</h3>
            <div className="grid grid-cols-4 gap-2">
              {[['A+', 5], ['B+', 3], ['O+', 8], ['O-', 1], ['AB+', 2], ['A-', 1], ['B-', 0], ['AB-', 0]].map(([bg, u]) => (
                <div key={bg as string} className="text-center rounded-lg bg-ink-50 py-2">
                  <p className="text-xs font-bold text-primary-700">{bg}</p>
                  <p className={`text-sm font-bold ${u === 0 ? 'text-primary-600' : (u as number) <= 2 ? 'text-warning-600' : 'text-success-600'}`}>{u}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
