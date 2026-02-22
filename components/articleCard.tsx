import Link from 'next/link'
import Image from 'next/image'
import { Article } from '../types'

const catColors: Record<string, string> = {
  Politik: '#1a3a5c',
  Ekonomi: '#2e7d32',
  Teknologi: '#4a148c',
  Olahraga: '#bf360c',
  Budaya: '#795548',
  Dunia: '#37474f',
}

function CatBadge({ category }: { category: string }) {
  return (
    <span style={{
      background: catColors[category] || '#1a1208',
      color: 'white',
      fontFamily: 'DM Sans, sans-serif',
      fontSize: '0.62rem',
      fontWeight: 700,
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      padding: '3px 10px',
      display: 'inline-block',
    }}>
      {category}
    </span>
  )
}

interface Props {
  article: Article
  variant?: 'hero' | 'featured' | 'standard' | 'compact' | 'horizontal'
}

export default function ArticleCard({ article, variant = 'standard' }: Props) {
  if (variant === 'hero') {
    return (
      <Link href={`/artikel/${article.id}`} className="group block relative" style={{ overflow: 'hidden' }}>
        <div className="relative" style={{ height: '500px' }}>
          <Image src={`https://picsum.photos/seed/${article.imageId}/1200/700`} alt={article.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" priority />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(26,18,8,0.95) 0%, rgba(26,18,8,0.4) 60%, transparent 100%)' }} />
          <div className="absolute inset-0 flex flex-col justify-end p-8">
            <div className="flex items-center gap-3 mb-3">
              {article.breaking && (
                <span className="px-3 py-1 text-white text-xs font-bold uppercase tracking-widest animate-pulse" style={{ background: '#c0392b', fontFamily: 'DM Sans, sans-serif' }}>Breaking</span>
              )}
              <CatBadge category={article.category} />
            </div>
            <h2 className="text-white mb-3" style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', fontWeight: 700, lineHeight: 1.2 }}>
              {article.title}
            </h2>
            <p className="mb-4" style={{ fontFamily: 'Source Serif 4, serif', fontSize: '1rem', color: '#e8ddc8', lineHeight: 1.6, maxWidth: '600px', opacity: 0.85 }}>
              {article.excerpt}
            </p>
            <div className="flex gap-3 text-xs" style={{ fontFamily: 'DM Sans, sans-serif', color: '#bfa06b' }}>
              <span>{article.author}</span><span>·</span><span>{article.date}</span><span>·</span><span>{article.readTime} baca</span>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  if (variant === 'featured') {
    return (
      <Link href={`/artikel/${article.id}`} className="group block">
        <div className="relative img-zoom mb-3" style={{ height: '220px' }}>
          <Image src={`https://picsum.photos/seed/${article.imageId}/800/480`} alt={article.title} fill className="object-cover" />
          <span className="absolute top-2 left-2"><CatBadge category={article.category} /></span>
        </div>
        <h3 className="mb-2 group-hover:text-red-700 transition-colors" style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.2rem', fontWeight: 700, lineHeight: 1.3, color: 'var(--ink)' }}>
          {article.title}
        </h3>
        <p className="mb-2 line-clamp-2" style={{ fontFamily: 'Source Serif 4, serif', fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {article.excerpt}
        </p>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
          {article.author} · {article.readTime} baca
        </p>
      </Link>
    )
  }

  if (variant === 'horizontal') {
    return (
      <Link href={`/artikel/${article.id}`} className="group flex gap-4 items-start">
        <div className="relative flex-shrink-0 img-zoom" style={{ width: '100px', height: '72px' }}>
          <Image src={`https://picsum.photos/seed/${article.imageId}/300/200`} alt={article.title} fill className="object-cover" />
        </div>
        <div>
          <CatBadge category={article.category} />
          <h4 className="mt-1 group-hover:text-red-700 transition-colors line-clamp-2" style={{ fontFamily: 'Playfair Display, serif', fontSize: '0.9rem', fontWeight: 700, lineHeight: 1.3, color: 'var(--ink)' }}>
            {article.title}
          </h4>
          <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {article.date} · {article.readTime}
          </p>
        </div>
      </Link>
    )
  }

  if (variant === 'compact') {
    return (
      <Link href={`/artikel/${article.id}`} className="group block py-3 border-b" style={{ borderColor: 'var(--border)' }}>
        <CatBadge category={article.category} />
        <h4 className="mt-1 group-hover:text-red-700 transition-colors" style={{ fontFamily: 'Playfair Display, serif', fontSize: '0.95rem', fontWeight: 700, lineHeight: 1.3, color: 'var(--ink)' }}>
          {article.title}
        </h4>
        <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
          {article.author} · {article.readTime} baca
        </p>
      </Link>
    )
  }

  // standard
  return (
    <Link href={`/artikel/${article.id}`} className="group block">
      <div className="relative img-zoom mb-3" style={{ height: '190px' }}>
        <Image src={`https://picsum.photos/seed/${article.imageId}/600/350`} alt={article.title} fill className="object-cover" />
        <span className="absolute top-2 left-2"><CatBadge category={article.category} /></span>
      </div>
      <h3 className="mb-2 group-hover:text-red-700 transition-colors" style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.3, color: 'var(--ink)' }}>
        {article.title}
      </h3>
      <p className="line-clamp-2 mb-2" style={{ fontFamily: 'Source Serif 4, serif', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        {article.excerpt}
      </p>
      <p style={{ fontFamily: 'DM Sans, sans-serif', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
        {article.author} · {article.readTime} baca
      </p>
    </Link>
  )
}