import { useParams, useNavigate } from 'react-router-dom';
import { Building2, Hospital, MapPin, Clock, Phone, Navigation, Bell, Droplet, Activity } from 'lucide-react';
import { getSourceById } from '@/data/demoData';
import BloodInventoryTable from '@/components/BloodInventoryTable';
import { VerificationBadge, DemoBadge, FreshnessIndicator, ConfidenceBar } from '@/components/ui/Badges';
import Modal from '@/components/ui/Modal';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function SourceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [reserveModal, setReserveModal] = useState(false);
  const source = id ? getSourceById(id) : undefined;

  if (!source) {
    return (
      <div className="container-max py-20 text-center">
        <h1 className="text-2xl font-bold text-ink-900">Source not found</h1>
        <button onClick={() => navigate('/find-blood')} className="btn-primary mt-4">Back to Search</button>
      </div>
    );
  }

  const SourceIcon = source.type === 'blood_bank' ? Building2 : Hospital;
  const totalUnits = source.inventory.reduce((a, i) => a + i.units, 0);

  const handleReserve = () => {
    setReserveModal(false);
    const reqId = `JD-2026-${Math.floor(10000 + Math.random() * 9999)}`;
    showToast({ type: 'success', title: 'Request sent successfully', message: `Request ID: ${reqId} • Source: ${source.name} • Status: Pending` });
    navigate(`/request/${reqId}`);
  };

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-white border-b border-ink-200">
        <div className="container-max py-6">
          <button onClick={() => navigate(-1)} className="text-sm text-ink-500 hover:text-ink-700 mb-3">← Back to results</button>
          <div className="flex items-start gap-4 flex-wrap">
            <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${source.type === 'blood_bank' ? 'bg-primary-50 text-primary-600' : 'bg-blue-50 text-blue-600'}`}>
              <SourceIcon className="h-7 w-7" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-ink-900">{source.name}</h1>
                <VerificationBadge verified={source.verified} />
              </div>
              <p className="text-sm text-ink-500 mt-1">{source.type === 'blood_bank' ? 'Blood Bank' : 'Hospital'} • {source.city}</p>
            </div>
            <DemoBadge />
          </div>
        </div>
      </div>

      <div className="container-max py-6 space-y-6">
        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card p-4">
            <MapPin className="h-5 w-5 text-primary-600 mb-2" />
            <p className="text-xs text-ink-500">Address</p>
            <p className="text-sm font-semibold text-ink-800">{source.address}</p>
            <p className="text-xs text-ink-500 mt-1">{source.distance} km away</p>
          </div>
          <div className="card p-4">
            <Clock className="h-5 w-5 text-primary-600 mb-2" />
            <p className="text-xs text-ink-500">Operating Hours</p>
            <p className="text-sm font-semibold text-ink-800">{source.operatingHours}</p>
          </div>
          <div className="card p-4">
            <Activity className="h-5 w-5 text-primary-600 mb-2" />
            <p className="text-xs text-ink-500">Emergency Availability</p>
            <p className="text-sm font-semibold text-ink-800">{source.emergencyAvailable ? 'Available 24/7' : 'Limited hours'}</p>
          </div>
          <div className="card p-4">
            <Droplet className="h-5 w-5 text-primary-600 mb-2" />
            <p className="text-xs text-ink-500">Total Units</p>
            <p className="text-sm font-semibold text-ink-800">{totalUnits} units across all groups</p>
          </div>
        </div>

        {/* Inventory */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-ink-900">Blood Inventory</h2>
            <FreshnessIndicator minutes={6} />
          </div>
          <BloodInventoryTable />
        </div>

        {/* Confidence */}
        <div className="card p-5">
          <h2 className="font-bold text-ink-900 mb-3">Availability Confidence</h2>
          <ConfidenceBar value={source.confidence} />
          <p className="text-xs text-ink-500 mt-2">Based on inventory freshness, verification status and update frequency.</p>
        </div>

        {/* Actions */}
        <div className="card p-5">
          <h2 className="font-bold text-ink-900 mb-3">Actions</h2>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setReserveModal(true)} className="btn-primary">
              <Droplet className="h-4 w-4" />
              Request
            </button>
            <button onClick={() => showToast({ type: 'info', title: 'Contact information', message: `${source.phone} • ${source.email}` })} className="btn-secondary">
              <Phone className="h-4 w-4" />
              Contact Organization
            </button>
            <button onClick={() => showToast({ type: 'info', title: 'Directions', message: 'Map directions would open in production.' })} className="btn-secondary">
              <Navigation className="h-4 w-4" />
              View Directions
            </button>
            <button onClick={() => showToast({ type: 'info', title: 'Notification saved', message: 'You will be notified of inventory updates (demo mode).' })} className="btn-secondary">
              <Bell className="h-4 w-4" />
              Notify Me on Updates
            </button>
          </div>
        </div>

        <div className="rounded-xl bg-warning-50 border border-warning-200 p-4">
          <p className="text-xs text-warning-800 leading-relaxed">
            <strong>Disclaimer:</strong> Availability shown in this prototype is demonstration data. Actual availability must be confirmed with the authorized organization.
          </p>
        </div>
      </div>

      <Modal isOpen={reserveModal} onClose={() => setReserveModal(false)} title="Request / Reserve" size="sm">
        <div className="space-y-3">
          <div className="rounded-lg bg-ink-50 p-3">
            <p className="text-xs text-ink-500">Source</p>
            <p className="text-sm font-bold text-ink-800">{source.name}</p>
          </div>
          <div className="rounded-lg bg-warning-50 border border-warning-200 p-3 text-xs text-warning-800">
            Reservation shown here is a prototype workflow. Final confirmation and blood issue are handled by the authorized blood bank/hospital.
          </div>
          <div className="flex gap-2">
            <button onClick={() => setReserveModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button onClick={handleReserve} className="btn-primary flex-1">Confirm Request</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
