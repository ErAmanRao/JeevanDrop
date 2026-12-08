import { useNavigate } from 'react-router-dom';
import { Hospital, MapPin, ArrowRight, Clock, Activity } from 'lucide-react';
import { bloodSources } from '@/data/demoData';
import { VerificationBadge, DemoBadge } from '@/components/ui/Badges';

export default function HospitalsPage() {
  const navigate = useNavigate();
  const hospitals = bloodSources.filter(s => s.type === 'hospital');

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-white border-b border-ink-200">
        <div className="container-max py-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">Hospitals</h1>
          <p className="text-sm text-ink-500 mt-1">Hospitals connected to the JeevanDrop network</p>
        </div>
      </div>

      <div className="container-max py-6 space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <DemoBadge />
          <button onClick={() => navigate('/hospitals/register')} className="btn-primary text-sm">
            <Hospital className="h-4 w-4" />
            Register Your Hospital
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hospitals.map(h => {
            const totalUnits = h.inventory.reduce((a, i) => a + i.units, 0);
            return (
              <div key={h.id} className="card card-hover p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <Hospital className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-ink-900 truncate">{h.name}</h3>
                      {h.verified && <VerificationBadge verified size="xs" />}
                    </div>
                    <p className="text-xs text-ink-500 mt-0.5">{h.city}</p>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5 text-sm">
                  <div className="flex items-center gap-2 text-ink-600"><MapPin className="h-3.5 w-3.5 text-ink-400" /> {h.address}</div>
                  <div className="flex items-center gap-2 text-ink-600"><Clock className="h-3.5 w-3.5 text-ink-400" /> {h.operatingHours}</div>
                  <div className="flex items-center gap-2 text-ink-600"><Activity className="h-3.5 w-3.5 text-ink-400" /> {totalUnits} total units</div>
                </div>
                <button onClick={() => navigate(`/source/${h.id}`)} className="btn-secondary w-full mt-4 text-xs">
                  View Details <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
