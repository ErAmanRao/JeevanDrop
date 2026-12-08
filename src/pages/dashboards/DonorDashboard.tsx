import { LayoutDashboard, Heart, Bell, Droplet, Settings, Pause, History, CheckCircle2, MapPin } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { StatCard, PageHeader } from '@/components/ui/StatCard';
import { demoDonorNotifications, demoDonors } from '@/data/demoData';
import { useApp } from '@/context/AppContext';
import { VerificationBadge } from '@/components/ui/Badges';

export default function DonorDashboard() {
  const { showToast } = useApp();

  const sidebarItems = [
    { label: 'Dashboard', path: '/donor/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: 'My Requests', path: '/donor/requests', icon: <Bell className="h-4 w-4" />, badge: 2 },
    { label: 'Donation History', path: '#', icon: <History className="h-4 w-4" /> },
    { label: 'Notifications', path: '/notifications', icon: <Bell className="h-4 w-4" /> },
    { label: 'Settings', path: '#', icon: <Settings className="h-4 w-4" /> },
  ];

  const donor = demoDonors[0];

  return (
    <DashboardLayout role="donor" sidebarItems={sidebarItems} topBarTitle="Donor Dashboard">
      <PageHeader title="Welcome, Aman" desc="Manage your donor profile and notifications" />

      {/* Profile card */}
      <div className="card p-5 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-2xl font-bold text-primary-700">A</div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-lg font-bold text-ink-900">{donor.name}</h2>
              {donor.verified && <VerificationBadge verified />}
            </div>
            <div className="mt-1 flex items-center gap-3 flex-wrap text-sm text-ink-500">
              <span className="rounded bg-primary-50 px-2 py-0.5 font-bold text-primary-700">{donor.bloodGroup}</span>
              <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {donor.city}</span>
              <span>{donor.totalDonations} donations</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => showToast({ type: 'success', title: 'Availability updated', message: 'You are now marked as available (demo).' })} className="btn-primary text-xs">
              <CheckCircle2 className="h-3.5 w-3.5" /> Update Availability
            </button>
            <button onClick={() => showToast({ type: 'info', title: 'Notifications paused', message: 'Emergency notifications paused (demo).' })} className="btn-secondary text-xs">
              <Pause className="h-3.5 w-3.5" /> Pause Notifications
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<Heart className="h-5 w-5" />} label="Total Donations" value={donor.totalDonations} color="primary" />
        <StatCard icon={<Droplet className="h-5 w-5" />} label="Blood Group" value={donor.bloodGroup} color="primary" />
        <StatCard icon={<Bell className="h-5 w-5" />} label="Pending Requests" value={demoDonorNotifications.length} color="warning" />
        <StatCard icon={<CheckCircle2 className="h-5 w-5" />} label="Available" value={donor.available ? 'Yes' : 'No'} color="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="font-bold text-ink-900 mb-3">Emergency Notifications</h2>
          <div className="space-y-3">
            {demoDonorNotifications.map(n => (
              <div key={n.id} className="card p-4">
                <div className="flex items-start gap-3">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${n.type === 'emergency' ? 'bg-primary-50 text-primary-600' : 'bg-blue-50 text-blue-600'}`}>
                    <Bell className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-ink-900">{n.title}</h3>
                    <p className="text-xs text-ink-600 mt-0.5">{n.message}</p>
                    <p className="text-xs text-ink-400 mt-1">{n.timestamp} • {n.area} • {n.units} units</p>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => showToast({ type: 'success', title: 'Response sent', message: 'You confirmed availability (demo).' })} className="btn-primary text-xs flex-1">I'm Available</button>
                  <button onClick={() => showToast({ type: 'info', title: 'Response sent', message: 'You marked as not available (demo).' })} className="btn-secondary text-xs flex-1">Not Available</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-bold text-ink-900 mb-3">Donation History</h2>
          <div className="card p-4">
            <div className="space-y-3">
              {[
                { date: '2026-03-15', location: 'Sunrise Blood Bank', type: 'Whole Blood' },
                { date: '2025-11-20', location: 'CityCare Hospital', type: 'Whole Blood' },
                { date: '2025-07-05', location: 'Hope Blood Bank', type: 'Platelets' },
              ].map((d, i) => (
                <div key={i} className="flex items-center justify-between border-b border-ink-100 last:border-0 pb-2 last:pb-0">
                  <div>
                    <p className="text-sm font-semibold text-ink-800">{d.type}</p>
                    <p className="text-xs text-ink-500">{d.location} • {d.date}</p>
                  </div>
                  <CheckCircle2 className="h-4 w-4 text-success-600" />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-warning-50 border border-warning-200 p-3">
            <p className="text-xs text-warning-800">Final donor eligibility is determined by qualified medical/blood-bank staff. JeevanDrop does not make medical eligibility decisions.</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
