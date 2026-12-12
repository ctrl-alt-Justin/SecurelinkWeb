import React, { useEffect, useState } from 'react';
import { SecureLinkLogo } from './SecureLinkLogo';

const NAV_LINKS = [
  { label: 'Hardware', href: '#hardware' },
  { label: 'Intelligence', href: '#intelligence' },
  { label: 'Privacy', href: '#privacy' },
  { label: 'Setup', href: '#setup' },
];

export const Navbar: React.FC = () => {
  const [onLight, setOnLight] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const checkThemeUnderNav = () => {
      const lightSections = document.querySelectorAll<HTMLElement>('[data-theme="light"]');
      const probeY = 36;
      let isLight = false;
      lightSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          isLight = true;
        }
      });
      const isScrolled = window.scrollY > 24;
      setOnLight((prev) => (prev !== isLight ? isLight : prev));
      setScrolled((prev) => (prev !== isScrolled ? isScrolled : prev));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkThemeUnderNav);
    };

    checkThemeUnderNav();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const headerBackdrop = onLight
    ? scrolled || mobileOpen
      ? 'border-b border-black/10 bg-[#F3F2EE]/90 backdrop-blur-md'
      : 'border-b border-black/10 bg-[#F3F2EE]/90 backdrop-blur-md lg:border-transparent lg:bg-transparent lg:backdrop-blur-none'
    : scrolled || mobileOpen
      ? 'border-b border-white/10 bg-[#08090A]/85 backdrop-blur-md'
      : 'border-b border-white/10 bg-[#08090A]/85 backdrop-blur-md lg:border-transparent lg:bg-transparent lg:backdrop-blur-none';

  return (
    <header
      className={`pointer-events-auto fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerBackdrop}`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 sm:px-10">
        <a
          href="#top"
          className="pointer-events-auto focus:outline-none"
          aria-label="SecureLink Home"
        >
          <SecureLinkLogo theme={onLight ? 'light' : 'dark'} />
        </a>

        <nav
          className="pointer-events-auto hidden items-center gap-9 md:flex"
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs font-medium tracking-wide transition-colors duration-300 ${
                onLight
                  ? 'text-[#5A5D64] hover:text-[#0B0C0E]'
                  : 'text-[#7A7D85] hover:text-[#F5F5F7]'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="pointer-events-auto flex items-center gap-4">
          <a
            href="#downloads"
            className={`hidden rounded-full px-4 py-1.5 text-xs font-semibold tracking-tight transition-colors duration-300 sm:inline-flex ${
              onLight
                ? 'bg-[#0B0C0E] text-[#F3F2EE] hover:bg-[#0B0C0E]/85'
                : 'bg-[#F5F5F7] text-[#08090A] hover:bg-white'
            }`}
          >
            Download
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`label-spec md:hidden ${
              onLight ? 'text-[#0B0C0E]' : 'text-[#F5F5F7]'
            }`}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={`pointer-events-auto border-b px-6 py-5 backdrop-blur-md md:hidden ${
            onLight
              ? 'border-[#0B0C0E]/12 bg-[#F3F2EE]/95 text-[#0B0C0E]'
              : 'border-white/10 bg-[#08090A]/95 text-[#F5F5F7]'
          }`}
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#downloads"
              onClick={() => setMobileOpen(false)}
              className={`mt-2 inline-flex w-fit rounded-full px-4 py-1.5 text-xs font-semibold ${
                onLight ? 'bg-[#0B0C0E] text-[#F3F2EE]' : 'bg-[#F5F5F7] text-[#08090A]'
              }`}
            >
              Download
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
