import { useState } from 'react';
import { User, Building2, Heart, Droplet, Mail, Phone, MessageSquare, Send } from 'lucide-react';
import { useApp } from '@/context/AppContext';

const categories = [
  { icon: User, label: 'Patient Support', desc: 'Help with finding blood and tracking requests' },
  { icon: Building2, label: 'Hospital Support', desc: 'Assistance with hospital dashboard and coordination' },
  { icon: Droplet, label: 'Blood Bank Support', desc: 'Inventory management and reservations help' },
  { icon: Heart, label: 'Donor Support', desc: 'Donor registration and notification questions' },
];

export default function ContactPage() {
  const { showToast } = useApp();
  const [category, setCategory] = useState('Patient Support');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast({ type: 'success', title: 'Message sent', message: 'We will get back to you soon (demo mode).' });
    setName(''); setEmail(''); setMessage('');
  };

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-white border-b border-ink-200">
        <div className="container-max py-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">Contact & Support</h1>
          <p className="text-sm text-ink-500 mt-1">We're here to help. Choose your support category.</p>
        </div>
      </div>

      <div className="container-max py-6 space-y-6">
        {/* Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map(cat => (
            <button
              key={cat.label}
              onClick={() => setCategory(cat.label)}
              className={`card p-4 text-left transition-all ${category === cat.label ? 'border-primary-300 ring-2 ring-primary-100' : 'card-hover'}`}
            >
              <cat.icon className="h-6 w-6 text-primary-600" />
              <h3 className="mt-2 font-bold text-ink-900 text-sm">{cat.label}</h3>
              <p className="text-xs text-ink-500 mt-1">{cat.desc}</p>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Contact form */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <MessageSquare className="h-5 w-5 text-primary-600" />
              <h2 className="font-bold text-ink-900">Send a Message</h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Category</label>
                <input value={category} readOnly className="input-field bg-ink-50" />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Your Name</label>
                <input value={name} onChange={e => setName(e.target.value)} required placeholder="Enter your name" className="input-field" />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Email</label>
                <input value={email} onChange={e => setEmail(e.target.value)} required type="email" placeholder="your@email.com" className="input-field" />
              </div>
              <div>
                <label className="text-xs font-semibold text-ink-600 mb-1.5 block">Message</label>
                <textarea value={message} onChange={e => setMessage(e.target.value)} required rows={4} placeholder="How can we help?" className="input-field resize-none" />
              </div>
              <button type="submit" className="btn-primary w-full">
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact info & FAQ teaser */}
          <div className="space-y-4">
            <div className="card p-6">
              <h2 className="font-bold text-ink-900 mb-4">Contact Information</h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3 text-ink-600"><Mail className="h-4 w-4 text-primary-600" /> support@jeevandrop.example</div>
                <div className="flex items-center gap-3 text-ink-600"><Phone className="h-4 w-4 text-primary-600" /> +91 1800 JEEVAN (toll free)</div>
              </div>
              <div className="mt-4 rounded-lg bg-ink-50 p-3 text-xs text-ink-500">
                Support hours: 24/7 for emergency-related queries. General queries: Mon–Sat, 9 AM – 6 PM.
              </div>
            </div>

            <div className="card p-6">
              <h2 className="font-bold text-ink-900 mb-3">Quick Answers</h2>
              <p className="text-sm text-ink-500 mb-3">Many common questions are answered in our FAQ.</p>
              <a href="/faq" className="btn-secondary text-sm">View FAQ</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
