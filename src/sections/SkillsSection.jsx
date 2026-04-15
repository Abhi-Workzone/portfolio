import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionWrapper from '../components/SectionWrapper';
import HudCorners from '../components/HudCorners';
import { skills } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const categories = ['all', 'frontend', 'backend', 'database', 'devops', 'language', 'tools'];

function SkillCard({ skill, index }) {
  const cardRef = useRef(null);
  const barRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    if (isRevealed && barRef.current) {
      gsap.fromTo(barRef.current,
        { width: '0%' },
        { width: `${skill.level}%`, duration: 1.2, delay: index * 0.05, ease: 'power3.out' }
      );
    }
  }, [isRevealed, skill.level, index]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsRevealed(true); },
      { threshold: 0.3 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="glass-card p-5 relative group"
      data-cursor-hover
    >
      <HudCorners size={10} />

      {/* Glow effect on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${skill.color}10 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-xl">{skill.icon}</span>
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: 'var(--color-text-primary)',
            }}>
              {skill.name}
            </h3>
          </div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: skill.color,
            textShadow: `0 0 10px ${skill.color}50`,
          }}>
            {skill.level}%
          </span>
        </div>

        {/* Progress Bar */}
        <div className="skill-bar-bg">
          <div
            ref={barRef}
            className="skill-bar-fill"
            style={{
              width: '0%',
              background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`,
              boxShadow: `0 0 10px ${skill.color}40`,
            }}
          />
        </div>

        {/* Category Tag */}
        <div className="mt-3 flex justify-end">
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.55rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--color-text-muted)',
            padding: '2px 8px',
            border: '1px solid var(--color-border)',
            borderRadius: '4px',
          }}>
            {skill.category}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function SkillsSection({ scrollContainerRef }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredSkills = activeFilter === 'all'
    ? skills
    : skills.filter(s => s.category === activeFilter);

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
    <SectionWrapper id="skills">
      <div ref={sectionRef} className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-18">
        {/* Section Heading */}
        <div ref={headingRef} className="mb-12">
          <p className="section-subtitle neon-text-cyan mb-2">// ARSENAL</p>
          <h2 className="section-heading">
            TECH <span className="neon-text-magenta">STACK</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-magenta)]" />
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              data-cursor-hover
              className="px-4 py-2 transition-all duration-300"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: activeFilter === cat ? 'var(--color-bg)' : 'var(--color-text-secondary)',
                background: activeFilter === cat
                  ? 'var(--color-neon-cyan)'
                  : 'rgba(22, 22, 31, 0.6)',
                border: `1px solid ${activeFilter === cat ? 'var(--color-neon-cyan)' : 'var(--color-border)'}`,
                borderRadius: '4px',
                boxShadow: activeFilter === cat ? '0 0 15px rgba(0, 240, 255, 0.3)' : 'none',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, index) => (
            <SkillCard key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Bottom Decoration */}
        <div className="flex items-center justify-center gap-4 mt-16 opacity-70">
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-[var(--color-neon-cyan)]" />
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.55rem', letterSpacing: '0.3em', color: 'var(--color-text-secondary)' }}>
            {skills.length} TECHNOLOGIES MASTERED
          </span>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-[var(--color-neon-cyan)]" />
        </div>
      </div>
    </SectionWrapper>
  );
}
