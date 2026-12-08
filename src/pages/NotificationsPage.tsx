import { useApp } from '@/context/AppContext';
import { Siren, Activity, Building2, Bell, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { DemoBadge } from '@/components/ui/Badges';

const typeConfig = {
  emergency: { icon: Siren, color: 'bg-primary-50 text-primary-700 border-primary-200' },
  availability: { icon: Activity, color: 'bg-success-50 text-success-700 border-success-200' },
  hospital_request: { icon: Building2, color: 'bg-blue-50 text-blue-700 border-blue-200' },
  reservation: { icon: Bell, color: 'bg-warning-50 text-warning-700 border-warning-200' },
  shortage: { icon: AlertTriangle, color: 'bg-orange-50 text-orange-700 border-orange-200' },
};

export default function NotificationsPage() {
  const { notifications, markAllRead, markRead, unreadCount } = useApp();

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-white border-b border-ink-200">
        <div className="container-max py-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">Notification Center</h1>
              <p className="text-sm text-ink-500 mt-1">{unreadCount} unread notifications</p>
            </div>
            <div className="flex items-center gap-2">
              <DemoBadge />
              {unreadCount > 0 && (
                <button onClick={markAllRead} className="btn-secondary text-xs">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Mark all read
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="container-max py-6">
        <div className="max-w-2xl mx-auto space-y-3">
          {/* Notification type legend */}
          <div className="flex flex-wrap gap-2 text-xs">
            {(Object.keys(typeConfig) as Array<keyof typeof typeConfig>).map(type => {
              const cfg = typeConfig[type];
              const Icon = cfg.icon;
              return (
                <span key={type} className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-medium ${cfg.color}`}>
                  <Icon className="h-3 w-3" />
                  {type.replace(/_/g, ' ')}
                </span>
              );
            })}
          </div>

          {notifications.length === 0 ? (
            <div className="card p-12 text-center">
              <Bell className="h-10 w-10 text-ink-300 mx-auto" />
              <p className="text-sm text-ink-500 mt-3">No notifications yet</p>
            </div>
          ) : (
            notifications.map(n => {
              const cfg = typeConfig[n.type];
              const Icon = cfg.icon;
              return (
                <button
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  className={`card w-full p-4 text-left transition-all ${n.read ? 'opacity-70' : 'border-primary-200 ring-1 ring-primary-100'}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${cfg.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-ink-900">{n.title}</h3>
                        {!n.read && <span className="h-2 w-2 rounded-full bg-primary-500 shrink-0" />}
                      </div>
                      <p className="text-xs text-ink-600 mt-0.5">{n.message}</p>
                      <p className="text-xs text-ink-400 mt-1">{n.timestamp}</p>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
