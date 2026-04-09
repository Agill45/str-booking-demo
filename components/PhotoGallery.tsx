'use client';

import { useState } from 'react';
import Image from 'next/image';

interface PhotoGalleryProps {
  images: string[];
  name: string;
}

export default function PhotoGallery({ images, name }: PhotoGalleryProps) {
  const [selected, setSelected] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="aspect-video rounded-2xl bg-gradient-to-br from-warm/40 to-accent/8 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl opacity-30 mb-2">📸</div>
          <p className="text-sm text-muted">No images available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-warm/40 to-accent/8">
        <Image
          src={images[selected]}
          alt={`${name} - photo ${selected + 1}`}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 80vw"
        />
      </div>

      {/* Thumbnail grid */}
      {images.length > 1 && (
        <div className="grid grid-cols-4 sm:grid-cols-5 lg:grid-cols-6 gap-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelected(idx)}
              className={`relative aspect-square rounded-lg overflow-hidden transition-all ${
                idx === selected
                  ? 'ring-2 ring-accent shadow-md'
                  : 'opacity-60 hover:opacity-100'
              }`}
            >
              <Image
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
                sizes="100px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
