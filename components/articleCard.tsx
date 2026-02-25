import Link from 'next/link'
import Image from 'next/image'
import { Article } from '../types'

function CatPill({ category }: { category: string }) {
  const cls = `cat-${category}` || 'cat-default'
  return <span className={`cat-pill ${cls}`}>{category}</span>
}

interface Props {
  article: Article
  variant?: 'hero' | 'featured' | 'standard' | 'compact' | 'horizontal'
}

export default function ArticleCard({ article, variant = 'standard' }: Props) {
  if (variant === 'hero') {
    return (
      <Link href={`/artikel/${article.id}`} className="group block relative rounded-2xl overflow-hidden img-zoom" style={{ height: '520px' }}>
        <Image src={`https://picsum.photos/seed/${article.imageId}/1200/700`} alt={article.title} fill className="object-cover" priority />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(4,6,12,0.98) 0%, rgba(4,6,12,0.5) 50%, rgba(4,6,12,0.1) 100%)' }} />

        {/* Glass tag top */}
        <div className="absolute top-5 left-5 flex items-center gap-2">
          {article.breaking && (
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full animate-pulse"
              style={{ background: 'rgba(244,63,94,0.3)', color: '#fda4af', border: '1px solid rgba(244,63,94,0.4)', fontFamily: 'var(--font-ui)' }}>
              ● Breaking
            </span>
          )}
          <CatPill category={article.category} />
        </div>

        <div className="absolute inset-x-0 bottom-0 p-8">
          <h2
            className="text-white mb-3 group-hover:opacity-90 transition-opacity"
            style={{ fontFamily: 'var(--font-ui)', fontSize: 'clamp(1.6rem, 3vw, 2.5rem)', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em' }}
          >
            {article.title}
          </h2>
          <p className="mb-4 line-clamp-2" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.95rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, fontWeight: 300 }}>
            {article.excerpt}
          </p>
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)', fontFamily: 'var(--font-ui)' }}>
              {article.author.charAt(0)}
            </div>
            <span style={{ fontFamily: 'var(--font-ui)', fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', fontWeight: 400 }}>
              {article.author} · {article.date} · {article.readTime} baca
            </span>
          </div>
        </div>
      </Link>
    )
  }

  if (variant === 'featured') {
    return (
      <Link href={`/artikel/${article.id}`} className="group block glass glass-hover rounded-xl overflow-hidden">
        <div className="relative img-zoom" style={{ height: '200px' }}>
          <Image src={`https://picsum.photos/seed/${article.imageId}/800/480`} alt={article.title} fill className="object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(4,6,12,0.7) 0%, transparent 60%)' }} />
          <span className="absolute top-3 left-3"><CatPill category={article.category} /></span>
        </div>
        <div className="p-5">
          <h3 className="mb-2 group-hover:text-blue-400 transition-colors"
            style={{ fontFamily: 'var(--font-ui)', fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.3, color: 'var(--text-primary)' }}>
            {article.title}
          </h3>
          <p className="line-clamp-2 mb-3" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 300 }}>
            {article.excerpt}
          </p>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            {article.author} · {article.readTime} baca
          </p>
        </div>
      </Link>
    )
  }

  if (variant === 'horizontal') {
    return (
      <Link href={`/artikel/${article.id}`} className="group flex gap-4 items-start p-3 rounded-xl transition-all hover:bg-white/5">
        <div className="relative flex-shrink-0 rounded-lg overflow-hidden img-zoom" style={{ width: '90px', height: '68px' }}>
          <Image src={`https://picsum.photos/seed/${article.imageId}/300/200`} alt={article.title} fill className="object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <CatPill category={article.category} />
          <h4 className="mt-1.5 group-hover:text-blue-400 transition-colors line-clamp-2"
            style={{ fontFamily: 'var(--font-ui)', fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.3, color: 'var(--text-primary)' }}>
            {article.title}
          </h4>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            {article.date} · {article.readTime}
          </p>
        </div>
      </Link>
    )
  }

  if (variant === 'compact') {
    return (
      <Link href={`/artikel/${article.id}`} className="group flex gap-3 items-start py-3 border-b transition-all hover:opacity-80"
        style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
        <div className="flex-1">
          <CatPill category={article.category} />
          <h4 className="mt-1.5 group-hover:text-blue-400 transition-colors line-clamp-2"
            style={{ fontFamily: 'var(--font-ui)', fontSize: '0.88rem', fontWeight: 600, lineHeight: 1.3, color: 'var(--text-primary)' }}>
            {article.title}
          </h4>
          <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            {article.author} · {article.readTime} baca
          </p>
        </div>
      </Link>
    )
  }

  // standard
  return (
    <Link href={`/artikel/${article.id}`} className="group block glass glass-hover rounded-xl overflow-hidden">
      <div className="relative img-zoom" style={{ height: '175px' }}>
        <Image src={`https://picsum.photos/seed/${article.imageId}/600/350`} alt={article.title} fill className="object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(4,6,12,0.6) 0%, transparent 60%)' }} />
        <span className="absolute top-2.5 left-2.5"><CatPill category={article.category} /></span>
      </div>
      <div className="p-4">
        <h3 className="mb-2 group-hover:text-blue-400 transition-colors line-clamp-2"
          style={{ fontFamily: 'var(--font-ui)', fontSize: '1rem', fontWeight: 600, lineHeight: 1.35, color: 'var(--text-primary)' }}>
          {article.title}
        </h3>
        <p className="line-clamp-2 mb-2" style={{ fontFamily: 'var(--font-ui)', fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 300 }}>
          {article.excerpt}
        </p>
        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
          {article.author} · {article.readTime} baca
        </p>
      </div>
    </Link>
  )
}