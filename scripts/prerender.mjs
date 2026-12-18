import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { marked } from 'marked'

const rootDir = fileURLToPath(new URL('../', import.meta.url))
const distDir = resolve(rootDir, 'dist')
const postsDir = resolve(rootDir, 'src/content/posts')
const siteConfigPath = resolve(rootDir, 'src/site.config.ts')

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeXml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

async function readSiteConfig() {
  const raw = await readFile(siteConfigPath, 'utf8')
  const readConst = (name, fallback = '') => {
    const m = raw.match(new RegExp(`export const ${name}\\s*=\\s*(?:\\r?\\n\\s*)?['"\`]([^'"\`]+)['"\`]`))
    return m ? m[1].trim() : fallback
  }
  return {
    SITE_URL: readConst('SITE_URL', 'https://elysianx138.github.io').replace(/\/+$/, ''),
    SITE_NAME: readConst('SITE_NAME', 'elysianx'),
    SITE_AUTHOR: readConst('SITE_AUTHOR', 'elysianx'),
    SITE_TITLE: readConst('SITE_TITLE', 'ElysianX 的个人博客｜独立开发、技术笔记与商业史'),
    SITE_DESCRIPTION: readConst(
      'SITE_DESCRIPTION',
      '我是 ElysianX，在这里分享 C++ 和系统编程笔记、开源项目与独立游戏开发经验，也在「奥德修斯的长夜」专栏写商业史和人的决策。'
    ),
    DEFAULT_OG_IMAGE: readConst('DEFAULT_OG_IMAGE', '/avatar.jpg'),
  }
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) return { meta: {}, body: raw }
  const meta = {}
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':')
    if (idx === -1) continue
    const key = line.slice(0, idx).trim()
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '')
    meta[key] = val
  }
  return { meta, body: match[2] }
}

function estimateReadingTime(text) {
  const words = text.trim().split(/\s+/).length
  const cjk = (text.match(/[\u4e00-\u9fa5]/g) || []).length
  const minutes = Math.max(1, Math.ceil((words + cjk * 0.6) / 220))
  return `${minutes} min read`
}

function extractFirstImage(body, siteUrl, fallbackPath) {
  const mdMatch = body.match(/!\[[^\]]*\]\(([^)\s]+)\)/)
  if (mdMatch) {
    const src = mdMatch[1]
    if (/^https?:\/\//i.test(src)) return src
    return `${siteUrl}${src.startsWith('/') ? src : `/${src.replace(/^\.\//, '')}`}`
  }
  return `${siteUrl}${fallbackPath.startsWith('/') ? fallbackPath : `/${fallbackPath}`}`
}

async function loadPosts(config) {
  const files = (await readdir(postsDir)).filter((f) => f.endsWith('.md'))
  const posts = []
  for (const file of files) {
    const slug = file.replace(/\.md$/, '')
    const raw = await readFile(resolve(postsDir, file), 'utf8')
    const { meta, body } = parseFrontmatter(raw)
    const normalizedBody = body.replace(/\]\(\.\/images\//g, '](/images/')
    const tags = (meta.tags || '')
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
    const contentHtml = marked.parse(normalizedBody, { async: false })
    posts.push({
      slug,
      title: meta.title || slug,
      date: meta.date || '2026-01-01',
      updated: meta.updated || meta.date || '2026-01-01',
      doocs: meta.doocs,
      summary: meta.summary || '',
      tags,
      readingTime: estimateReadingTime(normalizedBody),
      contentHtml,
      ogImage: extractFirstImage(normalizedBody, config.SITE_URL, config.DEFAULT_OG_IMAGE),
    })
  }
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}

function renderShellHeader() {
  return `<header class="border-b border-[var(--border-soft)]"><nav aria-label="Primary navigation" class="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3.5"><a href="/" class="font-display text-base font-bold">ElysianX</a><div class="flex gap-4 text-sm"><a href="/">首页</a><a href="/writing/">文章</a><a href="/projects/">项目与简历</a><a href="/products/">资源与商店</a></div></nav></header>`
}

function renderShellFooter(config) {
  const year = new Date().getFullYear()
  return `<footer class="border-t border-[var(--border-soft)] py-8"><div class="mx-auto flex max-w-4xl justify-between px-5 text-xs"><span>© ${year} ${escapeHtml(config.SITE_NAME)}</span><div class="flex gap-4"><a href="/rss.xml">RSS</a><a href="/sitemap.xml">Sitemap</a><a href="https://github.com/elysianx138">GitHub</a></div></div></footer>`
}

function buildPageHtml(template, { title, description, canonicalUrl, ogType = 'website', ogImage, jsonLd, bodyHtml }) {
  let html = template
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
  html = html.replace(
    /<meta\s+name="description"[^>]*\/?>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  )

  const headTags = [
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`,
    `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ')

  html = html.replace('</head>', `    ${headTags}\n  </head>`)
  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`)
  return html
}

async function run() {
  const config = await readSiteConfig()
  const template = await readFile(resolve(distDir, 'index.html'), 'utf8')
  const posts = await loadPosts(config)
  const defaultOgImage = `${config.SITE_URL}${config.DEFAULT_OG_IMAGE}`

  // Preserve SPA fallback 404.html before injecting root content
  await writeFile(resolve(distDir, '404.html'), template, 'utf8')

  const personEntity = {
    '@type': 'Person',
    name: config.SITE_AUTHOR,
    url: `${config.SITE_URL}/`,
    sameAs: [
      'https://github.com/elysianx138',
      'https://x.com/Elysianx1f',
      'https://dev.to/elysianx138/',
      'https://elysianx1f.itch.io',
    ],
  }

  // 1. Homepage (/)
  const homeBody = `<div class="flex min-h-screen flex-col">${renderShellHeader()}<main class="mx-auto max-w-4xl flex-1 px-5 py-12"><section><h1>${escapeHtml(config.SITE_NAME)}</h1><p>${escapeHtml(config.SITE_DESCRIPTION)}</p><p><a href="/projects/#dragonbench">DragonBench · Minecraft 多智能体协作评测</a> · <a href="https://github.com/elysianx138/c7s">c7s · 创作者数据分析</a> · <a href="/products/">资源与商店</a> · <a href="/writing/">全部文章</a> · <a href="/rss.xml">RSS</a></p></section><section><h2>最新文章</h2><ul>${posts
    .slice(0, 5)
    .map(
      (p) =>
        `<li><a href="/posts/${encodeURIComponent(p.slug)}/">${escapeHtml(p.title)}</a> <span>${escapeHtml(p.date)}</span><p>${escapeHtml(p.summary)}</p></li>`
    )
    .join('')}</ul></section></main>${renderShellFooter(config)}</div>`

  const homeHtml = buildPageHtml(template, {
    title: config.SITE_TITLE,
    description: config.SITE_DESCRIPTION,
    canonicalUrl: `${config.SITE_URL}/`,
    ogType: 'website',
    ogImage: defaultOgImage,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: config.SITE_NAME,
          url: `${config.SITE_URL}/`,
          description: config.SITE_DESCRIPTION,
          author: personEntity,
        },
        personEntity,
      ],
    },
    bodyHtml: homeBody,
  })
  await writeFile(resolve(distDir, 'index.html'), homeHtml, 'utf8')

  // 2. Writing Archive (/writing/)
  const writingDir = resolve(distDir, 'writing')
  await mkdir(writingDir, { recursive: true })
  const writingBody = `<div class="flex min-h-screen flex-col">${renderShellHeader()}<main class="mx-auto max-w-4xl flex-1 px-5 py-10"><h1>文章归档</h1><ul>${posts
    .map(
      (p) =>
        `<li><h2><a href="/posts/${encodeURIComponent(p.slug)}/">${escapeHtml(p.title)}</a></h2><p>${escapeHtml(p.date)} · ${escapeHtml(p.tags.join(', '))}</p><p>${escapeHtml(p.summary)}</p></li>`
    )
    .join('')}</ul></main>${renderShellFooter(config)}</div>`

  await writeFile(
    resolve(writingDir, 'index.html'),
    buildPageHtml(template, {
      title: `文章归档 — ${config.SITE_NAME}`,
      description: config.SITE_DESCRIPTION,
      canonicalUrl: `${config.SITE_URL}/writing/`,
      ogType: 'website',
      ogImage: defaultOgImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `文章归档 — ${config.SITE_NAME}`,
        url: `${config.SITE_URL}/writing/`,
        author: personEntity,
      },
      bodyHtml: writingBody,
    }),
    'utf8'
  )

  // 3. Projects & Resume (/projects/)
  const projectsDir = resolve(distDir, 'projects')
  await mkdir(projectsDir, { recursive: true })
  const projectsBody = `<div class="flex min-h-screen flex-col">${renderShellHeader()}<main class="mx-auto max-w-4xl flex-1 px-5 py-10"><h1>项目与工程履历</h1><h2 id="dragonbench">DragonBench · Minecraft 多智能体协作评测</h2><p>我在开发 DragonBench，让四个智能体在 Minecraft 生存模式中组队挑战末影龙。它们可以选择不同路线，我用任务进度、耗时和成本比较各队的长期规划能力。近期也在 LiveCraft 中测试自研技能对单个智能体建房的影响。</p><a href="https://github.com/elysianx138/Multi-Agent-MC-Community">GitHub 私有仓库（仅限获邀成员）</a><p>C++ / Linux 系统工程、Vetra-UI (Vue 3 液态玻璃组件库)、awesome-extracting-asset-skill、Mini_Dispatch、Eido，以及 openmed / Prism-platform / RAG-CHAT 开源贡献。</p><p>联系邮箱：elysianx138@gmail.com</p></main>${renderShellFooter(config)}</div>`
  await writeFile(
    resolve(projectsDir, 'index.html'),
    buildPageHtml(template, {
      title: `项目与简历 — ${config.SITE_NAME}`,
      description: 'ElysianX 的 DragonBench 多智能体评测、开源项目（Vetra-UI、Agent Skill、ROS2 调度仿真）、社区 PR 与独立游戏作品集。',
      canonicalUrl: `${config.SITE_URL}/projects/`,
      ogType: 'profile',
      ogImage: defaultOgImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        url: `${config.SITE_URL}/projects/`,
        mainEntity: personEntity,
      },
      bodyHtml: projectsBody,
    }),
    'utf8'
  )

  // 4. Products (/products/)
  const productsDir = resolve(distDir, 'products')
  await mkdir(productsDir, { recursive: true })
  const productsBody = `<div class="flex min-h-screen flex-col">${renderShellHeader()}<main class="mx-auto max-w-4xl flex-1 px-5 py-10"><h1>资源与商业产品</h1><ul><li>Vetra-UI 整站源码模板包（Vue 3）</li><li>Vetra-UI — Vue 3 液态玻璃组件库（开源免费）</li><li>AI 游戏资产提取 Agent Skill（开源免费）</li><li>Eido — 私密 OC 创作工作室</li></ul></main>${renderShellFooter(config)}</div>`
  await writeFile(
    resolve(productsDir, 'index.html'),
    buildPageHtml(template, {
      title: `资源与商店 — ${config.SITE_NAME}`,
      description: 'elysianx 的开源工具、Vue 3 商业源码模板与数字开发资源。',
      canonicalUrl: `${config.SITE_URL}/products/`,
      ogType: 'website',
      ogImage: defaultOgImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: `资源与商店 — ${config.SITE_NAME}`,
        url: `${config.SITE_URL}/products/`,
        author: personEntity,
      },
      bodyHtml: productsBody,
    }),
    'utf8'
  )

  // 5. Individual Post Pages (/posts/<slug>/)
  for (const post of posts) {
    const postUrl = `${config.SITE_URL}/posts/${encodeURIComponent(post.slug)}/`
    const postDir = resolve(distDir, 'posts', post.slug)
    await mkdir(postDir, { recursive: true })

    const related = posts
      .filter((p) => p.slug !== post.slug)
      .slice(0, 3)
      .map((p) => `<li><a href="/posts/${encodeURIComponent(p.slug)}/">${escapeHtml(p.title)}</a></li>`)
      .join('')

    const postBody = `<div class="flex min-h-screen flex-col">${renderShellHeader()}<main class="flex-1"><article class="mx-auto max-w-3xl px-5 py-10"><header><h1>${escapeHtml(post.title)}</h1><p>${escapeHtml(post.date)} · ${escapeHtml(post.readingTime)} · ${escapeHtml(post.tags.join(', '))}</p>${post.summary ? `<p>${escapeHtml(post.summary)}</p>` : ''}</header><div class="prose-creator">${post.contentHtml}</div><aside><p><a href="/products/">浏览资源与模板</a> · <a href="/writing/">返回全部文章</a></p></aside><section><h2>相关文章</h2><ul>${related}</ul></section></article></main>${renderShellFooter(config)}</div>`

    const postHtml = buildPageHtml(template, {
      title: `${post.title} — ${config.SITE_NAME}`,
      description: post.summary || config.SITE_DESCRIPTION,
      canonicalUrl: postUrl,
      ogType: 'article',
      ogImage: post.ogImage,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.summary || config.SITE_DESCRIPTION,
        datePublished: post.date,
        dateModified: post.updated,
        image: [post.ogImage],
        author: personEntity,
        publisher: personEntity,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': postUrl,
        },
        keywords: post.tags.join(', '),
      },
      bodyHtml: postBody,
    })
    await writeFile(resolve(postDir, 'index.html'), postHtml, 'utf8')
    // Keep links from the original doocs distribution after merging into a named post.
    if (/^[a-f0-9]{16}$/.test(post.doocs) && post.slug !== 'blog-' + post.doocs) {
      const alias = 'blog-' + post.doocs
      if (posts.some(p => p.slug === alias)) throw new Error('Duplicate article: ' + alias)
      const dir = resolve(distDir, 'posts', alias)
      await mkdir(dir, { recursive: true })
      const url = escapeHtml(postUrl)
      await writeFile(resolve(dir, 'index.html'), `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${escapeHtml(post.title)}</title><link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0;url=${url}"></head><body><a href="${url}">阅读原文</a></body></html>`)
    }
  }

  // 6. robots.txt
  await writeFile(
    resolve(distDir, 'robots.txt'),
    `User-agent: *\nAllow: /\n\nSitemap: ${config.SITE_URL}/sitemap.xml\n`,
    'utf8'
  )

  // 7. sitemap.xml
  const latestDate = posts.map(p => p.updated).sort().at(-1) || new Date().toISOString().slice(0, 10)
  const urls = [
    { loc: `${config.SITE_URL}/`, lastmod: latestDate, priority: '1.0' },
    { loc: `${config.SITE_URL}/writing/`, lastmod: latestDate, priority: '0.9' },
    { loc: `${config.SITE_URL}/projects/`, lastmod: latestDate, priority: '0.8' },
    { loc: `${config.SITE_URL}/products/`, lastmod: latestDate, priority: '0.8' },
    ...posts.map((p) => ({
      loc: `${config.SITE_URL}/posts/${encodeURIComponent(p.slug)}/`,
      lastmod: p.updated,
      priority: '0.8',
    })),
  ]

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (u) =>
        `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${escapeXml(u.lastmod)}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`
  await writeFile(resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf8')

  // 8. rss.xml
  const rssItems = posts
    .map((p) => {
      const link = `${config.SITE_URL}/posts/${encodeURIComponent(p.slug)}/`
      const pubDate = new Date(`${p.date}T00:00:00Z`).toUTCString()
      return `    <item>\n      <title>${escapeXml(p.title)}</title>\n      <link>${escapeXml(link)}</link>\n      <guid isPermaLink="true">${escapeXml(link)}</guid>\n      <pubDate>${escapeXml(pubDate)}</pubDate>\n      <description>${escapeXml(p.summary)}</description>\n    </item>`
    })
    .join('\n')

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n    <title>${escapeXml(config.SITE_TITLE)}</title>\n    <link>${escapeXml(`${config.SITE_URL}/`)}</link>\n    <description>${escapeXml(config.SITE_DESCRIPTION)}</description>\n    <language>zh-CN</language>\n    <atom:link href="${escapeXml(`${config.SITE_URL}/rss.xml`)}" rel="self" type="application/rss+xml" />\n${rssItems}\n  </channel>\n</rss>\n`
  await writeFile(resolve(distDir, 'rss.xml'), rssXml, 'utf8')

  console.log(`Prerendered ${posts.length} posts, 4 core routes, robots.txt, sitemap.xml, rss.xml, and 404.html.`)
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
