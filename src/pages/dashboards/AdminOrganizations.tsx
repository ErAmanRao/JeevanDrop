import { LayoutDashboard, Building2, Hospital, Heart, FileText, AlertTriangle, BarChart3, ShieldCheck, Settings } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import { demoOrganizations } from '@/data/demoData';
import { useApp } from '@/context/AppContext';

export default function AdminOrganizations() {
  const { showToast } = useApp();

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

  const statusColors: Record<string, string> = {
    verified: 'bg-success-100 text-success-700',
    pending: 'bg-warning-100 text-warning-700',
    needs_review: 'bg-orange-100 text-orange-700',
  };

  return (
    <DashboardLayout role="admin" sidebarItems={sidebarItems} topBarTitle="Admin Panel">
      <PageHeader title="Organizations" desc="Manage all registered hospitals and blood banks" />

      <div className="overflow-x-auto rounded-xl border border-ink-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-200 bg-ink-50">
              {['Organization', 'Type', 'City', 'Representative', 'Contact', 'Submitted', 'Status', 'Actions'].map(h => (
                <th key={h} className="px-3 py-3 text-left font-semibold text-ink-600 text-xs uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {demoOrganizations.map(org => (
              <tr key={org.id} className="hover:bg-ink-50/50 transition-colors">
                <td className="px-3 py-3 font-semibold text-ink-800 text-sm">{org.name}</td>
                <td className="px-3 py-3 text-xs text-ink-600">{org.type === 'blood_bank' ? 'Blood Bank' : 'Hospital'}</td>
                <td className="px-3 py-3 text-xs text-ink-600">{org.city}</td>
                <td className="px-3 py-3 text-xs text-ink-600">{org.representative}</td>
                <td className="px-3 py-3 text-xs text-ink-500">{org.contact}</td>
                <td className="px-3 py-3 text-xs text-ink-500">{org.submittedDate}</td>
                <td className="px-3 py-3"><span className={`badge text-xs ${statusColors[org.verificationStatus]}`}>{org.verificationStatus.replace(/_/g, ' ')}</span></td>
                <td className="px-3 py-3">
                  <button
                    onClick={() => showToast({ type: 'info', title: 'Organization details', message: `${org.name} • Documents: ${org.documents.join(', ')}` })}
                    className="text-xs font-medium text-primary-600 hover:text-primary-700"
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}
