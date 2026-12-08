import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Siren, Search, CheckCircle2, AlertTriangle, Droplet, Building2, MapPin, Clock, Activity, Heart } from 'lucide-react';
import { BLOOD_GROUPS, COMPONENTS, CITIES, bloodSources, demoDonors } from '@/data/demoData';
import type { BloodGroup, Component } from '@/types';
import { useApp } from '@/context/AppContext';
import { DemoBadge } from '@/components/ui/Badges';

type Phase = 'form' | 'searching' | 'results';

export default function EmergencyPage() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [phase, setPhase] = useState<Phase>('form');
  const [searchStep, setSearchStep] = useState(0);
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('B+');
  const [component, setComponent] = useState<Component>('RBC');
  const [units, setUnits] = useState(2);
  const [hospital, setHospital] = useState('');
  const [location, setLocation] = useState('Bhopal');
  const [requiredBy, setRequiredBy] = useState('today');
  const [emergencyLevel, setEmergencyLevel] = useState<'urgent' | 'critical'>('critical');

  const handleSearch = () => {
    setPhase('searching');
    setSearchStep(0);
    const steps = [1, 2, 3, 4];
    steps.forEach((s, i) => {
      setTimeout(() => setSearchStep(s), (i + 1) * 1000);
    });
    setTimeout(() => setPhase('results'), 5500);
  };

  const matchingSources = bloodSources.filter(s => {
    return s.inventory.some(i => i.bloodGroup === bloodGroup && i.component === component && i.units > 0);
  }).slice(0, 3);

  const matchingDonors = demoDonors.filter(d => d.bloodGroup === bloodGroup && d.available).slice(0, 2);

  const trackerSteps = [
    { label: 'Request Created', icon: CheckCircle2 },
    { label: 'Searching Sources', icon: Search },
    { label: 'Potential Source Found', icon: Building2 },
    { label: 'Confirmation Required', icon: AlertTriangle },
    { label: 'Collection / Issue Process', icon: Activity },
    { label: 'Completed', icon: Heart },
  ];

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-max py-8">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm animate-emergency-pulse">
                <Siren className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold">Emergency Blood Search</h1>
                <p className="text-sm text-primary-100">Coordinated blood discovery for urgent situations</p>
              </div>
            </div>
            <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold">DEMO MODE</span>
          </div>
        </div>
      </div>

      <div className="container-max py-6 space-y-6">
        {phase === 'form' && (
          <div className="card p-6 max-w-2xl mx-auto animate-fade-in-up">
            <h2 className="text-lg font-bold text-ink-900 mb-1">Emergency Request Details</h2>
            <p className="text-sm text-ink-500 mb-5">Fill in the blood requirement details for priority search</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-ink-600 mb-1.5"><Droplet className="h-3.5 w-3.5 text-primary-600" /> Blood Group</label>
                <select value={bloodGroup} onChange={e => setBloodGroup(e.target.value as BloodGroup)} className="select-field">
                  {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Component</label>
                <select value={component} onChange={e => setComponent(e.target.value as Component)} className="select-field">
                  {COMPONENTS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Units</label>
                <select value={units} onChange={e => setUnits(Number(e.target.value))} className="select-field">
                  {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n}{n === 4 ? '+' : ''}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Hospital</label>
                <input value={hospital} onChange={e => setHospital(e.target.value)} placeholder="Hospital name" className="input-field" />
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-ink-600 mb-1.5"><MapPin className="h-3.5 w-3.5 text-primary-600" /> Location</label>
                <input value={location} onChange={e => setLocation(e.target.value)} placeholder="City" list="city-list" className="input-field" />
                <datalist id="city-list">{CITIES.map(c => <option key={c} value={c} />)}</datalist>
              </div>
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-ink-600 mb-1.5"><Clock className="h-3.5 w-3.5 text-primary-600" /> Required By</label>
                <select value={requiredBy} onChange={e => setRequiredBy(e.target.value)} className="select-field">
                  <option value="asap">ASAP</option>
                  <option value="within_3h">Within 3 hours</option>
                  <option value="today">Today</option>
                  <option value="tomorrow">Tomorrow</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Emergency Level</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setEmergencyLevel('urgent')}
                  className={`rounded-xl border-2 p-3 text-center transition-all ${emergencyLevel === 'urgent' ? 'border-warning-500 bg-warning-50' : 'border-ink-200'}`}
                >
                  <AlertTriangle className="h-5 w-5 mx-auto text-warning-600" />
                  <span className="text-sm font-bold text-ink-800 block mt-1">Urgent</span>
                </button>
                <button
                  onClick={() => setEmergencyLevel('critical')}
                  className={`rounded-xl border-2 p-3 text-center transition-all ${emergencyLevel === 'critical' ? 'border-primary-500 bg-primary-50' : 'border-ink-200'}`}
                >
                  <Siren className="h-5 w-5 mx-auto text-primary-600" />
                  <span className="text-sm font-bold text-ink-800 block mt-1">Critical</span>
                </button>
              </div>
            </div>

            <button onClick={handleSearch} className="btn-emergency w-full mt-6 py-3 text-base">
              <Siren className="h-5 w-5" />
              FIND BLOOD NOW
            </button>
            <div className="mt-3 text-center">
              <DemoBadge />
            </div>
          </div>
        )}

        {phase === 'searching' && (
          <div className="max-w-lg mx-auto py-12 text-center">
            <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 animate-emergency-pulse mb-6">
              <Siren className="h-10 w-10 text-primary-600" />
            </div>
            <h2 className="text-2xl font-extrabold text-ink-900">Emergency Search Activated</h2>
            <p className="text-sm text-ink-500 mt-1">Coordinating across verified sources...</p>

            <div className="mt-8 space-y-3 text-left">
              {[
                { label: 'Searching nearby blood banks...', detail: '3 blood banks checked', icon: Building2 },
                { label: 'Searching nearby hospitals...', detail: '2 hospitals checked', icon: Activity },
                { label: 'Donor network search initiated...', detail: 'Notifying nearby verified donors', icon: Heart },
              ].map((step, i) => {
                const done = searchStep > i;
                const active = searchStep === i;
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-3 rounded-xl p-3 transition-all ${done ? 'bg-success-50' : active ? 'bg-primary-50' : 'bg-ink-50 opacity-50'}`}
                  >
                    <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${done ? 'bg-success-600' : active ? 'bg-primary-600' : 'bg-ink-300'}`}>
                      {done ? <CheckCircle2 className="h-5 w-5 text-white" /> : <step.icon className="h-4 w-4 text-white" />}
                    </div>
                    <div>
                      <p className={`text-sm font-semibold ${done ? 'text-success-800' : active ? 'text-primary-800' : 'text-ink-500'}`}>{step.label}</p>
                      {done && <p className="text-xs text-success-600 flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> {step.detail}</p>}
                    </div>
                    {active && <div className="ml-auto h-4 w-4 rounded-full border-2 border-primary-400 border-t-transparent animate-spin" />}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {phase === 'results' && (
          <div className="space-y-6 animate-fade-in-up">
            <div className="rounded-2xl bg-gradient-to-r from-success-50 to-white border border-success-200 p-5">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-8 w-8 text-success-600" />
                <div>
                  <h2 className="text-lg font-bold text-ink-900">Potential verified sources found</h2>
                  <p className="text-sm text-ink-600">Review the sources below and initiate a request</p>
                </div>
              </div>
            </div>

            {/* Emergency Status Tracker */}
            <div className="card p-5">
              <h3 className="font-bold text-ink-900 mb-4">Emergency Status Tracker</h3>
              <div className="flex items-center gap-1 overflow-x-auto pb-2">
                {trackerSteps.map((step, i) => (
                  <div key={i} className="flex items-center gap-1 shrink-0">
                    <div className={`flex flex-col items-center ${i <= 2 ? 'text-success-600' : 'text-ink-300'}`}>
                      <div className={`flex h-9 w-9 items-center justify-center rounded-full ${i <= 2 ? 'bg-success-100' : 'bg-ink-100'}`}>
                        <step.icon className="h-4 w-4" />
                      </div>
                      <span className={`text-[10px] mt-1 max-w-[80px] text-center ${i <= 2 ? 'text-success-700' : 'text-ink-400'}`}>{step.label}</span>
                    </div>
                    {i < trackerSteps.length - 1 && <div className={`h-0.5 w-6 ${i < 2 ? 'bg-success-400' : 'bg-ink-200'}`} />}
                  </div>
                ))}
              </div>
            </div>

            {/* Sources */}
            {matchingSources.length > 0 && (
              <div>
                <h3 className="font-bold text-ink-900 mb-3">Potential Verified Sources</h3>
                <div className="space-y-3">
                  {matchingSources.map(source => {
                    const item = source.inventory.find(i => i.bloodGroup === bloodGroup && i.component === component);
                    return (
                      <div key={source.id} className="card p-4">
                        <div className="flex items-center justify-between gap-3 flex-wrap">
                          <div>
                            <h4 className="font-bold text-ink-900">{source.name}</h4>
                            <p className="text-xs text-ink-500">{source.city} • {source.distance} km • {item?.units} units available</p>
                          </div>
                          <button
                            onClick={() => navigate(`/source/${source.id}`)}
                            className="btn-primary text-xs"
                          >
                            Send Request
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Donor matches */}
            {matchingDonors.length > 0 && (
              <div>
                <h3 className="font-bold text-ink-900 mb-3">Nearby Donor Network Matches</h3>
                <div className="space-y-3">
                  {matchingDonors.map(donor => (
                    <div key={donor.id} className="card p-4">
                      <div className="flex items-center justify-between gap-3 flex-wrap">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-100">
                            <Heart className="h-5 w-5 text-primary-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-ink-900 text-sm">{donor.name}</h4>
                            <p className="text-xs text-ink-500">{donor.bloodGroup} • Approx. {donor.distance} km away • Available for emergency notification</p>
                          </div>
                        </div>
                        <button
                          onClick={() => showToast({ type: 'info', title: 'Donation request sent', message: `${donor.name} will receive an emergency notification (demo).` })}
                          className="btn-secondary text-xs"
                        >
                          Send Donation Request
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-xl bg-ink-50 border border-ink-200 p-4">
              <p className="text-xs text-ink-500 leading-relaxed">
                JeevanDrop coordinates discovery and communication. Actual blood issue/transfer follows the authorized hospital/blood-bank process.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
