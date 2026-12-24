import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { blogPosts } from '../data/blogPosts';

export default function BlogListPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  useSeo({
    title: 'Technical Blog — Kavya Dhengare (k4vy) | AI, Systems & UI Design',
    description:
      'Technical articles by Kavya Dhengare covering Large Language Models, resilient hackathon engineering from HackWhack 3.0 & LUNARC, and developer-first UI design with React and Tailwind CSS.',
    keywords:
      'Kavya Dhengare blog, k4vy technical blog, LLM tokenization attention, HackWhack 3.0 lessons, Tailwind CSS developer UI, AI blog India',
    path: '/blog',
  });

  const categories = useMemo(
    () => ['All', ...new Set(blogPosts.map((post) => post.category))],
    []
  );

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          Technical Blog
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Notes on AI, Systems &amp; Interface Craft
        </h1>
        <p className="mt-3 text-base text-slate-400">
          Deep dives, engineering lessons from organizing 600+ participant
          hackathons, and practical frontend design patterns.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat
                  ? 'border-sky-400 bg-sky-400/15 text-sky-300'
                  : 'border-slate-800 bg-[#11151E] text-slate-300 hover:border-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full rounded-xl border border-slate-800 bg-[#11151E] py-2 pl-9 pr-3 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-400/60 focus:outline-none"
          />
        </div>
      </div>

      {/* Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-slate-800 bg-[#11151E] p-10 text-center">
          <p className="text-slate-300">No articles matched your filter.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-3 cursor-pointer text-sm font-medium text-sky-400 hover:underline"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#11151E] transition hover:border-sky-400/50"
            >
              <Link to={`/blog/${post.slug}`} className="flex flex-1 flex-col">
                <div className="aspect-video w-full overflow-hidden bg-slate-900">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-sky-400">{post.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-white transition group-hover:text-sky-300">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-400">
                    {post.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4 text-xs text-slate-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.publishedAt}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-sky-400">
                      Read
                      <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
