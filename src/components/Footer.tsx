export default function Footer() {
  return (
    <footer className="bg-espresso border-t border-cream/10 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-3 text-xs uppercase tracking-luxury text-champagne/70">
        <p>© {new Date().getFullYear()} Susan Signature. All rights reserved.</p>
        <p>Northampton · United Kingdom</p>
      </div>
    </footer>
  );
}
