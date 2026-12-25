import { Link } from 'react-router-dom';
import { Mail, Github, Linkedin, Award } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/80 bg-[#07090D]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-semibold text-slate-100">
            {profile.name}{' '}
            <span className="font-mono text-xs font-normal text-rose-400">
              ({profile.handle})
            </span>
          </p>
          <p className="mt-1 text-sm text-slate-400">
            {profile.tagline} · {profile.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400">
          <Link to="/" className="transition hover:text-sky-400">
            Home
          </Link>
          <Link to="/blog" className="transition hover:text-sky-400">
            Blog
          </Link>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
            aria-label="Email Kavya Dhengare"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
            aria-label="GitHub Profile"
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={profile.links.microsoft}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition hover:text-sky-400"
            aria-label="Microsoft Student Ambassador Profile"
          >
            <Award className="h-4 w-4" />
            Microsoft
          </a>
        </div>
      </div>

      <div className="border-t border-slate-900 px-4 py-4">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-slate-500 sm:flex-row">
          <p>
            © {year} {profile.name}. Built with React, Tailwind CSS &amp; curiosity.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/privacy" className="transition hover:text-rose-400">
              Privacy Policy
            </Link>
            <Link to="/cookies" className="transition hover:text-rose-400">
              Cookies Policy
            </Link>
            <Link to="/terms" className="transition hover:text-rose-400">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
