import { Link } from 'react-router-dom';
import { Droplet, Heart, Shield, MapPin, Mail, Phone } from 'lucide-react';
import Logo from '@/components/Logo';

const footerLinks = [
  { label: 'Find Blood', path: '/find-blood' },
  { label: 'Emergency', path: '/emergency' },
  { label: 'Donors', path: '/donors' },
  { label: 'Hospitals', path: '/hospitals' },
  { label: 'Blood Banks', path: '/blood-banks' },
  { label: 'About', path: '/about' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
  { label: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink-200 bg-ink-50">
      <div className="container-max py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Logo size="md" />
            <p className="mt-4 text-sm text-ink-600 max-w-md leading-relaxed">
              Find the right blood. At the right time. One platform connecting patients, hospitals, blood banks and voluntary donors.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-ink-500">
              <span className="inline-flex items-center gap-1.5"><Droplet className="h-3.5 w-3.5 text-primary-600" /> Blood Discovery</span>
              <span className="inline-flex items-center gap-1.5"><Heart className="h-3.5 w-3.5 text-primary-600" /> Donor Network</span>
              <span className="inline-flex items-center gap-1.5"><Shield className="h-3.5 w-3.5 text-success-600" /> Verified Sources</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-ink-900 mb-3">Quick Links</h4>
            <ul className="grid grid-cols-2 gap-2">
              {footerLinks.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-sm text-ink-600 hover:text-primary-700 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-ink-900 mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-ink-600">
              <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary-600" /> Bhopal, Madhya Pradesh</li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary-600" /> +91 1800 JEEVAN</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary-600" /> support@jeevandrop.example</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-white border border-ink-200 p-4">
          <p className="text-xs text-ink-500 leading-relaxed">
            <strong className="text-ink-700">Disclaimer:</strong> JeevanDrop is a prototype concept for blood availability discovery and coordination. Demonstration data is simulated. Actual blood collection, testing, storage, allocation and issue are performed by authorized medical institutions under applicable procedures.
          </p>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-ink-200 pt-6">
          <p className="text-xs text-ink-500">© 2026 JeevanDrop. Prototype concept. All data is simulated.</p>
          <div className="flex items-center gap-1.5 text-xs text-ink-400">
            <span className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-2 py-0.5 font-semibold">DEMO</span>
            Not for actual medical use
          </div>
        </div>
      </div>
    </footer>
  );
}
