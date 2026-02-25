const links = {
  'Tentang': ['Redaksi', 'Visi & Misi', 'Karir', 'Kontak'],
  'Layanan': ['Premium', 'Newsletter', 'Podcast', 'Arsip'],
  'Kebijakan': ['Privasi', 'Syarat & Ketentuan', 'Kode Etik'],
}

export default function Footer() {
  return (
    <footer style={{ background: 'rgba(4,6,12,0.8)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

          {/* Brand */}
          <div className="md:col-span-4">
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'white', marginBottom: '8px' }}>
              Nusantara Post
            </h2>
            <div style={{ height: '1px', width: '48px', background: 'linear-gradient(90deg, #3b82f6, #06b6d4)', marginBottom: '16px' }} />
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7, fontWeight: 300, marginBottom: '24px' }}>
              Portal berita independen yang menyajikan liputan mendalam dan informasi terpercaya untuk masyarakat Indonesia.
            </p>
            <div className="flex rounded-xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
              <input type="email" placeholder="Email kamu..."
                className="flex-1 px-4 py-2.5 text-sm outline-none"
                style={{ background: 'rgba(255,255,255,0.05)', color: 'white', fontFamily: 'var(--font-ui)' }} />
              <button className="px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-80"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', fontFamily: 'var(--font-ui)' }}>
                Daftar
              </button>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-5 grid grid-cols-3 gap-6">
            {Object.entries(links).map(([section, items]) => (
              <div key={section}>
                <h4 style={{ fontFamily: 'var(--font-ui)', fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '14px', fontWeight: 700 }}>
                  {section}
                </h4>
                <ul className="space-y-2.5">
                  {items.map((item) => (
                    <li key={item}>
                      <button style={{ fontFamily: 'var(--font-ui)', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 300 }} className="hover:text-white transition-colors">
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
            <h4 style={{ fontFamily: 'var(--font-ui)', fontSize: '0.62rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '14px', fontWeight: 700 }}>
              Ikuti Kami
            </h4>
            <div className="space-y-2">
              {[
                { name: 'Twitter / X', handle: '@nusantarapost' },
                { name: 'Instagram', handle: '@nusantarapost' },
                { name: 'YouTube', handle: 'Nusantara Post' },
                { name: 'TikTok', handle: '@nusantarapost' },
              ].map((s) => (
                <button key={s.name} className="w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all hover:bg-white/5 group">
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 400 }} className="group-hover:text-white transition-colors">
                    {s.name}
                  </span>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {s.handle}
                  </span>
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 300 }}>
            © 2026 Nusantara Post. Seluruh hak cipta dilindungi.
          </p>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 300 }}>
            Anggota Dewan Pers Indonesia
          </p>
        </div>
      </div>
    </footer>
  )
}