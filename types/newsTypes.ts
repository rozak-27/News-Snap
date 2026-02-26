export interface Article {
  title: string
  description: string
  url: string
  image: string
  publishedAt: string
  source: { name: string; url: string }
}

export interface Insight {
  summary: string
  simplified: string
  analysis: string
  impact: string
  keywords: string[]
  sentiment: string
  urgency: string
}

export const CATEGORIES = [
  { id: 'semua', label: 'Semua' },
  { id: 'politik', label: 'Politik' },
  { id: 'ekonomi', label: 'Ekonomi' },
  { id: 'teknologi', label: 'Teknologi' },
  { id: 'olahraga', label: 'Olahraga' },
  { id: 'kesehatan', label: 'Kesehatan' },
  { id: 'hiburan', label: 'Hiburan' },
  { id: 'dunia', label: 'Dunia' },
]