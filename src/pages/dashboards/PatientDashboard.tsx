import { useNavigate } from 'react-router-dom';
import { Search, FileText, Bell, Activity, Siren, Clock } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { StatCard, PageHeader } from '@/components/ui/StatCard';
import { demoRequests } from '@/data/demoData';
import { UrgencyBadge } from '@/components/ui/Badges';
import { useApp } from '@/context/AppContext';

export default function PatientDashboard() {
  const navigate = useNavigate();
  const { unreadCount } = useApp();

  const sidebarItems = [
    { label: 'Dashboard', path: '/patient/dashboard', icon: <Activity className="h-4 w-4" /> },
    { label: 'Find Blood', path: '/find-blood', icon: <Search className="h-4 w-4" /> },
    { label: 'My Requests', path: '/request/JD-2026-10482', icon: <FileText className="h-4 w-4" /> },
    { label: 'Notifications', path: '/notifications', icon: <Bell className="h-4 w-4" />, badge: unreadCount },
  ];

  const userRequests = demoRequests.slice(0, 2);

  return (
    <DashboardLayout role="patient" sidebarItems={sidebarItems} topBarTitle="Patient Dashboard">
      <PageHeader title="Welcome back" desc="Manage your blood requests and search for availability" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<FileText className="h-5 w-5" />} label="Active Requests" value={userRequests.length} color="primary" />
        <StatCard icon={<Siren className="h-5 w-5" />} label="Emergency Searches" value={1} color="orange" />
        <StatCard icon={<Bell className="h-5 w-5" />} label="Notifications" value={unreadCount} color="blue" />
        <StatCard icon={<Activity className="h-5 w-5" />} label="Resolved" value={1} color="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-ink-900">My Requests</h2>
            <button onClick={() => navigate('/find-blood')} className="btn-primary text-xs">
              <Search className="h-3.5 w-3.5" /> New Search
            </button>
          </div>
          {userRequests.map(req => (
            <button key={req.id} onClick={() => navigate(`/request/${req.id}`)} className="card card-hover p-4 w-full text-left">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <p className="font-bold text-ink-900 text-sm">{req.id}</p>
                  <p className="text-xs text-ink-500 mt-0.5">{req.bloodGroup} • {req.component} • {req.units} units • {req.hospital}</p>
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
              <button onClick={() => navigate('/find-blood')} className="btn-primary w-full text-xs justify-start">
                <Search className="h-3.5 w-3.5" /> Find Blood
              </button>
              <button onClick={() => navigate('/emergency')} className="btn-secondary w-full text-xs justify-start border-primary-200 text-primary-700">
                <Siren className="h-3.5 w-3.5" /> Emergency Search
              </button>
              <button onClick={() => navigate('/donors')} className="btn-secondary w-full text-xs justify-start">
                <Activity className="h-3.5 w-3.5" /> Find Donors
              </button>
            </div>
          </div>

          <div className="card p-4">
            <h3 className="font-bold text-ink-900 text-sm mb-2">Recent Activity</h3>
            <div className="space-y-2 text-xs text-ink-500">
              <div className="flex items-center gap-2"><Clock className="h-3 w-3" /> Request JD-2026-10482 updated 5 min ago</div>
              <div className="flex items-center gap-2"><Clock className="h-3 w-3" /> Source found at Sunrise Blood Bank</div>
              <div className="flex items-center gap-2"><Clock className="h-3 w-3" /> Request JD-2026-10475 completed</div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
