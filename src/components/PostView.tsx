import React from 'react'
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from 'lucide-react'
import { BlogPost } from '../lib/posts'
import { Lang, PROFILE } from '../data/profile'

interface PostViewProps {
  post: BlogPost
  relatedPosts: BlogPost[]
  lang: Lang
  onNavigatePath: (path: string) => void
}

function handleSpaLinkClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  onNavigatePath: (path: string) => void
) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
  e.preventDefault()
  onNavigatePath(href)
}

export const PostView: React.FC<PostViewProps> = ({
  post,
  relatedPosts,
  lang,
  onNavigatePath,
}) => {
  const isWechatEssay = post.tags.includes('公众号') || post.tags.includes('历史商业')

  return (
    <article className="mx-auto max-w-3xl px-5 py-10">
      <div className="mb-8">
        <a
          href="/writing/"
          onClick={(e) => handleSpaLinkClick(e, '/writing/', onNavigatePath)}
          className="inline-flex items-center gap-1.5 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft className="h-4 w-4" />
          {lang === 'zh' ? '返回全部文章' : 'Back to Writing'}
        </a>
      </div>

      <header className="mb-9 border-b border-[var(--border-soft)] pb-7">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-[var(--border-soft)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-code text-xs text-[var(--text-secondary)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="font-display text-3xl leading-snug font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {post.title}
        </h1>

        {post.summary && (
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            {post.summary}
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-4 font-mono-code text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readingTime}
          </span>
          <span className="ml-auto inline-flex items-center gap-2">
            <img
              src="/avatar.jpg"
              alt="elysianx"
              className="h-4 w-4 rounded-full border border-[var(--border-soft)] object-cover"
            />
            @elysianx
          </span>
        </div>
      </header>

      <div
        className="prose-creator"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      {/* Contextual CTA */}
      <aside className="mt-14 rounded-lg border border-[var(--border-soft)] bg-[var(--bg-card)] p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {isWechatEssay
                ? lang === 'zh'
                  ? '关注更多系统与商业笔记'
                  : 'Explore more systems & commercial resources'
                : lang === 'zh'
                  ? '查看我的开源项目与模板资源'
                  : 'Explore open-source tools & templates'}
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {isWechatEssay
                ? lang === 'zh'
                  ? '本站汇集了我的开源工具、开发模板与专栏合集，支持 RSS 订阅。'
                  : 'Browse developer templates, open-source projects, and subscribe via RSS.'
                : lang === 'zh'
                  ? '如果你在用 Vue 3 / TypeScript 或做独立游戏开发，可以看看这里的开源组件与源码模板。'
                  : 'Check out Vetra-UI, indie game asset tooling, and starter templates.'}
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <a
              href="/products/"
              onClick={(e) => handleSpaLinkClick(e, '/products/', onNavigatePath)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--text-primary)] px-4 py-2 text-sm font-medium text-[var(--bg-canvas)] transition-opacity hover:opacity-85"
            >
              {lang === 'zh' ? '浏览资源与商店' : 'Browse Products'}
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-soft)] px-3.5 py-2 text-sm text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </aside>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="mt-12 border-t border-[var(--border-soft)] pt-8">
          <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
            {lang === 'zh' ? '相关文章' : 'Related Reading'}
          </h2>
          <ul className="mt-4 divide-y divide-[var(--border-soft)]">
            {relatedPosts.map((rel) => (
              <li key={rel.slug} className="py-3">
                <a
                  href={`/posts/${encodeURIComponent(rel.slug)}/`}
                  onClick={(e) =>
                    handleSpaLinkClick(e, `/posts/${encodeURIComponent(rel.slug)}/`, onNavigatePath)
                  }
                  className="group flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <span className="text-sm font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-coral)]">
                    {rel.title}
                  </span>
                  <span className="shrink-0 font-mono-code text-xs text-[var(--text-muted)]">
                    {rel.date}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  )
}
