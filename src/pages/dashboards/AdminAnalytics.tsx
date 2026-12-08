import { LayoutDashboard, Building2, Hospital, Heart, FileText, AlertTriangle, BarChart3, ShieldCheck, Settings, TrendingUp, Droplet, Activity, Clock } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { StatCard, PageHeader } from '@/components/ui/StatCard';
import { DemandTrendChart, BloodGroupDemandChart, ComponentDemandChart, EmergencyTrendChart, InventoryFreshnessChart, RegionalShortageChart } from '@/components/ui/Charts';
import { regionalData } from '@/data/demoData';

export default function AdminAnalytics() {
  const sidebarItems = [
    { label: 'Overview', path: '/admin/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: 'Organizations', path: '/admin/organizations', icon: <Building2 className="h-4 w-4" /> },
    { label: 'Hospitals', path: '/admin/organizations', icon: <Hospital className="h-4 w-4" /> },
    { label: 'Blood Banks', path: '/admin/organizations', icon: <Building2 className="h-4 w-4" /> },
    { label: 'Donors', path: '#', icon: <Heart className="h-4 w-4" /> },
    { label: 'Requests', path: '#', icon: <FileText className="h-4 w-4" /> },
    { label: 'Alerts', path: '#', icon: <AlertTriangle className="h-4 w-4" /> },
    { label: 'Analytics', path: '/admin/analytics', icon: <BarChart3 className="h-4 w-4" /> },
    { label: 'Verification', path: '/admin/verification', icon: <ShieldCheck className="h-4 w-4" />, badge: 2 },
    { label: 'Settings', path: '#', icon: <Settings className="h-4 w-4" /> },
  ];

  return (
    <DashboardLayout role="admin" sidebarItems={sidebarItems} topBarTitle="JeevanDrop Intelligence">
      <PageHeader title="JeevanDrop Intelligence" desc="Platform-wide analytics and insights" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard icon={<TrendingUp className="h-5 w-5" />} label="Total Requests" value={337} color="primary" trend={{ value: '+12%', up: true }} />
        <StatCard icon={<Activity className="h-5 w-5" />} label="Fulfilled" value={288} color="success" trend={{ value: '+8%', up: true }} />
        <StatCard icon={<Droplet className="h-5 w-5" />} label="Total Units Tracked" value={277} color="blue" />
        <StatCard icon={<Clock className="h-5 w-5" />} label="Avg Response Time" value="4.2m" color="warning" trend={{ value: '-15%', up: true }} />
      </div>

      {/* Smart shortage detection */}
      <div className="card p-5 mb-6">
        <h2 className="font-bold text-ink-900 mb-1">Smart Shortage Detection</h2>
        <p className="text-xs text-ink-500 mb-4">Prototype analytics using simulated data</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { bg: 'O-', current: 1, demand: 'High', status: 'Critical stock', color: 'primary' },
            { bg: 'A-', current: 2, demand: 'Medium', status: 'Limited stock', color: 'warning' },
            { bg: 'O+', current: 14, demand: 'Medium', status: 'Stable', color: 'success' },
          ].map(item => (
            <div key={item.bg} className="rounded-xl border border-ink-200 p-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-primary-700">{item.bg}</span>
                <span className={`badge text-xs ${item.color === 'primary' ? 'bg-primary-100 text-primary-700' : item.color === 'warning' ? 'bg-warning-100 text-warning-700' : 'bg-success-100 text-success-700'}`}>{item.status}</span>
              </div>
              <div className="mt-3 space-y-1 text-xs">
                <div className="flex justify-between"><span className="text-ink-500">Current units</span><span className="font-bold text-ink-800">{item.current}</span></div>
                <div className="flex justify-between"><span className="text-ink-500">Recent demand</span><span className="font-bold text-ink-800">{item.demand}</span></div>
              </div>
              <p className="mt-2 text-xs text-ink-400">Historical demand patterns could be used in a production system to support inventory planning.</p>
            </div>
          ))}
        </div>
      </div>

      {/* Charts grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h3 className="font-bold text-ink-900 text-sm mb-3">Demand Trends</h3>
          <DemandTrendChart />
        </div>
        <div className="card p-5">
          <h3 className="font-bold text-ink-900 text-sm mb-3">Blood Group Demand</h3>
          <BloodGroupDemandChart />
        </div>
        <div className="card p-5">
          <h3 className="font-bold text-ink-900 text-sm mb-3">Component Demand</h3>
          <ComponentDemandChart />
        </div>
        <div className="card p-5">
          <h3 className="font-bold text-ink-900 text-sm mb-3">Emergency Request Trends</h3>
          <EmergencyTrendChart />
        </div>
        <div className="card p-5">
          <h3 className="font-bold text-ink-900 text-sm mb-3">Inventory Freshness</h3>
          <InventoryFreshnessChart />
        </div>
        <div className="card p-5">
          <h3 className="font-bold text-ink-900 text-sm mb-3">Regional Overview</h3>
          <RegionalShortageChart data={regionalData} />
        </div>
      </div>

      {/* Regional shortage visualization */}
      <div className="card p-5 mt-6">
        <h3 className="font-bold text-ink-900 text-sm mb-3">Regional Shortage Heat-style Map</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {regionalData.map(r => {
            const maxUnits = Math.max(...regionalData.map(d => d.totalUnits));
            const intensity = r.totalUnits / maxUnits;
            return (
              <div key={r.city} className="rounded-xl border border-ink-200 p-3 text-center" style={{ backgroundColor: `rgba(220, 38, 38, ${(1 - intensity) * 0.15})` }}>
                <p className="font-bold text-ink-900 text-sm">{r.city}</p>
                <p className="text-2xl font-extrabold text-primary-700">{r.totalUnits}</p>
                <p className="text-xs text-ink-500">units</p>
                {r.critical > 0 && <span className="badge text-[10px] bg-primary-100 text-primary-700 mt-1">{r.critical} critical</span>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-ink-50 border border-ink-200 p-4">
        <p className="text-xs text-ink-500">Prototype analytics using simulated data. No actual prediction accuracy is claimed.</p>
      </div>
    </DashboardLayout>
  );
}
