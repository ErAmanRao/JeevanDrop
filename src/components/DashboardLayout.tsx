import { type ReactNode, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, Bell } from 'lucide-react';
import Logo from '@/components/Logo';
import { useApp } from '@/context/AppContext';
import type { UserRole } from '@/types';

interface DashboardLayoutProps {
  role: UserRole;
  sidebarItems: { label: string; path: string; icon: ReactNode; badge?: number }[];
  topBarTitle: string;
  children: ReactNode;
  verifiedBadge?: boolean;
}

export default function DashboardLayout({ role, sidebarItems, topBarTitle, children, verifiedBadge }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { setRole, unreadCount } = useApp();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    setRole(null);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-ink-50 flex">
      {/* Sidebar - Desktop */}
      <aside className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 border-r border-ink-200 bg-white transition-transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex h-16 items-center justify-between border-b border-ink-200 px-4">
          <Logo size="sm" />
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-ink-400"><X className="h-5 w-5" /></button>
        </div>
        <nav className="flex flex-col gap-0.5 p-3 overflow-y-auto h-[calc(100vh-4rem)]">
          <div className="px-3 py-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-ink-400">{role.replace('_', ' ')} Panel</span>
          </div>
          {sidebarItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive(item.path) ? 'bg-primary-50 text-primary-700' : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
              }`}
            >
              {item.icon}
              <span className="flex-1">{item.label}</span>
              {item.badge ? (
                <span className="rounded-full bg-primary-600 px-1.5 py-0.5 text-[10px] font-bold text-white">{item.badge}</span>
              ) : null}
            </Link>
          ))}
          <div className="mt-auto pt-3 border-t border-ink-200">
            <button onClick={handleLogout} className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-600 hover:bg-primary-50 hover:text-primary-700 transition-colors w-full">
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </nav>
      </aside>

      {sidebarOpen && <div className="fixed inset-0 z-30 bg-ink-900/40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-ink-200 bg-white/90 backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-ink-600"><Menu className="h-5 w-5" /></button>
            <h1 className="text-sm sm:text-base font-bold text-ink-900">{topBarTitle}</h1>
            {verifiedBadge && (
              <span className="badge bg-success-100 text-success-700 text-xs">
                <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Verified
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => navigate('/notifications')} className="relative rounded-lg p-2 text-ink-600 hover:bg-ink-100 transition-colors">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-primary-600 text-[10px] font-bold text-white flex items-center justify-center">{unreadCount}</span>}
            </button>
            <div className="flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-3 py-1.5">
              <div className="h-7 w-7 rounded-full bg-primary-100 flex items-center justify-center text-xs font-bold text-primary-700">
                {role.charAt(0).toUpperCase()}
              </div>
              <span className="hidden sm:inline text-sm font-medium text-ink-700 capitalize">{role.replace('_', ' ')}</span>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}
