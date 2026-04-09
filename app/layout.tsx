import './globals.css';
import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';

export const metadata: Metadata = {
  title: {
    default: 'YourBrand — Short-Term Rentals',
    template: '%s | YourBrand',
  },
  description: 'Thoughtfully designed short-term rentals. Book direct for the best rate.',
  keywords: ['short-term rental', 'corporate housing', 'furnished apartment', 'vacation rental'],
  openGraph: {
    title: 'YourBrand — Short-Term Rentals',
    description: 'Thoughtfully designed short-term rentals. Book direct for the best rate.',
    siteName: 'YourBrand',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
