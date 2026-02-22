import Header from '../components/header'
import Footer from '../components/footer'
import SideBar from '../components/sideBar'
import ArticleCard from '../components/articleCard'
import { articles } from '../data/articles'

const heroArticle = articles[0]
const featuredArticles = articles.slice(1, 4)
const gridArticles = articles.slice(4, 8)

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      <Header />

      <main>
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-6 pt-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <ArticleCard article={heroArticle} variant="hero" />
            </div>
            <div className="lg:col-span-4 border-l flex flex-col" style={{ borderColor: 'var(--border)' }}>
              {featuredArticles.map((article, i) => (
                <div key={article.id} className={`px-5 ${i < featuredArticles.length - 1 ? 'pb-5 mb-5 border-b' : ''}`} style={{ borderColor: 'var(--border)' }}>
                  <ArticleCard article={article} variant="horizontal" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-7xl mx-auto px-6 my-8">
          <div className="ornament-line" />
        </div>

        {/* Content + Sidebar */}
        <section className="max-w-7xl mx-auto px-6 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              {/* Berita Pilihan */}
              <div className="ornament-double mb-6">
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', fontWeight: 700, paddingBottom: '4px' }}>
                  Berita Pilihan
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                {featuredArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} variant="featured" />
                ))}
              </div>

              {/* Pull quote */}
              <div className="pull-quote my-8">
                "Jurnalisme yang baik adalah ketika kita berani memberitakan yang benar, bukan yang mudah."
              </div>

              {/* Berita Terbaru */}
              <div className="ornament-double mb-6">
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.4rem', fontWeight: 700, paddingBottom: '4px' }}>
                  Berita Terbaru
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {gridArticles.map((article) => (
                  <ArticleCard key={article.id} article={article} variant="standard" />
                ))}
              </div>

              {/* Load more */}
              <div className="text-center mt-12">
                <button
                  className="px-10 py-3 border-2 text-sm font-bold uppercase tracking-widest transition-all hover:bg-[var(--ink)] hover:text-white"
                  style={{ fontFamily: 'DM Sans, sans-serif', borderColor: 'var(--ink)', color: 'var(--ink)', letterSpacing: '0.15em' }}
                >
                  Muat Lebih Banyak
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-6">
                <SideBar />
              </div>
            </div>
          </div>
        </section>

        {/* Dark section */}
        <section style={{ background: 'var(--ink)', padding: '60px 0' }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center gap-4 mb-8">
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', fontWeight: 700, color: 'white' }}>
                Semua Kategori
              </h2>
              <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.15)' }} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-px" style={{ background: 'rgba(255,255,255,0.08)' }}>
              {articles.map((article) => (
                <div key={article.id} className="p-5 group cursor-pointer" style={{ background: 'var(--ink)' }}>
                  <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.62rem', color: '#b8860b', textTransform: 'uppercase', letterSpacing: '0.15em', display: 'block', marginBottom: '8px' }}>
                    {article.category}
                  </span>
                  <h4 className="group-hover:opacity-60 transition-opacity" style={{ fontFamily: 'Playfair Display, serif', fontSize: '0.9rem', fontWeight: 700, color: 'var(--cream)', lineHeight: 1.35 }}>
                    {article.title}
                  </h4>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.7rem', color: 'var(--cream)', opacity: 0.3, marginTop: '8px' }}>
                    {article.readTime}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}