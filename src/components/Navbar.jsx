import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Terminal, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (hash) => {
    setOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-[#090B10]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 text-slate-100 focus:outline-none"
          aria-label="Kavya Dhengare Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-rose-500/35 bg-rose-500/10 text-rose-400 transition group-hover:border-rose-400/60 group-hover:bg-rose-500/20">
            <Terminal className="h-4 w-4" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base font-bold tracking-tight">
              k4vy<span className="text-rose-400">.</span>
            </span>
            <span className="font-mono text-[10px] text-slate-400">
              Kavya Dhengare
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `text-sm font-medium transition ${
                isActive ? 'text-rose-400' : 'text-slate-300 hover:text-white'
              }`
            }
          >
            Home
          </NavLink>
          <button
            type="button"
            onClick={() => handleSectionLink('experience')}
            className="cursor-pointer text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Experience
          </button>
          <NavLink
            to="/blog"
            className={({ isActive }) =>
              `text-sm font-medium transition ${
                isActive ? 'text-rose-400' : 'text-slate-300 hover:text-white'
              }`
            }
          >
            Blog
          </NavLink>
          <button
            type="button"
            onClick={() => handleSectionLink('contact')}
            className="cursor-pointer text-sm font-medium text-slate-300 transition hover:text-white"
          >
            Contact
          </button>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800/60 md:hidden"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-800/80 bg-[#090B10] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800/60"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => handleSectionLink('experience')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/60"
            >
              Experience &amp; Leadership
            </button>
            <Link
              to="/blog"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800/60"
            >
              Technical Blog
            </Link>
            <button
              type="button"
              onClick={() => handleSectionLink('contact')}
              className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-800/60"
            >
              Contact
            </button>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-400/10 px-3 py-2 text-sm font-medium text-sky-300"
            >
              GitHub (@k4vy06)
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
