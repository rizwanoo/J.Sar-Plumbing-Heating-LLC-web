import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BRAND_INFO } from '../data/businessData';

interface DropdownItem {
  label: string;
  to: string;
}

const PLUMBING_DROPDOWN: DropdownItem[] = [
  { label: 'Residential Plumbing', to: '/services#residential-plumbing' },
  { label: 'Commercial Plumbing', to: '/services#commercial-plumbing' },
  { label: 'Water Conditioning', to: '/services#water-conditioning' },
  { label: 'Drainage & DWV', to: '/services#drain-dwv' },
];

const HEATING_DROPDOWN: DropdownItem[] = [
  { label: 'Boilers & Hydronic Heating', to: '/services#boilers-heating' },
  { label: 'Water Heater Installations', to: '/services#water-heaters' },
  { label: 'Navien Combi Systems', to: '/services#boilers-heating' },
];

export function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'plumbing' | 'heating' | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const isLightPageTop = location.pathname === '/contact';
  const useLightBar = scrolled || isLightPageTop || mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [location.pathname, location.hash]);

  const handleMenuEnter = (menu: 'plumbing' | 'heating') => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMenu(menu);
  };

  const handleMenuLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 120);
  };

  const navTextClass = useLightBar
    ? 'text-[#0D264C] hover:text-[#3D87C7]'
    : 'text-[#FFFFFF] hover:text-[#9FD3FF] drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useLightBar
          ? 'bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#0D264C]/12'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-20 md:h-24 flex items-center justify-between gap-6">
        {/* Zone 1: Large Original Brand Logo */}
        <Link
          to="/"
          aria-label="J.Sar Plumbing & Heating LLC Home"
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-[#3D87C7] focus-visible:outline-offset-4"
        >
          <img
            src={BRAND_INFO.logoTransparent}
            alt="J.Sar Plumbing & Heating LLC Official Logo"
            className="h-12 sm:h-14 md:h-16 w-auto object-contain select-none drop-shadow-sm"
          />
        </Link>

        {/* Zone 2: Horizontal Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          <Link
            to="/"
            className={`text-[13px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors ${navTextClass}`}
          >
            Home
          </Link>

          {/* Plumbing Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMenuEnter('plumbing')}
            onMouseLeave={handleMenuLeave}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/services#residential-plumbing"
                className={`text-[13px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors py-2 ${navTextClass}`}
                onFocus={() => handleMenuEnter('plumbing')}
              >
                Plumbing
              </Link>
              <button
                type="button"
                aria-expanded={openMenu === 'plumbing'}
                aria-label="Toggle Plumbing menu"
                onClick={() => setOpenMenu(openMenu === 'plumbing' ? null : 'plumbing')}
                className={`p-1 bg-transparent border-none cursor-pointer transition-colors ${navTextClass}`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'plumbing' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {openMenu === 'plumbing' && (
              <div
                className="absolute left-0 top-full pt-2 w-64 z-50"
                onMouseEnter={() => handleMenuEnter('plumbing')}
                onMouseLeave={handleMenuLeave}
              >
                <div className="bg-[#FAF9F6] border-t-2 border-[#3D87C7] shadow-xl py-3">
                  {PLUMBING_DROPDOWN.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpenMenu(null)}
                      className="block px-5 py-2.5 text-sm font-medium text-[#0D264C] hover:text-[#3D87C7] hover:bg-[#E9EFF4]/60 transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Heating Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMenuEnter('heating')}
            onMouseLeave={handleMenuLeave}
          >
            <div className="flex items-center gap-1">
              <Link
                to="/services#boilers-heating"
                className={`text-[13px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors py-2 ${navTextClass}`}
                onFocus={() => handleMenuEnter('heating')}
              >
                Heating
              </Link>
              <button
                type="button"
                aria-expanded={openMenu === 'heating'}
                aria-label="Toggle Heating menu"
                onClick={() => setOpenMenu(openMenu === 'heating' ? null : 'heating')}
                className={`p-1 bg-transparent border-none cursor-pointer transition-colors ${navTextClass}`}
              >
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openMenu === 'heating' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {openMenu === 'heating' && (
              <div
                className="absolute left-0 top-full pt-2 w-64 z-50"
                onMouseEnter={() => handleMenuEnter('heating')}
                onMouseLeave={handleMenuLeave}
              >
                <div className="bg-[#FAF9F6] border-t-2 border-[#C9202B] shadow-xl py-3">
                  {HEATING_DROPDOWN.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => setOpenMenu(null)}
                      className="block px-5 py-2.5 text-sm font-medium text-[#0D264C] hover:text-[#3D87C7] hover:bg-[#E9EFF4]/60 transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/about"
            className={`text-[13px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors ${navTextClass}`}
          >
            About Jeremy
          </Link>

          <Link
            to="/projects"
            className={`text-[13px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors ${navTextClass}`}
          >
            Projects
          </Link>

          <Link
            to="/contact"
            className={`text-[13px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 transition-colors ${navTextClass}`}
          >
            Contact
          </Link>
        </nav>

        {/* Zone 3: Prominent Borderless Call Now CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <a
            href={BRAND_INFO.phoneHref}
            className={`cta-borderless hidden sm:inline-flex items-center gap-2 text-[13px] font-bold tracking-[0.06em] whitespace-nowrap shrink-0 ${
              useLightBar
                ? 'text-[#0D264C] hover:text-[#C9202B]'
                : 'text-[#FFFFFF] hover:text-[#9FD3FF] drop-shadow-[0_1px_3px_rgba(0,0,0,0.65)]'
            }`}
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call {BRAND_INFO.phonePlain}</span>
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center bg-transparent border-none cursor-pointer ${
              useLightBar ? 'text-[#0D264C]' : 'text-[#FFFFFF]'
            }`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-t border-[#0D264C]/12 px-6 py-8 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#0D264C]/10">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="py-4 text-lg font-bold text-[#0D264C] tracking-tight"
            >
              Home
            </Link>
            <div className="py-4">
              <Link
                to="/services"
                onClick={() => setMobileOpen(false)}
                className="text-lg font-bold text-[#0D264C] tracking-tight block mb-2"
              >
                Plumbing &amp; Heating Services
              </Link>
              <div className="pl-3 flex flex-col gap-2 text-sm text-[#414B52]">
                {PLUMBING_DROPDOWN.map((item) => (
                  <Link key={item.label} to={item.to} onClick={() => setMobileOpen(false)} className="py-1">
                    {item.label}
                  </Link>
                ))}
                {HEATING_DROPDOWN.map((item) => (
                  <Link key={item.label} to={item.to} onClick={() => setMobileOpen(false)} className="py-1">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="py-4 text-lg font-bold text-[#0D264C] tracking-tight"
            >
              About Jeremy
            </Link>
            <Link
              to="/projects"
              onClick={() => setMobileOpen(false)}
              className="py-4 text-lg font-bold text-[#0D264C] tracking-tight"
            >
              Real Projects Gallery
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="py-4 text-lg font-bold text-[#0D264C] tracking-tight"
            >
              Contact &amp; Enquiries
            </Link>
          </nav>

          <div className="mt-6 pt-6 border-t border-[#0D264C]/15 flex flex-col gap-4">
            <a
              href={BRAND_INFO.phoneHref}
              onClick={() => setMobileOpen(false)}
              className="cta-borderless text-[#C9202B] text-base"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call {BRAND_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BRAND_INFO.emailHref}
              onClick={() => setMobileOpen(false)}
              className="cta-borderless text-[#0D264C] text-sm"
            >
              <span>{BRAND_INFO.email}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
