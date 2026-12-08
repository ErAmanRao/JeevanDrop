import { Link } from 'react-router-dom';
import {
  Heart, Users, Activity, Clock, Search,
  CheckCircle2, Siren, Building2, Hospital, ArrowRight,
  Network, Zap, HandHeart, FileCheck, ShieldCheck, Lock, Sparkles,
} from 'lucide-react';
import BloodSearch from '@/components/BloodSearch';
import { useScrollAnimation, useCountUp } from '@/hooks/useScrollAnimation';
import { JeevanDropIcon } from '@/components/Logo';

function Section({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const { ref, inView } = useScrollAnimation();
  return (
    <section ref={ref} className={`section-pad ${className} ${inView ? 'in-view' : ''}`}>
      <div className={`container-max animate-on-scroll ${inView ? 'in-view' : ''}`} style={inView ? { opacity: 1, transform: 'translateY(0)' } : {}}>
        {children}
      </div>
    </section>
  );
}

function Counter({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const { ref, inView } = useScrollAnimation();
  const count = useCountUp(value, 1500, inView);
  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl sm:text-4xl font-extrabold text-white">
        {count}{suffix}
      </div>
      <div className="text-sm text-ink-500 mt-1">{label}</div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary-50/50 via-white to-white">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        {/* Floating decorative drops */}
        <div className="absolute top-20 right-10 w-3 h-3 rounded-full bg-primary-200/40 float-gentle" style={{ animationDelay: '0s' }} />
        <div className="absolute top-40 left-8 w-2 h-2 rounded-full bg-primary-300/30 float-gentle" style={{ animationDelay: '1.5s' }} />
        <div className="absolute bottom-20 right-1/4 w-2.5 h-2.5 rounded-full bg-primary-200/30 float-gentle" style={{ animationDelay: '3s' }} />
        <div className="container-max relative pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-3 py-1 text-xs font-semibold text-primary-700 backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5" />
                Blood Availability Discovery Platform
              </div>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink-900 text-balance leading-[1.1]">
                Finding Blood Shouldn't Be a Search.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-ink-600 max-w-xl leading-relaxed">
                JeevanDrop connects patients, hospitals, blood banks and voluntary donors through one verified blood discovery and emergency coordination network.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/find-blood" className="btn-primary text-base px-6 py-3">
                  <Search className="h-5 w-5" />
                  Find Blood Now
                </Link>
                <Link to="/donors" className="btn-secondary text-base px-6 py-3">
                  <Heart className="h-5 w-5" />
                  Become a Donor
                </Link>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs text-ink-500">
                <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-success-600" /> Verified organizations</span>
                <span className="inline-flex items-center gap-1.5"><Activity className="h-4 w-4 text-primary-600" /> Real-time-style inventory</span>
                <span className="inline-flex items-center gap-1.5"><Siren className="h-4 w-4 text-primary-600" /> Emergency coordination</span>
                <span className="inline-flex items-center gap-1.5"><Users className="h-4 w-4 text-primary-600" /> Donor matching</span>
              </div>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <BloodSearch variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* Pulse Visualization */}
      <section className="bg-ink-50 border-y border-ink-200/60 py-12">
        <div className="container-max">
          <div className="text-center mb-8">
            <h3 className="text-xl font-bold text-ink-900">JeevanDrop Network</h3>
            <p className="text-sm text-ink-500 mt-1">One request reaches multiple verified sources</p>
          </div>
          <div className="relative flex flex-col items-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <JeevanDropIcon size={48} />
              <span className="text-sm font-bold text-primary-700">JeevanDrop</span>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl w-full">
              {[
                { icon: Building2, label: 'Blood Banks', count: '5+' },
                { icon: Hospital, label: 'Hospitals', count: '4+' },
                { icon: Users, label: 'Donors', count: '128+' },
              ].map((item, i) => (
                <div key={i} className="relative">
                  <div className="card p-4 text-center">
                    <item.icon className="h-7 w-7 mx-auto text-primary-600" />
                    <div className="mt-2 text-xl font-bold text-ink-900">{item.count}</div>
                    <div className="text-xs text-ink-500">{item.label}</div>
                  </div>
                  {/* Connection line */}
                  <svg className="absolute -top-6 left-1/2 -translate-x-1/2 w-px h-6 bg-gradient-to-b from-transparent to-primary-300" />
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center gap-4">
              {['REQUEST', 'MATCH', 'COORDINATE'].map((step, i) => (
                <div key={step} className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary-500 animate-pulse" style={{ animationDelay: `${i * 0.3}s` }} />
                    <span className="text-xs font-bold tracking-wider text-ink-600">{step}</span>
                  </div>
                  {i < 2 && <ArrowRight className="h-4 w-4 text-ink-300" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <Section className="bg-white">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-ink-900">Get Started</h2>
          <p className="text-ink-500 mt-2">Choose what you need to do</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: Siren, title: 'Find Blood Now', desc: 'Search verified availability near you.', path: '/find-blood', color: 'primary' },
            { icon: Hospital, title: 'Hospital Request', desc: 'Create and track a blood request.', path: '/hospital/dashboard', color: 'blue' },
            { icon: Heart, title: 'Become a Donor', desc: 'Join the voluntary donor network.', path: '/donors', color: 'primary' },
            { icon: Building2, title: 'Register Organization', desc: 'Hospitals and blood banks can join the network.', path: '/blood-banks/register', color: 'blue' },
          ].map((card, i) => (
            <Link key={i} to={card.path} className="card card-hover p-6 group stagger-card" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.color === 'primary' ? 'bg-primary-50 text-primary-600' : 'bg-blue-50 text-blue-600'} group-hover:scale-110 transition-transform duration-200`}>
                <card.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-bold text-ink-900">{card.title}</h3>
              <p className="mt-1 text-sm text-ink-500 leading-relaxed">{card.desc}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-600 group-hover:gap-2 transition-all">
                Get started <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* Every Minute Matters */}
      <Section className="bg-ink-50 border-y border-ink-200/60">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-ink-900">Every Minute Matters.</h2>
          <p className="text-ink-500 mt-2">See how JeevanDrop changes the search process</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card p-6">
            <span className="badge bg-ink-100 text-ink-600">Traditional Search</span>
            <div className="mt-4 space-y-3">
              {['Hospital', 'Call Blood Bank', 'Call Another Hospital', 'Wait & Repeat'].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink-100 text-xs font-bold text-ink-500">{i + 1}</span>
                  <span className="text-sm text-ink-600">{step}</span>
                  {i < 3 && <ArrowRight className="h-4 w-4 text-ink-300 ml-auto" />}
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-ink-50 p-3 text-xs text-ink-500">Time-consuming • Disconnected • Uncertain availability</div>
          </div>

          <div className="card p-6 border-primary-200">
            <span className="badge bg-primary-100 text-primary-700">JeevanDrop</span>
            <div className="mt-4 space-y-3">
              {['Request', 'Search', 'Match', 'Coordinate'].map((step, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-600 text-xs font-bold text-white">{i + 1}</span>
                  <span className="text-sm font-medium text-ink-800">{step}</span>
                  {i < 3 && <ArrowRight className="h-4 w-4 text-primary-300 ml-auto" />}
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-primary-50 p-3 text-xs text-primary-700">Connected • Verified sources • Coordinated</div>
          </div>
        </div>
      </Section>

      {/* One Network */}
      <Section className="bg-white">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-ink-900">One Network. Multiple Sources.</h2>
        </div>
        <div className="relative max-w-3xl mx-auto">
          <div className="flex items-center justify-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg">
              <JeevanDropIcon size={40} />
            </div>
          </div>
          <svg className="w-full h-32 my-4" viewBox="0 0 600 120">
            <line x1="300" y1="0" x2="150" y2="120" stroke="#fca5a5" strokeWidth="2" className="flow-line" />
            <line x1="300" y1="0" x2="450" y2="120" stroke="#fca5a5" strokeWidth="2" className="flow-line" />
            <line x1="300" y1="0" x2="75" y2="120" stroke="#fca5a5" strokeWidth="2" className="flow-line" />
            <line x1="300" y1="0" x2="525" y2="120" stroke="#fca5a5" strokeWidth="2" className="flow-line" />
          </svg>
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: Hospital, label: 'Hospitals' },
              { icon: Building2, label: 'Blood Banks' },
              { icon: Heart, label: 'Donors' },
              { icon: Users, label: 'Patients' },
            ].map((item, i) => (
              <div key={i} className="card card-hover p-4 text-center stagger-card" style={{ animationDelay: `${i * 0.06}s` }}>
                <item.icon className="h-6 w-6 mx-auto text-primary-600" />
                <p className="mt-2 text-xs font-semibold text-ink-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Five-step workflow */}
      <Section className="bg-gradient-to-b from-primary-50/30 to-white border-y border-ink-200/60">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-ink-900">Designed For Real-World Coordination</h2>
          <p className="text-ink-500 mt-2">How JeevanDrop works in five steps</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { num: '01', title: 'Request', desc: 'Enter blood group, component, units and location.', icon: FileCheck },
            { num: '02', title: 'Discover', desc: 'JeevanDrop searches connected verified sources.', icon: Search },
            { num: '03', title: 'Match', desc: 'Relevant sources displayed by availability and distance.', icon: Zap },
            { num: '04', title: 'Coordinate', desc: 'Requester and organization communicate via platform.', icon: Network },
            { num: '05', title: 'Complete', desc: 'Actual collection/issue follows authorized medical workflow.', icon: CheckCircle2 },
          ].map((step, i) => (
            <div key={i} className="card card-hover p-5 stagger-card" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-extrabold text-primary-200">{step.num}</span>
                <step.icon className="h-5 w-5 text-primary-600" />
              </div>
              <h3 className="mt-3 font-bold text-ink-900 text-sm">{step.title}</h3>
              <p className="mt-1 text-xs text-ink-500 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Trust Section */}
      <Section className="bg-white">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-ink-900">Built Around Trust</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: ShieldCheck, title: 'Verified Organizations', desc: 'Organizations can be verified before joining the network.' },
            { icon: Clock, title: 'Fresh Inventory', desc: 'Inventory updates display when the source last updated its information.' },
            { icon: Lock, title: 'Privacy First', desc: 'Only necessary information should be shared.' },
            { icon: Siren, title: 'Emergency Coordination', desc: 'Designed to reduce time spent searching across disconnected sources.' },
          ].map((card, i) => (
            <div key={i} className="card card-hover p-5 text-center group stagger-card" style={{ animationDelay: `${i * 0.08}s` }}>
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50 group-hover:scale-110 transition-transform duration-200">
                <card.icon className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="mt-3 font-bold text-ink-900 text-sm">{card.title}</h3>
              <p className="mt-1 text-xs text-ink-500 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Scroll Drop Section */}
      <DropScrollSection />

      {/* Stats */}
      <Section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <Counter value={9} label="Verified Sources" suffix="+" />
          <Counter value={128} label="Registered Donors" />
          <Counter value={5} label="Cities Covered" />
          <Counter value={312} label="Requests Coordinated" />
        </div>
      </Section>

      {/* Final CTA */}
      <Section className="bg-white">
        <div className="rounded-3xl bg-gradient-to-br from-primary-50 to-white border border-primary-100 p-8 sm:p-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-900">Ready When Every Minute Matters</h2>
          <p className="mt-3 text-ink-600 max-w-xl mx-auto">Start your blood availability search now across verified hospitals, blood banks and voluntary donors.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/find-blood" className="btn-primary text-base px-6 py-3">
              <Search className="h-5 w-5" />
              Find Blood Now
            </Link>
            <Link to="/emergency" className="btn-secondary text-base px-6 py-3">
              <Siren className="h-5 w-5" />
              Emergency Search
            </Link>
          </div>
        </div>
      </Section>
    </div>
  );
}

function DropScrollSection() {
  const { ref, inView } = useScrollAnimation();
  const steps = ['REQUEST', 'SEARCH', 'MATCH', 'COORDINATE', 'HELP'];
  const icons = [FileCheck, Search, Zap, Network, HandHeart];

  return (
    <section ref={ref} className="relative bg-ink-900 py-20 overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-5" />
      <div className="container-max relative">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-white">One Drop. A Journey to Save a Life.</h2>
          <p className="text-ink-400 mt-2">Scroll to follow the path</p>
        </div>
        <div className="relative flex flex-col items-center">
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-primary-500 via-primary-600 to-primary-800" />
          {steps.map((step, i) => {
            const Icon = icons[i];
            return (
              <div
                key={step}
                className={`relative z-10 flex items-center gap-6 mb-12 last:mb-0 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-primary-900/50 heartbeat">
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-white tracking-wider">{step}</span>
                  <p className="text-sm text-ink-400 mt-1">
                    {['Enter the blood requirement details', 'JeevanDrop searches all connected sources', 'Results ranked by availability and distance', 'Connect with the verified organization', 'Blood reaches the patient in need'][i]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
