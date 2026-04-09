'use client';

import { Suspense, useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import PropertyCard from '@/components/PropertyCard';
import { properties } from '@/lib/properties';

function PropertiesContent() {
  const searchParams = useSearchParams();
  const [market, setMarket] = useState(searchParams.get('market') || 'all');
  const [type, setType] = useState('all');

  // ── Get unique markets from your property data ──
  const markets = Array.from(new Set(properties.map(p => p.market)));

  const filtered = useMemo(() => {
    return properties.filter((p) => {
      if (market !== 'all' && p.market !== market) return false;
      if (type !== 'all' && p.type !== type) return false;
      return true;
    });
  }, [market, type]);

  const pill = (active: boolean) =>
    `px-4 py-2 rounded-full text-[13px] font-sans font-medium transition-all cursor-pointer ${
      active ? 'bg-accent text-white shadow-sm' : 'bg-light text-charcoal/50 hover:bg-warm hover:text-charcoal/70'
    }`;

  return (
    <>
      <section className="px-6 pb-8 -mt-2">
        <div className="container-lg">
          <div className="bg-white rounded-2xl shadow-sm border border-warm/60 p-4 flex flex-wrap items-center gap-2">
            <button onClick={() => setMarket('all')} className={pill(market === 'all')}>All</button>
            {markets.map((m) => (
              <button key={m} onClick={() => setMarket(m)} className={pill(market === m)}>
                {m.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
              </button>
            ))}
            <div className="w-px h-7 bg-warm mx-1 hidden sm:block" />
            {[{ id: 'all', l: 'All Types' }, { id: 'studio', l: 'Studio' }, { id: '1br', l: '1 Bedroom' }, { id: '2br', l: '2 Bedroom' }, { id: 'loft', l: 'Loft' }].map((t) => (
              <button key={t.id} onClick={() => setType(t.id)} className={`${pill(type === t.id)} ${type === t.id ? '!bg-charcoal' : ''}`}>{t.l}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="container-lg">
          <p className="font-sans text-[13px] text-muted mb-6">{filtered.length} {filtered.length === 1 ? 'property' : 'properties'}</p>
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((p) => <PropertyCard key={p.slug} property={p} />)}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="heading-md !text-charcoal/25 mb-2">No properties match</p>
              <p className="font-sans text-muted text-sm">Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function PropertiesPage() {
  return (
    <>
      <section className="section-pad pb-10 bg-gradient-to-b from-warm/30 to-light">
        <div className="container-lg">
          <h1 className="heading-xl mb-2">Our Properties</h1>
          <p className="body-lg">Browse our curated collection of furnished apartments.</p>
        </div>
      </section>
      <Suspense fallback={<div className="px-6 py-20 text-center"><p className="text-muted">Loading...</p></div>}>
        <PropertiesContent />
      </Suspense>
    </>
  );
}
