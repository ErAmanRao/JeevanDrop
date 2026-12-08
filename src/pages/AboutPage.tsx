import { Link } from 'react-router-dom';
import { Target, Lightbulb, Network, Users, Rocket, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-max py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold">Technology That Helps People Find Help Faster.</h1>
          <p className="mt-3 text-primary-100 max-w-2xl">JeevanDrop aims to connect fragmented blood availability information into one easier discovery and coordination experience.</p>
        </div>
      </div>

      <div className="container-max py-10 space-y-8">
        {/* Problem */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50"><Target className="h-5 w-5 text-primary-600" /></div>
            <h2 className="text-xl font-bold text-ink-900">The Problem</h2>
          </div>
          <p className="text-sm text-ink-600 leading-relaxed">
            When a patient needs blood urgently, families and hospital staff often call multiple blood banks and hospitals one by one — a slow, stressful, and disconnected process. Availability information is scattered, updates are delayed, and precious time is lost in phone calls rather than action.
          </p>
        </div>

        {/* Solution */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success-50"><Lightbulb className="h-5 w-5 text-success-600" /></div>
            <h2 className="text-xl font-bold text-ink-900">The Solution</h2>
          </div>
          <p className="text-sm text-ink-600 leading-relaxed">
            JeevanDrop brings blood availability information into one platform. Instead of calling each source individually, a single request searches all connected verified sources — blood banks, hospitals, and the donor network — and displays matches ranked by availability, distance, and freshness.
          </p>
        </div>

        {/* How it works summary */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50"><Network className="h-5 w-5 text-blue-600" /></div>
            <h2 className="text-xl font-bold text-ink-900">How It Works</h2>
          </div>
          <ol className="space-y-2 text-sm text-ink-600">
            <li>1. Enter the blood group, component, units, and location needed.</li>
            <li>2. JeevanDrop searches all connected verified sources simultaneously.</li>
            <li>3. Matching sources are displayed with availability and distance information.</li>
            <li>4. The requester and organization coordinate through the platform.</li>
            <li>5. Actual blood collection and issue follow authorized medical procedures.</li>
          </ol>
        </div>

        {/* Who can use it */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50"><Users className="h-5 w-5 text-primary-600" /></div>
            <h2 className="text-xl font-bold text-ink-900">Who Can Use It</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-2">
            {['Patients & Attendants', 'Hospitals', 'Blood Banks', 'Voluntary Donors'].map(u => (
              <div key={u} className="rounded-lg border border-ink-200 p-3 text-center text-sm font-medium text-ink-700">{u}</div>
            ))}
          </div>
        </div>

        {/* Future vision */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-warning-50"><Rocket className="h-5 w-5 text-warning-600" /></div>
            <h2 className="text-xl font-bold text-ink-900">Future Vision</h2>
          </div>
          <p className="text-sm text-ink-600 leading-relaxed">
            In a production system, JeevanDrop would integrate directly with blood bank management systems for real-time inventory, connect with hospital information systems, and build a national voluntary donor registry — all under strict regulatory compliance and data protection standards.
          </p>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-primary-50 to-white border border-primary-100 p-6 text-center">
          <Link to="/how-it-works" className="btn-primary">See the Full Workflow <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </div>
  );
}
