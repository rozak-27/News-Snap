import { articles } from '../data/articles'

const tags = ['G20', 'IKN', 'AI', 'Startup', 'Ekonomi Digital', 'Piala AFF', 'Batik', 'BRICS', 'El Niño']

export default function SideBar() {
  return (
    <aside className="space-y-6">

      {/* Trending */}
      <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #3b82f6, #06b6d4)' }} />
          <h3 style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
            Trending
          </h3>
        </div>
        <div className="space-y-4">
          {articles.slice(0, 5).map((article, i) => (
            <div key={article.id} className="flex gap-3 group cursor-pointer">
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                fontWeight: 700,
                lineHeight: 1,
                flexShrink: 0,
                marginTop: '2px',
                background: i === 0 ? 'linear-gradient(135deg, #3b82f6, #06b6d4)' : 'none',
                WebkitBackgroundClip: i === 0 ? 'text' : 'none',
                WebkitTextFillColor: i === 0 ? 'transparent' : 'rgba(255,255,255,0.15)',
                backgroundClip: i === 0 ? 'text' : 'none',
              }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {article.category}
                </p>
                <h4 className="group-hover:text-blue-400 transition-colors" style={{ fontFamily: 'var(--font-display)', fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3, marginTop: '2px' }}>
                  {article.title}
                </h4>
                <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                  {article.readTime} baca
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Subscribe */}
      <div className="rounded-2xl overflow-hidden relative" style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))', border: '1px solid rgba(59,130,246,0.2)' }}>
        <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(ellipse at top right, rgba(59,130,246,0.4), transparent 70%)' }} />
        <div className="relative p-6">
          <div className="w-8 h-8 rounded-lg mb-3 flex items-center justify-center" style={{ background: 'rgba(59,130,246,0.3)' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#93c5fd" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600, color: 'white', marginBottom: '6px' }}>
            Akses Premium
          </h3>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.82rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.6, marginBottom: '16px', fontWeight: 300 }}>
            Baca tanpa batas, tanpa iklan. Liputan mendalam eksklusif.
          </p>
          <button className="w-full py-2.5 rounded-xl font-semibold text-xs tracking-wider uppercase text-white transition-opacity hover:opacity-85"
            style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', fontFamily: 'var(--font-ui)', letterSpacing: '0.1em' }}>
            Mulai Gratis 7 Hari
          </button>
        </div>
      </div>

      {/* Tags */}
      <div className="glass rounded-2xl p-5" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-5 rounded-full" style={{ background: 'linear-gradient(180deg, #8b5cf6, #06b6d4)' }} />
          <h3 style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
            Topik Hangat
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <button key={tag}
              className="px-3 py-1.5 rounded-full text-xs transition-all hover:bg-white/15"
              style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-secondary)' }}>
              #{tag}
            </button>
          ))}
        </div>
      </div>

    </aside>
  )
}