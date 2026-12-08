import type { BloodGroup, Component } from '@/types';
import { COMPONENTS } from '@/data/demoData';

interface InventoryRow {
  bloodGroup: BloodGroup;
  components: Partial<Record<Component, number>>;
  lastUpdated: string;
}

interface BloodInventoryTableProps {
  data?: InventoryRow[];
  showActions?: boolean;
  onUpdate?: (bg: BloodGroup, comp: Component, units: number) => void;
  compact?: boolean;
}

export default function BloodInventoryTable({ data, showActions = false, compact = false }: BloodInventoryTableProps) {
  const defaultData: InventoryRow[] = [
    { bloodGroup: 'A+', components: { 'Whole Blood': 8, 'RBC': 6, 'Platelets': 3, 'Plasma': 5 }, lastUpdated: '6 min ago' },
    { bloodGroup: 'A-', components: { 'Whole Blood': 2, 'RBC': 1, 'Platelets': 0, 'Plasma': 2 }, lastUpdated: '6 min ago' },
    { bloodGroup: 'B+', components: { 'Whole Blood': 10, 'RBC': 6, 'Platelets': 4, 'Plasma': 7 }, lastUpdated: '6 min ago' },
    { bloodGroup: 'B-', components: { 'Whole Blood': 1, 'RBC': 1, 'Platelets': 0, 'Plasma': 0 }, lastUpdated: '6 min ago' },
    { bloodGroup: 'O+', components: { 'Whole Blood': 14, 'RBC': 12, 'Platelets': 5, 'Plasma': 8 }, lastUpdated: '6 min ago' },
    { bloodGroup: 'O-', components: { 'Whole Blood': 0, 'RBC': 0, 'Platelets': 0, 'Plasma': 0 }, lastUpdated: '6 min ago' },
    { bloodGroup: 'AB+', components: { 'Whole Blood': 4, 'RBC': 2, 'Platelets': 1, 'Plasma': 3 }, lastUpdated: '6 min ago' },
    { bloodGroup: 'AB-', components: { 'Whole Blood': 1, 'RBC': 0, 'Platelets': 0, 'Plasma': 1 }, lastUpdated: '6 min ago' },
  ];

  const rows = data || defaultData;
  const comps: Component[] = compact ? ['Whole Blood', 'RBC', 'Platelets', 'Plasma'] : COMPONENTS;

  const getStatus = (units: number) => {
    if (units === 0) return { label: 'Critical', className: 'text-primary-700 bg-primary-50', dot: 'bg-primary-500' };
    if (units <= 2) return { label: 'Limited', className: 'text-warning-700 bg-warning-50', dot: 'bg-warning-500' };
    return { label: 'Available', className: 'text-success-700 bg-success-50', dot: 'bg-success-500' };
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-ink-200">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-ink-200 bg-ink-50">
            <th className="px-4 py-3 text-left font-semibold text-ink-600 text-xs uppercase tracking-wider">Blood Group</th>
            {comps.map(c => (
              <th key={c} className="px-3 py-3 text-center font-semibold text-ink-600 text-xs uppercase tracking-wider">{c === 'Whole Blood' ? 'Whole' : c === 'Cryoprecipitate' ? 'Cryo' : c}</th>
            ))}
            {!compact && <th className="px-4 py-3 text-left font-semibold text-ink-600 text-xs uppercase tracking-wider">Status</th>}
            {!compact && <th className="px-4 py-3 text-left font-semibold text-ink-600 text-xs uppercase tracking-wider">Last Updated</th>}
            {showActions && <th className="px-4 py-3 text-right font-semibold text-ink-600 text-xs uppercase tracking-wider">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-100">
          {rows.map(row => {
            const totalUnits = Object.values(row.components).reduce((a, b) => a + (b || 0), 0);
            const status = getStatus(totalUnits);
            return (
              <tr key={row.bloodGroup} className="hover:bg-ink-50/50 transition-colors">
                <td className="px-4 py-3 font-bold text-primary-700">{row.bloodGroup}</td>
                {comps.map(c => {
                  const units = row.components[c] || 0;
                  return (
                    <td key={c} className="px-3 py-3 text-center">
                      <span className={`inline-flex items-center justify-center min-w-[2rem] rounded-lg px-2 py-0.5 text-xs font-bold ${
                        units === 0 ? 'bg-ink-100 text-ink-400' : units <= 2 ? 'bg-warning-50 text-warning-700' : 'bg-success-50 text-success-700'
                      }`}>
                        {units}
                      </span>
                    </td>
                  );
                })}
                {!compact && (
                  <td className="px-4 py-3">
                    <span className={`badge text-xs ${status.className}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} />
                      {status.label}
                    </span>
                  </td>
                )}
                {!compact && <td className="px-4 py-3 text-xs text-ink-500">{row.lastUpdated}</td>}
                {showActions && (
                  <td className="px-4 py-3 text-right">
                    <button className="text-xs font-medium text-primary-600 hover:text-primary-700">Update</button>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
