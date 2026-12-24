import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Deterministic pixel particles radiating from the fingertip gap
const PARTICLES = Array.from({ length: 24 }, (_, i) => {
  const angle = (i / 24) * Math.PI * 2 + (i % 3) * 0.21;
  const speed = 42 + (i % 5) * 28;
  const size = i % 4 === 0 ? 5 : 3;
  const color =
    i % 3 === 0 ? '#F43F5E' : i % 3 === 1 ? '#38BDF8' : '#F8FAFC';
  const delay = (i % 6) * 4;
  return { angle, speed, size, color, delay };
});

export const ProjectExeClip = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Smooth spring entrance
  const entrance = spring({
    frame,
    fps,
    config: { damping: 16, stiffness: 85 },
  });

  // Seamless breathing zoom
  const loopProgress = frame / durationInFrames;
  const zoom = interpolate(
    Math.sin(loopProgress * Math.PI * 2),
    [-1, 1],
    [1.0, 1.055]
  );

  // Glitch bursts right at peak energy moments
  const isGlitchA = frame >= 62 && frame <= 69;
  const isGlitchB = frame >= 136 && frame <= 142;
  const isGlitching = isGlitchA || isGlitchB;
  const glitchOffset = isGlitching ? Math.sin(frame * 13.7) * 14 : 0;
  const glitchSkew = isGlitching ? Math.cos(frame * 9.3) * 1.4 : 0;

  // Spark & electric arc intensity between fingertips
  const sparkIntensity = interpolate(
    frame,
    [25, 62, 100, 136, 165],
    [0.18, 1, 0.72, 0.95, 0.18],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Dual staggered shockwave rings
  const ripple1Scale = interpolate(frame, [45, 115], [0.25, 3.2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ripple1Opacity = interpolate(frame, [45, 68, 115], [0, 0.75, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const ripple2Scale = interpolate(frame, [58, 132], [0.2, 2.8], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ripple2Opacity = interpolate(frame, [58, 82, 132], [0, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Electric arc jitter between fingertips
  const arcJitter = Math.sin(frame * 2.7) * 10;
  const arcJitter2 = Math.cos(frame * 3.1) * 8;
  const arcOpacity = interpolate(frame, [40, 62, 118, 145], [0, 0.95, 0.45, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Corner bracket breathing
  const bracketSpread = interpolate(
    Math.sin(loopProgress * Math.PI * 2),
    [-1, 1],
    [0, 14]
  );

  // Typewriter telemetry
  const fullStatus = 'PROJECT.EXE // SYNAPSE_LINK_ESTABLISHED';
  const visibleChars = Math.floor(
    interpolate(frame, [8, 78], [0, fullStatus.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );
  const cursorBlink = Math.floor(frame / 10) % 2 === 0 ? '_' : ' ';

  // Moving CRT scanline sweep
  const scanlineY = (frame * 6) % 720;
  const paddedFrame = String(frame + 1).padStart(3, '0');

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        overflow: 'hidden',
        fontFamily: '"JetBrains Mono", monospace',
      }}
    >
      {/* Main Artwork Layer */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          transform: `scale(${interpolate(entrance, [0, 1], [0.94, 1]) * zoom}) translateX(${glitchOffset}px) skewX(${glitchSkew}deg)`,
          opacity: interpolate(entrance, [0, 1], [0, 1]),
          filter: isGlitching ? 'contrast(1.25) brightness(1.15)' : 'none',
        }}
      >
        <Img
          src="/images/project-exe.jpg"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
      </AbsoluteFill>

      {/* RGB Chromatic Split Ghosts during glitch bursts */}
      {isGlitching && (
        <>
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              transform: `scale(${zoom}) translateX(${-glitchOffset * 1.4}px)`,
              opacity: 0.42,
              mixBlendMode: 'screen',
              filter: 'drop-shadow(-6px 0 0 rgba(244,63,94,0.9))',
            }}
          >
            <Img
              src="/images/project-exe.jpg"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </AbsoluteFill>
          <AbsoluteFill
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              transform: `scale(${zoom}) translateX(${glitchOffset * 1.4}px)`,
              opacity: 0.32,
              mixBlendMode: 'screen',
              filter: 'drop-shadow(6px 0 0 rgba(56,189,248,0.85))',
            }}
          >
            <Img
              src="/images/project-exe.jpg"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </AbsoluteFill>
        </>
      )}

      {/* Electric Arc SVG across the fingertip gap */}
      <svg
        viewBox="0 0 1280 720"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          opacity: arcOpacity,
        }}
      >
        <defs>
          <filter id="arcGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d={`M 598 370 Q ${628} ${365 + arcJitter} 650 368 T 698 366`}
          fill="none"
          stroke="#F43F5E"
          strokeWidth="3.2"
          filter="url(#arcGlow)"
        />
        <path
          d={`M 600 370 Q 630 ${366 - arcJitter2} 652 368 T 696 366`}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.6"
        />
      </svg>

      {/* Center Spark, Dual Shockwave Rings & Radiating Pixel Particles */}
      <div
        style={{
          position: 'absolute',
          left: '50.8%',
          top: '51%',
          width: 240,
          height: 240,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {/* Shockwave Ring 1 (Crimson) */}
        <div
          style={{
            position: 'absolute',
            width: 82,
            height: 82,
            borderRadius: '9999px',
            border: '2px solid rgba(244, 63, 94, 0.9)',
            boxShadow: '0 0 20px rgba(244, 63, 94, 0.5)',
            transform: `scale(${ripple1Scale})`,
            opacity: ripple1Opacity,
          }}
        />
        {/* Shockwave Ring 2 (Cyan/White) */}
        <div
          style={{
            position: 'absolute',
            width: 72,
            height: 72,
            borderRadius: '9999px',
            border: '1.5px solid rgba(56, 189, 248, 0.85)',
            transform: `scale(${ripple2Scale})`,
            opacity: ripple2Opacity,
          }}
        />

        {/* Core Spark Flare */}
        <div
          style={{
            position: 'absolute',
            width: 28,
            height: 28,
            borderRadius: '9999px',
            background:
              'radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(244,63,94,0.8) 42%, transparent 78%)',
            transform: `scale(${0.6 + sparkIntensity * 1.15})`,
            opacity: sparkIntensity,
            boxShadow: '0 0 36px rgba(244, 63, 94, 0.95)',
          }}
        />

        {/* Radiating Pixel Particles */}
        {PARTICLES.map((p, i) => {
          const localFrame = Math.max(0, frame - 42 - p.delay);
          const progress = interpolate(localFrame, [0, 82], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const dist = progress * p.speed;
          const x = Math.cos(p.angle) * dist;
          const y = Math.sin(p.angle) * dist;
          const pOpacity = interpolate(progress, [0, 0.15, 0.8, 1], [0, 1, 0.7, 0]);
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 8px ${p.color}`,
                transform: `translate(${x}px, ${y}px) scale(${1 - progress * 0.5})`,
                opacity: pOpacity,
              }}
            />
          );
        })}
      </div>

      {/* Animated Targeting Corner Brackets */}
      {[
        { top: 150 - bracketSpread, left: 410 - bracketSpread, borderTop: '2px solid rgba(244,63,94,0.7)', borderLeft: '2px solid rgba(244,63,94,0.7)' },
        { top: 150 - bracketSpread, right: 410 - bracketSpread, borderTop: '2px solid rgba(56,189,248,0.65)', borderRight: '2px solid rgba(56,189,248,0.65)' },
        { bottom: 150 - bracketSpread, left: 410 - bracketSpread, borderBottom: '2px solid rgba(56,189,248,0.65)', borderLeft: '2px solid rgba(56,189,248,0.65)' },
        { bottom: 150 - bracketSpread, right: 410 - bracketSpread, borderBottom: '2px solid rgba(244,63,94,0.7)', borderRight: '2px solid rgba(244,63,94,0.7)' },
      ].map((style, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            width: 24,
            height: 24,
            pointerEvents: 'none',
            ...style,
          }}
        />
      ))}

      {/* Subtle Horizontal CRT Scanlines Overlay */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0px, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 4px)',
          pointerEvents: 'none',
        }}
      />

      {/* Sweeping Laser Scanline */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: scanlineY,
          height: 3,
          background:
            'linear-gradient(90deg, transparent 5%, rgba(244,63,94,0.4) 35%, rgba(255,255,255,0.45) 50%, rgba(56,189,248,0.35) 65%, transparent 95%)',
          boxShadow: '0 0 16px rgba(244,63,94,0.35)',
          pointerEvents: 'none',
        }}
      />

      {/* Dark Vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at center, transparent 52%, rgba(0,0,0,0.72) 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top HUD Bar */}
      <div
        style={{
          position: 'absolute',
          top: 26,
          left: 36,
          right: 36,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 15,
          letterSpacing: '0.09em',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#E2E8F0' }}>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: '9999px',
              backgroundColor: '#F43F5E',
              boxShadow: '0 0 12px #F43F5E',
            }}
          />
          <span>
            {fullStatus.slice(0, visibleChars)}
            <span style={{ color: '#F43F5E' }}>{cursorBlink}</span>
          </span>
        </div>

        <span style={{ color: '#38BDF8', fontSize: 13 }}>
          FRAME {paddedFrame}/{durationInFrames} · 30FPS
        </span>
      </div>

      {/* Bottom HUD Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 24,
          left: 36,
          right: 36,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: '#94A3B8',
          fontSize: 13,
          letterSpacing: '0.1em',
        }}
      >
        <span>KAVYA DHENGARE // K4VY.SYS</span>
        <span style={{ color: isGlitching ? '#38BDF8' : '#FDA4AF' }}>
          {isGlitching ? 'SIGNAL_BURST // OVERDRIVE' : 'AI · DESIGN · COMMUNITY'}
        </span>
      </div>
    </AbsoluteFill>
  );
};
