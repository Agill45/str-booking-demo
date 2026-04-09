import Link from 'next/link';
import PropertyCard from '@/components/PropertyCard';
import { getFeatured, properties, getMarketImage } from '@/lib/properties';

export default function HomePage() {
  const featured = getFeatured();

  // ── Customize your markets here ──
  const markets = [
    { market: 'city-a', label: 'City A', count: properties.filter(p => p.market === 'city-a').length },
    { market: 'city-b', label: 'City B', count: properties.filter(p => p.market === 'city-b').length },
  ];

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-light via-warm/40 to-accent/8" />
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-accent/6 to-transparent" />
        <div className="absolute -right-32 top-1/4 w-[500px] h-[500px] rounded-full bg-accent/5 blur-3xl" />
        <div className="relative container-lg px-6 py-24">
          <div className="max-w-2xl">
            <h1 className="heading-xl mb-6">
              Your perfect stay,
              <br />
              <span className="text-accent">starts here.</span>
            </h1>
            <p className="body-lg max-w-lg mb-10">
              Thoughtfully designed apartments for business travelers, families, and explorers.
              Book direct and always get the best rate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/properties" className="btn-primary">
                Book a Stay
                <svg className="ml-2 w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
              </Link>
              <Link href="/properties" className="btn-outline">Browse Properties</Link>
            </div>
          </div>
        </div>
      </section>

      {/* MARKETS */}
      <section className="section-pad bg-white">
        <div className="container-lg">
          <div className="text-center mb-14">
            <h2 className="heading-lg mb-3">Our Markets</h2>
            <p className="body-lg max-w-md mx-auto">Explore our curated portfolio across multiple cities.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {markets.map((m) => (
              <Link key={m.market} href={`/properties?market=${m.market}`} className="group relative rounded-2xl overflow-hidden aspect-[16/9]">
                <img
                  src={getMarketImage(m.market)}
                  alt={m.label}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-charcoal/20 group-hover:bg-charcoal/35 transition-all duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-7 bg-gradient-to-t from-charcoal/60 to-transparent">
                  <h3 className="font-heading text-2xl text-white mb-0.5">{m.label}</h3>
                  <p className="font-sans text-[13px] text-white/70">{m.count} {m.count === 1 ? 'apartment' : 'apartments'}</p>
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-charcoal text-[11px] font-sans font-semibold px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="section-pad">
        <div className="container-lg">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="heading-lg mb-1">Featured Stays</h2>
              <p className="body-lg">Handpicked from our portfolio.</p>
            </div>
            <Link href="/properties" className="hidden md:inline-flex items-center text-[13px] font-sans text-accent hover:text-accent-dark font-semibold transition-colors">
              View all {properties.length} →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((p) => <PropertyCard key={p.slug} property={p} />)}
          </div>
        </div>
      </section>

      {/* WHY BOOK DIRECT */}
      <section className="section-pad bg-dark text-white">
        <div className="container-lg">
          <div className="text-center mb-16">
            <h2 className="heading-lg !text-white mb-3">Why Book Direct?</h2>
            <p className="font-sans text-white/40 max-w-md mx-auto">Skip the platform fees. Get a better experience.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-4xl mx-auto">
            {[
              { icon: '💰', title: 'Best Price Guarantee', desc: 'Our direct rates are always lower than third-party platforms. No middleman, no markup.' },
              { icon: '🛡️', title: 'Secure Booking', desc: 'Encrypted payments, verified properties, and transparent pricing. Your booking is always safe.' },
              { icon: '📱', title: 'Responsive Support', desc: 'Real people behind every stay. Quick responses before, during, and after your trip.' },
            ].map((item) => (
              <div key={item.title} className="text-center group">
                <div className="text-4xl mb-5 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h3 className="font-heading text-xl text-white mb-2">{item.title}</h3>
                <p className="font-sans text-[14px] text-white/40 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 py-16 bg-white">
        <div className="container-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {/* ── Update these stats to match your business ── */}
            {[
              { num: '3', label: 'Properties' },
              { num: '2', label: 'Cities' },
              { num: '5★', label: 'Guest Rating' },
              { num: '24/7', label: 'Guest Support' },
            ].map((s) => (
              <div key={s.label}>
                <div className="font-heading text-[clamp(2rem,4vw,3rem)] text-accent">{s.num}</div>
                <div className="font-sans text-[12px] text-muted uppercase tracking-wider mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="container-lg">
          <div className="text-center mb-14">
            <h2 className="heading-lg mb-3">Frequently Asked Questions</h2>
            <p className="body-lg max-w-md mx-auto">Everything you need to know before your stay.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { q: 'How do I check in?', a: 'After booking, you\'ll receive detailed check-in instructions via email. We use smart locks for contactless self check-in — no need to meet anyone or pick up keys.' },
              { q: 'Is parking available?', a: 'Parking varies by property. Check the specific property listing for parking details and availability.' },
              { q: 'What is your cancellation policy?', a: 'Our cancellation policy varies by property. Generally, you can cancel up to 5 days before check-in for a full refund. Review the policy shown during booking for exact terms.' },
              { q: 'Are pets allowed?', a: 'Some of our properties are pet-friendly (with an additional fee). Check each property listing for specific pet policies.' },
              { q: 'What amenities are included?', a: 'All properties include WiFi, a fully equipped kitchen, TV, and air conditioning. Many also offer in-unit laundry, gym access, and more. See each listing for full details.' },
              { q: 'Why should I book direct?', a: 'Booking directly guarantees the best rate — no platform fees or markups. You also get direct communication with our team for faster support.' },
            ].map((faq) => (
              <details key={faq.q} className="group bg-white rounded-xl border border-warm/50 overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-6 py-5 font-heading font-semibold text-charcoal hover:text-accent transition-colors">
                  {faq.q}
                  <svg className="w-5 h-5 text-muted group-open:rotate-180 transition-transform flex-shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                </summary>
                <div className="px-6 pb-5 font-sans text-[14px] text-charcoal/55 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="section-pad bg-gradient-to-br from-accent/5 via-light to-warm/30">
        <div className="container-lg text-center">
          <h2 className="heading-lg mb-4">Ready for your next stay?</h2>
          <p className="body-lg max-w-md mx-auto mb-8">Browse our properties or book directly for the best experience.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/properties" className="btn-primary">Book Now</Link>
            <Link href="/properties" className="btn-outline">Explore Properties</Link>
          </div>
        </div>
      </section>
    </>
  );
}
