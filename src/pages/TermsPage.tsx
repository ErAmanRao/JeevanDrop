export default function TermsPage() {
  return (
    <div className="bg-ink-50 min-h-screen pb-20">
      <div className="bg-white border-b border-ink-200">
        <div className="container-max py-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900">Terms of Use</h1>
          <p className="text-sm text-ink-500 mt-1">JeevanDrop prototype terms and conditions</p>
        </div>
      </div>

      <div className="container-max py-6">
        <div className="max-w-3xl mx-auto card p-6 space-y-4">
          <section>
            <h2 className="font-bold text-ink-900 mb-1">1. Prototype Notice</h2>
            <p className="text-sm text-ink-600 leading-relaxed">JeevanDrop is a prototype/demo application. All data shown is simulated. No real medical transactions, blood sales, or actual blood issuing occurs through this platform.</p>
          </section>
          <section>
            <h2 className="font-bold text-ink-900 mb-1">2. Not Medical Advice</h2>
            <p className="text-sm text-ink-600 leading-relaxed">JeevanDrop is a coordination platform and does not provide medical advice. Always consult qualified medical professionals for blood compatibility and treatment decisions.</p>
          </section>
          <section>
            <h2 className="font-bold text-ink-900 mb-1">3. No Blood Sales</h2>
            <p className="text-sm text-ink-600 leading-relaxed">JeevanDrop does not sell, buy, or facilitate the sale of blood. The platform facilitates discovery and communication only.</p>
          </section>
          <section>
            <h2 className="font-bold text-ink-900 mb-1">4. Organization Verification</h2>
            <p className="text-sm text-ink-600 leading-relaxed">In the production concept, organizations must be verified before joining the network. The prototype demonstrates this workflow but does not perform real verification.</p>
          </section>
          <section>
            <h2 className="font-bold text-ink-900 mb-1">5. Donor Eligibility</h2>
            <p className="text-sm text-ink-600 leading-relaxed">Final donor eligibility and donation suitability are determined by qualified medical/blood-bank staff. JeevanDrop does not make medical eligibility decisions.</p>
          </section>
          <section>
            <h2 className="font-bold text-ink-900 mb-1">6. Privacy</h2>
            <p className="text-sm text-ink-600 leading-relaxed">Only necessary information is collected. Donor exact addresses are never shared. See our Privacy page for details.</p>
          </section>
          <section>
            <h2 className="font-bold text-ink-900 mb-1">7. Disclaimer</h2>
            <p className="text-sm text-ink-600 leading-relaxed">Actual blood collection, testing, storage, allocation, and issue are performed by authorized medical institutions under applicable regulatory procedures. JeevanDrop coordinates discovery only.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
