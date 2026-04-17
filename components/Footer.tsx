const quickLinks = ['Koleksi', 'Terbaru', 'Tentang Kami', 'Kontak']
const collections = ['Streetwear', 'Vintage', 'Y2K Era', 'Denim']

export default function Footer() {
  return (
    <footer className="bg-espresso text-cream">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="mb-5">
              <span className="font-display font-black text-3xl text-cream uppercase tracking-tight block">
                Beruang
              </span>
              <span className="font-display text-xs text-rust uppercase tracking-[0.4em]">
                Thrift
              </span>
            </div>
            <p className="text-cream/40 font-body text-sm leading-relaxed max-w-xs">
              Thrift pilihan terbaik Jakarta. Item pre-loved untuk mereka yang tahu
              bahwa gaya tidak harus mahal.
            </p>
            <div className="flex gap-5 mt-7">
              {['Instagram', 'TikTok', 'WhatsApp'].map((platform) => (
                <a
                  key={platform}
                  href="#"
                  className="text-cream/30 hover:text-rust text-xs uppercase tracking-widest font-display transition-colors duration-200"
                >
                  {platform}
                </a>
              ))}
            </div>
          </div>

          {/* Navigate */}
          <div>
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-cream/30 mb-6">
              Navigasi
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-cream/60 hover:text-cream font-body text-sm transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="font-display font-black text-xs uppercase tracking-widest text-cream/30 mb-6">
              Collections
            </h4>
            <ul className="space-y-3">
              {collections.map((col) => (
                <li key={col}>
                  <a
                    href="#"
                    className="text-cream/60 hover:text-cream font-body text-sm transition-colors duration-200"
                  >
                    {col}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-cream/25 font-body text-xs">
            © 2024 Beruang Thrift. Hak cipta dilindungi.
          </p>
          <div className="flex gap-6">
            {['Kebijakan Privasi', 'Syarat & Ketentuan'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-cream/25 hover:text-cream/50 font-body text-xs transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
