import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import PropertyCard from '@/components/PropertyCard';
import PhotoGallery from '@/components/PhotoGallery';
import BookingWidget from '@/components/BookingWidget';
import { properties, getPropertyBySlug, getBookingUrl, formatAmenityName } from '@/lib/properties';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return properties.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = getPropertyBySlug(params.slug);
  if (!p) return {};
  return {
    title: `${p.name}`,
    description: p.description,
    openGraph: { title: p.name, description: p.description },
  };
}

export default function PropertyPage({ params }: Props) {
  const p = getPropertyBySlug(params.slug);
  if (!p) notFound();

  const bookingUrl = getBookingUrl(p);
  const related = properties
    .filter((r) => r.market === p.market && r.slug !== p.slug)
    .slice(0, 3);

  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@yourdomain.com';

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LodgingBusiness',
            name: p.name,
            description: p.description,
            address: {
              '@type': 'PostalAddress',
              addressLocality: p.city,
              addressRegion: p.state,
              addressCountry: 'US',
            },
          }),
        }}
      />

      {/* Breadcrumb */}
      <div className="px-6 pt-6">
        <div className="max-w-[80rem] mx-auto">
          <nav className="flex items-center gap-1.5 text-[13px] font-sans text-muted">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <span className="text-charcoal/15">/</span>
            <Link href="/properties" className="hover:text-accent transition-colors">Properties</Link>
            <span className="text-charcoal/15">/</span>
            <span className="text-charcoal/70">{p.name}</span>
          </nav>
        </div>
      </div>

      {/* Photo gallery */}
      <section className="px-6 pt-5 pb-3">
        <div className="max-w-[80rem] mx-auto">
          <PhotoGallery images={p.images} name={p.name} />
        </div>
      </section>

      {/* Content + Booking sidebar */}
      <section className="px-6 py-10">
        <div className="max-w-[80rem] mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3 space-y-8">
            <div>
              <h1 className="font-heading text-[clamp(1.5rem,3vw,2rem)] font-bold text-charcoal mb-2">{p.name}</h1>
              <p className="font-sans text-muted">{p.neighborhood} · {p.city}, {p.state}</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {[
                { label: p.bedrooms === 0 ? 'Studio' : `${p.bedrooms} Bed`, icon: '🛏️' },
                { label: `${p.bathrooms} Bath`, icon: '🚿' },
                { label: `${p.guests} Guests`, icon: '👥' },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl px-4 py-2.5 shadow-sm border border-warm/50 text-[13px] font-sans text-charcoal/70 flex items-center gap-2">
                  <span>{item.icon}</span>{item.label}
                </div>
              ))}
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-charcoal mb-3">About This Stay</h2>
              <p className="font-sans text-charcoal/55 leading-relaxed">{p.description}</p>
            </div>

            {p.amenities && p.amenities.length > 0 && (
              <div>
                <h2 className="font-heading text-xl font-semibold text-charcoal mb-3">Amenities</h2>
                <div className="grid grid-cols-3 gap-4">
                  {p.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-start gap-2 text-[13px] font-sans text-charcoal/70">
                      <svg className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                      <span>{formatAmenityName(amenity)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl p-6 border border-warm/50">
              <h2 className="font-heading text-xl font-semibold text-charcoal mb-4">House Rules</h2>
              <div className="space-y-3 text-[14px] font-sans text-charcoal/70">
                <div className="flex justify-between"><span>Check-in:</span><span className="font-medium text-charcoal">{p.checkIn || '4:00 PM'}</span></div>
                <div className="flex justify-between"><span>Check-out:</span><span className="font-medium text-charcoal">{p.checkOut || '11:00 AM'}</span></div>
                <div className="flex justify-between"><span>Pets:</span><span className="font-medium text-charcoal">{p.petFriendly ? 'Pets welcome' : 'No pets'}</span></div>
                <div className="flex justify-between"><span>Smoking:</span><span className="font-medium text-charcoal">{p.smokingAllowed ? 'Smoking allowed' : 'No smoking'}</span></div>
              </div>
            </div>

            {p.highlights && p.highlights.length > 0 && (
              <div>
                <h2 className="font-heading text-xl font-semibold text-charcoal mb-3">Highlights</h2>
                <div className="flex flex-wrap gap-2">
                  {p.highlights.map((highlight) => (
                    <span key={highlight} className="bg-accent/8 text-accent-dark font-sans text-[13px] font-medium px-4 py-2 rounded-full">{highlight}</span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="sticky top-24 space-y-5">
              <div className="bg-white rounded-2xl p-4 shadow-xl border border-warm/50">
                <h2 className="font-heading text-xl text-charcoal mb-1 text-center">Check Availability</h2>
                <p className="font-sans text-[13px] text-muted mb-4 text-center">Best rate guaranteed — book direct.</p>
                <BookingWidget bookingUrl={bookingUrl} />
                <p className="font-sans text-[11px] text-charcoal/25 mt-3 text-center">Secure payment · Flexible cancellation</p>
              </div>
              <div className="bg-accent/5 rounded-2xl p-6 border border-accent/10">
                <h3 className="font-heading text-xl text-charcoal mb-2">Questions?</h3>
                <p className="font-sans text-[13px] text-muted mb-3">We're here to help with anything about this property.</p>
                <a href={`mailto:${contactEmail}`} className="font-sans text-[13px] text-accent font-semibold hover:text-accent-dark transition-colors">{contactEmail} →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-pad bg-white">
          <div className="max-w-[80rem] mx-auto">
            <h2 className="font-heading text-[clamp(1.5rem,3vw,2rem)] font-bold text-charcoal mb-8">More in {p.city}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((r) => <PropertyCard key={r.slug} property={r} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
