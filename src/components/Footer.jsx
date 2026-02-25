export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto max-w-6xl px-5 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between text-sm text-white/60">
        <div>
          © {year} Dundaa Labs Limited. <span className="text-white/60">All rights reserved.</span>
        </div>
        <div className="flex gap-4">
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#packages" className="hover:text-white transition">Packages</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </div>
      </div>
    </footer>
  );
}