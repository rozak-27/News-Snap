import { NextRequest, NextResponse } from 'next/server'

const GNEWS_API_KEY = process.env.GNEWS_API_KEY || ''
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || ''

const CATEGORY_MAP: Record<string, string> = {
  'politik': 'politics',
  'ekonomi': 'business',
  'teknologi': 'technology',
  'olahraga': 'sports',
  'hiburan': 'entertainment',
  'kesehatan': 'health',
  'dunia': 'world',
  'semua': 'general',
}

async function fetchNews(category: string) {
  const gnewsCategory = CATEGORY_MAP[category] || 'general'
  const url = `https://gnews.io/api/v4/top-headlines?category=${gnewsCategory}&country=id&lang=id&max=10&apikey=${GNEWS_API_KEY}`
  const res = await fetch(url, { next: { revalidate: 300 } })
  const data = await res.json()
  return data.articles || []
}

async function generateInsight(articles: any[]) {
  if (!GEMINI_API_KEY) {
    console.log('No Gemini API key')
    return null
  }

  console.log('Calling Gemini with', articles.length, 'articles')

  const articlesSummary = articles
    .slice(0, 8)
    .map((a: any, i: number) => `${i + 1}. ${a.title}\n${a.description || ''}`)
    .join('\n\n')

  const prompt = `Kamu adalah analis berita profesional Indonesia. Berdasarkan artikel-artikel berita berikut, berikan analisis dalam format JSON yang valid.

ARTIKEL:
${articlesSummary}

Berikan respons HANYA dalam format JSON berikut (tanpa markdown, tanpa komentar, langsung JSON):
{
  "summary": "Ringkasan singkat 2-3 kalimat tentang tema utama berita hari ini",
  "simplified": "Penjelasan sederhana untuk pembaca umum, 2-3 kalimat",
  "analysis": "Analisis mendalam tentang tren dan konteks, 3-4 kalimat",
  "impact": "Dampak potensial bagi masyarakat Indonesia, 2-3 kalimat",
  "keywords": ["kata kunci 1", "kata kunci 2", "kata kunci 3", "kata kunci 4", "kata kunci 5"],
  "sentiment": "positif",
  "urgency": "sedang"
}`

  try {
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048,
          }
        })
      }
    )

    const data = await res.json()
    console.log('Gemini status:', res.status)

    if (!res.ok) {
      console.error('Gemini error:', JSON.stringify(data))
      return null
    }

    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''
    console.log('Gemini text:', text.slice(0, 100))

    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
    return JSON.parse(cleaned)
  } catch (e) {
    console.error('Gemini failed:', e)
    return null
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get('category') || 'semua'

  try {
    const articles = await fetchNews(category)

    let insight = null
    if (articles.length > 0 && GEMINI_API_KEY) {
      insight = await generateInsight(articles)
    }

    return NextResponse.json({ articles, insight, category })
  } catch (error) {
    console.error('Route error:', error)
    return NextResponse.json({ error: 'Gagal memuat berita' }, { status: 500 })
  }
}
