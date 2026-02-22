'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { categories } from '../data/articles'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const dateStr = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <>
      {/* Ticker */}
      <div style={{ background: '#c0392b', height: '36px', overflow: 'hidden' }} className="flex items-center">
        <div
          className="flex-shrink-0 px-4 h-full flex items-center text-white text-xs font-bold tracking-widest uppercase"
          style={{ background: 'rgba(0,0,0,0.25)', fontFamily: 'DM Sans, sans-serif' }}
        >
          TERKINI
        </div>
        <div className="overflow-hidden flex-1 relative h-full">
          <div className="animate-ticker whitespace-nowrap flex items-center h-full text-white text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
            <span className="mx-8">🔴 Bank Indonesia tahan suku bunga acuan di 6,25%</span>
            <span className="mx-4">◆</span>
            <span className="mx-8">Timnas Indonesia lolos ke final Piala AFF 2026</span>
            <span className="mx-4">◆</span>
            <span className="mx-8">Startup AI AgriSense raih pendanaan Seri B Rp 500 miliar</span>
            <span className="mx-4">◆</span>
            <span className="mx-8">Batik Pemalang masuk daftar Warisan Budaya UNESCO</span>
          </div>
        </div>
      </div>

      <header style={{ background: 'var(--cream)', borderBottom: '1px solid var(--border)' }} className={scrolled ? 'shadow-md' : ''}>
        {/* Top bar */}
        <div className="border-b py-2 px-6" style={{ borderColor: 'var(--border)' }}>
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <span style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {dateStr}
            </span>
            <div className="flex gap-4">
              {['Masuk', 'Daftar'].map((t) => (
                <button key={t} style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                  {t}
                </button>
              ))}
              <button
                className="px-3 py-1 text-white text-xs font-bold tracking-widest uppercase"
                style={{ background: 'var(--accent-red)', fontFamily: 'DM Sans, sans-serif' }}
              >
                Berlangganan
              </button>
            </div>
          </div>
        </div>

        {/* Logo */}
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div style={{ fontFamily: 'Source Serif 4, serif', fontStyle: 'italic', fontSize: '0.85rem', color: 'var(--text-secondary)', opacity: 0.7 }}>
            "Kejujuran adalah jiwa dari berita"
          </div>
          <Link href="/" className="text-center">
            <h1 style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(1.8rem, 5vw, 3rem)',
              fontWeight: 900,
              color: 'var(--ink)',
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}>
              Nusantara Post
            </h1>
            <div className="ornament-line mt-1" />
            <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.6rem', letterSpacing: '0.35em', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '4px' }}>
              Kabar Terpercaya, Setiap Hari
            </p>
          </Link>
          <div className="flex items-center gap-3">
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 hover:opacity-60 transition-opacity">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </button>
            <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 hover:opacity-60 transition-opacity md:hidden">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Search */}
        {searchOpen && (
          <div className="border-t px-6 py-3" style={{ borderColor: 'var(--border)' }}>
            <div className="max-w-xl mx-auto">
              <input
                autoFocus
                type="text"
                placeholder="Cari berita..."
                className="w-full bg-transparent border-b-2 py-2 text-lg outline-none"
                style={{ fontFamily: 'Source Serif 4, serif', borderColor: 'var(--ink)', color: 'var(--ink)' }}
              />
            </div>
          </div>
        )}

        {/* Nav */}
        <nav style={{ background: 'var(--ink)' }} className={menuOpen ? 'block' : 'hidden md:block'}>
          <div className="max-w-7xl mx-auto px-6">
            <ul className="flex flex-wrap">
              {categories.slice(1).map((cat) => (
                <li key={cat.slug}>
                  <button
                    className="px-5 py-3 text-xs font-medium uppercase tracking-widest transition-colors hover:text-yellow-300"
                    style={{ fontFamily: 'DM Sans, sans-serif', color: 'rgba(250,246,239,0.8)', letterSpacing: '0.1em' }}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>
    </>
  )
}