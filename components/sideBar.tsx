import { articles, categories } from '../data/articles'

const tags = ['G20', 'Pilkada 2027', 'IKN', 'AI', 'Ekonomi Digital', 'Piala AFF', 'Batik', 'BRICS', 'Startup']

export default function SideBar() {
  return (
    <aside className="space-y-10">
      {/* Trending */}
      <div>
        <div className="ornament-double mb-5">
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, color: 'var(--ink)', paddingBottom: '4px' }}>
            Paling Banyak Dibaca
          </h3>
        </div>
        <div className="space-y-5">
          {articles.slice(0, 5).map((article, i) => (
            <div key={article.id} className="flex gap-3 items-start group cursor-pointer">
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '2.2rem', fontWeight: 900, color: i === 0 ? 'var(--accent-red)' : 'var(--border)', lineHeight: 1, flexShrink: 0 }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {article.category}
                </span>
                <h4 className="group-hover:text-red-700 transition-colors" style={{ fontFamily: 'Playfair Display, serif', fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink)', lineHeight: 1.3, marginTop: '2px' }}>
                  {article.title}
                </h4>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '3px' }}>
                  {article.readTime} baca
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subscribe */}
      <div className="p-5" style={{ background: 'var(--ink)' }}>
        <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, color: 'white', marginBottom: '8px' }}>
          Baca Tanpa Batas
        </h3>
        <p style={{ fontFamily: 'Source Serif 4, serif', fontSize: '0.85rem', color: '#ddd0b8', lineHeight: 1.6, opacity: 0.7, marginBottom: '16px' }}>
          Akses seluruh arsip dan liputan eksklusif hanya dengan berlangganan.
        </p>
        <button className="w-full py-2.5 font-bold text-xs tracking-widest uppercase text-white" style={{ background: 'var(--accent-red)', fontFamily: 'DM Sans, sans-serif', letterSpacing: '0.15em' }}>
          Berlangganan Sekarang
        </button>
        <p className="text-center mt-2" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.68rem', color: 'var(--cream)', opacity: 0.3 }}>
          Mulai dari Rp 29.000 / bulan
        </p>
      </div>

      {/* Tags */}
      <div>
        <div className="ornament-double mb-4">
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, color: 'var(--ink)', paddingBottom: '4px' }}>
            Topik Hangat
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button key={tag} className="px-3 py-1.5 border hover:bg-[var(--ink)] hover:text-white transition-all"
              style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.72rem', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* Rubrik */}
      <div>
        <div className="ornament-double mb-4">
          <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, color: 'var(--ink)', paddingBottom: '4px' }}>
            Rubrik
          </h3>
        </div>
        <ul>
          {categories.slice(1).map((cat) => (
            <li key={cat.slug} className="border-b" style={{ borderColor: 'var(--border)' }}>
              <button className="w-full flex justify-between items-center py-2.5 hover:text-red-700 transition-colors">
                <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', fontWeight: 500 }}>{cat.name}</span>
                <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{cat.count} artikel</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  )
}