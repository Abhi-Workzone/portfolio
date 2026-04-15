import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionWrapper from '../components/SectionWrapper';
import HudCorners from '../components/HudCorners';
import { projects } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const difficultyColors = {
  'LEGENDARY': '#ffdd00',
  'EPIC': '#aa00ff',
  'HARD': '#ff00aa',
  'NORMAL': '#00ff88',
};

function ProjectCard({ project, index, scrollContainerRef }) {
  const cardRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (!container || !cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.8,
          delay: index * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    });

    return () => ctx.revert();
  }, [scrollContainerRef, index]);

  const handleExpand = () => {
    setIsExpanded(!isExpanded);
    if (!isExpanded && cardRef.current) {
      gsap.fromTo(cardRef.current,
        { scale: 1 },
        { scale: 1.02, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.inOut' }
      );
    }
  };

  const diffColor = difficultyColors[project.difficulty] || '#00f0ff';

  return (
    <div
      ref={cardRef}
      className="mission-card glass-card relative overflow-hidden group"
      data-cursor-hover
    >
      {/* Top Accent Bar */}
      <div className="h-1 w-full" style={{
        background: `linear-gradient(90deg, ${diffColor}, transparent)`,
        boxShadow: `0 0 15px ${diffColor}40`,
      }} />

      <div className="p-6 md:p-8">
        <HudCorners size={12} />

        {/* Mission Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.55rem',
                letterSpacing: '0.3em',
                color: diffColor,
                padding: '2px 8px',
                border: `1px solid ${diffColor}50`,
                borderRadius: '2px',
                textShadow: `0 0 10px ${diffColor}30`,
              }}>
                {project.difficulty}
              </span>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.55rem',
                letterSpacing: '0.2em',
                color: project.status === 'COMPLETED' ? 'var(--color-neon-green)' : 'var(--color-neon-yellow)',
              }}>
                {project.status}
              </span>
            </div>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.6rem',
              letterSpacing: '0.3em',
              color: 'var(--color-text-muted)',
              marginBottom: '0.25rem',
            }}>
              {project.subtitle}
            </p>
          </div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.7rem',
            color: 'var(--color-text-muted)',
          }}>
            {project.year}
          </span>
        </div>

        {/* Title */}
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
          fontWeight: 800,
          letterSpacing: '0.08em',
          color: 'var(--color-text-primary)',
          marginBottom: '0.75rem',
        }}>
          {project.title}
        </h3>

        {/* Description */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.9rem',
          lineHeight: 1.7,
          color: 'var(--color-text-secondary)',
          marginBottom: '1rem',
          maxHeight: isExpanded ? '500px' : '3.4em',
          overflow: 'hidden',
          transition: 'max-height 0.5s ease',
        }}>
          {project.description}
        </p>

        {/* Read more toggle */}
        <button
          onClick={handleExpand}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.75rem',
            letterSpacing: '0.1em',
            color: 'var(--color-neon-cyan)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            marginBottom: '1rem',
          }}
          data-cursor-hover
        >
          {isExpanded ? '▲ COLLAPSE' : '▼ EXPAND DETAILS'}
        </button>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map(t => (
            <span
              key={t}
              className="px-3 py-1"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                fontWeight: 600,
                color: 'var(--color-neon-cyan)',
                background: 'rgba(0, 240, 255, 0.08)',
                border: '1px solid rgba(0, 240, 255, 0.2)',
                borderRadius: '4px',
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action Links */}
        {/* <div className="flex gap-4">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="flex items-center gap-2 px-4 py-2 transition-all duration-300 hover:bg-[rgba(0,240,255,0.1)]"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: 'var(--color-text-secondary)',
              border: '1px solid var(--color-border)',
              borderRadius: '4px',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            SOURCE
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-hover
            className="flex items-center gap-2 px-4 py-2 transition-all duration-300"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.75rem',
              fontWeight: 600,
              letterSpacing: '0.1em',
              color: 'var(--color-bg)',
              background: 'var(--color-neon-cyan)',
              borderRadius: '4px',
              boxShadow: '0 0 15px rgba(0, 240, 255, 0.3)',
            }}
          >
            ▸ LIVE DEMO
          </a>
        </div> */}
      </div>

      {/* Bottom scanning line animation */}
      <div className="absolute bottom-0 left-0 w-full h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${diffColor}, transparent)` }} />
    </div>
  );
}

export default function ProjectsSection({ scrollContainerRef }) {
  const headingRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(headingRef.current,
        { x: -80, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1,
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [scrollContainerRef]);

  return (
    <SectionWrapper id="projects">
      <div ref={sectionRef} className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-18">
        {/* Section Heading */}
        <div ref={headingRef} className="mb-12">
          <p className="section-subtitle neon-text-cyan mb-2">// MISSIONS</p>
          <h2 className="section-heading">
            PROJECT <span className="neon-text-magenta">ARCHIVE</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-magenta)]" />
        </div>

        {/* Mission Briefing */}
        <div className="mb-10 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-[var(--color-neon-yellow)]" style={{ animation: 'pulse-glow 2s infinite' }} />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.65rem',
            letterSpacing: '0.3em',
            color: 'var(--color-neon-yellow)',
          }}>
            {projects.length} MISSIONS LOGGED
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              scrollContainerRef={scrollContainerRef}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
