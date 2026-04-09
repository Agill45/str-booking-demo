import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Help Center' };

export default function HelpPage() {
  const faqs = [
    { q: 'How do I book a property?', a: 'Browse our properties page, select a property, choose your dates, and complete the booking. You\'ll receive a confirmation email with all the details.' },
    { q: 'How do I check in?', a: 'After booking, you\'ll receive check-in instructions via email. Most properties use smart locks for contactless self check-in.' },
    { q: 'What is included in each property?', a: 'All properties include WiFi, a fully equipped kitchen, TV, air conditioning, and linens. Many also offer in-unit laundry, gym access, and more.' },
    { q: 'What is the cancellation policy?', a: 'Cancellation policies vary by property. You can generally cancel up to 5 days before check-in for a full refund. Check the booking confirmation for exact terms.' },
    { q: 'Are pets allowed?', a: 'Pet policies vary by property. Check each listing for details. A pet fee may apply.' },
    { q: 'How do I contact support during my stay?', a: 'You can reach us by email or phone. Contact details are in your booking confirmation and on our Contact page.' },
  ];

  return (
    <>
      <section className="section-pad bg-gradient-to-b from-warm/30 to-light">
        <div className="container-md">
          <h1 className="heading-xl mb-4">Help Center</h1>
          <p className="body-lg">Find answers to common questions about booking and staying with us.</p>
        </div>
      </section>
      <section className="section-pad">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => (
            <details key={faq.q} className="group bg-white rounded-xl border border-warm/50 overflow-hidden">
              <summary className="flex items-center justify-between cursor-pointer px-6 py-5 font-heading font-semibold text-charcoal hover:text-accent transition-colors">
                {faq.q}
                <svg className="w-5 h-5 text-muted group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
              </summary>
              <div className="px-6 pb-5 font-sans text-[14px] text-charcoal/55 leading-relaxed">{faq.a}</div>
            </details>
          ))}
        </div>
        <div className="text-center mt-12">
          <p className="font-sans text-muted mb-4">Still have questions?</p>
          <Link href="/contact" className="btn-primary">Contact Us</Link>
        </div>
      </section>
    </>
  );
}
