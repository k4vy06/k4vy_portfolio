import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Code2,
  Copy,
  Cpu,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Palette,
  Sparkles,
  Users,
} from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import AnimatedMascot from '../components/AnimatedMascot';
import { profile, pillars, experiences, techStack } from '../data/portfolioData';
import { blogPosts } from '../data/blogPosts';

const ProjectExeShowcase = lazy(() => import('../components/ProjectExeShowcase'));

const pillarStyles = {
  ai: {
    icon: Cpu,
    iconBox: 'border-sky-400/25 bg-sky-400/10 text-sky-400 group-hover:bg-sky-400/20',
    cardHover: 'hover:border-sky-400/45',
  },
  design: {
    icon: Palette,
    iconBox: 'border-rose-500/30 bg-rose-500/10 text-rose-400 group-hover:bg-rose-500/20',
    cardHover: 'hover:border-rose-500/45',
  },
  community: {
    icon: Users,
    iconBox: 'border-amber-400/25 bg-amber-400/10 text-amber-400 group-hover:bg-amber-400/20',
    cardHover: 'hover:border-amber-400/45',
  },
};

export default function HomePage() {
  const [copied, setCopied] = useState(false);
  const [cursor, setCursor] = useState({ x: 50, y: 18 });

  const handleHeroPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursor({ x, y });
  };

  useSeo({
    title: 'Kavya Dhengare (k4vy) — CSE Student, AI Enthusiast & Graphic Designer',
    description:
      'Portfolio of Kavya Dhengare (k4vy) — Computer Science Engineering student at S.B. Jain Institute of Technology, Management & Research, Nagpur. AI Enthusiast, Graphic Designer, Microsoft Associate Student Ambassador, and HackWhack 3.0 & LUNARC lead.',
    keywords:
      'Kavya Dhengare, k4vy, k4vy06, k4vy-cse, CSE Student Nagpur, S.B. Jain Institute of Technology Management and Research, SBJITMR Nagpur, AI Enthusiast, Graphic Designer, Community Builder, Microsoft Student Ambassador, SuiGeneris, HackWhack 3.0, LUNARC, LUNARC 2.0',
    path: '/',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <div
      className="relative overflow-hidden"
      onMouseMove={handleHeroPointerMove}
    >
      {/* Background Texture & Interactive Cursor Spotlight */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-radial-glow" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(560px circle at ${cursor.x}% ${cursor.y}%, rgba(244, 63, 94, 0.08), rgba(56, 189, 248, 0.03) 40%, transparent 70%)`,
        }}
      />

      {/* Hero Section */}
      <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="animate-fade-up lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3.5 py-1 text-xs font-medium text-rose-300">
              <Sparkles className="h-3.5 w-3.5 text-rose-400" />
              <span>Open to collaborations &amp; tech communities</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Kavya <span className="text-gradient-ember">Dhengare</span>
            </h1>

            <p className="mt-4 font-mono text-sm font-medium text-sky-400 sm:text-base">
              {profile.tagline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.collegeLine}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {profile.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-rose-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/20 transition hover:from-rose-400 hover:to-rose-300"
              >
                <BookOpen className="h-4 w-4" />
                Read Technical Blog
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#11151E] px-5 py-3 text-sm font-medium text-slate-200 transition hover:border-rose-400/50 hover:text-white"
              >
                <Mail className="h-4 w-4 text-rose-400" />
                Email Me
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-slate-400">
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.links.microsoft}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
              >
                <Award className="h-4 w-4" />
                Microsoft Student Ambassador
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Editorial Mascot + Terminal Stack */}
          <div className="animate-fade-up space-y-5 lg:col-span-5" style={{ animationDelay: '120ms' }}>
            <AnimatedMascot />

            <div className="rounded-2xl border border-slate-800/90 bg-[#11151E]/95 p-5 shadow-2xl shadow-sky-950/20 backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-xs text-slate-400">
                  k4vy@sbjitmr:~
                </span>
              </div>

              <div className="mt-3.5 space-y-2.5 font-mono text-xs leading-relaxed">
                <p className="text-slate-400">
                  <span className="text-sky-400">$</span> cat roles.json
                </p>
                <div className="rounded-xl border border-slate-800/80 bg-[#090B10] p-3 text-xs text-slate-300">
                  <p>{'{'}</p>
                  <p className="pl-3">
                    <span className="text-indigo-300">"microsoft"</span>:{' '}
                    <span className="text-emerald-300">
                      "Associate Student Ambassador"
                    </span>
                    ,
                  </p>
                  <p className="pl-3">
                    <span className="text-indigo-300">"suigeneris"</span>:{' '}
                    <span className="text-emerald-300">
                      "Graphics &amp; Animation Head"
                    </span>
                    ,
                  </p>
                  <p className="pl-3">
                    <span className="text-indigo-300">"events"</span>:{' '}
                    <span className="text-amber-300">
                      ["HackWhack 3.0 (600+)", "LUNARC", "LUNARC 2.0"]
                    </span>
                  </p>
                  <p>{'}'}</p>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-sky-400" />
                    {profile.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    Building &amp; Exploring
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What I Do / Pillars */}
      <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Focus Areas
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Where Code, AI &amp; Design Collide
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Experimenting with ideas, designing crisp visual systems, and bringing
            student builders together.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const style = pillarStyles[pillar.id] || {
              icon: Code2,
              iconBox: 'border-sky-400/25 bg-sky-400/10 text-sky-400',
              cardHover: 'hover:border-sky-400/40',
            };
            const Icon = style.icon;
            return (
              <div
                key={pillar.id}
                className={`group rounded-2xl border border-slate-800/80 bg-[#11151E]/90 p-6 transition ${style.cardHover}`}
              >
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl border transition ${style.iconBox}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-[#090B10] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tech Stack Strip */}
        <div className="mt-10 rounded-2xl border border-slate-800/80 bg-[#11151E]/60 p-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="mr-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              Toolkit:
            </span>
            {techStack.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-slate-800 bg-[#090B10] px-3 py-1.5 text-xs font-medium text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Leadership */}
      <section id="experience" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Experience &amp; Leadership
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
            Communities, Forums &amp; Large-Scale Hackathons
          </h2>
        </div>

        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-5 before:top-6 before:hidden before:w-px before:bg-gradient-to-b before:from-rose-500/60 before:via-sky-400/40 before:to-transparent md:pl-12 md:before:block">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="relative rounded-2xl border border-slate-800/80 bg-[#11151E]/90 p-6 transition hover:border-rose-500/35 sm:p-8"
            >
              <span className="absolute -left-[34px] top-8 hidden h-3 w-3 rounded-full border-2 border-rose-400 bg-[#090B10] shadow-[0_0_10px_rgba(244,63,94,0.8)] md:block" />
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-0.5 font-mono text-xs text-rose-300">
                      {exp.badge}
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-white">
                    {exp.organization}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-indigo-300">
                    {exp.role}
                  </p>
                </div>

                {exp.link && (
                  <a
                    href={exp.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 bg-[#090B10] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
                  >
                    {exp.link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {exp.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {exp.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-800 bg-[#090B10] px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Technical Blog */}
      <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Technical Writing
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
              Latest Articles &amp; Engineering Notes
            </h2>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition hover:text-sky-300"
          >
            View all articles
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800/80 bg-[#11151E]/90 transition hover:border-sky-400/50"
            >
              <div className="aspect-video w-full overflow-hidden bg-slate-900">
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-sky-400">{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-white transition group-hover:text-sky-300">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-400">
                  {post.excerpt}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-sky-400">
                  Read article
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact / Connect Section */}
      <section id="contact" className="relative mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800/90 bg-gradient-to-br from-[#17111A] via-[#10141F] to-[#090B10] p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-rose-500/10 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-rose-400">
                Let&apos;s Connect
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                Got an idea, hackathon, or AI experiment?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                I&apos;m always excited to meet curious minds, exchange ideas, and
                collaborate with people who love creating, exploring, and building
                things together.
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#090B10] p-3.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-slate-200 hover:text-sky-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-sky-400" />
                  <span className="truncate">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
                  aria-label="Copy email address"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#090B10] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
                >
                  <Linkedin className="h-4 w-4 text-sky-400" />
                  LinkedIn
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#090B10] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
                >
                  <Github className="h-4 w-4 text-sky-400" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Remotion Motion Clip Showcase */}
      <Suspense
        fallback={
          <div className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
            <div className="aspect-video w-full animate-pulse rounded-3xl border border-slate-800 bg-[#07090E]" />
          </div>
        }
      >
        <ProjectExeShowcase />
      </Suspense>
    </div>
  );
}
