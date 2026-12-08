import { useState } from 'react';
import { LayoutDashboard, FileText, Droplet, Network, Bell, BarChart3, Settings, Save } from 'lucide-react';
import DashboardLayout from '@/components/DashboardLayout';
import { PageHeader } from '@/components/ui/StatCard';
import { useApp } from '@/context/AppContext';
import { BLOOD_GROUPS, COMPONENTS } from '@/data/demoData';
import type { BloodGroup, Component } from '@/types';

export default function HospitalRequests() {
  const { showToast } = useApp();
  const [form, setForm] = useState({
    patientRefId: '', bloodGroup: 'B+' as BloodGroup, component: 'RBC' as Component,
    units: 2, requiredBy: 'today', department: '', notes: '',
  });

  const sidebarItems = [
    { label: 'Dashboard', path: '/hospital/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: 'Blood Requests', path: '/hospital/requests', icon: <FileText className="h-4 w-4" />, badge: 3 },
    { label: 'Inventory', path: '/hospital/inventory', icon: <Droplet className="h-4 w-4" /> },
    { label: 'Hospital Network', path: '/hospital/network', icon: <Network className="h-4 w-4" /> },
    { label: 'Notifications', path: '/notifications', icon: <Bell className="h-4 w-4" /> },
    { label: 'Analytics', path: '/admin/analytics', icon: <BarChart3 className="h-4 w-4" /> },
    { label: 'Settings', path: '#', icon: <Settings className="h-4 w-4" /> },
  ];

  const handleCreate = () => {
    showToast({ type: 'success', title: 'Request created', message: `Request JD-2026-${Math.floor(10000 + Math.random() * 9999)} created (demo).` });
  };

  return (
    <DashboardLayout role="hospital" sidebarItems={sidebarItems} topBarTitle="CityCare Hospital" verifiedBadge>
      <PageHeader title="Create Blood Request" desc="Enter patient blood requirement details" />

      <div className="max-w-2xl card p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Patient Reference ID</label>
            <input value={form.patientRefId} onChange={e => setForm({ ...form, patientRefId: e.target.value })} placeholder="PAT-XXXXX" className="input-field" />
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Blood Group</label>
            <select value={form.bloodGroup} onChange={e => setForm({ ...form, bloodGroup: e.target.value as BloodGroup })} className="select-field">
              {BLOOD_GROUPS.map(bg => <option key={bg} value={bg}>{bg}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Component</label>
            <select value={form.component} onChange={e => setForm({ ...form, component: e.target.value as Component })} className="select-field">
              {COMPONENTS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Units</label>
            <select value={form.units} onChange={e => setForm({ ...form, units: Number(e.target.value) })} className="select-field">
              {[1, 2, 3, 4].map(n => <option key={n} value={n}>{n}{n === 4 ? '+' : ''}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Required By</label>
            <select value={form.requiredBy} onChange={e => setForm({ ...form, requiredBy: e.target.value })} className="select-field">
              <option value="asap">ASAP</option>
              <option value="within_3h">Within 3 hours</option>
              <option value="today">Today</option>
              <option value="tomorrow">Tomorrow</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Urgency</label>
            <select className="select-field">
              <option value="urgent">Urgent</option>
              <option value="critical">Critical</option>
              <option value="normal">Normal</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Hospital Department</label>
            <input value={form.department} onChange={e => setForm({ ...form, department: e.target.value })} placeholder="e.g. ICU, Oncology" className="input-field" />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Notes</label>
            <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={3} placeholder="Additional notes (optional)" className="input-field resize-none" />
          </div>
        </div>
        <div className="mt-4 rounded-lg bg-ink-50 p-3 text-xs text-ink-500">
          Only necessary information is collected. Do not enter sensitive personal or medical data in this prototype.
        </div>
        <div className="mt-4 flex gap-2">
          <button onClick={handleCreate} className="btn-primary flex-1">Create Request</button>
          <button onClick={() => showToast({ type: 'info', title: 'Draft saved', message: 'Request saved as draft (demo).' })} className="btn-secondary">
            <Save className="h-4 w-4" /> Save Draft
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
