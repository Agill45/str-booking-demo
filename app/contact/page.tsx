import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@yourdomain.com';

  return (
    <section className="section-pad" style={{ background: 'linear-gradient(to bottom, rgba(226,232,240,0.25), #F7FAFC)' }}>
      <div className="container-md px-6">
        <h1 className="font-heading font-bold text-charcoal leading-tight mb-3" style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}>
          Contact Us
        </h1>
        <p className="font-sans leading-relaxed mb-10" style={{ fontSize: 'clamp(1rem, 1.5vw, 1.15rem)', color: 'rgba(45,55,72,0.55)' }}>
          Questions about a property, booking help, or interested in partnering?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-6 border border-warm/50">
            <div className="text-2xl mb-3">✉️</div>
            <h2 className="font-heading font-semibold text-lg text-charcoal mb-1">Email Us</h2>
            <p className="font-sans text-sm text-muted mb-3">For bookings or support.</p>
            <a href={`mailto:${email}`} className="text-sm font-heading font-semibold text-accent hover:underline">{email} →</a>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-warm/50">
            <div className="text-2xl mb-3">📞</div>
            <h2 className="font-heading font-semibold text-lg text-charcoal mb-1">Call Us</h2>
            <p className="font-sans text-sm text-muted mb-3">Available during business hours.</p>
            {/* ── Replace with your phone number ── */}
            <a href="tel:+10000000000" className="text-sm font-heading font-semibold text-accent hover:underline">(000) 000-0000 →</a>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-warm/50">
            <div className="text-2xl mb-3">📅</div>
            <h2 className="font-heading font-semibold text-lg text-charcoal mb-1">Book Online</h2>
            <p className="font-sans text-sm text-muted mb-3">Browse and reserve directly.</p>
            <Link href="/properties" className="text-sm font-heading font-semibold text-accent hover:underline">Browse properties →</Link>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-warm/50">
            <div className="text-2xl mb-3">🤝</div>
            <h2 className="font-heading font-semibold text-lg text-charcoal mb-1">Partner With Us</h2>
            <p className="font-sans text-sm text-muted mb-3">Own a property? Let's talk.</p>
            <a href={`mailto:${email}`} className="text-sm font-heading font-semibold text-accent hover:underline">Get in touch →</a>
          </div>
        </div>
      </div>
    </section>
  );
}
