import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  { q: 'How does JeevanDrop work?', a: 'JeevanDrop is a blood availability discovery platform. You enter the blood group, component, units, and location needed. JeevanDrop searches all connected verified sources and displays matching results ranked by availability, distance, and freshness.' },
  { q: 'Is the blood shown real?', a: 'No. This is a prototype/demo application. All inventory shown is simulated demonstration data. In a production system, real availability would come from authorized integrations with blood bank management systems.' },
  { q: 'Who verifies organizations?', a: 'In the production concept, organizations would submit registration documents and be verified by platform administrators before joining the network. The prototype demonstrates this verification workflow.' },
  { q: 'Can I donate through JeevanDrop?', a: 'You can register as a voluntary donor and receive notifications when someone near you needs blood. However, final donation eligibility is always determined by qualified medical/blood-bank staff — JeevanDrop does not make medical eligibility decisions.' },
  { q: 'Does JeevanDrop sell blood?', a: 'No. JeevanDrop does not sell, buy, or facilitate the sale of blood. It is a discovery and coordination platform. Actual blood collection, testing, storage, and issue are performed by authorized medical institutions under applicable procedures.' },
  { q: 'How is donor privacy protected?', a: 'JeevanDrop only shares approximate area (not exact address) with requesters. Donors can pause notifications anytime. In a production system, role-based access, audit trails, and consent management would further protect privacy.' },
  { q: 'What is Smart Match?', a: 'Smart Match ranks search results using availability, distance, inventory freshness, and emergency priority. It does not make clinical compatibility decisions — always consult medical professionals for compatibility.' },
  { q: 'Can hospitals coordinate with each other?', a: 'Yes. The Hospital Network feature allows hospitals to see nearby institutions and their inventory, then send authorized requests for coordination. Actual transfers follow institutional and regulatory procedures.' },
  { q: 'What is the Emergency Mode?', a: 'Emergency Mode activates a priority search across all sources simultaneously. It shows a real-time status tracker and initiates donor network notifications for urgent blood needs.' },
  { q: 'Is this a real medical product?', a: 'No. JeevanDrop is a prototype concept for demonstration purposes. It is not a substitute for professional medical advice or authorized blood-bank procedures.' },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-white border-b border-ink-200">
        <div className="container-max py-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">Frequently Asked Questions</h1>
          <p className="text-sm text-ink-500 mt-1">Everything you need to know about JeevanDrop</p>
        </div>
      </div>

      <div className="container-max py-6">
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="card overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-3 p-4 text-left"
              >
                <span className="text-sm font-bold text-ink-900">{faq.q}</span>
                <ChevronDown className={`h-4 w-4 text-ink-400 shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${open === i ? 'max-h-60' : 'max-h-0'}`}>
                <p className="px-4 pb-4 text-sm text-ink-600 leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
