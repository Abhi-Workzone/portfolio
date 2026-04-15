import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const navItems = [
  { label: 'HOME', href: '#hero' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'MISSIONS', href: '#projects' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);

      const sections = navItems.map(item => item.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: 'power3.out' }
    );
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (window.lenis) {
      window.lenis.scrollTo(href, { duration: 1.5 });
    } else {
      const target = document.querySelector(href);
      if (target) {
        window.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
      }
    }
  };

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-[1000] transition-all duration-500"
      style={{
        background: isScrolled ? 'rgba(5, 5, 8, 0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(255, 157, 0, 0.1)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => handleClick(e, '#hero')}
          className="flex items-center gap-2"
          data-cursor-hover
        >
          <div className="w-8 h-8 border-2 border-[var(--color-neon-cyan)] flex items-center justify-center"
               style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '0.6rem', color: 'var(--color-neon-cyan)' }}>AK</span>
          </div>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '0.75rem',
            letterSpacing: '0.2em',
            color: 'var(--color-text-primary)',
          }}>
            PORTFOLIO
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(item => {
            const sectionId = item.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                data-cursor-hover
                className="relative px-4 py-2 transition-all duration-300"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.8rem',
                  letterSpacing: '0.15em',
                  fontWeight: 600,
                  color: isActive ? 'var(--color-neon-cyan)' : 'var(--color-text-secondary)',
                }}
              >
                <span className="relative z-10">{item.label}</span>
                {isActive && (
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[var(--color-neon-cyan)]"
                       style={{ boxShadow: '0 0 10px rgba(255, 157, 0, 0.5)' }} />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-cursor-hover
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-[var(--color-neon-cyan)] transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[var(--color-neon-cyan)] transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[var(--color-neon-cyan)] transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--color-border)]"
             style={{ background: 'rgba(5, 5, 8, 0.95)', backdropFilter: 'blur(20px)' }}>
          {navItems.map(item => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              className="block px-6 py-3 transition-colors"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '0.9rem',
                letterSpacing: '0.15em',
                fontWeight: 600,
                color: activeSection === item.href.replace('#', '')
                  ? 'var(--color-neon-cyan)'
                  : 'var(--color-text-secondary)',
                borderBottom: '1px solid rgba(42, 42, 58, 0.5)',
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
