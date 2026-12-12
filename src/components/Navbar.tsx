import React, { useEffect, useState } from 'react';

interface NavbarProps {
  onDiscoverClick: () => void;
}

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Movement', href: '#movement' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Specifications', href: '#specifications' },
];

export const Navbar: React.FC<NavbarProps> = ({ onDiscoverClick }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Gently fade in once user begins scrolling past the opening hero beat
      setVisible(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        visible
          ? 'opacity-100 translate-y-0 bg-[#030303]/72 backdrop-blur-xl border-b border-white/[0.06]'
          : 'opacity-[0.06] hover:opacity-85 -translate-y-0.5 bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 sm:px-10 lg:px-14"
      >
        {/* Left: Brand Identity */}
        <a
          href="#top"
          className="group flex items-center gap-3 text-white/90 transition-opacity duration-300 hover:opacity-100"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-full border border-[#C9A45C]/40 transition-colors duration-500 group-hover:border-[#E2C27A]"
          >
            <span className="h-1.5 w-1.5 rotate-45 bg-[#C9A45C] transition-colors duration-500 group-hover:bg-[#E2C27A]" />
          </span>
          <span className="text-[13px] font-medium tracking-[0.26em] uppercase text-white/90">
            Royal Watches
          </span>
        </a>

        {/* Center: Editorial Links */}
        <div className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[12px] font-normal tracking-[0.14em] uppercase text-white/60 transition-colors duration-300 hover:text-white/95"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#C9A45C] transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </div>

        {/* Right: Restrained Primary Action */}
        <button
          type="button"
          onClick={onDiscoverClick}
          className="group relative cursor-pointer py-1.5 text-[12px] font-medium tracking-[0.14em] uppercase text-[#E2C27A] transition-opacity duration-300 hover:opacity-90"
        >
          <span>Discover the Timepiece</span>
          <span className="absolute bottom-0 left-0 h-[1px] w-full bg-[#C9A45C]/45 transition-all duration-300 group-hover:bg-[#E2C27A]" />
        </button>
      </nav>
    </header>
  );
};
