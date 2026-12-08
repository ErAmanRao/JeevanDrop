import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Hospital, Upload, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';

interface RegisterPageProps {
  orgType?: 'blood_bank' | 'hospital';
}

export default function RegisterPage({ orgType: initialType }: RegisterPageProps) {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [orgType, setOrgType] = useState<'blood_bank' | 'hospital'>(initialType || 'blood_bank');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '', regInfo: '', address: '', city: '', contact: '', representative: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    showToast({ type: 'success', title: 'Application submitted', message: 'Verification pending. Our team will review your application (demo).' });
  };

  if (submitted) {
    return (
      <div className="bg-ink-50 min-h-screen pb-20 flex items-center">
        <div className="container-max py-10">
          <div className="max-w-lg mx-auto card p-8 text-center">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-success-100 mb-4">
              <CheckCircle2 className="h-8 w-8 text-success-600" />
            </div>
            <h1 className="text-2xl font-extrabold text-ink-900">Verification Pending</h1>
            <p className="mt-2 text-sm text-ink-600">Thank you for applying to join the JeevanDrop network. Our team will review your application and verify your organization.</p>
            <div className="mt-4 rounded-xl bg-ink-50 p-4 text-left text-sm space-y-2">
              <div className="flex justify-between"><span className="text-ink-500">Organization</span><span className="font-semibold text-ink-800">{form.name || 'Your Organization'}</span></div>
              <div className="flex justify-between"><span className="text-ink-500">Type</span><span className="font-semibold text-ink-800">{orgType === 'blood_bank' ? 'Blood Bank' : 'Hospital'}</span></div>
              <div className="flex justify-between"><span className="text-ink-500">Status</span><span className="badge bg-warning-100 text-warning-700">Pending</span></div>
            </div>
            <div className="mt-6 flex gap-2 justify-center">
              <button onClick={() => navigate('/')} className="btn-secondary">Back to Home</button>
              <button onClick={() => navigate('/login')} className="btn-primary">Go to Login</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-white border-b border-ink-200">
        <div className="container-max py-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">Join the JeevanDrop Network</h1>
          <p className="text-sm text-ink-500 mt-1">Register your hospital or blood bank</p>
        </div>
      </div>

      <div className="container-max py-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Type selection */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setOrgType('blood_bank')}
              className={`rounded-xl border-2 p-4 text-center transition-all ${orgType === 'blood_bank' ? 'border-primary-500 bg-primary-50' : 'border-ink-200'}`}
            >
              <Building2 className={`h-6 w-6 mx-auto ${orgType === 'blood_bank' ? 'text-primary-600' : 'text-ink-400'}`} />
              <span className="text-sm font-bold text-ink-800 block mt-2">Blood Bank</span>
            </button>
            <button
              onClick={() => setOrgType('hospital')}
              className={`rounded-xl border-2 p-4 text-center transition-all ${orgType === 'hospital' ? 'border-primary-500 bg-primary-50' : 'border-ink-200'}`}
            >
              <Hospital className={`h-6 w-6 mx-auto ${orgType === 'hospital' ? 'text-primary-600' : 'text-ink-400'}`} />
              <span className="text-sm font-bold text-ink-800 block mt-2">Hospital</span>
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="card p-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Organization Name</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required placeholder="e.g. Sunrise Blood Bank" className="input-field" />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Registration Information</label>
              <input value={form.regInfo} onChange={e => setForm({ ...form, regInfo: e.target.value })} required placeholder="License / Registration number" className="input-field" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Address</label>
                <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} required placeholder="Street address" className="input-field" />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">City</label>
                <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} required placeholder="City" className="input-field" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Contact Number</label>
                <input value={form.contact} onChange={e => setForm({ ...form, contact: e.target.value })} required placeholder="+91 ..." className="input-field" />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Authorized Representative</label>
                <input value={form.representative} onChange={e => setForm({ ...form, representative: e.target.value })} required placeholder="Name of authorized person" className="input-field" />
              </div>
            </div>

            {/* Document upload UI */}
            <div>
              <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Upload Documents</label>
              <div className="rounded-xl border-2 border-dashed border-ink-200 p-6 text-center">
                <Upload className="h-8 w-8 text-ink-300 mx-auto" />
                <p className="text-sm text-ink-500 mt-2">Drag and drop or click to upload</p>
                <p className="text-xs text-ink-400 mt-1">License, NABL certificate, etc. (demo — no actual upload)</p>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {['License.pdf', 'NABL Certificate.pdf'].map(doc => (
                  <span key={doc} className="inline-flex items-center gap-1.5 rounded-lg bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-600">
                    <FileText className="h-3 w-3" /> {doc}
                  </span>
                ))}
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">
              Submit Application <ArrowRight className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
