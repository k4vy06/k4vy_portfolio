import { useState } from 'react';
import { Flame } from 'lucide-react';

const EMBERS = [
  { left: '18%', bottom: '22%', size: 5, duration: '2.4s', delay: '0s' },
  { left: '28%', bottom: '18%', size: 4, duration: '3.1s', delay: '0.6s' },
  { left: '42%', bottom: '25%', size: 6, duration: '2.7s', delay: '1.2s' },
  { left: '55%', bottom: '20%', size: 4, duration: '2.9s', delay: '0.3s' },
  { left: '68%', bottom: '24%', size: 5, duration: '2.5s', delay: '1.6s' },
  { left: '78%', bottom: '19%', size: 4, duration: '3.2s', delay: '0.9s' },
  { left: '35%', bottom: '30%', size: 3, duration: '2.2s', delay: '1.9s' },
  { left: '62%', bottom: '28%', size: 3, duration: '2.6s', delay: '1.4s' },
];

export default function AnimatedMascot() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [flared, setFlared] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const triggerFlare = () => {
    setFlared(true);
    setTimeout(() => setFlared(false), 650);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={triggerFlare}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerFlare();
        }
      }}
      aria-label="Interactive animated avatar of Kavya Dhengare"
      className="group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-slate-800/90 bg-[#11151E]/90 p-6 shadow-2xl transition-colors hover:border-rose-500/40 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
    >
      {/* Ambient Crimson Radial Backdrop */}
      <div
        className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-500 ${
          flared ? 'opacity-100' : 'opacity-60 group-hover:opacity-90'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(244, 63, 94, 0.22), rgba(56, 189, 248, 0.06) 55%, transparent 75%)',
        }}
      />

      {/* Floating Mascot Container with 3D Tilt */}
      <div
        className="animate-float-slow relative flex h-56 w-56 items-center justify-center transition-transform duration-200 ease-out sm:h-64 sm:w-64"
        style={{
          transform: `perspective(700px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(${
            flared ? 1.05 : 1
          })`,
        }}
      >
        {/* Rotating Conic Aura Ring */}
        <div
          className="animate-aura-spin pointer-events-none absolute inset-0 rounded-full opacity-75 blur-[2px]"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(244,63,94,0.85), rgba(56,189,248,0.45), rgba(244,63,94,0.15), rgba(244,63,94,0.85))',
            padding: '2px',
          }}
        />

        {/* Avatar Frame */}
        <div className="relative h-[calc(100%-6px)] w-[calc(100%-6px)] overflow-hidden rounded-full border-2 border-rose-500/40 bg-[#0B0609] shadow-[0_0_40px_rgba(244,63,94,0.28)]">
          <img
            src="/images/k4vy-avatar.jpg"
            alt="Kavya Dhengare (k4vy) animated flame spirit mascot"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
        </div>

        {/* Rising Ember Particles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
          {EMBERS.map((ember, idx) => (
            <span
              key={idx}
              className="animate-ember absolute rounded-full bg-rose-400 shadow-[0_0_8px_rgba(251,113,133,0.95)]"
              style={{
                left: ember.left,
                bottom: ember.bottom,
                width: `${ember.size}px`,
                height: `${ember.size}px`,
                '--ember-duration': ember.duration,
                '--ember-delay': ember.delay,
              }}
            />
          ))}
        </div>
      </div>

      {/* Status Pill */}
      <div className="relative mt-4 flex items-center gap-2 rounded-full border border-rose-500/30 bg-[#090B10]/90 px-3.5 py-1.5 font-mono text-xs text-slate-200">
        <Flame
          className={`h-3.5 w-3.5 text-rose-400 transition-transform ${
            flared ? 'scale-125 text-amber-300' : 'animate-pulse'
          }`}
        />
        <span>{flared ? 'Spark ignited!' : 'k4vy.exe · Hover or tap'}</span>
      </div>
    </div>
  );
}
