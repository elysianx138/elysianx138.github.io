import { marked } from 'marked'

export interface BlogPost {
  slug: string
  title: string
  date: string
  summary: string
  tags: string[]
  coverEmoji: string
  accent: 'coral' | 'eido' | 'sage' | 'amber'
  readingTime: string
  contentHtml: string
  rawContent: string
}

const markdownFiles = import.meta.glob('../content/posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) {
    return { meta: {}, body: raw }
  }
  const metaBlock = match[1]
  const body = match[2]
  const meta: Record<string, string> = {}

  for (const line of metaBlock.split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '')
    meta[key] = val
  }

  return { meta, body }
}

function normalizeAssetPaths(body: string): string {
  return body.replace(/\]\(\.\/images\//g, '](/images/')
}

function estimateReadingTime(text: string): string {
  const words = text.trim().split(/\s+/).length
  const cjk = (text.match(/[\u4e00-\u9fa5]/g) || []).length
  const minutes = Math.max(1, Math.ceil((words + cjk * 0.6) / 220))
  return `${minutes} min read`
}

export function getAllPosts(): BlogPost[] {
  const posts: BlogPost[] = Object.entries(markdownFiles).map(([path, raw]) => {
    const slug = path.split('/').pop()?.replace(/\.md$/, '') || 'post'
    const { meta, body } = parseFrontmatter(raw)
    const normalizedBody = normalizeAssetPaths(body)
    const tags = (meta.tags || '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    const accent = (['coral', 'eido', 'sage', 'amber'].includes(meta.accent)
      ? meta.accent
      : 'coral') as BlogPost['accent']

    return {
      slug,
      title: meta.title || slug,
      date: meta.date || '2026-01-01',
      summary: meta.summary || '',
      tags,
      coverEmoji: meta.emoji || '✍️',
      accent,
      readingTime: estimateReadingTime(normalizedBody),
      contentHtml: marked.parse(normalizedBody, { async: false }) as string,
      rawContent: normalizedBody,
    }
  })

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug)
}

export function getRelatedPosts(current: BlogPost, allPosts: BlogPost[], limit = 3): BlogPost[] {
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()))
  return allPosts
    .filter((p) => p.slug !== current.slug)
    .map((p) => {
      const overlap = p.tags.filter((t) => currentTags.has(t.toLowerCase())).length
      return { post: p, overlap }
    })
    .sort((a, b) => (b.overlap !== a.overlap ? b.overlap - a.overlap : a.post.date < b.post.date ? 1 : -1))
    .slice(0, limit)
    .map((entry) => entry.post)
}
