import { useNavigate } from 'react-router-dom';
import { Building2, Hospital, MapPin, Bell } from 'lucide-react';
import type { BloodSource, AvailabilityState } from '@/types';
import { VerificationBadge, StatusBadge, DemoBadge, FreshnessIndicator, ConfidenceBar } from '@/components/ui/Badges';
import { useApp } from '@/context/AppContext';
import Modal from '@/components/ui/Modal';
import { useState } from 'react';

function getAvailability(units: number): AvailabilityState {
  if (units === 0) return 'unavailable';
  if (units <= 2) return 'limited';
  return 'available';
}

function parseMinsAgo(str: string): number {
  const match = str.match(/(\d+)\s*min/);
  return match ? parseInt(match[1]) : 60;
}

interface AvailabilityCardProps {
  source: BloodSource;
  bloodGroup?: string;
  component?: string;
  unitsNeeded?: number;
}

export default function AvailabilityCard({ source, bloodGroup, component, unitsNeeded = 2 }: AvailabilityCardProps) {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [reserveModal, setReserveModal] = useState(false);
  const [notifyModal, setNotifyModal] = useState(false);

  const matchingItem = source.inventory.find(
    i => (!bloodGroup || bloodGroup === 'any' || i.bloodGroup === bloodGroup) &&
         (!component || component === 'any' || i.component === component)
  );
  const units = matchingItem?.units ?? 0;
  const availability = getAvailability(units);
  const minsAgo = parseMinsAgo(source.lastInventoryUpdate);

  const SourceIcon = source.type === 'blood_bank' ? Building2 : Hospital;

  const handleReserve = () => {
    setReserveModal(false);
    showToast({
      type: 'success',
      title: 'Request sent successfully',
      message: `Request ID: JD-2026-${Math.floor(10000 + Math.random() * 9999)} • Source: ${source.name} • Status: Pending`,
    });
  };

  return (
    <>
      <div className="card card-hover p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${source.type === 'blood_bank' ? 'bg-primary-50 text-primary-600' : 'bg-blue-50 text-blue-600'}`}>
              <SourceIcon className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-ink-900 truncate">{source.name}</h3>
              <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                <span className="text-xs text-ink-500">{source.type === 'blood_bank' ? 'Blood Bank' : 'Hospital'}</span>
                {source.verified && <VerificationBadge verified size="xs" />}
              </div>
            </div>
          </div>
          <StatusBadge state={availability} />
        </div>

        <div className="mt-4 flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2 rounded-lg bg-ink-50 px-3 py-1.5">
            <span className="text-xs text-ink-500">Blood</span>
            <span className="text-sm font-bold text-primary-700">{bloodGroup && bloodGroup !== 'any' ? bloodGroup : matchingItem?.bloodGroup || '—'}</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-ink-50 px-3 py-1.5">
            <span className="text-xs text-ink-500">Component</span>
            <span className="text-sm font-bold text-ink-800">{component && component !== 'any' ? component : matchingItem?.component || '—'}</span>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-ink-50 px-3 py-1.5">
            <span className="text-xs text-ink-500">Units</span>
            <span className={`text-sm font-bold ${units >= unitsNeeded ? 'text-success-700' : units > 0 ? 'text-warning-700' : 'text-ink-500'}`}>{units} available</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3 text-xs text-ink-500">
            <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {source.distance} km away</span>
            <FreshnessIndicator minutes={minsAgo} />
          </div>
          <DemoBadge />
        </div>

        {availability !== 'unavailable' && (
          <div className="mt-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-ink-500">Availability Confidence</span>
            </div>
            <ConfidenceBar value={source.confidence} />
          </div>
        )}

        <div className="mt-4 flex items-center gap-2">
          <button onClick={() => navigate(`/source/${source.id}`)} className="btn-secondary flex-1 text-xs">
            View Details
          </button>
          {availability !== 'unavailable' ? (
            <button onClick={() => setReserveModal(true)} className="btn-primary flex-1 text-xs">
              Request / Reserve
            </button>
          ) : (
            <button onClick={() => setNotifyModal(true)} className="btn-secondary flex-1 text-xs">
              <Bell className="h-3.5 w-3.5" />
              Notify Me
            </button>
          )}
        </div>
      </div>

      <Modal isOpen={reserveModal} onClose={() => setReserveModal(false)} title="Confirm Reservation Request" size="sm">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Blood</span><span className="font-bold text-primary-700">{bloodGroup && bloodGroup !== 'any' ? bloodGroup : matchingItem?.bloodGroup}</span></div>
            <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Component</span><span className="font-bold text-ink-800">{component && component !== 'any' ? component : matchingItem?.component}</span></div>
            <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Units</span><span className="font-bold text-ink-800">{unitsNeeded}</span></div>
            <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Source</span><span className="font-bold text-ink-800 text-xs">{source.name}</span></div>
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

      <Modal isOpen={notifyModal} onClose={() => setNotifyModal(false)} title="Notify Me When Available" size="sm">
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Blood</span><span className="font-bold text-primary-700">{bloodGroup && bloodGroup !== 'any' ? bloodGroup : 'O-'}</span></div>
            <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Component</span><span className="font-bold text-ink-800">{component && component !== 'any' ? component : 'RBC'}</span></div>
            <div className="rounded-lg bg-ink-50 p-3"><span className="text-xs text-ink-500 block">Location</span><span className="font-bold text-ink-800">{source.city}</span></div>
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Notification via</label>
            <div className="flex gap-2">
              <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" defaultChecked className="rounded text-primary-600" /> In-app</label>
              <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" defaultChecked className="rounded text-primary-600" /> Email</label>
              <label className="flex items-center gap-1.5 text-sm"><input type="checkbox" className="rounded text-primary-600" /> SMS</label>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setNotifyModal(false)} className="btn-secondary flex-1">Cancel</button>
            <button onClick={() => { setNotifyModal(false); showToast({ type: 'info', title: 'Notification preference saved', message: 'You will be notified when this blood type becomes available (demo mode).' }); }} className="btn-primary flex-1">Save Preference</button>
          </div>
        </div>
      </Modal>
    </>
  );
}
