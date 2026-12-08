import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Droplet, MapPin, Layers, Package } from 'lucide-react';
import { BLOOD_GROUPS, COMPONENTS, CITIES, SEARCH_RADII, URGENCY_OPTIONS } from '@/data/demoData';
import type { BloodGroup, Component } from '@/types';

interface BloodSearchProps {
  variant?: 'hero' | 'panel' | 'compact';
  onSearch?: (criteria: SearchCriteria) => void;
}

export interface SearchCriteria {
  bloodGroup: BloodGroup | 'any';
  component: Component | 'any';
  units: number;
  location: string;
  radius: string;
  urgency: string;
}

export default function BloodSearch({ variant = 'panel', onSearch }: BloodSearchProps) {
  const navigate = useNavigate();
  const [bloodGroup, setBloodGroup] = useState<BloodGroup | 'any'>('A+');
  const [component, setComponent] = useState<Component | 'any'>('Whole Blood');
  const [units, setUnits] = useState(2);
  const [location, setLocation] = useState('');
  const [radius, setRadius] = useState('10 km');
  const [urgency, setUrgency] = useState('asap');

  const handleSearch = () => {
    const criteria: SearchCriteria = { bloodGroup, component, units, location, radius, urgency };
    if (onSearch) {
      onSearch(criteria);
    } else {
      const params = new URLSearchParams({
        bg: bloodGroup,
        comp: component,
        units: String(units),
        loc: location || 'Bhopal',
        radius,
        urgency,
      });
      navigate(`/find-blood?${params.toString()}`);
    }
  };

  const isHero = variant === 'hero';
  const isCompact = variant === 'compact';

  return (
    <div className={`card ${isHero ? 'shadow-medical-lg' : ''} p-5 sm:p-6`}>
      <div className={`grid gap-3 ${isCompact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold text-ink-600 mb-1.5">
            <Droplet className="h-3.5 w-3.5 text-primary-600" /> Blood Group
          </label>
          <div className="relative">
            <select value={bloodGroup} onChange={e => setBloodGroup(e.target.value as BloodGroup | 'any')} className="select-field">
              <option value="any">Any Group</option>
              {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
            </select>
            <ChevronDown />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold text-ink-600 mb-1.5">
            <Layers className="h-3.5 w-3.5 text-primary-600" /> Component
          </label>
          <div className="relative">
            <select value={component} onChange={e => setComponent(e.target.value as Component | 'any')} className="select-field">
              <option value="any">Any Component</option>
              {COMPONENTS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <ChevronDown />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-semibold text-ink-600 mb-1.5">
            <Package className="h-3.5 w-3.5 text-primary-600" /> Units
          </label>
          <div className="relative">
            <select value={units} onChange={e => setUnits(Number(e.target.value))} className="select-field">
              {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n}{n === 4 ? '+' : ''}</option>)}
            </select>
            <ChevronDown />
          </div>
        </div>

        {!isCompact && (
          <div className={isHero ? 'sm:col-span-2 lg:col-span-1' : ''}>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-ink-600 mb-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary-600" /> Location
            </label>
            <input
              type="text"
              value={location}
              onChange={e => setLocation(e.target.value)}
              placeholder="Enter city / area"
              className="input-field"
              list="city-list"
            />
            <datalist id="city-list">
              {CITIES.map(c => <option key={c} value={c} />)}
            </datalist>
          </div>
        )}

        {!isCompact && (
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Search Radius</label>
            <div className="relative">
              <select value={radius} onChange={e => setRadius(e.target.value)} className="select-field">
                {SEARCH_RADII.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <ChevronDown />
            </div>
          </div>
        )}

        {!isCompact && (
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Required</label>
            <div className="relative">
              <select value={urgency} onChange={e => setUrgency(e.target.value)} className="select-field">
                {URGENCY_OPTIONS.map(u => <option key={u.value} value={u.value}>{u.label}</option>)}
              </select>
              <ChevronDown />
            </div>
          </div>
        )}
      </div>

      <button onClick={handleSearch} className="btn-primary w-full mt-4 py-3 text-base">
        <Search className="h-5 w-5" />
        Search Availability
      </button>

      {isHero && (
        <p className="mt-3 text-center text-xs text-ink-400">
          <span className="inline-flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
            Demo data • Prototype
          </span>
        </p>
      )}
    </div>
  );
}

function ChevronDown() {
  return (
    <svg className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
