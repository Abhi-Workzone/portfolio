import { useEffect, useRef, Suspense, lazy } from 'react';
import { gsap } from 'gsap';
import SectionWrapper from '../components/SectionWrapper';
import { personalInfo } from '../data/portfolioData';

const Scene3D = lazy(() => import('../components/Scene3D'));

export default function HeroSection() {
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const decorRef = useRef(null);
  const hudTopRef = useRef(null);
  const hudBottomRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    // HUD elements slide in
    tl.fromTo(hudTopRef.current,
      { x: -100, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    )
      .fromTo(hudBottomRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '<0.2'
      )

      // Title cinematic reveal
      .fromTo(titleRef.current?.children || [],
        { y: 80, opacity: 0, rotateX: -30 },
        { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.15, ease: 'power4.out' },
        '<0.3'
      )

      // Subtitle slide up
      .fromTo(subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.3'
      )

      // CTA button
      .fromTo(ctaRef.current,
        { y: 30, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' },
        '-=0.2'
      )

      // Decorative elements
      .fromTo(decorRef.current?.children || [],
        { scaleX: 0 },
        { scaleX: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' },
        '-=0.5'
      );
  }, []);

  const scrollToAbout = (e) => {
    e.preventDefault();
    if (window.lenis) {
      window.lenis.scrollTo('#about', { duration: 1.5 });
    } else {
      const target = document.querySelector('#about');
      if (target) {
        window.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
      }
    }
  };

  return (
    <SectionWrapper id="hero" className="flex items-center justify-center">
      {/* 3D Background */}
      <Suspense fallback={null}>
        <Scene3D />
      </Suspense>

      {/* Gradient Overlays */}
      <div className="absolute inset-0 z-[1]" style={{
        background: 'radial-gradient(ellipse at center, transparent 0%, rgba(10,10,15,0.4) 50%, rgba(10,10,15,0.9) 100%)'
      }} />

      {/* HUD Top Left */}
      <div ref={hudTopRef} className="absolute top-24 left-8 z-10 hidden md:block">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-2 h-2 rounded-full bg-[var(--color-neon-green)]" style={{ animation: 'pulse-glow 2s infinite' }} />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', letterSpacing: '0.3em', color: 'var(--color-neon-green)' }}>
            SYSTEM ONLINE
          </span>
        </div>
        <div style={{ fontFamily: 'var(--font-heading)', fontSize: '0.7rem', letterSpacing: '0.1em', color: 'var(--color-text-muted)' }}>
          <p>LOC: {personalInfo.location}</p>
          <p>EXP: {personalInfo.yearsExp} YEARS</p>
          <p>STATUS: AVAILABLE</p>
        </div>
      </div>

      {/* HUD Bottom Right */}
      <div ref={hudBottomRef} className="absolute bottom-8 right-8 z-10 text-right hidden md:block">
        <div style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.3em', color: 'var(--color-text-muted)' }}>
          <p>VER 4.0.0</p>
          <p>BUILD 2025.04</p>
          <p className="neon-text-cyan">FPS: 60</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Pre-title */}
        <div ref={decorRef} className="flex items-center justify-center gap-4 mb-6">
          <div className="h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-[var(--color-neon-cyan)]" />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.65rem',
            letterSpacing: '0.4em',
            color: 'var(--color-neon-cyan)'
          }}>
            WELCOME TO MY WORLD
          </span>
          <div className="h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-[var(--color-neon-cyan)]" />
        </div>

        {/* Main Title */}
        <div ref={titleRef} className="overflow-hidden mb-6">
          <h1
            className="glitch"
            data-text={personalInfo.name}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 7vw, 7rem)',
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: '0.05em',
              background: 'linear-gradient(135deg, #ffffff 0%, var(--color-neon-cyan) 50%, var(--color-neon-magenta) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {personalInfo.name}
          </h1>
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef}>
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1rem, 3vw, 1.8rem)',
            fontWeight: 600,
            letterSpacing: '0.3em',
            color: 'var(--color-text-secondary)',
            marginBottom: '0.5rem',
          }}>
            {personalInfo.role}
          </p>
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(0.7rem, 2vw, 1rem)',
            letterSpacing: '0.5em',
            color: 'var(--color-neon-cyan)',
            textShadow: '0 0 20px rgba(0, 240, 255, 0.3)',
          }}>
            {personalInfo.tagline}
          </p>
        </div>

        {/* CTA */}
        <div ref={ctaRef} className="mt-12">
          <a
            href="#about"
            onClick={scrollToAbout}
            className="cta-button"
            data-cursor-hover
          >
            <span>ENTER PORTFOLIO</span>
            <span>▸</span>
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-[47%] -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 animate-bounce">
          <div className="w-5 h-8 border-2 border-[var(--color-text-muted)] rounded-full flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-[var(--color-neon-cyan)] rounded-full" />
          </div>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.5rem', letterSpacing: '0.2em', color: 'var(--color-text-muted)' }}>
            SCROLL
          </span>
        </div>
      </div>
    </SectionWrapper>
  );
}
