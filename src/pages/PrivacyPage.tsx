import { Shield, Lock, Eye, FileCheck, Users, Bell, ClipboardCheck, KeyRound } from 'lucide-react';

const principles = [
  { icon: Eye, title: 'Minimal Data Collection', desc: 'Only necessary information is collected. Patient medical data is not stored or shared beyond what is needed for coordination.' },
  { icon: Lock, title: 'Role-Based Access', desc: 'Different user roles (patient, hospital, blood bank, donor, admin) have different access levels and permissions.' },
  { icon: FileCheck, title: 'Organization Verification', desc: 'Organizations submit registration documents and are verified by administrators before joining the network.' },
  { icon: Users, title: 'No Public Exposure of Sensitive Data', desc: 'Patient personal and medical data is not publicly exposed. Donor exact addresses are never shared.' },
  { icon: Shield, title: 'Donor Privacy', desc: 'Only approximate area is shown to requesters. Donors can pause notifications and control their visibility at any time.' },
  { icon: ClipboardCheck, title: 'Audit Trail Concept', desc: 'In a production system, all actions would be logged in an audit trail for accountability and compliance.' },
  { icon: KeyRound, title: 'Secure Authentication Placeholder', desc: 'The prototype demonstrates role selection. Production would use secure authentication with session management.' },
  { icon: Bell, title: 'Consent Management', desc: 'Donors provide explicit consent for notifications. Consent can be withdrawn at any time.' },
];

export default function PrivacyPage() {
  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-white border-b border-ink-200">
        <div className="container-max py-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">Privacy & Safety</h1>
          <p className="text-sm text-ink-500 mt-1">How JeevanDrop protects your data and privacy</p>
        </div>
      </div>

      <div className="container-max py-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {principles.map((p, i) => (
            <div key={i} className="card p-5">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 shrink-0">
                  <p.icon className="h-5 w-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-bold text-ink-900 text-sm">{p.title}</h3>
                  <p className="text-xs text-ink-600 mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-warning-50 border border-warning-200 p-4">
          <p className="text-xs text-warning-800 leading-relaxed">
            <strong>Important:</strong> JeevanDrop is a coordination platform prototype, not a substitute for professional medical advice or authorized blood-bank procedures. All data shown is simulated for demonstration purposes.
          </p>
        </div>
      </div>
    </div>
  );
}
