'use client'

import { useState, useEffect } from 'react'
import ArticleCard from '../components/articleCard'
import InsightPanel from '../components/insightPanel'
import { Article, Insight, CATEGORIES } from '../types/newsTypes'

export default function HomePage() {
  const [category, setCategory] = useState('semua')
  const [articles, setArticles] = useState<Article[]>([])
  const [insight, setInsight] = useState<Insight | null>(null)
  const [loading, setLoading] = useState(true)
  const [insightLoading, setInsightLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchData = async (cat: string) => {
    setLoading(true)
    setInsightLoading(true)
    setInsight(null)
    setError('')
    try {
      const res = await fetch(`/api/news?category=${cat}`)
      const data = await res.json()
      if (data.error) setError(data.error)
      else {
        setArticles(data.articles || [])
        setInsight(data.insight || null)
      }
    } catch {
      setError('Gagal terhubung ke server')
    } finally {
      setLoading(false)
      setInsightLoading(false)
    }
  }

  useEffect(() => { fetchData(category) }, [category])

  const heroArticle = articles[0]
  const restArticles = articles.slice(1)

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb' }}>

      {/* Header */}
      <header style={{ background: 'white', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>

          {/* Logo */}
          <div style={{ padding: '16px 0 12px', textAlign: 'center', borderBottom: '1px solid #f3f4f6' }}>
            <h1 style={{
              fontFamily: 'var(--font-ui)',
              fontSize: 'clamp(1.6rem, 4vw, 2.4rem)',
              fontWeight: 700,
              color: '#111827',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}>
              SNAP NEWS
            </h1>
          </div>

          {/* Categories */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', padding: '10px 0', flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                style={{
                  padding: '6px 16px',
                  borderRadius: '999px',
                  fontFamily: 'var(--font-ui)',
                  fontSize: '0.78rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  border: 'none',
                  color: category === cat.id ? 'white' : '#374151',
                  background: category === cat.id ? '#111827' : 'transparent',
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>
      </header>

      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '24px' }}>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '14px', marginBottom: '20px', textAlign: 'center' }}>
            <p style={{ fontFamily: 'var(--font-ui)', color: '#dc2626', fontSize: '0.9rem' }}>{error}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

          {/* Articles - left */}
          <div className="lg:col-span-8">

            {/* Hero article */}
            {loading ? (
              <div className="animate-pulse" style={{ height: '400px', background: '#e5e7eb', borderRadius: '16px', marginBottom: '20px' }} />
            ) : heroArticle ? (
              <a
                href={heroArticle.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'block', position: 'relative', borderRadius: '16px', overflow: 'hidden', height: '400px', marginBottom: '20px', textDecoration: 'none' }}
                onMouseEnter={e => { const img = e.currentTarget.querySelector('img') as HTMLImageElement; if (img) img.style.transform = 'scale(1.04)' }}
                onMouseLeave={e => { const img = e.currentTarget.querySelector('img') as HTMLImageElement; if (img) img.style.transform = 'scale(1)' }}
              >
                {heroArticle.image && (
                  <img src={heroArticle.image} alt={heroArticle.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }} />
                )}
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.2) 60%, transparent 100%)' }} />
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '28px' }}>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '3px 10px', borderRadius: '4px', background: 'rgba(255,255,255,0.2)', color: 'white' }}>
                    {heroArticle.source.name}
                  </span>
                  <h2 style={{ fontFamily: 'var(--font-ui', fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)', fontWeight: 700, color: 'white', lineHeight: 1.25, marginTop: '10px', marginBottom: '8px' }}>
                    {heroArticle.title}
                  </h2>
                  {heroArticle.description && (
                    <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.88rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                      {heroArticle.description}
                    </p>
                  )}
                  <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', marginTop: '10px' }}>
                    {new Date(heroArticle.publishedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </p>
                </div>
              </a>
            ) : null}

            {/* Article grid */}
            {loading ? (
              <div className="grid grid-cols-2 gap-4">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="animate-pulse" style={{ height: '200px', background: '#e5e7eb', borderRadius: '12px' }} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {restArticles.map(article => (
                  <ArticleCard key={article.url} article={article} />
                ))}
              </div>
            )}

          </div>

          {/* Insight - right */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              <InsightPanel insight={insight} loading={insightLoading} />
            </div>
          </div>

        </div>
      </main>

      <footer style={{ borderTop: '1px solid #e5e7eb', padding: '20px', textAlign: 'center', background: 'white', marginTop: '32px' }}>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.75rem', color: '#9ca3af' }}>
          © 2026 Nusantara Post · Berita dari GNews
        </p>
      </footer>

    </div>
  )
}