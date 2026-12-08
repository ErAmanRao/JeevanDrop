import { FileCheck, Search, Zap, Network, CheckCircle2, ArrowRight, Droplet, Heart, Building2, Users, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function HowItWorksPage() {
  const { ref, inView } = useScrollAnimation();

  const steps = [
    { num: '01', title: 'Request', desc: 'Enter blood group, component, units and location. JeevanDrop makes it easy to specify exactly what you need.', icon: FileCheck },
    { num: '02', title: 'Discover', desc: 'JeevanDrop searches all connected verified sources — blood banks, hospitals, and the donor network — simultaneously.', icon: Search },
    { num: '03', title: 'Match', desc: 'Relevant sources are displayed using availability and distance information. Smart Match ranks them for quick decisions.', icon: Zap },
    { num: '04', title: 'Coordinate', desc: 'Requester and authorized organization can communicate through the platform to confirm availability and arrange collection.', icon: Network },
    { num: '05', title: 'Complete', desc: 'Actual collection/issue follows the authorized medical workflow. JeevanDrop coordinates discovery, not medical procedures.', icon: CheckCircle2 },
  ];

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-max py-12">
          <h1 className="text-3xl sm:text-4xl font-extrabold">How It Works</h1>
          <p className="mt-2 text-primary-100">From request to coordination in five simple steps</p>
        </div>
      </div>

      <div className="container-max py-10 space-y-12">
        {/* Steps */}
        <div ref={ref} className="space-y-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 sm:gap-6 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="flex flex-col items-center shrink-0">
                <div className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg">
                  <step.icon className="h-6 w-6 sm:h-7 sm:w-7" />
                </div>
                {i < steps.length - 1 && <div className="w-0.5 h-12 sm:h-20 bg-gradient-to-b from-primary-300 to-transparent mt-2" />}
              </div>
              <div className="flex-1 pt-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-extrabold text-primary-200">{step.num}</span>
                  <h2 className="text-xl font-bold text-ink-900">{step.title}</h2>
                </div>
                <p className="mt-1 text-sm text-ink-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Who can use it */}
        <div className="card p-6">
          <h2 className="text-xl font-bold text-ink-900 mb-4">Who Can Use JeevanDrop?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Users, title: 'Patients', desc: 'Find blood availability quickly' },
              { icon: Building2, title: 'Hospitals', desc: 'Coordinate requests across network' },
              { icon: Heart, title: 'Blood Banks', desc: 'Share inventory with those in need' },
              { icon: Droplet, title: 'Donors', desc: 'Get notified for emergency needs' },
            ].map((item, i) => (
              <div key={i} className="rounded-xl border border-ink-200 p-4 text-center">
                <item.icon className="h-8 w-8 mx-auto text-primary-600" />
                <h3 className="mt-2 font-bold text-ink-900 text-sm">{item.title}</h3>
                <p className="text-xs text-ink-500 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Future vision */}
        <div className="card p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 shrink-0">
              <Shield className="h-6 w-6 text-primary-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-ink-900">Future Vision</h2>
              <p className="mt-2 text-sm text-ink-600 leading-relaxed">
                JeevanDrop aims to become the unified blood availability layer for healthcare ecosystems — connecting every authorized hospital, blood bank, and voluntary donor through verified integrations. In a production system, real-time inventory data would flow directly from blood bank management systems, reducing search time from hours to seconds.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl bg-gradient-to-br from-primary-50 to-white border border-primary-100 p-8 text-center">
          <h2 className="text-2xl font-extrabold text-ink-900">Ready to get started?</h2>
          <p className="mt-2 text-ink-600">Find blood availability now or join the donor network</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <Link to="/find-blood" className="btn-primary">Find Blood Now <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/donors" className="btn-secondary">Become a Donor</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
