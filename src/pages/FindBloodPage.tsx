import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, Map, List, Expand, Zap, Sparkles, CheckCircle2 } from 'lucide-react';
import BloodSearch from '@/components/BloodSearch';
import AvailabilityCard from '@/components/AvailabilityCard';
import MapPanel from '@/components/MapPanel';
import { bloodSources } from '@/data/demoData';
import { DemoBadge } from '@/components/ui/Badges';

type ViewMode = 'list' | 'map';
type SortMode = 'nearest' | 'recent' | 'availability';

export default function FindBloodPage() {
  const [searchParams] = useSearchParams();
  const [view, setView] = useState<ViewMode>('list');
  const [sortBy, setSortBy] = useState<SortMode>('nearest');
  const [filterType, setFilterType] = useState('all');
  const [filterAvail, setFilterAvail] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [showExpand, setShowExpand] = useState(false);
  const [expandStep, setExpandStep] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);
  const [smartMatchOpen, setSmartMatchOpen] = useState(true);

  const bloodGroup = searchParams.get('bg') || 'A+';
  const component = searchParams.get('comp') || 'Whole Blood';
  const location = searchParams.get('loc') || 'Bhopal';

  useEffect(() => {
    if (searchParams.get('bg')) setHasSearched(true);
  }, [searchParams]);

  let results = bloodSources.filter(s => {
    const match = s.inventory.find(
      i => (bloodGroup === 'any' || i.bloodGroup === bloodGroup) &&
           (component === 'any' || i.component === component)
    );
    if (!match) return false;
    if (filterType === 'blood_banks' && s.type !== 'blood_bank') return false;
    if (filterType === 'hospitals' && s.type !== 'hospital') return false;
    if (filterAvail === 'available' && match.units <= 2) return false;
    if (filterAvail === 'limited' && (match.units === 0 || match.units > 2)) return false;
    if (filterAvail === 'unavailable' && match.units > 0) return false;
    return true;
  });

  results = [...results].sort((a, b) => {
    if (sortBy === 'nearest') return a.distance - b.distance;
    if (sortBy === 'availability') {
      const aUnits = a.inventory.find(i => i.bloodGroup === bloodGroup)?.units || 0;
      const bUnits = b.inventory.find(i => i.bloodGroup === bloodGroup)?.units || 0;
      return bUnits - aUnits;
    }
    return 0;
  });

  const handleExpandDemo = () => {
    setShowExpand(true);
    setExpandStep(0);
    const steps = [0, 1, 2, 3, 4];
    steps.forEach((s, i) => {
      setTimeout(() => setExpandStep(s), i * 800);
    });
  };

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-ink-200">
        <div className="container-max py-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">Find Blood</h1>
              <p className="text-sm text-ink-500 mt-1">Search verified blood availability near you</p>
            </div>
            <DemoBadge />
          </div>
        </div>
      </div>

      <div className="container-max py-6 space-y-6">
        <BloodSearch variant="panel" />

        {hasSearched && (
          <>
            {/* Results header */}
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-ink-900">
                  {results.length} {results.length === 1 ? 'Source' : 'Sources'} Found
                </h2>
                <span className="text-xs text-ink-500">for {bloodGroup} • {component} in {location}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="btn-ghost border border-ink-200 text-xs"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters
                </button>
                <div className="flex rounded-lg border border-ink-200 overflow-hidden">
                  <button
                    onClick={() => setView('list')}
                    className={`px-3 py-1.5 text-xs font-medium ${view === 'list' ? 'bg-primary-50 text-primary-700' : 'text-ink-500 bg-white'}`}
                  >
                    <List className="h-3.5 w-3.5 inline" /> List
                  </button>
                  <button
                    onClick={() => setView('map')}
                    className={`px-3 py-1.5 text-xs font-medium ${view === 'map' ? 'bg-primary-50 text-primary-700' : 'text-ink-500 bg-white'}`}
                  >
                    <Map className="h-3.5 w-3.5 inline" /> Map
                  </button>
                </div>
              </div>
            </div>

            {/* Filters bar */}
            {showFilters && (
              <div className="card p-4 animate-fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Organization Type</label>
                    <select value={filterType} onChange={e => setFilterType(e.target.value)} className="select-field text-sm">
                      <option value="all">All Types</option>
                      <option value="blood_banks">Blood Banks</option>
                      <option value="hospitals">Hospitals</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Availability</label>
                    <select value={filterAvail} onChange={e => setFilterAvail(e.target.value)} className="select-field text-sm">
                      <option value="all">All</option>
                      <option value="available">Available</option>
                      <option value="limited">Limited</option>
                      <option value="unavailable">Unavailable</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Sort By</label>
                    <select value={sortBy} onChange={e => setSortBy(e.target.value as SortMode)} className="select-field text-sm">
                      <option value="nearest">Nearest</option>
                      <option value="recent">Recently Updated</option>
                      <option value="availability">Availability</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Smart Match */}
            {results.length > 0 && smartMatchOpen && (
              <div className="rounded-2xl border border-primary-200 bg-gradient-to-r from-primary-50 to-white p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-white">
                      <Sparkles className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-ink-900">JeevanDrop Smart Match</h3>
                      <p className="text-xs text-ink-500">Results ranked by compatibility, availability, distance, freshness & urgency</p>
                    </div>
                  </div>
                  <button onClick={() => setSmartMatchOpen(false)} className="text-xs text-ink-400 hover:text-ink-700">Dismiss</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {results.slice(0, 3).map((s, i) => (
                    <div key={s.id} className="flex items-center gap-3 rounded-xl bg-white border border-ink-200 p-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-600 text-xs font-bold text-white">{i + 1}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-ink-900 truncate">{s.name}</p>
                        <p className="text-xs text-ink-500">{s.distance} km • {s.inventory.find(i => i.bloodGroup === bloodGroup)?.units || 0} units</p>
                      </div>
                      {i === 0 && <Zap className="h-4 w-4 text-warning-500 ml-auto" />}
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-ink-400">JeevanDrop does not perform clinical compatibility decisions. Always consult medical professionals.</p>
              </div>
            )}

            {/* Auto-expand search demo */}
            {results.length === 0 && (
              <div className="text-center py-12">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-ink-100 mb-4">
                  <Search className="h-8 w-8 text-ink-400" />
                </div>
                <h3 className="text-lg font-bold text-ink-900">No nearby availability found</h3>
                <p className="text-sm text-ink-500 mt-1">Try expanding your search radius</p>
                <button onClick={handleExpandDemo} className="btn-primary mt-4">
                  <Expand className="h-4 w-4" />
                  Expand Search Automatically
                </button>

                {showExpand && (
                  <div className="max-w-md mx-auto mt-8 space-y-2">
                    {['5 km — No match', '10 km — No match', '25 km — Potential match', '50 km — 2 sources found', 'Nearby Districts — 3 sources found'].map((step, i) => (
                      <div
                        key={i}
                        className={`flex items-center gap-3 rounded-xl p-3 transition-all ${i <= expandStep ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'} ${step.includes('No match') ? 'bg-ink-50 text-ink-500' : 'bg-success-50 text-success-700'}`}
                      >
                        {step.includes('No match') ? <span className="text-xs">○</span> : <CheckCircle2 className="h-4 w-4" />}
                        <span className="text-sm font-medium">{step}</span>
                      </div>
                    ))}
                    {expandStep >= 4 && (
                      <p className="text-xs text-ink-500 mt-2">Search expanded because no nearby demo availability was found.</p>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Results */}
            {results.length > 0 && (
              view === 'map' ? (
                <MapPanel sources={results} filter={filterType} />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {results.map(source => (
                    <AvailabilityCard
                      key={source.id}
                      source={source}
                      bloodGroup={bloodGroup}
                      component={component}
                    />
                  ))}
                </div>
              )
            )}
          </>
        )}

        {!hasSearched && (
          <div className="text-center py-12">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 mb-4">
              <Search className="h-8 w-8 text-primary-600" />
            </div>
            <h3 className="text-lg font-bold text-ink-900">Search for Blood Availability</h3>
            <p className="text-sm text-ink-500 mt-1">Fill in the search form above and click Search Availability</p>
          </div>
        )}
      </div>
    </div>
  );
}
