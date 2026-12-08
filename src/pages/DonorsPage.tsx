import { useNavigate } from 'react-router-dom';
import { Heart, MapPin, Bell, CheckCircle2, Clock, Droplet, Users, Shield } from 'lucide-react';
import { demoDonors, BLOOD_GROUPS, CITIES } from '@/data/demoData';
import { VerificationBadge, DemoBadge } from '@/components/ui/Badges';
import { useState } from 'react';
import { useApp } from '@/context/AppContext';

export default function DonorsPage() {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [bloodGroup, setBloodGroup] = useState<string>('A+');
  const [city, setCity] = useState('');
  const [notifications, setNotifications] = useState(true);
  const [consent, setConsent] = useState(false);

  const steps = ['Basic Information', 'Blood Group', 'Area', 'Notification Preference', 'Consent & Privacy'];

  const handleSubmit = () => {
    showToast({ type: 'success', title: 'Donor registration complete', message: 'Welcome to the JeevanDrop donor network (demo).' });
    navigate('/donor/dashboard');
  };

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-max py-10">
          <div className="max-w-2xl">
            <Heart className="h-10 w-10 mb-3" />
            <h1 className="text-3xl sm:text-4xl font-extrabold">Become Someone's Reason to Hope.</h1>
            <p className="mt-3 text-primary-100">Join the voluntary donor network. Get notified when someone near you needs blood.</p>
          </div>
        </div>
      </div>

      <div className="container-max py-6 space-y-6">
        {/* Existing donors */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-ink-900">Verified Donors</h2>
            <DemoBadge />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {demoDonors.map(donor => (
              <div key={donor.id} className="card card-hover p-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-100 text-primary-600 font-bold">
                    {donor.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-ink-900">{donor.name}</h3>
                      {donor.verified && <VerificationBadge verified size="xs" />}
                    </div>
                    <div className="mt-1 flex items-center gap-2 flex-wrap text-xs text-ink-500">
                      <span className="rounded bg-primary-50 px-1.5 py-0.5 font-bold text-primary-700">{donor.bloodGroup}</span>
                      <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {donor.city}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-3 text-xs">
                  {donor.available ? (
                    <span className="badge bg-success-100 text-success-700"><CheckCircle2 className="h-3 w-3" /> Available</span>
                  ) : (
                    <span className="badge bg-ink-100 text-ink-500">Currently Unavailable</span>
                  )}
                  {donor.emergencyNotifications && (
                    <span className="badge bg-orange-100 text-orange-700"><Bell className="h-3 w-3" /> Emergency Ready</span>
                  )}
                </div>
                <div className="mt-2 text-xs text-ink-500">
                  <Clock className="h-3 w-3 inline" /> Last donation: {donor.lastDonationDate} • {donor.totalDonations} total
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Registration form */}
        <div className="card p-6 max-w-2xl mx-auto">
          <h2 className="text-lg font-bold text-ink-900 mb-1">Register as a Voluntary Donor</h2>
          <p className="text-sm text-ink-500 mb-5">Complete the steps below to join the network</p>

          {/* Stepper */}
          <div className="flex items-center gap-1 mb-6 overflow-x-auto pb-1">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => setStep(i)}
                  className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${i === step ? 'bg-primary-600 text-white' : i < step ? 'bg-success-500 text-white' : 'bg-ink-100 text-ink-400'}`}
                >
                  {i < step ? '✓' : i + 1}
                </button>
                <span className={`text-xs font-medium hidden sm:inline ${i === step ? 'text-primary-700' : 'text-ink-400'}`}>{s}</span>
                {i < steps.length - 1 && <div className="w-4 h-px bg-ink-200" />}
              </div>
            ))}
          </div>

          {/* Step content */}
          <div className="space-y-4">
            {step === 0 && (
              <div className="animate-fade-in">
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Full Name</label>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Enter your name" className="input-field" />
                <button onClick={() => setStep(1)} disabled={!name} className="btn-primary w-full mt-4">Continue</button>
              </div>
            )}
            {step === 1 && (
              <div className="animate-fade-in">
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Blood Group</label>
                <div className="grid grid-cols-4 gap-2">
                  {BLOOD_GROUPS.map(bg => (
                    <button key={bg} onClick={() => setBloodGroup(bg)} className={`rounded-xl border-2 py-3 text-sm font-bold transition-all ${bloodGroup === bg ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-ink-200 text-ink-600'}`}>
                      {bg}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => setStep(0)} className="btn-secondary flex-1">Back</button>
                  <button onClick={() => setStep(2)} className="btn-primary flex-1">Continue</button>
                </div>
              </div>
            )}
            {step === 2 && (
              <div className="animate-fade-in">
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">City / Area</label>
                <input value={city} onChange={e => setCity(e.target.value)} placeholder="Enter your city" list="donor-cities" className="input-field" />
                <datalist id="donor-cities">{CITIES.map(c => <option key={c} value={c} />)}</datalist>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
                  <button onClick={() => setStep(3)} disabled={!city} className="btn-primary flex-1">Continue</button>
                </div>
              </div>
            )}
            {step === 3 && (
              <div className="animate-fade-in">
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Notification Preference</label>
                <label className="flex items-center gap-3 rounded-xl border border-ink-200 p-3 cursor-pointer">
                  <input type="checkbox" checked={notifications} onChange={e => setNotifications(e.target.checked)} className="rounded text-primary-600 h-4 w-4" />
                  <div>
                    <p className="text-sm font-semibold text-ink-800">Enable emergency notifications</p>
                    <p className="text-xs text-ink-500">Get notified when someone near you needs blood urgently</p>
                  </div>
                </label>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => setStep(2)} className="btn-secondary flex-1">Back</button>
                  <button onClick={() => setStep(4)} className="btn-primary flex-1">Continue</button>
                </div>
              </div>
            )}
            {step === 4 && (
              <div className="animate-fade-in space-y-3">
                <div className="rounded-xl bg-ink-50 p-4 space-y-2">
                  <h4 className="text-sm font-bold text-ink-800">Privacy & Consent</h4>
                  <ul className="text-xs text-ink-600 space-y-1">
                    <li className="flex items-start gap-2"><Shield className="h-3.5 w-3.5 text-success-600 mt-0.5 shrink-0" /> Your exact address is never shared publicly</li>
                    <li className="flex items-start gap-2"><Users className="h-3.5 w-3.5 text-success-600 mt-0.5 shrink-0" /> Only approximate area is shown to requesters</li>
                    <li className="flex items-start gap-2"><Droplet className="h-3.5 w-3.5 text-success-600 mt-0.5 shrink-0" /> You can pause notifications anytime</li>
                  </ul>
                </div>
                <div className="rounded-xl bg-warning-50 border border-warning-200 p-3 text-xs text-warning-800">
                  Medical eligibility and donation suitability are determined by qualified professionals. JeevanDrop does not make medical eligibility decisions.
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="rounded text-primary-600 h-4 w-4" />
                  I understand and provide consent
                </label>
                <div className="flex gap-2">
                  <button onClick={() => setStep(3)} className="btn-secondary flex-1">Back</button>
                  <button onClick={handleSubmit} disabled={!consent} className="btn-primary flex-1">Complete Registration</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
