'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Property } from '@/lib/properties';

export default function PropertyCard({ property }: { property: Property }) {
  const [imgIdx, setImgIdx] = useState(0);
  const images = property.images ?? [];
  const typeLabel = property.type === 'studio' ? 'Studio' : property.type === '2br' ? '2 BR' : property.type === 'loft' ? 'Loft' : '1 BR';

  const prev = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); setImgIdx((i) => (i === 0 ? images.length - 1 : i - 1)); };
  const next = (e: React.MouseEvent) => { e.preventDefault(); e.stopPropagation(); setImgIdx((i) => (i === images.length - 1 ? 0 : i + 1)); };

  return (
    <Link
      href={`/properties/${property.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div className="aspect-[4/3] relative overflow-hidden bg-gradient-to-br from-accent/10 via-warm/60 to-accent-light/15">
        {images.length > 0 ? (
          <Image
            src={images[imgIdx]}
            alt={property.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-50">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><path d="M24 10C18 10 13 15 13 22c0 5 3 9 7 12 1.5 1 2.5 2.5 4 4 1.5-1.5 2.5-3 4-4 4-3 7-7 7-12 0-7-5-12-11-12z" fill="rgba(45,55,72,0.12)" /></svg>
          </div>
        )}

        {images.length > 1 && (
          <>
            <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow" aria-label="Previous">
              <svg className="w-4 h-4 text-charcoal" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow" aria-label="Next">
              <svg className="w-4 h-4 text-charcoal" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
              {images.map((_, i) => (
                <span key={i} className={`block rounded-full transition-all ${i === imgIdx ? 'w-4 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/60'}`} />
              ))}
            </div>
          </>
        )}

        <div className="absolute top-3 left-3 z-20">
          <span className="bg-white/90 backdrop-blur-sm text-charcoal text-[11px] font-sans font-semibold px-2.5 py-1 rounded-lg shadow-sm">{typeLabel}</span>
        </div>
        <div className="absolute bottom-3 left-3 z-20">
          <span className="bg-charcoal/70 backdrop-blur-sm text-white text-[11px] font-sans font-medium px-2.5 py-1 rounded-lg">{property.city}, {property.state}</span>
        </div>
      </div>

      <div className="p-4 pb-5">
        <h3 className="font-heading font-semibold text-base text-charcoal group-hover:text-accent transition-colors leading-tight">
          {property.name}
        </h3>
        <div className="flex items-center gap-2 mt-2 text-xs font-sans" style={{ color: 'rgba(45,55,72,0.45)' }}>
          <span>{property.bedrooms === 0 ? 'Studio' : `${property.bedrooms} bed`}</span>
          <span style={{ color: 'rgba(45,55,72,0.15)' }}>·</span>
          <span>{property.bathrooms} bath</span>
          <span style={{ color: 'rgba(45,55,72,0.15)' }}>·</span>
          <span>{property.guests} guests</span>
        </div>
        <div
          className="mt-4 w-full text-center text-accent text-[13px] font-sans font-semibold py-2.5 rounded-xl transition-all duration-200"
          style={{ backgroundColor: 'rgba(74,144,217,0.08)' }}
        >
          Check Availability
        </div>
      </div>
    </Link>
  );
}
