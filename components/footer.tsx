export default function Footer() {
  const links = {
    'Tentang Kami': ['Redaksi', 'Visi & Misi', 'Karir', 'Kontak'],
    'Layanan': ['Berlangganan', 'Newsletter', 'Arsip', 'Podcast'],
    'Kebijakan': ['Privasi', 'Syarat & Ketentuan', 'Kode Etik'],
  }

  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--cream)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem', fontWeight: 900 }}>
              Nusantara Post
            </h2>
            <div style={{ height: '2px', width: '60px', background: 'var(--accent-red)', margin: '12px 0 16px' }} />
            <p style={{ fontFamily: 'Source Serif 4, serif', fontSize: '0.9rem', color: '#ddd0b8', lineHeight: 1.7, opacity: 0.7, marginBottom: '20px' }}>
              Portal berita independen yang menyajikan liputan mendalam dan informasi terpercaya untuk masyarakat Indonesia.
            </p>
            {/* Newsletter */}
            <div className="flex">
              <input
                type="email"
                placeholder="email@anda.com"
                className="flex-1 px-4 py-2 text-sm outline-none"
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'var(--cream)', fontFamily: 'DM Sans, sans-serif' }}
              />
              <button
                className="px-4 py-2 text-xs font-bold uppercase tracking-widest"
                style={{ background: 'var(--accent-red)', color: 'white', fontFamily: 'DM Sans, sans-serif' }}
              >
                Daftar
              </button>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-5 grid grid-cols-3 gap-8">
            {Object.entries(links).map(([section, items]) => (
              <div key={section}>
                <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.4, marginBottom: '16px' }}>
                  {section}
                </h4>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item}>
                      <button style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', color: '#ddd0b8', opacity: 0.7 }} className="hover:opacity-100 transition-opacity">
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social */}
          <div className="md:col-span-3">
            <h4 style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', letterSpacing: '0.15em', textTransform: 'uppercase', opacity: 0.4, marginBottom: '16px' }}>
              Media Sosial
            </h4>
            {['Twitter / X', 'Instagram', 'YouTube', 'TikTok'].map((s) => (
              <button key={s} className="block w-full text-left py-2 hover:opacity-100 transition-opacity"
                style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', color: '#ddd0b8', opacity: 0.7, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'var(--cream)', opacity: 0.4 }}>
            © 2026 Nusantara Post. Seluruh hak cipta dilindungi undang-undang.
          </p>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'var(--cream)', opacity: 0.3, fontStyle: 'italic' }}>
            Anggota Dewan Pers Indonesia
          </p>
        </div>
      </div>
    </footer>
  )
}