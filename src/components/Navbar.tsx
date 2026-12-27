import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';
import { Logo } from './Logo';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.href.slice(1));
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const viewportBottom = scrollY + window.innerHeight;

      // Always highlight Contact Me when scrolled to the bottom
      if (viewportBottom >= docHeight - 40) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      // Activation line just beneath the sticky navbar (~30% down the viewport)
      const activationLine = scrollY + Math.min(window.innerHeight * 0.3, 220);

      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= activationLine) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActive);
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    updateActive();

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#1A1A1A]/12 bg-[#F5F2EB]/95 backdrop-blur-md'
          : 'border-b border-transparent bg-[#F5F2EB]/85 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Left: Custom AN. Monogram */}
        <Logo />

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex xl:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const id = item.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveSection(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'font-semibold text-[#1A1A1A]'
                    : 'text-[#1A1A1A]/55 hover:text-[#1A1A1A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute -bottom-1.5 left-0 right-0 h-[1.5px] rounded-full bg-[#1A1A1A]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center justify-center rounded-lg bg-[#1A1A1A] px-5 py-2.5 text-sm font-semibold text-[#F5F2EB] transition-all duration-200 hover:bg-[#1A1A1A]/85 sm:inline-flex"
          >
            Hire Me
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1A1A1A]/15 bg-[#F5F2EB] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#1A1A1A]/12 bg-[#EDE8DE] lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4 sm:px-8">
              {NAV_ITEMS.map((item) => {
                const id = item.href.slice(1);
                const isActive = activeSection === id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveSection(id);
                      handleNavClick();
                    }}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1A1A1A] text-[#F5F2EB]'
                        : 'text-[#1A1A1A]/75 hover:bg-[#1A1A1A]/[0.06] hover:text-[#1A1A1A]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={handleNavClick}
                className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#1A1A1A] px-5 py-3 text-sm font-semibold text-[#F5F2EB] transition-colors hover:bg-[#1A1A1A]/85"
              >
                Hire Me
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
