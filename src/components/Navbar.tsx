import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Siren, Bell } from 'lucide-react';
import Logo from '@/components/Logo';
import { useApp } from '@/context/AppContext';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Find Blood', path: '/find-blood' },
  { label: 'How It Works', path: '/how-it-works' },
  { label: 'Blood Banks', path: '/blood-banks' },
  { label: 'Donors', path: '/donors' },
  { label: 'For Hospitals', path: '/hospitals' },
  { label: 'For Blood Banks', path: '/blood-banks/register' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { userRole, unreadCount } = useApp();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className={`sticky top-0 z-40 border-b border-ink-200/60 bg-white/90 backdrop-blur-md transition-all duration-300 ${scrolled ? 'navbar-scrolled' : ''}`}>
      <nav className="container-max flex h-16 items-center justify-between gap-4">
        <Logo size="md" />

        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-underline rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive(link.path) ? 'text-primary-700 bg-primary-50 nav-active' : 'text-ink-600 hover:text-primary-700 hover:bg-ink-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/emergency')}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:bg-primary-700 active:scale-95"
          >
            <Siren className="h-4 w-4" />
            Emergency Search
          </button>
          <button
            onClick={() => navigate(userRole ? getDashboardPath(userRole) : '/login')}
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-ink-200 px-4 py-2 text-sm font-semibold text-ink-700 transition-all hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700"
          >
            {userRole ? 'Dashboard' : 'Sign In'}
          </button>
          <button
            onClick={() => navigate('/notifications')}
            className="relative rounded-lg p-2 text-ink-600 hover:bg-ink-100 transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-primary-600 text-[10px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden rounded-lg p-2 text-ink-600 hover:bg-ink-100 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-ink-200 bg-white animate-fade-in">
          <div className="container-max py-4 flex flex-col gap-1">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive(link.path) ? 'text-primary-700 bg-primary-50' : 'text-ink-700 hover:bg-ink-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => { setMobileOpen(false); navigate('/emergency'); }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-2.5 text-sm font-bold text-white"
              >
                <Siren className="h-4 w-4" />
                Emergency
              </button>
              <button
                onClick={() => { setMobileOpen(false); navigate(userRole ? getDashboardPath(userRole) : '/login'); }}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-ink-200 px-4 py-2.5 text-sm font-semibold text-ink-700"
              >
                {userRole ? 'Dashboard' : 'Sign In'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function getDashboardPath(role: string): string {
  switch (role) {
    case 'patient': return '/patient/dashboard';
    case 'hospital': return '/hospital/dashboard';
    case 'blood_bank': return '/blood-bank/dashboard';
    case 'donor': return '/donor/dashboard';
    case 'admin': return '/admin/dashboard';
    default: return '/login';
  }
}
