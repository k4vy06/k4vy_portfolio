import { useRef, useState } from 'react';
import { Player } from '@remotion/player';
import { Pause, Play, RotateCcw, Film } from 'lucide-react';
import { ProjectExeClip } from '../remotion/ProjectExeClip';

export default function ProjectExeShowcase() {
  const playerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.pause();
      setIsPlaying(false);
    } else {
      playerRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleRestart = () => {
    if (!playerRef.current) return;
    playerRef.current.seekTo(0);
    playerRef.current.play();
    setIsPlaying(true);
  };

  return (
    <section
      aria-label="PROJECT.EXE Remotion Clip"
      className="relative mx-auto max-w-6xl px-4 pb-20 sm:px-6"
    >
      <div className="overflow-hidden rounded-3xl border border-slate-800/90 bg-[#07090E] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-400">
              <Film className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-slate-200">
                PROJECT.EXE
              </p>
              <p className="font-mono text-[11px] text-slate-400">
                Interactive Remotion Motion Clip · 30fps
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#11151E] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-rose-400/50 hover:text-rose-300"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Play
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart clip"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#11151E] px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-rose-400/50 hover:text-rose-300"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay
            </button>
          </div>
        </div>

        <div className="aspect-video w-full bg-black">
          <Player
            ref={playerRef}
            component={ProjectExeClip}
            durationInFrames={180}
            fps={30}
            compositionWidth={1280}
            compositionHeight={720}
            loop
            autoPlay
            style={{
              width: '100%',
              height: '100%',
            }}
          />
        </div>
      </div>
    </section>
  );
}
