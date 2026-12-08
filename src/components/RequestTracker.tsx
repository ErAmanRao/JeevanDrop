import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Circle, X, Phone, Building2 } from 'lucide-react';
import type { BloodRequest } from '@/types';
import { UrgencyBadge } from '@/components/ui/Badges';
import { useApp } from '@/context/AppContext';

export default function RequestTracker({ request }: { request: BloodRequest }) {
  const navigate = useNavigate();
  const { showToast } = useApp();

  return (
    <div className="space-y-4">
      <div className="card p-5">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-ink-900">Request {request.id}</h2>
              <UrgencyBadge urgency={request.urgency} />
            </div>
            <p className="text-sm text-ink-500 mt-1">Created at {request.createdAt.replace('T', ' ').replace('Z', '')}</p>
          </div>
          <span className="badge bg-warning-100 text-warning-700">
            <span className="h-2 w-2 rounded-full bg-warning-500 animate-pulse" />
            {request.status.replace(/_/g, ' ')}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-ink-50 p-3">
            <span className="text-xs text-ink-500 block">Blood</span>
            <span className="text-lg font-bold text-primary-700">{request.bloodGroup}</span>
          </div>
          <div className="rounded-xl bg-ink-50 p-3">
            <span className="text-xs text-ink-500 block">Component</span>
            <span className="text-sm font-bold text-ink-800">{request.component}</span>
          </div>
          <div className="rounded-xl bg-ink-50 p-3">
            <span className="text-xs text-ink-500 block">Units</span>
            <span className="text-lg font-bold text-ink-800">{request.units}</span>
          </div>
          <div className="rounded-xl bg-ink-50 p-3">
            <span className="text-xs text-ink-500 block">Hospital</span>
            <span className="text-sm font-bold text-ink-800">{request.hospital}</span>
          </div>
        </div>

        <div className="mt-3 rounded-xl bg-ink-50 p-3">
          <span className="text-xs text-ink-500 block">Patient Reference</span>
          <span className="text-sm font-mono text-ink-800">{request.patientRefId}</span>
          {request.department && <span className="text-xs text-ink-500 ml-2">• {request.department}</span>}
        </div>
      </div>

      <div className="card p-5">
        <h3 className="font-bold text-ink-900 mb-4">Status Timeline</h3>
        <div className="space-y-0">
          {request.timeline.map((step, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="flex flex-col items-center">
                {step.done ? (
                  <CheckCircle2 className="h-6 w-6 text-success-600" />
                ) : (
                  <Circle className="h-6 w-6 text-ink-300" />
                )}
                {idx < request.timeline.length - 1 && (
                  <div className={`w-0.5 h-8 ${step.done && request.timeline[idx + 1].done ? 'bg-success-500' : 'bg-ink-200'}`} />
                )}
              </div>
              <div className="pb-4">
                <p className={`text-sm font-semibold ${step.done ? 'text-ink-900' : 'text-ink-400'}`}>{step.label}</p>
                <p className="text-xs text-ink-500">{step.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => request.sourceId && navigate(`/source/${request.sourceId}`)}
            className="btn-secondary"
          >
            <Building2 className="h-4 w-4" />
            View Source
          </button>
          <button
            onClick={() => showToast({ type: 'info', title: 'Contact information', message: 'Organization contact details would be available in production.' })}
            className="btn-secondary"
          >
            <Phone className="h-4 w-4" />
            Contact Organization
          </button>
          <button
            onClick={() => showToast({ type: 'warning', title: 'Request cancelled', message: `Request ${request.id} has been cancelled (demo).` })}
            className="btn-secondary text-primary-700 border-primary-200 hover:bg-primary-50"
          >
            <X className="h-4 w-4" />
            Cancel Request
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-ink-50 border border-ink-200 p-4">
        <p className="text-xs text-ink-500 leading-relaxed">
          JeevanDrop coordinates discovery and communication. Actual blood issue/transfer follows the authorized hospital/blood-bank process.
        </p>
      </div>
    </div>
  );
}
