import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="min-h-[65vh] flex items-center justify-center px-6">
      <div className="text-center">
        <div className="font-heading text-[80px] text-accent/30 leading-none mb-2">404</div>
        <h1 className="font-heading text-2xl text-charcoal mb-3">Page Not Found</h1>
        <p className="font-sans text-muted mb-8 max-w-sm mx-auto">The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex gap-4 justify-center">
          <Link href="/" className="btn-primary">Back to Home</Link>
          <Link href="/properties" className="btn-outline">Browse Properties</Link>
        </div>
      </div>
    </section>
  );
}
