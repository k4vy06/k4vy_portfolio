import { Link } from 'react-router-dom';
import { ArrowLeft, Cookie, FileText, Mail, Shield } from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import { LAST_UPDATED, legalDocuments } from '../data/legalData';
import { profile } from '../data/portfolioData';

const docIcons = {
  privacy: Shield,
  cookies: Cookie,
  terms: FileText,
};

export default function LegalPage({ type = 'privacy' }) {
  const doc = legalDocuments[type] || legalDocuments.privacy;
  const Icon = docIcons[doc.id] || Shield;

  useSeo({
    title: doc.seoTitle,
    description: doc.seoDescription,
    keywords: `Kavya Dhengare ${doc.title}, k4vy legal, ${doc.shortLabel}`,
    path: doc.path,
  });

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition hover:text-rose-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Home
      </Link>

      {/* Switcher Tabs */}
      <nav
        aria-label="Legal Documents"
        className="mt-6 flex flex-wrap gap-2"
      >
        {Object.values(legalDocuments).map((item) => {
          const isActive = item.id === doc.id;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                isActive
                  ? 'border-rose-500/50 bg-rose-500/15 text-rose-300'
                  : 'border-slate-800 bg-[#11151E] text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {item.shortLabel}
            </Link>
          );
        })}
      </nav>

      {/* Header */}
      <header className="mt-8 border-b border-slate-800/80 pb-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 font-mono text-xs text-rose-300">
          <Icon className="h-3.5 w-3.5" />
          <span>Legal</span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
          {doc.title}
        </h1>

        <p className="mt-2 font-mono text-xs text-slate-400">
          Last updated: {LAST_UPDATED}
        </p>

        <p className="mt-5 text-base leading-relaxed text-slate-300">
          {doc.intro}
        </p>
      </header>

      {/* Sections */}
      <div className="mt-10 space-y-9">
        {doc.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-xl font-semibold text-white">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {section.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            {section.list && (
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                {section.list.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      {/* Contact Note */}
      <aside className="mt-12 rounded-2xl border border-slate-800 bg-[#11151E] p-6">
        <h2 className="font-display text-base font-semibold text-white">
          Questions about this policy?
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          If you have any questions regarding this {doc.title.toLowerCase()}, reach out directly at:
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-rose-400 hover:text-rose-300"
        >
          <Mail className="h-4 w-4" />
          {profile.email}
        </a>
      </aside>
    </article>
  );
}
