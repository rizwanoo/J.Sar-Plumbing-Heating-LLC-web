import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BorderlessCta } from '../components/BorderlessCta';
import { MediaFrame } from '../components/MediaFrame';
import { BRAND_INFO, SERVICES_DATA, VERIFIED_IMAGES } from '../data/businessData';

gsap.registerPlugin(ScrollTrigger);

const SECTION_THEMES = [
  { bg: 'bg-[#FAF9F6]', text: 'text-[#293741]', heading: 'text-[#0D264C]', muted: 'text-[#414B52]', hairline: 'border-[#0D264C]/14', ctaTone: 'dark' as const },
  { bg: 'bg-[#E9EFF4]', text: 'text-[#293741]', heading: 'text-[#0D264C]', muted: 'text-[#414B52]', hairline: 'border-[#0D264C]/14', ctaTone: 'dark' as const },
  { bg: 'bg-[#1A222D]', text: 'text-[#FAF9F6]', heading: 'text-white', muted: 'text-[#B9C2CA]', hairline: 'border-white/14', ctaTone: 'light' as const },
  { bg: 'bg-[#EEEDE8]', text: 'text-[#293741]', heading: 'text-[#0D264C]', muted: 'text-[#414B52]', hairline: 'border-[#0D264C]/14', ctaTone: 'dark' as const },
  { bg: 'bg-[#FAF9F6]', text: 'text-[#293741]', heading: 'text-[#0D264C]', muted: 'text-[#414B52]', hairline: 'border-[#0D264C]/14', ctaTone: 'dark' as const },
  { bg: 'bg-[#0D264C]', text: 'text-[#FAF9F6]', heading: 'text-white', muted: 'text-[#E9EFF4]', hairline: 'border-white/16', ctaTone: 'light' as const },
];

export function ServicesPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.service-chapter').forEach((section) => {
        gsap.from(section.querySelectorAll('.chapter-animate'), {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="w-full overflow-x-hidden">
      {/* Editorial Masthead behind transparent navbar */}
      <section className="relative bg-[#0D264C] text-white pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={VERIFIED_IMAGES.copperPressDetail}
            alt="Precision Viega copper press piping and Webstone isolation valves"
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0D264C] via-[#0D264C]/85 to-[#0D264C]/65" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#7CC0F5] mb-4">
            {BRAND_INFO.businessName} · {BRAND_INFO.licensingClaim}
          </p>
          <h1 className="text-[clamp(2.25rem,4.4vw,4rem)] font-extrabold leading-[1.08] tracking-[-0.025em] max-w-4xl">
            Plumbing, Heating &amp; Water Conditioning Services
          </h1>
          <p className="text-base sm:text-lg text-[#E9EFF4] max-w-2xl mt-5 leading-relaxed">
            Every residential and commercial project is built on verified workmanship—clean piping layouts, tested connections, and direct master-plumber accountability across Massachusetts and New Hampshire.
          </p>

          {/* Horizontal Jump Navigation — Zero Pills */}
          <nav
            aria-label="Service Categories"
            className="mt-10 pt-6 border-t border-white/15 flex flex-wrap gap-x-8 gap-y-3"
          >
            {SERVICES_DATA.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.anchor}`}
                className="text-xs sm:text-sm font-semibold uppercase tracking-[0.08em] text-[#E9EFF4] hover:text-[#7CC0F5] transition-colors whitespace-nowrap"
              >
                <span className="text-[#7CC0F5] mr-1.5 tabular-nums">{svc.number}.</span>
                {svc.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Six Alternating Full-Width Editorial Service Chapters */}
      {SERVICES_DATA.map((service, index) => {
        const theme = SECTION_THEMES[index % SECTION_THEMES.length];
        const isReversed = index % 2 === 1;

        return (
          <section
            key={service.id}
            id={service.anchor}
            className={`service-chapter scroll-mt-24 ${theme.bg} ${theme.text} py-20 lg:py-28`}
          >
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                {/* Copy Column */}
                <div
                  className={`chapter-animate lg:col-span-6 flex flex-col gap-6 ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#3D87C7]">
                    <span className="tabular-nums">{service.number}</span>
                    <span aria-hidden="true">/</span>
                    <span>{service.group === 'heating' ? 'Heating & Hot Water' : 'Plumbing & Water Systems'}</span>
                  </div>

                  <h2
                    className={`text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] ${theme.heading}`}
                  >
                    {service.title}
                  </h2>

                  <p className={`text-sm font-semibold uppercase tracking-[0.08em] ${theme.muted}`}>
                    {service.subtitle}
                  </p>

                  <p className={`text-base sm:text-lg leading-relaxed ${theme.muted}`}>
                    {service.summary}
                  </p>

                  {/* Hairline Scope List */}
                  <ul className={`border-t ${theme.hairline} divide-y ${theme.hairline}`}>
                    {service.details.map((item) => (
                      <li key={item} className="py-3 text-sm sm:text-base flex items-baseline gap-3">
                        <span className="text-[#3D87C7] font-bold" aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {service.verifiedProjectNote && (
                    <div className={`pt-4 border-t ${theme.hairline}`}>
                      <p className={`text-sm leading-relaxed ${theme.muted}`}>
                        <strong className={theme.heading}>Documented Work: </strong>
                        {service.verifiedProjectNote}
                      </p>
                    </div>
                  )}

                  <div className="pt-2 flex flex-wrap gap-8">
                    <BorderlessCta
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      tone={theme.ctaTone}
                    >
                      Request a Quote
                    </BorderlessCta>
                    <BorderlessCta href={BRAND_INFO.phoneHref} tone={theme.ctaTone}>
                      Call {BRAND_INFO.phonePlain}
                    </BorderlessCta>
                  </div>
                </div>

                {/* Editorial Dual / Asymmetric Photography Column */}
                <div
                  className={`chapter-animate lg:col-span-6 ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  {service.secondaryImage ? (
                    <div className="grid grid-cols-12 gap-4 items-end">
                      <div className="col-span-7">
                        <MediaFrame
                          src={service.primaryImage}
                          alt={service.primaryAlt}
                          className="aspect-[4/5] w-full"
                        />
                      </div>
                      <div className="col-span-5">
                        <MediaFrame
                          src={service.secondaryImage}
                          alt={service.secondaryAlt || service.primaryAlt}
                          className="aspect-[4/5] w-full"
                        />
                      </div>
                    </div>
                  ) : (
                    <MediaFrame
                      src={service.primaryImage}
                      alt={service.primaryAlt}
                      className="aspect-[4/3] w-full"
                    />
                  )}
                </div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
