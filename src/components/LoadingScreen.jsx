import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const barRef = useRef(null);
  const percentRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate loading text appearance
    tl.fromTo(textRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );

    // Simulate loading progress
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Accelerate near the end to prevent sticking
        const increment = prev > 90 ? Math.random() * 5 + 2 : Math.random() * 15 + 5;
        const next = prev + increment;
        return next >= 100 ? 100 : next;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const tl = gsap.timeline({
        onComplete: () => onComplete?.()
      });

      tl.to(percentRef.current, {
        scale: 1.2,
        duration: 0.3,
        ease: 'power2.in'
      })
        .to(containerRef.current, {
          opacity: 0,
          scale: 1.1,
          duration: 0.8,
          ease: 'power3.inOut',
          delay: 0.3
        });
    }
  }, [progress, onComplete]);

  return (
    <div ref={containerRef} className="loading-screen">
      {/* Background Grid */}
      <div className="grid-overlay" />
      <div className="scanline-overlay" />

      {/* Corners HUD */}
      <div className="hud-corner top-left" />
      <div className="hud-corner top-right" />
      <div className="hud-corner bottom-left" />
      <div className="hud-corner bottom-right" />

      {/* GTA-style loading indicator */}
      <div ref={textRef} className="flex flex-col items-center gap-8">
        {/* Title */}
        <div className="text-center">
          <p className="loading-text tracking-[0.5em] mb-2">INITIALIZING SYSTEM</p>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.5rem, 4vw, 3rem)',
              fontWeight: 800,
              letterSpacing: '0.15em',
              background: 'linear-gradient(135deg, #ff9d00, #0066ff)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            PORTFOLIO v4.0
          </h1>
        </div>

        {/* Percentage */}
        <div ref={percentRef} className="loading-percentage">
          {Math.round(progress)}%
        </div>

        {/* Loading Bar */}
        <div className="loading-bar-container">
          <div
            ref={barRef}
            className="loading-bar"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Status Text */}
        <div className="loading-text">
          {progress < 30 && "LOADING ASSETS..."}
          {progress >= 30 && progress < 60 && "INITIALIZING 3D ENGINE..."}
          {progress >= 60 && progress < 90 && "PREPARING MISSIONS..."}
          {progress >= 90 && "SYSTEM READY"}
        </div>

        {/* Bottom decoration */}
        <div className="flex items-center gap-4 mt-8 opacity-30">
          <div className="w-16 h-px bg-[var(--color-neon-cyan)]" />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.3em', color: 'var(--color-text-muted)' }}>
            MERN STACK DEVELOPER
          </span>
          <div className="w-16 h-px bg-[var(--color-neon-cyan)]" />
        </div>
      </div>
    </div>
  );
}
