'use client'

import { useState } from 'react'
import Link from 'next/link'

const navItems = ['Politik', 'Ekonomi', 'Teknologi', 'Olahraga', 'Budaya', 'Dunia']

export default function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [active, setActive] = useState('')

  const now = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  })

  return (
    <header
      style={{
        background: 'rgba(8,12,20,0.85)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Top bar */}
        <div className="flex justify-between items-center py-2 border-b" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
          <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 300 }}>
            {now}
          </span>
        </div>

        {/* Logo centered */}
        <div className="flex justify-center items-center py-6 relative">
          <div className="absolute left-0">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-full transition-all hover:bg-white/10"
              style={{ color: 'var(--text-secondary)' }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </button>
          </div>

          <Link href="/" className="text-center">
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 5vw, 3.2rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                lineHeight: 1,
                background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.75) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Nusantara Post
            </h1>
            <div className="mt-2 mx-auto" style={{ height: '1px', width: '120px', background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.8), rgba(6,182,212,0.8), transparent)' }} />
            <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.55rem', letterSpacing: '0.45em', color: 'var(--text-muted)', marginTop: '6px', textTransform: 'uppercase' }}>
              Kabar Terpercaya · Setiap Hari
            </p>
          </Link>

          <div className="absolute right-0">
            <button className="p-2 rounded-full transition-all hover:bg-white/10" style={{ color: 'var(--text-secondary)' }}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
          </div>
        </div>

        {/* Search */}
        {searchOpen && (
          <div className="pb-3">
            <div className="max-w-lg mx-auto relative">
              <input
                autoFocus
                type="text"
                placeholder="Cari berita..."
                className="w-full px-5 py-3 text-sm outline-none rounded-xl"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', color: 'white', fontFamily: 'var(--font-ui)' }}
              />
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="flex items-center justify-center gap-1 pb-2">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => setActive(active === item ? '' : item)}
              className="px-4 py-2 rounded-lg transition-all"
              style={{
                fontFamily: 'var(--font-ui)',
                letterSpacing: '0.08em',
                fontSize: '0.7rem',
                fontWeight: 500,
                textTransform: 'uppercase',
                color: active === item ? 'white' : 'var(--text-secondary)',
                background: active === item ? 'rgba(59,130,246,0.2)' : 'transparent',
                border: active === item ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent',
              }}
            >
              {item}
            </button>
          ))}
        </nav>

      </div>
    </header>
  )
}