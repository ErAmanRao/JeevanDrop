import { useState } from 'react';
import { LayoutDashboard, Building2, Hospital, Heart, FileText, AlertTriangle, BarChart3, ShieldCheck, Settings, FileText as FileIcon, Check, X, Info } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import { demoOrganizations } from '@/data/demoData';
import { useApp } from '@/context/AppContext';
import Modal from '@/components/ui/Modal';

export default function AdminVerification() {
  const { showToast } = useApp();
  const [reviewOrg, setReviewOrg] = useState<typeof demoOrganizations[0] | null>(null);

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
      <PageHeader title="Verification Queue" desc="Review and verify organizations applying to join the network" />

      <div className="overflow-x-auto rounded-xl border border-ink-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-200 bg-ink-50">
              {['Organization', 'Type', 'Documents', 'Submitted', 'Status', 'Actions'].map(h => (
                <th key={h} className="px-3 py-3 text-left font-semibold text-ink-600 text-xs uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {demoOrganizations.map(org => (
              <tr key={org.id} className="hover:bg-ink-50/50 transition-colors">
                <td className="px-3 py-3">
                  <p className="font-semibold text-ink-800 text-sm">{org.name}</p>
                  <p className="text-xs text-ink-500">{org.representative}</p>
                </td>
                <td className="px-3 py-3 text-xs text-ink-600">{org.type === 'blood_bank' ? 'Blood Bank' : 'Hospital'}</td>
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-1">
                    {org.documents.map(doc => (
                      <span key={doc} className="inline-flex items-center gap-1 rounded bg-ink-50 px-1.5 py-0.5 text-[10px] font-medium text-ink-600">
                        <FileIcon className="h-2.5 w-2.5" /> {doc}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-3 py-3 text-xs text-ink-500">{org.submittedDate}</td>
                <td className="px-3 py-3"><span className={`badge text-xs ${statusColors[org.verificationStatus]}`}>{org.verificationStatus.replace(/_/g, ' ')}</span></td>
                <td className="px-3 py-3">
                  <div className="flex gap-1">
                    <button onClick={() => setReviewOrg(org)} className="text-xs font-medium text-primary-600 hover:text-primary-700">Review</button>
                    {org.verificationStatus !== 'verified' && (
                      <button onClick={() => showToast({ type: 'success', title: 'Approved', message: `${org.name} has been verified (demo).` })} className="text-xs font-medium text-success-600 hover:text-success-700 ml-2">Approve</button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={!!reviewOrg} onClose={() => setReviewOrg(null)} title="Review Organization" size="md">
        {reviewOrg && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Name</span><span className="font-bold text-ink-800">{reviewOrg.name}</span></div>
              <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Type</span><span className="font-bold text-ink-800">{reviewOrg.type === 'blood_bank' ? 'Blood Bank' : 'Hospital'}</span></div>
              <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">City</span><span className="font-bold text-ink-800">{reviewOrg.city}</span></div>
              <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Contact</span><span className="font-bold text-ink-800">{reviewOrg.contact}</span></div>
              <div className="rounded-lg bg-ink-50 p-3 col-span-2"><span className="text-xs text-ink-500 block">Authorized Representative</span><span className="font-bold text-ink-800">{reviewOrg.representative}</span></div>
            </div>
            <div>
              <p className="text-xs font-semibold text-ink-600 mb-2">Submitted Documents</p>
              <div className="space-y-1.5">
                {reviewOrg.documents.map(doc => (
                  <div key={doc} className="flex items-center gap-2 rounded-lg border border-ink-200 p-2 text-sm text-ink-700">
                    <FileIcon className="h-4 w-4 text-primary-600" /> {doc}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-lg bg-ink-50 p-3 text-xs text-ink-500">This is a prototype workflow. Actual verification would involve document authentication and institutional checks.</div>
            <div className="flex gap-2">
              <button onClick={() => { setReviewOrg(null); showToast({ type: 'info', title: 'More info requested', message: `${reviewOrg.name} asked for additional documents (demo).` }); }} className="btn-secondary flex-1 text-xs">
                <Info className="h-3.5 w-3.5" /> Request More Info
              </button>
              <button onClick={() => { setReviewOrg(null); showToast({ type: 'warning', title: 'Needs review', message: `${reviewOrg.name} marked for further review (demo).` }); }} className="btn-secondary flex-1 text-xs">
                <X className="h-3.5 w-3.5" /> Needs Review
              </button>
              <button onClick={() => { setReviewOrg(null); showToast({ type: 'success', title: 'Approved', message: `${reviewOrg.name} has been verified (demo).` }); }} className="btn-primary flex-1 text-xs">
                <Check className="h-3.5 w-3.5" /> Approve
              </button>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}
