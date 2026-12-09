import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandLogo } from './BrandMark';
import { ActionButton } from './Button';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const mobileOpen = openForPath === location.pathname;
  const toggleMobileMenu = () => {
    setOpenForPath((prev) => (prev === location.pathname ? null : location.pathname));
  };
  const closeMobileMenu = () => setOpenForPath(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-[#E5E7EB]/80'
          : 'bg-white/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 h-[72px] flex items-center justify-between gap-4">
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-[#111111]'
                    : 'text-[#666666] hover:text-[#111111]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#111111] rounded-full"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <ActionButton to="/contact" variant="blue" icon="right" className="px-4 py-2 text-[12px]">
              Let&apos;s Talk
            </ActionButton>
          </div>

          <button
            type="button"
            onClick={toggleMobileMenu}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#E5E7EB] text-[#111111] hover:border-[#215BFF] hover:text-[#215BFF] transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="md:hidden overflow-hidden bg-white border-b border-[#E5E7EB]"
          >
            <nav className="px-6 py-5 flex flex-col gap-3" aria-label="Mobile Navigation">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `py-2 text-base font-medium border-b border-[#F3F4F6] flex items-center justify-between ${
                      isActive ? 'text-[#215BFF]' : 'text-[#111111]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#9CA3AF]">→</span>
                </NavLink>
              ))}
              <NavLink
                to="/process"
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  `py-2 text-base font-medium border-b border-[#F3F4F6] flex items-center justify-between ${
                    isActive ? 'text-[#215BFF]' : 'text-[#111111]'
                  }`
                }
              >
                <span>Our Process</span>
                <span className="text-xs text-[#9CA3AF]">→</span>
              </NavLink>
              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <ActionButton to="/get-a-quote" variant="black" icon="right" className="w-full">
                  Get a Free Quote
                </ActionButton>
                <ActionButton to="/contact" variant="blue" icon="right" className="w-full">
                  Let&apos;s Talk
                </ActionButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
