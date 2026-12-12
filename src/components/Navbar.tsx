import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { MOTION_EASE } from '../motion/config';
import { useSmoothScroll } from './motion/SmoothScrollProvider';

const VEHICLE_LINKS = [
  {
    name: 'KINETIX X1',
    subtitle: 'Flagship Electric Hypercar',
    path: '/vehicles/x1',
    spec: '1,200 HP',
  },
  {
    name: 'KINETIX GT',
    subtitle: 'Luxury Electric Grand Tourer',
    path: '/vehicles/gt',
    spec: '800 km Range',
  },
  {
    name: 'KINETIX EON',
    subtitle: 'Electric Concept Hypercar',
    path: '/vehicles/eon',
    spec: '2.4s 0–100',
  },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [vehiclesMenuOpen, setVehiclesMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const { scrollTo } = useSmoothScroll();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setVehiclesMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleGoHome = (e?: React.MouseEvent) => {
    setMobileOpen(false);
    setVehiclesMenuOpen(false);
    if (location.pathname === '/') {
      e?.preventDefault();
      if (location.hash) {
        navigate('/');
      }
      scrollTo(0);
    }
  };

  const handleSectionLink = (sectionId: string) => {
    setMobileOpen(false);
    setVehiclesMenuOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) {
        scrollTo(el, { offset: -20 });
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  const navBackground =
    scrolled || !isHome || mobileOpen
      ? 'bg-[#08090B]/95 backdrop-blur-md border-b border-[#292D33]'
      : 'bg-transparent border-b border-transparent';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${navBackground}`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        {/* Clicking Logo navigates cleanly to Home Screen top */}
        <motion.div
          whileHover={prefersReduced ? undefined : { scale: 1.05, y: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 360, damping: 22 }}
          className="relative z-10"
        >
          <Link
            to="/"
            onClick={handleGoHome}
            className="block rounded-sm py-1 pr-2 transition-all duration-300 hover:drop-shadow-[0_0_14px_rgba(59,130,246,0.5)] focus-visible:outline-[#3B82F6]"
            aria-label="Kinetix Motors Home"
          >
            <BrandMark />
          </Link>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          <NavLinkItem
            label="Home"
            to="/"
            onClick={handleGoHome}
            active={location.pathname === '/' && !location.hash}
          />

          {/* Vehicles link + hover dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setVehiclesMenuOpen(true)}
            onMouseLeave={() => setVehiclesMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => handleSectionLink('vehicles')}
              aria-expanded={vehiclesMenuOpen}
              className={`group relative inline-flex items-center gap-1.5 py-2 text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_4px_12px_rgba(59,130,246,0.35)] ${
                location.pathname.startsWith('/vehicles')
                  ? 'text-[#E8EAED]'
                  : 'text-[#9CA3AF] hover:text-[#E8EAED]'
              }`}
            >
              <span>Vehicles</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  vehiclesMenuOpen ? 'rotate-180 text-[#3B82F6]' : ''
                }`}
              />
              {location.pathname.startsWith('/vehicles') && (
                <motion.span
                  layoutId="nav-active-underline"
                  className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#3B82F6]"
                  transition={{ duration: 0.3, ease: MOTION_EASE.precision }}
                />
              )}
            </button>

            <AnimatePresence>
              {vehiclesMenuOpen && (
                <motion.div
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.96 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 }
                  }
                  transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                  className="absolute left-1/2 top-full pt-3 -translate-x-1/2 w-80"
                >
                  <div className="rounded-sm border border-[#292D33] bg-[#111317]/98 p-2 shadow-[0_26px_60px_-12px_rgba(0,0,0,0.95),0_0_32px_-8px_rgba(59,130,246,0.28)] backdrop-blur-xl">
                    {VEHICLE_LINKS.map((vehicle) => (
                      <Link
                        key={vehicle.path}
                        to={vehicle.path}
                        className="group flex items-center justify-between rounded-sm border border-transparent px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/50 hover:bg-[#181B20] hover:shadow-[0_10px_25px_-6px_rgba(0,0,0,0.85)]"
                      >
                        <div>
                          <div className="font-display text-xs font-semibold tracking-[0.18em] text-[#E8EAED] transition-colors group-hover:text-[#3B82F6]">
                            {vehicle.name}
                          </div>
                          <div className="mt-0.5 text-[11px] text-[#9CA3AF]">
                            {vehicle.subtitle}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[#9CA3AF]">
                            {vehicle.spec}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#9CA3AF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3B82F6]" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={() => handleSectionLink('engineering')}
            className="group relative py-2 text-xs font-medium uppercase tracking-[0.2em] text-[#9CA3AF] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#E8EAED] hover:drop-shadow-[0_4px_12px_rgba(59,130,246,0.35)]"
          >
            <span>Engineering</span>
            <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#3B82F6] transition-all duration-300 group-hover:w-full" />
          </button>

          <NavLinkItem
            label="Compare"
            to="/compare"
            active={location.pathname === '/compare'}
          />

          <NavLinkItem
            label="Contact"
            to="/contact"
            active={location.pathname === '/contact'}
          />
        </div>

        {/* Desktop Right CTA */}
        <motion.div
          whileHover={prefersReduced ? undefined : { y: -3, scale: 1.04 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 360, damping: 20 }}
          className="hidden md:flex items-center"
        >
          <Link
            to="/contact"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-sm border border-[#292D33] bg-[#111317]/90 px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E8EAED] transition-all duration-300 hover:border-[#3B82F6] hover:shadow-[0_14px_30px_-6px_rgba(59,130,246,0.45)]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 origin-left scale-x-0 bg-[#3B82F6]/20 transition-transform duration-300 group-hover:scale-x-100"
            />
            <span className="relative z-10">Private Enquiry</span>
            <ArrowUpRight className="relative z-10 h-3.5 w-3.5 text-[#3B82F6] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </motion.div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#292D33] bg-[#111317] text-[#E8EAED] transition-all hover:-translate-y-0.5 hover:border-[#3B82F6] hover:shadow-[0_10px_24px_-4px_rgba(59,130,246,0.35)] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 5rem)' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.38, ease: MOTION_EASE.cinematic }}
            className="overflow-y-auto border-t border-[#292D33] bg-[#08090B] md:hidden"
          >
            <div className="flex flex-col justify-between min-h-full px-6 py-8">
              <div className="space-y-6">
                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05, duration: 0.35, ease: MOTION_EASE.cinematic }}
                >
                  <Link
                    to="/"
                    onClick={handleGoHome}
                    className="block font-display text-2xl font-medium tracking-[0.12em] text-[#E8EAED]"
                  >
                    Home
                  </Link>
                </motion.div>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1, duration: 0.35, ease: MOTION_EASE.cinematic }}
                  className="space-y-3 border-y border-[#292D33] py-5"
                >
                  <button
                    type="button"
                    onClick={() => handleSectionLink('vehicles')}
                    className="block font-display text-2xl font-medium tracking-[0.12em] text-[#E8EAED]"
                  >
                    Vehicles
                  </button>
                  <div className="grid gap-2 pl-3">
                    {VEHICLE_LINKS.map((v) => (
                      <Link
                        key={v.path}
                        to={v.path}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-sm border border-[#292D33]/70 bg-[#111317] px-4 py-3 text-sm text-[#E8EAED] transition-all hover:-translate-y-0.5 hover:border-[#3B82F6]"
                      >
                        <span className="font-display tracking-[0.15em]">{v.name}</span>
                        <span className="font-mono text-xs text-[#3B82F6]">{v.spec}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15, duration: 0.35, ease: MOTION_EASE.cinematic }}
                >
                  <button
                    type="button"
                    onClick={() => handleSectionLink('engineering')}
                    className="block font-display text-2xl font-medium tracking-[0.12em] text-[#E8EAED]"
                  >
                    Engineering
                  </button>
                </motion.div>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.35, ease: MOTION_EASE.cinematic }}
                >
                  <Link
                    to="/compare"
                    onClick={() => setMobileOpen(false)}
                    className="block font-display text-2xl font-medium tracking-[0.12em] text-[#E8EAED]"
                  >
                    Compare
                  </Link>
                </motion.div>

                <motion.div
                  initial={prefersReduced ? false : { opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25, duration: 0.35, ease: MOTION_EASE.cinematic }}
                >
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="block font-display text-2xl font-medium tracking-[0.12em] text-[#E8EAED]"
                  >
                    Contact
                  </Link>
                </motion.div>
              </div>

              <div className="mt-10 border-t border-[#292D33] pt-6">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#3B82F6] px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#E8EAED]"
                >
                  <span>Request A Private Enquiry</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

interface NavLinkItemProps {
  label: string;
  to: string;
  active: boolean;
  onClick?: (e: React.MouseEvent) => void;
}

const NavLinkItem: React.FC<NavLinkItemProps> = ({
  label,
  to,
  active,
  onClick,
}) => {
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`group relative py-2 text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 hover:drop-shadow-[0_4px_12px_rgba(59,130,246,0.35)] ${
        active ? 'text-[#E8EAED]' : 'text-[#9CA3AF] hover:text-[#E8EAED]'
      }`}
    >
      <span>{label}</span>
      {active ? (
        <motion.span
          layoutId="nav-active-underline"
          className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#3B82F6]"
          transition={{ duration: 0.3, ease: MOTION_EASE.precision }}
        />
      ) : (
        <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#3B82F6] transition-all duration-300 group-hover:w-full" />
      )}
    </Link>
  );
};
