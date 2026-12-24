import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const ProjectExeClip = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Smooth spring entrance for the artwork
  const entrance = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  // Subtle breathing zoom & loop-friendly fade
  const loopProgress = frame / durationInFrames;
  const zoom = interpolate(
    Math.sin(loopProgress * Math.PI * 2),
    [-1, 1],
    [1.0, 1.045]
  );

  // Spark ignition between the reaching fingertips (peaks mid-clip)
  const sparkIntensity = interpolate(
    frame,
    [35, 65, 95, 130],
    [0.15, 1, 0.85, 0.15],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const rippleScale = interpolate(frame, [45, 125], [0.2, 2.4], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const rippleOpacity = interpolate(frame, [45, 80, 125], [0, 0.65, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Typewriter status line
  const fullStatus = 'PROJECT.EXE // CONNECTING MINDS & MACHINES_';
  const visibleChars = Math.floor(
    interpolate(frame, [10, 85], [0, fullStatus.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    })
  );

  // Subtle CRT scanline offset
  const scanlineY = (frame * 3) % 720;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        overflow: 'hidden',
        fontFamily: '"JetBrains Mono", monospace',
      }}
    >
      {/* Artwork Layer */}
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          transform: `scale(${interpolate(entrance, [0, 1], [0.95, 1]) * zoom})`,
          opacity: interpolate(entrance, [0, 1], [0, 1]),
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

      {/* Fingertip Spark & Ripple */}
      <div
        style={{
          position: 'absolute',
          left: '51%',
          top: '51%',
          width: 140,
          height: 140,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            width: 72,
            height: 72,
            borderRadius: '9999px',
            border: '2px solid rgba(244, 63, 94, 0.85)',
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
        <div
          style={{
            width: 24,
            height: 24,
            borderRadius: '9999px',
            background:
              'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(244,63,94,0.7) 45%, transparent 75%)',
            transform: `scale(${0.6 + sparkIntensity * 0.9})`,
            opacity: sparkIntensity,
            boxShadow: '0 0 28px rgba(244, 63, 94, 0.85)',
          }}
        />
      </div>

      {/* Subtle Moving Scanline */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: scanlineY,
          height: 2,
          background:
            'linear-gradient(90deg, transparent, rgba(244, 63, 94, 0.28), rgba(255, 255, 255, 0.22), transparent)',
          pointerEvents: 'none',
        }}
      />

      {/* Top-Left Telemetry */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 36,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          color: '#E2E8F0',
          fontSize: 16,
          letterSpacing: '0.08em',
          opacity: 0.9,
        }}
      >
        <span
          style={{
            width: 9,
            height: 9,
            borderRadius: '9999px',
            backgroundColor: '#F43F5E',
            boxShadow: '0 0 10px #F43F5E',
          }}
        />
        <span>{fullStatus.slice(0, visibleChars)}</span>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 26,
          left: 36,
          right: 36,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: '#94A3B8',
          fontSize: 14,
          letterSpacing: '0.08em',
        }}
      >
        <span>KAVYA DHENGARE // K4VY</span>
        <span style={{ color: '#FDA4AF' }}>AI · DESIGN · COMMUNITY</span>
      </div>
    </AbsoluteFill>
  );
};
