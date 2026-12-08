import { useState } from 'react';
import { LayoutDashboard, Droplet, FileText, CalendarClock, AlertTriangle, BarChart3, Building2, Settings, RefreshCw, Check, X } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import { demoRequests } from '@/data/demoData';
import { UrgencyBadge } from '@/components/ui/Badges';
import { useApp } from '@/context/AppContext';
import Modal from '@/components/ui/Modal';
import type { ReservationStatus } from '@/types';

const reservationData = demoRequests.map((r, i) => ({
  ...r,
  requesterType: i === 0 ? 'Hospital' : i === 1 ? 'Patient' : 'Hospital',
  resStatus: (['pending', 'accepted', 'completed'][i] || 'pending') as ReservationStatus,
  requestTime: r.createdAt.replace('T', ' ').replace('Z', ''),
}));

export default function BloodBankReservations() {
  const { showToast } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string>('');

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

  const statusColors: Record<ReservationStatus, string> = {
    pending: 'bg-warning-100 text-warning-700',
    accepted: 'bg-success-100 text-success-700',
    temp_reserved: 'bg-blue-100 text-blue-700',
    rejected: 'bg-primary-100 text-primary-700',
    completed: 'bg-ink-100 text-ink-600',
  };

  return (
    <DashboardLayout role="blood_bank" sidebarItems={sidebarItems} topBarTitle="Sunrise Blood Bank" verifiedBadge>
      <PageHeader title="Reservation Management" desc="Manage blood reservation requests" />

      <div className="overflow-x-auto rounded-xl border border-ink-200">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-200 bg-ink-50">
              {['Request ID', 'Requester', 'Blood', 'Component', 'Units', 'Time', 'Urgency', 'Status', 'Actions'].map(h => (
                <th key={h} className="px-3 py-3 text-left font-semibold text-ink-600 text-xs uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-ink-100">
            {reservationData.map(r => (
              <tr key={r.id} className="hover:bg-ink-50/50 transition-colors">
                <td className="px-3 py-3 font-mono text-xs text-ink-800">{r.id}</td>
                <td className="px-3 py-3 text-xs text-ink-600">{r.requesterType}</td>
                <td className="px-3 py-3 font-bold text-primary-700 text-xs">{r.bloodGroup}</td>
                <td className="px-3 py-3 text-xs text-ink-600">{r.component}</td>
                <td className="px-3 py-3 text-xs text-ink-600">{r.units}</td>
                <td className="px-3 py-3 text-xs text-ink-500">{r.requestTime}</td>
                <td className="px-3 py-3"><UrgencyBadge urgency={r.urgency} /></td>
                <td className="px-3 py-3"><span className={`badge text-xs ${statusColors[r.resStatus]}`}>{r.resStatus.replace(/_/g, ' ')}</span></td>
                <td className="px-3 py-3">
                  <button
                    onClick={() => { setSelectedId(r.id); setModalOpen(true); }}
                    className="text-xs font-medium text-primary-600 hover:text-primary-700"
                  >
                    Review
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={`Review Reservation ${selectedId}`} size="sm">
        <div className="space-y-3">
          <p className="text-sm text-ink-600">Confirm or reject this reservation request. In a production system, this would trigger the authorized blood issue workflow.</p>
          <div className="flex gap-2">
            <button onClick={() => { setModalOpen(false); showToast({ type: 'success', title: 'Reservation confirmed', message: `${selectedId} confirmed (demo).` }); }} className="btn-primary flex-1">
              <Check className="h-4 w-4" /> Confirm
            </button>
            <button onClick={() => { setModalOpen(false); showToast({ type: 'warning', title: 'Reservation rejected', message: `${selectedId} rejected (demo).` }); }} className="btn-secondary flex-1 text-primary-700 border-primary-200">
              <X className="h-4 w-4" /> Reject
            </button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
