import { useNavigate } from 'react-router-dom';
import { Building2, Hospital, Heart, User, Shield, ArrowRight } from 'lucide-react';
import Logo from '@/components/Logo';
import { useApp } from '@/context/AppContext';
import { getDashboardPath } from '@/components/Navbar';
import type { UserRole } from '@/types';

const roles: { role: UserRole; label: string; desc: string; icon: typeof Building2; color: string }[] = [
  { role: 'patient', label: 'Patient / Attendant', desc: 'Find blood and track requests', icon: User, color: 'primary' },
  { role: 'hospital', label: 'Hospital', desc: 'Manage requests and inventory', icon: Hospital, color: 'blue' },
  { role: 'blood_bank', label: 'Blood Bank', desc: 'Manage inventory and reservations', icon: Building2, color: 'primary' },
  { role: 'donor', label: 'Donor', desc: 'Join the voluntary donor network', icon: Heart, color: 'primary' },
  { role: 'admin', label: 'Admin', desc: 'Oversee the entire platform', icon: Shield, color: 'blue' },
];

export default function LoginPage() {
  const navigate = useNavigate();
  const { setRole, showToast } = useApp();

  const handleLogin = (role: UserRole) => {
    setRole(role);
    showToast({ type: 'success', title: 'Signed in', message: `Continuing as ${role.replace('_', ' ')} (demo)` });
    navigate(getDashboardPath(role));
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary-50/30 via-white to-ink-50">
      <div className="flex-1 flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center mb-4">
              <Logo size="xl" showText={false} />
            </div>
            <h1 className="text-2xl font-extrabold text-ink-900">Welcome to JeevanDrop</h1>
            <p className="text-sm text-ink-500 mt-1">Select your role to continue</p>
          </div>

          <div className="card p-5 shadow-medical-lg">
            <p className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-3">Demo Login</p>
            <div className="space-y-2">
              {roles.map(({ role, label, desc, icon: Icon, color }) => (
                <button
                  key={role}
                  onClick={() => handleLogin(role)}
                  className="flex w-full items-center gap-3 rounded-xl border border-ink-200 p-3 text-left transition-all hover:border-primary-300 hover:bg-primary-50 hover:shadow-sm group"
                >
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${color === 'primary' ? 'bg-primary-50 text-primary-600' : 'bg-blue-50 text-blue-600'}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-ink-900">{label}</p>
                    <p className="text-xs text-ink-500">{desc}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-ink-300 group-hover:text-primary-600 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-center">
            <p className="text-xs text-ink-400">Don't have an account?</p>
            <button onClick={() => navigate('/register')} className="text-sm font-semibold text-primary-600 hover:text-primary-700 mt-1">
              Register your organization
            </button>
          </div>

          <div className="mt-6 rounded-xl bg-ink-50 border border-ink-200 p-3 text-center">
            <p className="text-xs text-ink-500">
              This is a prototype. No real authentication is performed.
              All demo accounts navigate to their respective dashboards.
            </p>
          </div>

          <div className="mt-4 text-center">
            <button onClick={() => navigate('/')} className="text-sm text-ink-500 hover:text-ink-700">
              ← Back to home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
