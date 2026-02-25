import Header from '../components/header'
import Footer from '../components/footer'
import SideBar from '../components/sideBar'
import ArticleCard from '../components/articleCard'
import { articles } from '../data/articles'

const GNEWS_API_KEY = process.env.GNEWS_API_KEY || ''

interface GNewsArticle {
  title: string
  description: string
  content: string
  url: string
  image: string
  publishedAt: string
  source: {
    name: string
    url: string
  }
}

async function getNews(): Promise<GNewsArticle[]> {
  try {
    const res = await fetch(
      `https://gnews.io/api/v4/top-headlines?country=id&lang=id&max=12&apikey=${GNEWS_API_KEY}`,
      { next: { revalidate: 300 } }
    )
    const data = await res.json()
    if (!data.articles) return []
    return data.articles.filter((a: GNewsArticle) => a.title && a.image)
  } catch (e) {
    console.error('Fetch error:', e)
    return []
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  })
}

function SourcePill({ name }: { name: string }) {
  return (
    <span style={{
      fontFamily: 'var(--font-ui)',
      fontSize: '0.6rem',
      fontWeight: 700,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      padding: '3px 10px',
      borderRadius: '999px',
      display: 'inline-block',
      background: 'rgba(59,130,246,0.2)',
      color: '#93c5fd',
      border: '1px solid rgba(59,130,246,0.3)',
    }}>
      {name}
    </span>
  )
}

function NoApiKey() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <Header />
      <div className="text-center px-6 py-24 max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center"
          style={{ background: 'rgba(244,63,94,0.15)', border: '1px solid rgba(244,63,94,0.3)' }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fda4af" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        </div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '12px' }}>
          API Key Belum Dikonfigurasi
        </h2>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '24px' }}>
          Daftar gratis di <strong style={{ color: 'white' }}>gnews.io</strong> lalu tambahkan ke <code style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '4px' }}>.env.local</code>
        </p>
        <div className="glass rounded-xl p-4 text-left" style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
          <p style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: '#6ee7b7' }}>
            GNEWS_API_KEY=your_key_here
          </p>
        </div>
      </div>
    </div>
  )
}

export default async function HomePage() {
  if (!GNEWS_API_KEY) return <NoApiKey />

  const news = await getNews()

  const hero = news[0]
  const secondary = news.slice(1, 4)
  const grid = news.slice(4, 12)

  if (news.length === 0) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
        <Header />
        <div className="text-center py-24">
          <p style={{ fontFamily: 'var(--font-ui)', color: 'var(--text-secondary)' }}>
            Gagal memuat berita. Periksa API key kamu.
          </p>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', position: 'relative' }}>
      <Header />

      <main style={{ position: 'relative', zIndex: 1 }}>

        {/* Hero */}
        {hero && (
          <section className="max-w-7xl mx-auto px-6 pt-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

              {/* Hero */}
              <div className="lg:col-span-8">
                <a href={hero.url} target="_blank" rel="noopener noreferrer"
                  className="group block relative rounded-2xl overflow-hidden"
                  style={{ height: '500px' }}>
                  <img src={hero.image} alt={hero.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(4,6,12,0.97) 0%, rgba(4,6,12,0.4) 55%, transparent 100%)' }} />
                  <div className="absolute inset-x-0 bottom-0 p-8">
                    <SourcePill name={hero.source.name} />
                    <h2 className="text-white mt-3 mb-3"
                      style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', fontWeight: 600, lineHeight: 1.2 }}>
                      {hero.title}
                    </h2>
                    {hero.description && (
                      <p className="mb-4 line-clamp-2"
                        style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, fontWeight: 300 }}>
                        {hero.description}
                      </p>
                    )}
                    <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>
                      {formatDate(hero.publishedAt)}
                    </p>
                  </div>
                </a>
              </div>

              {/* Secondary */}
              <div className="lg:col-span-4 flex flex-col gap-3">
                {secondary.map((article) => (
                  <a key={article.url} href={article.url} target="_blank" rel="noopener noreferrer"
                    className="group flex gap-3 items-start p-3 rounded-xl transition-all hover:bg-white/5 glass"
                    style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
                    <div className="flex-shrink-0 rounded-lg overflow-hidden" style={{ width: '88px', height: '66px' }}>
                      <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <SourcePill name={article.source.name} />
                      <h4 className="mt-1.5 group-hover:text-blue-400 transition-colors line-clamp-2"
                        style={{ fontFamily: 'var(--font-ui)', fontSize: '0.85rem', fontWeight: 600, lineHeight: 1.3, color: 'var(--text-primary)' }}>
                        {article.title}
                      </h4>
                      <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        {formatDate(article.publishedAt)}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

            </div>
          </section>
        )}

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 my-8">
          <div className="glass-divider" />
        </div>

        {/* Grid */}
        <section className="max-w-7xl mx-auto px-6 pb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 rounded-full" style={{ background: 'linear-gradient(180deg, #8b5cf6, #06b6d4)' }} />
            <h2 style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              Berita Terbaru
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {grid.map((article) => (
              <a key={article.url} href={article.url} target="_blank" rel="noopener noreferrer"
                className="group block glass rounded-xl overflow-hidden"
                style={{ border: '1px solid rgba(255,255,255,0.08)', transition: 'all 0.3s ease' }}>
                <div className="relative overflow-hidden" style={{ height: '165px' }}>
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(4,6,12,0.5) 0%, transparent 60%)' }} />
                  <span className="absolute top-2.5 left-2.5"><SourcePill name={article.source.name} /></span>
                </div>
                <div className="p-4">
                  <h3 className="mb-2 group-hover:text-blue-400 transition-colors line-clamp-2"
                    style={{ fontFamily: 'var(--font-ui)', fontSize: '0.9rem', fontWeight: 600, lineHeight: 1.35, color: 'var(--text-primary)' }}>
                    {article.title}
                  </h3>
                  {article.description && (
                    <p className="line-clamp-2 mb-2"
                      style={{ fontFamily: 'var(--font-ui)', fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 300 }}>
                      {article.description}
                    </p>
                  )}
                  <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                    {formatDate(article.publishedAt)}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </div>
  )
}