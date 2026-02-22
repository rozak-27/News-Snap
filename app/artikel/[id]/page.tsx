'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import Header from '../../../components/header'
import Footer from '../../../components/footer'
import ArticleCard from '../../../components/articleCard'
import { articles } from '../../../data/articles'

export default function ArticlePage() {
  const params = useParams()
  const [progress, setProgress] = useState(0)
  const [bookmarked, setBookmarked] = useState(false)
  const [fontSize, setFontSize] = useState(18)

  const articleId = Number(params.id)
  const article = articles.find((a) => a.id === articleId)
  const related = articles.filter((a) => a.id !== articleId).slice(0, 3)

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const scrolled = el.scrollTop || document.body.scrollTop
      const total = el.scrollHeight - el.clientHeight
      setProgress(total > 0 ? (scrolled / total) * 100 : 0)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!article) {
    return (
      <>
        <Header />
        <div className="max-w-3xl mx-auto px-6 py-20 text-center">
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '2rem' }}>Artikel tidak ditemukan</h1>
          <Link href="/" className="mt-6 inline-block underline" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            Kembali ke Beranda
          </Link>
        </div>
        <Footer />
      </>
    )
  }

  const paragraphs = article.content.split('\n\n').filter(Boolean)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      <div className="reading-progress" style={{ width: `${progress}%` }} />
      <Header />

      <main className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          <article className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-5" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              <Link href="/" className="hover:underline">Beranda</Link>
              <span>/</span>
              <span>{article.category}</span>
            </div>

            <div className="flex items-center gap-3 mb-4">
              {article.breaking && (
                <span className="px-3 py-1 text-white text-xs font-bold uppercase" style={{ background: '#c0392b', fontFamily: 'DM Sans, sans-serif' }}>Breaking News</span>
              )}
              <span className="text-xs font-bold uppercase tracking-widest" style={{ fontFamily: 'DM Sans, sans-serif', color: 'var(--accent-red)' }}>
                {article.category}
              </span>
            </div>

            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, lineHeight: 1.15, color: 'var(--ink)', marginBottom: '20px' }}>
              {article.title}
            </h1>

            <p style={{ fontFamily: 'Source Serif 4, serif', fontSize: '1.15rem', fontStyle: 'italic', lineHeight: 1.65, color: 'var(--text-secondary)', marginBottom: '24px' }}>
              {article.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y" style={{ borderColor: 'var(--border)', marginBottom: '28px' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center text-white font-bold text-lg" style={{ background: 'var(--ink)', fontFamily: 'Playfair Display, serif' }}>
                  {article.author.charAt(0)}
                </div>
                <div>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontWeight: 600, fontSize: '0.85rem' }}>{article.author}</p>
                  <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{article.authorRole}</p>
                </div>
              </div>
              <div className="flex items-center gap-3" style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                <span>{article.date}</span>
                <span>·</span>
                <span>{article.readTime} baca</span>
                <button onClick={() => setFontSize(Math.max(14, fontSize - 2))} className="w-7 h-7 border flex items-center justify-center text-xs font-bold hover:bg-gray-100" style={{ borderColor: 'var(--border)' }}>A-</button>
                <button onClick={() => setFontSize(Math.min(24, fontSize + 2))} className="w-7 h-7 border flex items-center justify-center text-sm font-bold hover:bg-gray-100" style={{ borderColor: 'var(--border)' }}>A+</button>
                <button onClick={() => setBookmarked(!bookmarked)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill={bookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" style={{ color: bookmarked ? 'var(--accent-red)' : 'var(--text-secondary)' }}>
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="relative mb-8 img-zoom" style={{ height: '400px' }}>
              <Image src={`https://picsum.photos/seed/${article.imageId}/1200/700`} alt={article.title} fill className="object-cover" priority />
              <p className="absolute bottom-0 left-0 right-0 px-4 py-2 text-xs" style={{ background: 'rgba(26,18,8,0.7)', color: 'var(--cream)', fontFamily: 'DM Sans, sans-serif', fontStyle: 'italic' }}>
                Foto ilustrasi · Nusantara Post / {article.author}
              </p>
            </div>

            <div className="article-body">
              {paragraphs.map((para, i) => {
                if (i === 2) {
                  return (
                    <div key={i}>
                      <p style={{ fontSize: `${fontSize}px` }}>{para}</p>
                      <blockquote className="pull-quote">"{para.slice(0, 100)}..."</blockquote>
                    </div>
                  )
                }
                return <p key={i} style={{ fontSize: `${fontSize}px` }}>{para}</p>
              })}
            </div>

            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
              {article.tags.map((tag) => (
                <span key={tag} className="px-3 py-1.5 border text-xs cursor-pointer hover:bg-gray-800 hover:text-white transition-all"
                  style={{ fontFamily: 'DM Sans, sans-serif', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-6 p-5" style={{ background: 'var(--cream-dark)' }}>
              <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', fontWeight: 600 }}>Bagikan:</span>
              {['Twitter / X', 'WhatsApp', 'Telegram', 'Salin Tautan'].map((p) => (
                <button key={p} className="px-4 py-1.5 text-xs border hover:bg-gray-800 hover:text-white transition-all"
                  style={{ fontFamily: 'DM Sans, sans-serif', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                  {p}
                </button>
              ))}
            </div>

            <div className="mt-12">
              <div className="ornament-double mb-6">
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.3rem', fontWeight: 700, paddingBottom: '4px' }}>Artikel Terkait</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {related.map((a) => (
                  <ArticleCard key={a.id} article={a} variant="standard" />
                ))}
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="sticky top-6 space-y-8">
              <div>
                <div className="ornament-double mb-4">
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, paddingBottom: '4px' }}>Berita Lainnya</h3>
                </div>
                {related.map((a) => (
                  <ArticleCard key={a.id} article={a} variant="compact" />
                ))}
              </div>
              <div className="p-5" style={{ background: 'var(--ink)' }}>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, color: 'white', marginBottom: '8px' }}>Baca Tanpa Batas</h3>
                <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.85rem', color: '#ddd0b8', opacity: 0.7, marginBottom: '16px' }}>Akses semua liputan eksklusif Nusantara Post.</p>
                <button className="w-full py-2.5 text-white text-xs font-bold uppercase tracking-widest" style={{ background: 'var(--accent-red)', fontFamily: 'DM Sans, sans-serif' }}>
                  Berlangganan
                </button>
              </div>
            </div>
          </aside>

        </div>
      </main>
      <Footer />
    </div>
  )
}