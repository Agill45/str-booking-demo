import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'About', description: 'Learn about our company and mission.' };

export default function AboutPage() {
  return (
    <>
      <section className="section-pad bg-gradient-to-b from-warm/30 to-light">
        <div className="container-md">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-6 h-px bg-accent" />
            <span className="font-sans text-[11px] tracking-[0.25em] uppercase text-accent font-semibold">Our Story</span>
          </div>
          <h1 className="heading-xl mb-8">About Us</h1>
          <div className="space-y-6 max-w-2xl">
            {/* ── Replace with your company story ── */}
            <p className="body-lg">
              We were founded with a simple belief: short-term rentals should feel like home, not a transaction.
              We curate and operate apartments in neighborhoods we love — places where the local coffee shop
              knows your name and the best dinner spot is a five-minute walk.
            </p>
            <p className="body-lg">
              Each unit is thoughtfully furnished and maintained to a consistent standard, whether you're here
              for a weekend getaway or a month-long work assignment.
            </p>
            <p className="body-lg">
              We believe in transparency, quality, and hospitality that goes beyond a clean towel. Book direct
              with us and you'll always get the best rate, responsive support, and a space that feels genuinely welcoming.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-lg">
          <h2 className="heading-lg text-center mb-14">What We Stand For</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
            {[
              { icon: '✨', title: 'Quality First', desc: 'Every unit meets our standards for comfort, cleanliness, and design. No exceptions, no shortcuts.' },
              { icon: '🗺️', title: 'Local Knowledge', desc: 'We know our neighborhoods inside out and share that knowledge with every guest who walks through the door.' },
              { icon: '🤝', title: 'Direct Relationships', desc: 'Book direct for the best rates and real people behind every stay.' },
            ].map((v) => (
              <div key={v.title} className="text-center">
                <div className="text-4xl mb-5">{v.icon}</div>
                <h3 className="font-heading text-xl text-charcoal mb-2">{v.title}</h3>
                <p className="font-sans text-[14px] text-charcoal/50 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
