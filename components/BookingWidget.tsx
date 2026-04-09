'use client';

import { useEffect, useRef } from 'react';

interface BookingWidgetProps {
  bookingUrl: string;
}

export default function BookingWidget({ bookingUrl }: BookingWidgetProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data && typeof event.data === 'object' && event.data.height) {
        const iframe = iframeRef.current;
        if (iframe) {
          iframe.style.height = `${event.data.height}px`;
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
      style={{
        width: '100%',
        minHeight: '900px',
        border: 'none',
        borderRadius: '8px',
      }}
      src={bookingUrl}
      title="Check Availability"
    />
  );
}
