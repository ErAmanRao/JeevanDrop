import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend,
} from 'recharts';
import {
  demandTrendData, bloodGroupDemandData, componentDemandData,
  emergencyTrendData, inventoryFreshnessData,
} from '@/data/demoData';

const COLORS = ['#dc2626', '#22c55e', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#64748b'];

export function DemandTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={demandTrendData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
        <YAxis stroke="#94a3b8" fontSize={12} />
        <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
        <Legend wrapperStyle={{ fontSize: '12px' }} />
        <Line type="monotone" dataKey="requests" stroke="#dc2626" strokeWidth={2} dot={{ r: 4 }} name="Requests" />
        <Line type="monotone" dataKey="fulfilled" stroke="#22c55e" strokeWidth={2} dot={{ r: 4 }} name="Fulfilled" />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function BloodGroupDemandChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie data={bloodGroupDemandData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={40}>
          {bloodGroupDemandData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill || COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
        <Legend wrapperStyle={{ fontSize: '11px' }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function ComponentDemandChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={componentDemandData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="component" stroke="#94a3b8" fontSize={11} />
        <YAxis stroke="#94a3b8" fontSize={12} />
        <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
        <Bar dataKey="units" fill="#dc2626" radius={[6, 6, 0, 0]} name="Units" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function EmergencyTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <AreaChart data={emergencyTrendData}>
        <defs>
          <linearGradient id="colorEmerg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorResp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
        <YAxis stroke="#94a3b8" fontSize={12} />
        <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
        <Legend wrapperStyle={{ fontSize: '12px' }} />
        <Area type="monotone" dataKey="emergencies" stroke="#dc2626" fill="url(#colorEmerg)" strokeWidth={2} name="Emergencies" />
        <Area type="monotone" dataKey="responses" stroke="#22c55e" fill="url(#colorResp)" strokeWidth={2} name="Responses" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function InventoryFreshnessChart() {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={inventoryFreshnessData} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis type="number" stroke="#94a3b8" fontSize={12} />
        <YAxis type="category" dataKey="label" stroke="#94a3b8" fontSize={12} width={80} />
        <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
        <Bar dataKey="value" fill="#3b82f6" radius={[0, 6, 6, 0]} name="Sources" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function RegionalShortageChart({ data }: { data: { city: string; totalUnits: number; critical: number; stable: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="city" stroke="#94a3b8" fontSize={12} />
        <YAxis stroke="#94a3b8" fontSize={12} />
        <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '12px' }} />
        <Legend wrapperStyle={{ fontSize: '12px' }} />
        <Bar dataKey="totalUnits" fill="#dc2626" radius={[6, 6, 0, 0]} name="Total Units" />
        <Bar dataKey="stable" fill="#22c55e" radius={[6, 6, 0, 0]} name="Stable Groups" />
        <Bar dataKey="critical" fill="#f59e0b" radius={[6, 6, 0, 0]} name="Critical Groups" />
      </BarChart>
    </ResponsiveContainer>
  );
}
