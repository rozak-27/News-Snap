import { Article } from '../types/newsTypes'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'block',
        background: 'white',
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        overflow: 'hidden',
        transition: 'all 0.2s',
        textDecoration: 'none',
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement
        el.style.boxShadow = '0 4px 20px rgba(0,0,0,0.08)'
        el.style.transform = 'translateY(-2px)'
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement
        el.style.boxShadow = 'none'
        el.style.transform = 'none'
      }}
    >
      {article.image && (
        <div style={{ position: 'relative', overflow: 'hidden', height: '160px' }}>
          <img
            src={article.image}
            alt={article.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
          />
          <span style={{
            position: 'absolute', top: '10px', left: '10px',
            fontFamily: 'var(--font-ui)', fontSize: '0.6rem', fontWeight: 700,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            padding: '3px 8px', borderRadius: '4px',
            background: 'rgba(0,0,0,0.6)', color: 'white',
          }}>
            {article.source.name}
          </span>
        </div>
      )}

      <div style={{ padding: '14px' }}>
        <h3 style={{
          fontFamily: 'var(--font-ui)', fontSize: '0.88rem', fontWeight: 600,
          lineHeight: 1.4, color: '#111827', marginBottom: '8px',
          display: '-webkit-box', WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {article.title}
        </h3>

        {article.description && (
          <p style={{
            fontFamily: 'var(--font-ui)', fontSize: '0.76rem', color: '#6b7280',
            lineHeight: 1.6, marginBottom: '10px',
            display: '-webkit-box', WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical', overflow: 'hidden',
          }}>
            {article.description}
          </p>
        )}

        <p style={{ fontFamily: 'var(--font-ui)', fontSize: '0.68rem', color: '#9ca3af' }}>
          {formatDate(article.publishedAt)}
        </p>
      </div>
    </a>
  )
}