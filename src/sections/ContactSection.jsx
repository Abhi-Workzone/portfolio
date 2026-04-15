import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionWrapper from '../components/SectionWrapper';
import HudCorners from '../components/HudCorners';
import { personalInfo } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection({ scrollContainerRef }) {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const formRef = useRef(null);
  const linksRef = useRef(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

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

      gsap.fromTo(formRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8,
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );

      gsap.fromTo(linksRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, delay: 0.2,
          scrollTrigger: {
            trigger: linksRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [scrollContainerRef]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSending(true);
    // Simulate send
    setTimeout(() => {
      setIsSending(false);
      setSent(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 3000);
    }, 1500);
  };

  const inputStyle = {
    fontFamily: 'var(--font-body)',
    fontSize: '0.9rem',
    color: 'var(--color-text-primary)',
    background: 'rgba(10, 10, 15, 0.6)',
    border: '1px solid var(--color-border)',
    borderRadius: '8px',
    padding: '0.875rem 1rem',
    outline: 'none',
    width: '100%',
    transition: 'all 0.3s ease',
  };

  const socialLinks = [
    {
      label: 'GITHUB',
      href: personalInfo.github,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
      color: '#e8e8f0',
    },
    {
      label: 'LINKEDIN',
      href: personalInfo.linkedin,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
      color: '#0A66C2',
    },
    {
      label: 'EMAIL',
      href: `mailto:${personalInfo.email}`,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
      color: '#00f0ff',
    },
  ];

  return (
    <SectionWrapper id="contact">
      <div ref={sectionRef} className="relative z-10 max-w-5xl mx-auto px-6 py-12 md:py-18">
        {/* Section Heading */}
        <div ref={headingRef} className="mb-16 text-center">
          <p className="section-subtitle neon-text-cyan mb-2">// TRANSMISSION</p>
          <h2 className="section-heading">
            GET IN <span className="neon-text-magenta">TOUCH</span>
          </h2>
          <div className="w-20 h-1 mx-auto bg-gradient-to-r from-[var(--color-neon-cyan)] to-[var(--color-neon-magenta)]" />
          <p className="mt-4" style={{
            fontFamily: 'var(--font-body)',
            fontSize: '1rem',
            color: 'var(--color-text-secondary)',
            maxWidth: '500px',
            margin: '1rem auto 0',
          }}>
            Have a project in mind or want to collaborate? Send a transmission and I'll get back to you.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Contact Form */}
          <div ref={formRef} className="md:col-span-3">
            <div className="glass-card p-8 relative">
              <HudCorners />

              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full bg-[var(--color-neon-green)]" style={{ animation: 'pulse-glow 2s infinite' }} />
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.65rem', letterSpacing: '0.3em', color: 'var(--color-neon-green)' }}>
                  CHANNEL OPEN
                </span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.2em',
                    fontWeight: 600,
                    color: 'var(--color-text-secondary)',
                    display: 'block',
                    marginBottom: '0.5rem',
                  }}>
                    CALLSIGN
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    required
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--color-neon-cyan)';
                      e.target.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.15)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--color-border)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.2em',
                    fontWeight: 600,
                    color: 'var(--color-text-secondary)',
                    display: 'block',
                    marginBottom: '0.5rem',
                  }}>
                    FREQUENCY
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    required
                    style={inputStyle}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--color-neon-cyan)';
                      e.target.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.15)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--color-border)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <div>
                  <label style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.75rem',
                    letterSpacing: '0.2em',
                    fontWeight: 600,
                    color: 'var(--color-text-secondary)',
                    display: 'block',
                    marginBottom: '0.5rem',
                  }}>
                    MESSAGE
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your message..."
                    rows={5}
                    required
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--color-neon-cyan)';
                      e.target.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.15)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'var(--color-border)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="cta-button w-full justify-center"
                  data-cursor-hover
                  style={{ borderRadius: '8px' }}
                >
                  <span>{isSending ? 'TRANSMITTING...' : sent ? '✓ TRANSMITTED' : 'SEND TRANSMISSION'}</span>
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div ref={linksRef} className="md:col-span-2 flex flex-col gap-4">
            {socialLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-hover
                className="glass-card p-6 relative group flex items-center gap-4"
              >
                <HudCorners size={10} color={link.color} />
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `${link.color}15`,
                    border: `1px solid ${link.color}30`,
                    color: link.color,
                  }}
                >
                  {link.icon}
                </div>
                <div>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    color: 'var(--color-text-primary)',
                    display: 'block',
                  }}>
                    {link.label}
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: 'var(--color-text-muted)',
                  }}>
                    {link.label === 'EMAIL' ? personalInfo.email : `@${personalInfo.name.toLowerCase().replace(' ', '')}`}
                  </span>
                </div>
                <span className="ml-auto text-[var(--color-text-muted)] group-hover:text-[var(--color-neon-cyan)] transition-colors">
                  →
                </span>
              </a>
            ))}

            {/* Location Card */}
            <div className="glass-card p-6 relative">
              <HudCorners size={10} />
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(255, 221, 0, 0.1)', border: '1px solid rgba(255, 221, 0, 0.3)' }}>
                  <span className="text-xl">📍</span>
                </div>
                <div>
                  <span style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.15em',
                    color: 'var(--color-text-primary)',
                    display: 'block',
                  }}>
                    LOCATION
                  </span>
                  <span style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    color: 'var(--color-text-muted)',
                  }}>
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 text-center">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[var(--color-border)]" />
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '0.6rem',
              letterSpacing: '0.3em',
              color: 'var(--color-text-muted)',
            }}>
              DESIGNED & BUILT WITH 🔥
            </span>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[var(--color-border)]" />
          </div>
          <p style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '0.8rem',
            letterSpacing: '0.1em',
            color: 'var(--color-text-secondary)',
          }}>
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}
