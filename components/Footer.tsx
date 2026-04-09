import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-dark">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-10 border-b border-white/8">
          <div>
            <h4 className="font-heading text-[11px] uppercase tracking-[0.2em] text-white/25 mb-5 font-semibold">Support</h4>
            <div className="space-y-3">
              <Link href="/help" className="block text-sm text-white/50 hover:text-accent transition-colors font-sans">Help Center</Link>
              <Link href="/contact" className="block text-sm text-white/50 hover:text-accent transition-colors font-sans">Contact Us</Link>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-[11px] uppercase tracking-[0.2em] text-white/25 mb-5 font-semibold">Explore</h4>
            <div className="space-y-3">
              <Link href="/properties" className="block text-sm text-white/50 hover:text-accent transition-colors font-sans">All Properties</Link>
              <Link href="/about" className="block text-sm text-white/50 hover:text-accent transition-colors font-sans">About Us</Link>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-[11px] uppercase tracking-[0.2em] text-white/25 mb-5 font-semibold">Company</h4>
            <div className="space-y-3">
              <Link href="/about" className="block text-sm text-white/50 hover:text-accent transition-colors font-sans">About Us</Link>
              <Link href="/contact" className="block text-sm text-white/50 hover:text-accent transition-colors font-sans">Partner With Us</Link>
            </div>
          </div>
          <div>
            <h4 className="font-heading text-[11px] uppercase tracking-[0.2em] text-white/25 mb-5 font-semibold">Contact</h4>
            <div className="space-y-3">
              {/* ── Replace with your contact info ── */}
              <a href="tel:+10000000000" className="block text-sm text-white/50 hover:text-accent transition-colors font-sans">(000) 000-0000</a>
              <a href="mailto:hello@yourdomain.com" className="block text-sm text-white/50 hover:text-accent transition-colors font-sans">hello@yourdomain.com</a>
            </div>
          </div>
        </div>
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            {/* ── Replace with your brand name ── */}
            <span className="font-heading text-lg tracking-tight text-white"><span className="font-bold">Your</span><span className="font-medium">Brand</span></span>
            <p className="text-xs font-sans text-white/20">&copy; {new Date().getFullYear()} YourBrand. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
