import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Check, Clock, Copy } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { blogPosts } from '../data/blogPosts';
import { profile } from '../data/portfolioData';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [copiedCodeIdx, setCopiedCodeIdx] = useState(null);

  const post = useMemo(
    () => blogPosts.find((p) => p.slug === slug),
    [slug]
  );

  const relatedPosts = useMemo(
    () => blogPosts.filter((p) => p.slug !== slug).slice(0, 2),
    [slug]
  );

  const jsonLd = useMemo(() => {
    if (!post) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: `https://k4vyportfolio.vercel.app${post.coverImage}`,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      author: {
        '@type': 'Person',
        name: profile.name,
        url: 'https://k4vyportfolio.vercel.app/',
      },
      publisher: {
        '@type': 'Person',
        name: profile.name,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://k4vyportfolio.vercel.app/blog/${post.slug}`,
      },
    };
  }, [post]);

  useSeo({
    title: post
      ? `${post.title} — Kavya Dhengare`
      : 'Article Not Found — Kavya Dhengare',
    description: post ? post.excerpt : 'Technical blog by Kavya Dhengare.',
    keywords: post ? post.seoKeywords : 'Kavya Dhengare blog',
    path: post ? `/blog/${post.slug}` : '/blog',
    image: post ? post.coverImage : undefined,
    type: 'article',
    jsonLd,
  });

  const handleCopyCode = async (code, idx) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCodeIdx(idx);
      setTimeout(() => setCopiedCodeIdx(null), 1800);
    } catch {
      // Clipboard not available
    }
  };

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-white">
          Article not found
        </h1>
        <p className="mt-3 text-slate-400">
          The blog post you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/blog"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all articles
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition hover:text-sky-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Blog
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
          <span className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-0.5 font-mono text-sky-300">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            {post.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[2.6rem]">
          {post.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
          {post.excerpt}
        </p>

        <div className="mt-6 flex items-center gap-3 border-y border-slate-800/80 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/10 font-display text-sm font-bold text-sky-300">
            KD
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{profile.name}</p>
            <p className="text-xs text-slate-400">{profile.tagline}</p>
          </div>
        </div>
      </header>

      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900">
        <img
          src={post.coverImage}
          alt={post.coverAlt}
          className="aspect-video w-full object-cover"
        />
      </div>

      <div className="mt-10 space-y-10">
        {post.sections.map((section, idx) => (
          <section key={section.heading}>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-300">
              {section.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {section.code && (
              <div className="mt-5 overflow-hidden rounded-xl border border-slate-800 bg-[#0D1119]">
                <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs text-slate-400">
                  <span className="font-mono">{section.code.caption}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(section.code.content, idx)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-700 px-2 py-1 text-[11px] text-slate-300 hover:border-sky-400/50 hover:text-sky-300"
                  >
                    {copiedCodeIdx === idx ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-sky-200 sm:text-sm">
                  <code>{section.code.content}</code>
                </pre>
              </div>
            )}

            {section.callout && (
              <aside className="mt-5 rounded-xl border-l-4 border-sky-400 bg-sky-400/10 p-4 text-sm leading-relaxed text-sky-100">
                {section.callout}
              </aside>
            )}
          </section>
        ))}
      </div>

      {/* Related Articles */}
      <aside className="mt-16 border-t border-slate-800/80 pt-10">
        <h2 className="font-display text-xl font-bold text-white">
          More Technical Articles
        </h2>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          {relatedPosts.map((rel) => (
            <Link
              key={rel.slug}
              to={`/blog/${rel.slug}`}
              className="group rounded-2xl border border-slate-800 bg-[#11151E] p-5 transition hover:border-sky-400/50"
            >
              <span className="font-mono text-xs text-sky-400">{rel.category}</span>
              <h3 className="mt-2 font-display text-base font-semibold text-white group-hover:text-sky-300">
                {rel.title}
              </h3>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-sky-400">
                Read article
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </aside>
    </article>
  );
}
