import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionWrapper from '../components/SectionWrapper';
import HudCorners from '../components/HudCorners';
import { personalInfo, timeline } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const storyRef = useRef(null);
  const timelineRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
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

      // Story text reveal
      gsap.fromTo(storyRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, delay: 0.2,
          scrollTrigger: {
            trigger: storyRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      // Stats cards
      if (statsRef.current) {
        gsap.fromTo(statsRef.current.children,
          { y: 50, opacity: 0, scale: 0.9 },
          {
            y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1,
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            }
          }
        );
      }

      // Timeline items
      if (timelineRef.current) {
        const items = timelineRef.current.querySelectorAll('.timeline-item');
        items.forEach((item, i) => {
          gsap.fromTo(item,
            { x: i % 2 === 0 ? -80 : 80, opacity: 0 },
            {
              x: 0, opacity: 1, duration: 0.8,
              scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
              }
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    { value: '4+', label: 'YEARS EXP', color: 'var(--color-neon-cyan)' },
    { value: '10+', label: 'PROJECTS', color: 'var(--color-neon-magenta)' },
    { value: '10+', label: 'TECH STACK', color: 'var(--color-neon-green)' },
    { value: '99%', label: 'PASSION', color: 'var(--color-neon-yellow)' },
  ];

  return (
    <>
      <SectionWrapper id="about">
        <div ref={sectionRef} className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-18">
          {/* Section Heading */}
          <div ref={headingRef} className="mb-16">
            <p className="section-subtitle neon-text-cyan mb-2">// ABOUT ME</p>
            <h2 className="section-heading">
              THE <span className="neon-text-magenta">DEVELOPER</span> STORY
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-magenta)]" />
          </div>

          {/* Story + Stats */}
          <div className="grid md:grid-cols-5 gap-12 mb-24">
            {/* Story */}
            <div ref={storyRef} className="md:col-span-3">
              <div className="glass-card p-8 relative">
                <HudCorners />
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-3 h-3 rounded-full bg-[var(--color-neon-green)]" />
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.3em', color: 'var(--color-neon-green)' }}>
                    TRANSMISSION // ACTIVE
                  </span>
                </div>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1rem',
                  lineHeight: 1.8,
                  color: 'var(--color-text-secondary)',
                }}>
                  {personalInfo.bio}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {['Problem Solver', 'Team Player', 'Fast Learner', 'Clean Coder'].map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs border rounded-full"
                      style={{
                        fontFamily: 'var(--font-heading)',
                        letterSpacing: '0.1em',
                        borderColor: 'rgba(0, 240, 255, 0.3)',
                        color: 'var(--color-neon-cyan)',
                        background: 'rgba(0, 240, 255, 0.05)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats */}
            <div ref={statsRef} className="md:col-span-2 grid grid-cols-2 gap-4">
              {stats.map(stat => (
                <div key={stat.label} className="glass-card p-6 text-center relative">
                  <HudCorners size={12} />
                  <div style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2rem',
                    fontWeight: 800,
                    color: stat.color,
                    textShadow: `0 0 20px ${stat.color}40`,
                  }}>
                    {stat.value}
                  </div>
                  <div style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.2em',
                    color: 'var(--color-text-muted)',
                    marginTop: '0.25rem',
                  }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper id="timeline">
        {/* Timeline */}
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-18">

          <div>
            <div className="text-center mb-12">
              <p className="section-subtitle neon-text-cyan mb-2">// JOURNEY</p>
              <h3 className="section-heading" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.8rem)' }}>
                THE <span className="neon-text-green">TIMELINE</span>
              </h3>
            </div>

            <div ref={timelineRef} className="relative">
              {/* Center line — desktop only */}
              <div className="timeline-line hidden md:block" />

              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className="timeline-item relative mb-12 md:mb-16"
                  style={{ display: 'flex', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end' }}
                >
                  {/* Dot */}
                  <div className="timeline-dot hidden md:block" style={{ top: '1.5rem' }} />

                  {/* Card */}
                  <div className={`glass-card p-6 w-full md:w-[45%] relative ${i % 2 === 0 ? 'md:mr-auto md:pr-12' : 'md:ml-auto md:pl-12'}`}>
                    <HudCorners size={10} />
                    <div className="flex items-center gap-3 mb-3">
                      <span style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: 'var(--color-neon-cyan)',
                        textShadow: '0 0 10px rgba(0,240,255,0.3)',
                      }}>
                        {item.year}
                      </span>
                      <div className="flex-1 h-px bg-[var(--color-border)]" />
                    </div>
                    <h4 style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                      color: 'var(--color-text-primary)',
                      marginBottom: '0.5rem',
                    }}>
                      {item.title}
                    </h4>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.85rem',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.6,
                    }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
