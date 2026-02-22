export interface Article {
  id: number
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  authorRole: string
  date: string
  readTime: string
  imageId: number
  featured?: boolean
  breaking?: boolean
  tags: string[]
}

export interface Category {
  name: string
  slug: string
  count: number
}