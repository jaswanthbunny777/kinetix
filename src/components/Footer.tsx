import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Globe, Share2, Radio, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { SectionReveal, AccentLine } from './motion/MotionPrimitives';
import { useSmoothScroll } from './motion/SmoothScrollProvider';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { scrollTo } = useSmoothScroll();

  const handleSection = (id: string) => {
    if (location.pathname === '/') {
      const el = document.getElementById(id);
      if (el) {
        scrollTo(el, { offset: -20 });
        return;
      }
    }
    navigate(`/#${id}`);
  };

  return (
    <footer className="border-t border-[#292D33] bg-[#08090B] text-[#E8EAED]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <SectionReveal>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand Column */}
            <div className="lg:col-span-4 space-y-5">
              <BrandMark />
              <p className="font-display text-sm uppercase tracking-[0.14em] text-[#E8EAED]">
                Where Performance Meets Precision.
              </p>
              <p className="max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
                A luxury electric hypercar atelier dedicated to aerodynamic
                sculpture, intelligent engineering, and silent velocity.
              </p>
              <AccentLine className="w-28" />
            </div>

            {/* Navigation */}
            <div className="sm:col-span-1 lg:col-span-2 space-y-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#9CA3AF]">
                Navigation
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    to="/"
                    className="text-[#E8EAED]/85 transition-colors hover:text-[#3B82F6]"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSection('vehicles')}
                    className="text-[#E8EAED]/85 transition-colors hover:text-[#3B82F6]"
                  >
                    Vehicles
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSection('engineering')}
                    className="text-[#E8EAED]/85 transition-colors hover:text-[#3B82F6]"
                  >
                    Engineering
                  </button>
                </li>
                <li>
                  <Link
                    to="/compare"
                    className="text-[#E8EAED]/85 transition-colors hover:text-[#3B82F6]"
                  >
                    Compare
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-[#E8EAED]/85 transition-colors hover:text-[#3B82F6]"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Vehicles */}
            <div className="sm:col-span-1 lg:col-span-3 space-y-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#9CA3AF]">
                Vehicles
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    to="/vehicles/x1"
                    className="group inline-flex items-center gap-1.5 text-[#E8EAED]/85 transition-colors hover:text-[#3B82F6]"
                  >
                    <span>KINETIX X1</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/vehicles/gt"
                    className="group inline-flex items-center gap-1.5 text-[#E8EAED]/85 transition-colors hover:text-[#3B82F6]"
                  >
                    <span>KINETIX GT</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                  </Link>
                </li>
                <li>
                  <Link
                    to="/vehicles/eon"
                    className="group inline-flex items-center gap-1.5 text-[#E8EAED]/85 transition-colors hover:text-[#3B82F6]"
                  >
                    <span>KINETIX EON</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Executive Contact Details */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#9CA3AF]">
                Executive Office
              </h3>
              <div className="space-y-2 text-sm text-[#9CA3AF]">
                <p className="font-display font-medium text-[#E8EAED]">
                  Jaswanth Thiriveedhi
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#3B82F6]">
                  Managing Director &amp; Chief Engineering Officer
                </p>
                <a
                  href="mailto:bunnyj335@gmail.com"
                  className="flex items-center gap-2 pt-1 font-mono text-xs text-[#9CA3AF] transition-colors hover:text-[#E8EAED]"
                >
                  <Mail className="h-3.5 w-3.5 text-[#3B82F6]" />
                  <span>bunnyj335@gmail.com</span>
                </a>
                <a
                  href="tel:+919381772114"
                  className="flex items-center gap-2 font-mono text-xs text-[#9CA3AF] transition-colors hover:text-[#E8EAED]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#3B82F6]" />
                  <span>+91 93817 72114</span>
                </a>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <Link
                  to="/contact"
                  aria-label="Kinetix Motors Global Press"
                  title="Contact Kinetix Motors"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#292D33] bg-[#111317] text-[#9CA3AF] transition-colors hover:border-[#3B82F6] hover:text-[#E8EAED]"
                >
                  <Globe className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  aria-label="Kinetix Motors Media"
                  title="Contact Kinetix Motors"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#292D33] bg-[#111317] text-[#9CA3AF] transition-colors hover:border-[#3B82F6] hover:text-[#E8EAED]"
                >
                  <Share2 className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  aria-label="Kinetix Motors Concierge"
                  title="Contact Kinetix Motors"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#292D33] bg-[#111317] text-[#9CA3AF] transition-colors hover:border-[#3B82F6] hover:text-[#E8EAED]"
                >
                  <Radio className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-4 border-t border-[#292D33] pt-8 text-xs text-[#9CA3AF] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Kinetix Motors. All Rights Reserved.</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9CA3AF]/80">
              Where Performance Meets Precision
            </p>
          </div>
        </SectionReveal>
      </div>
    </footer>
  );
};
