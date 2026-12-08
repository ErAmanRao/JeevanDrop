import { useNavigate } from 'react-router-dom';
import { MapPin, Building2, Hospital } from 'lucide-react';
import type { BloodSource, AvailabilityState } from '@/types';
import { useState } from 'react';

interface MapPanelProps {
  sources: BloodSource[];
  filter?: string;
}

function getAvailability(units: number): AvailabilityState {
  if (units === 0) return 'unavailable';
  if (units <= 2) return 'limited';
  return 'available';
}

const dotColor = {
  available: 'bg-success-500',
  limited: 'bg-warning-500',
  unavailable: 'bg-ink-400',
};

const ringColor = {
  available: 'border-success-300',
  limited: 'border-warning-300',
  unavailable: 'border-ink-300',
};

export default function MapPanel({ sources, filter = 'all' }: MapPanelProps) {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<BloodSource | null>(null);

  const filtered = sources.filter(s => {
    if (filter === 'all') return true;
    if (filter === 'blood_banks') return s.type === 'blood_bank';
    if (filter === 'hospitals') return s.type === 'hospital';
    if (filter === 'available') return s.inventory.some(i => i.units > 2);
    if (filter === 'limited') return s.inventory.some(i => i.units > 0 && i.units <= 2);
    if (filter === 'emergency') return s.emergencyAvailable;
    return true;
  });

  const positions = [
    { x: 25, y: 30 },
    { x: 55, y: 45 },
    { x: 40, y: 65 },
    { x: 70, y: 25 },
    { x: 15, y: 60 },
    { x: 80, y: 60 },
  ];

  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between border-b border-ink-200 px-4 py-3">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary-600" />
          <span className="text-sm font-bold text-ink-900">Live Availability Map</span>
        </div>
        <span className="demo-tag">Demo Map</span>
      </div>

      <div className="relative bg-gradient-to-br from-ink-50 to-primary-50/30 h-[400px] sm:h-[500px]">
        <div className="absolute inset-0 grid-pattern opacity-50" />

        {filtered.map((source, idx) => {
          const pos = positions[idx % positions.length];
          const totalUnits = source.inventory.reduce((a, i) => a + i.units, 0);
          const avail = getAvailability(totalUnits);
          const Icon = source.type === 'blood_bank' ? Building2 : Hospital;

          return (
            <button
              key={source.id}
              onClick={() => setSelected(selected?.id === source.id ? null : source)}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
              aria-label={source.name}
            >
              <span className={`relative flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white shadow-md ${ringColor[avail]} transition-transform group-hover:scale-110`}>
                {avail !== 'unavailable' && (
                  <span className={`absolute inset-0 rounded-full ${dotColor[avail]} opacity-30 animate-pulse-ring`} />
                )}
                <Icon className={`h-4 w-4 ${avail === 'available' ? 'text-success-600' : avail === 'limited' ? 'text-warning-600' : 'text-ink-400'}`} />
              </span>
              <span className="absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-medium text-ink-700 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                {source.name}
              </span>
            </button>
          );
        })}

        {selected && (
          <div className="absolute bottom-4 left-4 right-4 sm:left-4 sm:right-auto sm:max-w-sm rounded-xl border border-ink-200 bg-white p-4 shadow-medical-lg animate-slide-up">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-bold text-ink-900 text-sm">{selected.name}</h4>
                <p className="text-xs text-ink-500 mt-0.5">{selected.city} • {selected.distance} km</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-ink-400 hover:text-ink-700 text-xs">Close</button>
            </div>
            <div className="mt-3 space-y-1">
              {selected.inventory.slice(0, 4).map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <span className="text-ink-600">{item.bloodGroup} • {item.component}</span>
                  <span className={`font-bold ${item.units > 0 ? 'text-success-700' : 'text-ink-400'}`}>{item.units} units</span>
                </div>
              ))}
            </div>
            <button onClick={() => navigate(`/source/${selected.id}`)} className="btn-secondary w-full mt-3 text-xs">
              View Details
            </button>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 border-t border-ink-200 px-4 py-2.5 text-xs text-ink-500 flex-wrap">
        <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-success-500" /> Available</span>
        <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-warning-500" /> Limited</span>
        <span className="inline-flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-ink-400" /> Unavailable</span>
        <span className="ml-auto">Updated 6 min ago</span>
      </div>
    </div>
  );
}
