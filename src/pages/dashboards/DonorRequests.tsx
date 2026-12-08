import { LayoutDashboard, Heart, Bell, History, Settings, CheckCircle2, XCircle, MapPin, Droplet } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import { demoDonorNotifications } from '@/data/demoData';
import { useApp } from '@/context/AppContext';

export default function DonorRequests() {
  const { showToast } = useApp();

  const sidebarItems = [
    { label: 'Dashboard', path: '/donor/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: 'My Requests', path: '/donor/requests', icon: <Bell className="h-4 w-4" />, badge: 2 },
    { label: 'Donation History', path: '#', icon: <History className="h-4 w-4" /> },
    { label: 'Notifications', path: '/notifications', icon: <Bell className="h-4 w-4" /> },
    { label: 'Settings', path: '#', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <DashboardLayout role="donor" sidebarItems={sidebarItems} topBarTitle="Donor Dashboard">
      <PageHeader title="Emergency Donation Requests" desc="Review and respond to blood donation requests near you" />

      <div className="space-y-4">
        {demoDonorNotifications.map(n => (
          <div key={n.id} className="card p-5">
            <div className="flex items-start gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl shrink-0 ${n.type === 'emergency' ? 'bg-primary-50 text-primary-600' : 'bg-blue-50 text-blue-600'}`}>
                {n.type === 'emergency' ? <Heart className="h-6 w-6" /> : <Bell className="h-6 w-6" />}
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-ink-900">{n.title}</h3>
                <p className="text-sm text-ink-600 mt-1">{n.message}</p>
                <div className="mt-2 flex items-center gap-3 flex-wrap text-xs text-ink-500">
                  <span className="inline-flex items-center gap-1 rounded bg-primary-50 px-2 py-0.5 font-bold text-primary-700"><Droplet className="h-3 w-3" /> {n.bloodGroup}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {n.area}</span>
                  <span>{n.units} units needed</span>
                  <span>{n.timestamp}</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => showToast({ type: 'success', title: 'Response sent', message: 'You confirmed availability. The requester will be notified (demo).' })}
                className="btn-primary flex-1"
              >
                <CheckCircle2 className="h-4 w-4" /> I'm Available
              </button>
              <button
                onClick={() => showToast({ type: 'info', title: 'Response sent', message: 'You marked as not available (demo).' })}
                className="btn-secondary flex-1"
              >
                <XCircle className="h-4 w-4" /> Not Available
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-ink-50 border border-ink-200 p-4">
        <p className="text-xs text-ink-500 leading-relaxed">
          Your exact address is never shared with requesters. Only approximate area is shown. You can pause notifications anytime from your dashboard settings.
        </p>
      </div>
    </DashboardLayout>
  );
}
