import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionWrapper from '../components/SectionWrapper';
import HudCorners from '../components/HudCorners';
import { experience } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function ExperienceCard({ exp, index, scrollContainerRef }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const container = scrollContainerRef?.current;
    if (!container || !cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(cardRef.current,
        { x: index % 2 === 0 ? -100 : 100, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 0.8,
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

  return (
    <div ref={cardRef} className="relative flex gap-6 md:gap-10 mb-12 md:mb-16">
      {/* Timeline Node */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className="w-4 h-4 rounded-full border-3 z-10"
          style={{
            background: exp.color,
            borderColor: 'var(--color-bg)',
            boxShadow: `0 0 15px ${exp.color}60, 0 0 30px ${exp.color}20`,
          }}
        />
        <div className="w-0.5 flex-1 mt-2" style={{
          background: `linear-gradient(to bottom, ${exp.color}40, transparent)`,
        }} />
      </div>

      {/* Card */}
      <div className="glass-card p-6 md:p-8 flex-1 relative group" data-cursor-hover>
        <HudCorners size={12} color={exp.color} />

        {/* Top accent */}
        <div className="absolute top-0 left-0 w-full h-0.5" style={{
          background: `linear-gradient(90deg, ${exp.color}, transparent)`,
        }} />

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-4">
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: exp.color,
              textShadow: `0 0 15px ${exp.color}30`,
              marginBottom: '0.25rem',
            }}>
              {exp.company}
            </h3>
            <p style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.95rem',
              fontWeight: 600,
              letterSpacing: '0.05em',
              color: 'var(--color-text-primary)',
            }}>
              {exp.role}
            </p>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1">
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem',
              letterSpacing: '0.2em',
              color: exp.color,
              padding: '2px 10px',
              border: `1px solid ${exp.color}40`,
              borderRadius: '2px',
            }}>
              {exp.duration}
            </span>
            <span style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              color: 'var(--color-text-muted)',
            }}>
              📍 {exp.location}
            </span>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px mb-4" style={{ background: `linear-gradient(90deg, ${exp.color}30, transparent)` }} />

        {/* Achievements */}
        <ul className="space-y-3">
          {exp.achievements.map((achievement, i) => (
            <li key={i} className="flex items-start gap-3">
              <span style={{
                color: exp.color,
                fontSize: '0.7rem',
                marginTop: '0.35rem',
                flexShrink: 0,
              }}>▸</span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                lineHeight: 1.6,
                color: 'var(--color-text-secondary)',
              }}>
                {achievement}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function ExperienceSection({ scrollContainerRef }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);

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
    <SectionWrapper id="experience">
      <div ref={sectionRef} className="relative z-10 max-w-4xl mx-auto px-6 py-12 md:py-18">
        {/* Section Heading */}
        <div ref={headingRef} className="mb-16">
          <p className="section-subtitle neon-text-cyan mb-2">// CAREER LOG</p>
          <h2 className="section-heading">
            WORK <span className="neon-text-magenta">EXPERIENCE</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-magenta)]" />
        </div>

        {/* Experience Cards */}
        <div className="relative">
          {experience.map((exp, index) => (
            <ExperienceCard
              key={exp.id}
              exp={exp}
              index={index}
              scrollContainerRef={scrollContainerRef}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
