import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Building2, Hospital, Heart, FileText, AlertTriangle, BarChart3, ShieldCheck, Settings, Activity, MapPin } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { StatCard, PageHeader } from '@/components/ui/StatCard';
import { adminStats, demoRequests, demoOrganizations } from '@/data/demoData';

export default function AdminDashboard() {
  const navigate = useNavigate();

  const sidebarItems = [
    { label: 'Overview', path: '/admin/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: 'Organizations', path: '/admin/organizations', icon: <Building2 className="h-4 w-4" /> },
    { label: 'Hospitals', path: '/admin/organizations', icon: <Hospital className="h-4 w-4" /> },
    { label: 'Blood Banks', path: '/admin/organizations', icon: <Building2 className="h-4 w-4" /> },
    { label: 'Donors', path: '#', icon: <Heart className="h-4 w-4" /> },
    { label: 'Requests', path: '#', icon: <FileText className="h-4 w-4" /> },
    { label: 'Alerts', path: '#', icon: <AlertTriangle className="h-4 w-4" /> },
    { label: 'Analytics', path: '/admin/analytics', icon: <BarChart3 className="h-4 w-4" /> },
    { label: 'Verification', path: '/admin/verification', icon: <ShieldCheck className="h-4 w-4" />, badge: 2 },
    { label: 'Settings', path: '#', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <DashboardLayout role="admin" sidebarItems={sidebarItems} topBarTitle="Admin Panel">
      <PageHeader title="Platform Overview" desc="Monitor the entire JeevanDrop network" />

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatCard icon={<Hospital className="h-5 w-5" />} label="Registered Hospitals" value={adminStats.registeredHospitals} color="blue" />
        <StatCard icon={<Building2 className="h-5 w-5" />} label="Registered Blood Banks" value={adminStats.registeredBloodBanks} color="primary" />
        <StatCard icon={<Heart className="h-5 w-5" />} label="Verified Donors" value={adminStats.verifiedDonors} color="primary" />
        <StatCard icon={<FileText className="h-5 w-5" />} label="Active Requests" value={adminStats.activeRequests} color="warning" />
        <StatCard icon={<Activity className="h-5 w-5" />} label="Emergency Requests" value={adminStats.emergencyRequests} color="primary" />
        <StatCard icon={<MapPin className="h-5 w-5" />} label="Network Coverage" value={adminStats.networkCoverage} color="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-bold text-ink-900">Pending Verifications</h2>
            <button onClick={() => navigate('/admin/verification')} className="text-xs font-semibold text-primary-600">View all</button>
          </div>
          <div className="space-y-3">
            {demoOrganizations.filter(o => o.verificationStatus !== 'verified').map(org => (
              <div key={org.id} className="card p-4">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${org.type === 'blood_bank' ? 'bg-primary-50 text-primary-600' : 'bg-blue-50 text-blue-600'}`}>
                      {org.type === 'blood_bank' ? <Building2 className="h-5 w-5" /> : <Hospital className="h-5 w-5" />}
                    </div>
                    <div>
                      <p className="font-bold text-ink-900 text-sm">{org.name}</p>
                      <p className="text-xs text-ink-500">{org.city} • {org.type.replace('_', ' ')}</p>
                    </div>
                  </div>
                  <span className={`badge text-xs ${org.verificationStatus === 'pending' ? 'bg-warning-100 text-warning-700' : 'bg-orange-100 text-orange-700'}`}>
                    {org.verificationStatus.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-bold text-ink-900 mb-3">Recent Requests</h2>
          <div className="space-y-2">
            {demoRequests.slice(0, 3).map(req => (
              <div key={req.id} className="card p-3">
                <p className="text-sm font-bold text-ink-900">{req.id}</p>
                <p className="text-xs text-ink-500">{req.bloodGroup} • {req.component} • {req.hospital}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
