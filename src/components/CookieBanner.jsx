import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cookie, X } from 'lucide-react';

const STORAGE_KEY = 'k4vy_cookie_consent';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

  const handleChoice = (value) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-slate-800/90 bg-[#11151E]/95 p-4 shadow-2xl shadow-black/50 backdrop-blur-md sm:left-auto sm:right-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-400">
          <Cookie className="h-4 w-4" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-slate-100">
            Minimal cookies &amp; local storage
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-400">
            This site uses only essential browser storage to remember your
            preferences—no ad trackers. Read our{' '}
            <Link to="/cookies" className="text-rose-400 hover:underline">
              Cookies Policy
            </Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-rose-400 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice('accepted')}
              className="cursor-pointer rounded-lg bg-rose-500 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-400"
            >
              Got it
            </button>
            <button
              type="button"
              onClick={() => handleChoice('essential-only')}
              className="cursor-pointer rounded-lg border border-slate-700 bg-[#090B10] px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              Essential only
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => handleChoice('dismissed')}
          aria-label="Dismiss cookie notice"
          className="cursor-pointer rounded-lg p-1 text-slate-400 transition hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
