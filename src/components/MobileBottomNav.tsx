import { Link, useLocation } from 'react-router-dom';
import { Home, Search, FileText, Droplet, User } from 'lucide-react';

const items = [
  { label: 'Home', path: '/', icon: Home },
  { label: 'Find Blood', path: '/find-blood', icon: Search },
  { label: 'Requests', path: '/request/JD-2026-10482', icon: FileText },
  { label: 'Donors', path: '/donors', icon: Droplet },
  { label: 'Profile', path: '/login', icon: User },
];

export default function MobileBottomNav() {
  const location = useLocation();
  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-ink-200 bg-white/95 backdrop-blur-md">
      <div className="flex items-center justify-around px-2 py-1.5">
        {items.map(item => {
          const active = isActive(item.path);
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[10px] font-medium transition-colors ${
                active ? 'text-primary-700' : 'text-ink-500'
              }`}
            >
              <Icon className={`h-5 w-5 ${active ? 'text-primary-600' : ''}`} />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
