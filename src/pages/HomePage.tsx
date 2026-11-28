import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BorderlessCta } from '../components/BorderlessCta';
import { MediaFrame } from '../components/MediaFrame';
import { BRAND_INFO, SERVICES_DATA, VERIFIED_IMAGES } from '../data/businessData';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });

      gsap.to('.hero-parallax-bg', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-stage',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeService = SERVICES_DATA[activeServiceIdx] || SERVICES_DATA[0];

  return (
    <div ref={rootRef} className="w-full overflow-x-hidden">
      {/* 1. CINEMATIC FULL-BLEED HERO — UNOBSTRUCTED JOBSITE & BRAND */}
      <section className="hero-stage relative min-h-[92vh] lg:min-h-[96vh] flex items-end bg-[#1A222D] text-white overflow-hidden">
        {/* Full-bleed genuine J.Sar jobsite backdrop extending behind navbar */}
        <div className="hero-parallax-bg absolute inset-0 w-full h-full">
          <img
            src={VERIFIED_IMAGES.heroArrival}
            alt="J.Sar Plumbing & Heating LLC wrapped Sprinter van and Jeremy Sar arriving on a residential jobsite"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Light bottom-left readability scrim only — no top header tint */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-32 pb-14 lg:pb-20">
          <div className="max-w-3xl flex flex-col gap-6">
            <p className="hero-stagger text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#9FD3FF]">
              {BRAND_INFO.location} · {BRAND_INFO.licensingClaim}
            </p>

            <h1 className="hero-stagger text-[clamp(2.25rem,4.6vw,4.25rem)] font-extrabold leading-[1.06] tracking-[-0.025em] text-white">
              A Master Plumber.
              <br />
              A Family-Run Business.
              <br />
              Work Done Right.
            </h1>

            <p className="hero-stagger text-base sm:text-lg text-[#E9EFF4] leading-relaxed max-w-xl font-normal">
              Family owned and operated out of Lowell, Massachusetts. {BRAND_INFO.promise}
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-x-10 gap-y-4 pt-2">
              <a
                href={BRAND_INFO.phoneHref}
                className="cta-borderless text-white hover:text-[#9FD3FF] text-sm sm:text-base"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call J.Sar Plumbing</span>
              </a>
              <BorderlessCta to="/about" tone="light" className="text-sm sm:text-base">
                Meet Jeremy
              </BorderlessCta>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OWNER STORY SPLIT-SCREEN ON WARM STONE */}
      <section className="reveal-section bg-[#FAF9F6] text-[#293741] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6">
              <MediaFrame
                src={VERIFIED_IMAGES.ownerPackout}
                alt="Jeremy Sar inside his custom J.Sar Sprinter van organizing Milwaukee PACKOUT equipment"
                className="aspect-[4/5] max-h-[680px] w-full"
                objectPosition="center top"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D87C7]">
                Owner-Led Accountability
              </span>

              <h2 className="text-[clamp(1.85rem,3.2vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0D264C]">
                When You Call J.Sar, You Speak With the Master Plumber Doing the Work.
              </h2>

              <p className="text-base sm:text-lg text-[#414B52] leading-relaxed">
                A graduate of Greater Lowell Technical High School’s plumbing program, Jeremy Sar earned his license at 21 and founded J.Sar Plumbing &amp; Heating LLC in August 2024 with one uncompromising goal: delivering neat, thoughtfully engineered plumbing and heating installations without corporate shortcuts.
              </p>

              <p className="text-base text-[#414B52] leading-relaxed">
                Featured on the cover of <em>Plumber Magazine</em> and profiled on <em>American Plumber Stories</em>, Jeremy brings old-school craftsmanship, respect for your home, and relentless attention to every valve, pitch, and copper press joint.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#0D264C]/12">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#0D264C] mb-1">
                    Direct Access
                  </p>
                  <p className="text-sm text-[#414B52]">
                    Call {BRAND_INFO.phoneDisplay} for direct master-plumber communication—no call centers.
                  </p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#0D264C] mb-1">
                    Regional Coverage
                  </p>
                  <p className="text-sm text-[#414B52]">
                    Based in Lowell, MA {BRAND_INFO.postalCode}. {BRAND_INFO.licensingClaim}.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <BorderlessCta to="/about" tone="dark">
                  Read Jeremy’s Full Story
                </BorderlessCta>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE CRAFTSMANSHIP — DEEP CHARCOAL ANCHOR */}
      <section className="reveal-section bg-[#1A222D] text-[#FAF9F6] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-14">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC0F5] block mb-4">
                The J.Sar Mechanical Room Standard
              </span>
              <h2 className="text-[clamp(1.85rem,3.4vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white">
                Clean Layouts. Flat-Black Mounting Boards. Zero Shortcuts.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#B9C2CA] leading-relaxed">
                From Navien high-efficiency combi boilers to cast-iron hydronic manifolds, Jeremy paints mounting plywood flat black, anchors copper runs on precision standoffs, and installs Webstone isolation valves so future maintenance is effortless.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            <div className="md:col-span-7">
              <MediaFrame
                src={VERIFIED_IMAGES.navienCombi}
                alt="Navien combi boiler installation with Webstone valves, circulators, and Spirotherm air separator on flat-black plywood"
                className="aspect-[4/5] md:aspect-[16/13] h-full"
              />
            </div>
            <div className="md:col-span-5 flex flex-col justify-between gap-6">
              <MediaFrame
                src={VERIFIED_IMAGES.wallMountCraft}
                alt="Precision copper piping mounted with threaded rod standoffs on flat-black plywood"
                className="aspect-[4/5] flex-1"
              />
              <div className="border-t border-white/15 pt-5 flex flex-col gap-3">
                <p className="text-sm text-[#E9EFF4]">
                  Navien NCB 250/150H Combi Boilers, Viega ProPress copper manifolds, Spirotherm separators, and combustion-tested startups.
                </p>
                <BorderlessCta to="/services#boilers-heating" tone="light">
                  Discover Heating Solutions
                </BorderlessCta>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE CAPABILITIES — OPEN EDITORIAL INDEX (NO CARDS) */}
      <section className="reveal-section bg-[#EEEDE8] text-[#293741] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D87C7] block mb-3">
                Verified Capabilities
              </span>
              <h2 className="text-[clamp(1.85rem,3.2vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0D264C]">
                Plumbing, Heating &amp; Water Systems
              </h2>
            </div>
            <BorderlessCta to="/services" tone="dark">
              Explore All Services
            </BorderlessCta>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Numbered Hairline Editorial Rows */}
            <div className="lg:col-span-7 border-b border-[#0D264C]/15">
              {SERVICES_DATA.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <Link
                    key={service.id}
                    to={`/services#${service.anchor}`}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    onFocus={() => setActiveServiceIdx(idx)}
                    className={`group block border-t border-[#0D264C]/15 py-6 sm:py-7 transition-colors ${
                      isActive ? 'text-[#0D264C]' : 'text-[#414B52]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4 sm:gap-6">
                        <span
                          className={`text-xs font-bold tracking-[0.12em] tabular-nums transition-colors ${
                            isActive ? 'text-[#C9202B]' : 'text-[#3D87C7]'
                          }`}
                        >
                          {service.number}
                        </span>
                        <div>
                          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0D264C] group-hover:text-[#3D87C7] transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-sm text-[#414B52] mt-1">{service.subtitle}</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#3D87C7] shrink-0 opacity-80 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                        View &rarr;
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Sticky Live Preview Frame */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-4">
              <MediaFrame
                src={activeService.primaryImage}
                alt={activeService.primaryAlt}
                className="aspect-[4/5] max-h-[540px] w-full"
              />
              <div className="pt-2 border-t border-[#0D264C]/14">
                <p className="text-sm font-semibold text-[#0D264C]">{activeService.title}</p>
                <p className="text-sm text-[#414B52] mt-1 leading-relaxed">{activeService.summary}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. THE SPRINTER FLEET & "PIPES" MASCOT — DEEP NAVY */}
      <section className="reveal-section bg-[#0D264C] text-white py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <MediaFrame
                src={VERIFIED_IMAGES.sprinterVanMain}
                alt="J.Sar Plumbing & Heating LLC wrapped all-wheel-drive Sprinter van featuring the Pipes robot mascot"
                className="aspect-square max-h-[640px] w-full"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC0F5]">
                Brand Identity &amp; Field Rig
              </span>
              <h2 className="text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
                Meet &ldquo;Pipes&rdquo; &amp; the Custom AWD Sprinter Rig
              </h2>
              <p className="text-base text-[#E9EFF4] leading-relaxed">
                Featured in PHCPPros&rsquo; <em>Show Us Your Truck</em>, J.Sar’s all-wheel-drive Sprinter van is built inside by Jeremy himself with Milwaukee Tool PACKOUT systems—ready for Massachusetts and New Hampshire winters.
              </p>
              <p className="text-base text-[#B9C2CA] leading-relaxed">
                Instead of generic animals or plungers, Jeremy created &ldquo;Pipes&rdquo; the robot mascot to symbolize structure, precision, and servicing every client with the exact same high standard.
              </p>

              <div className="grid grid-cols-2 gap-6 items-center pt-4 border-t border-white/15">
                <MediaFrame
                  src={VERIFIED_IMAGES.pipesMascot}
                  alt="Close-up of Pipes robot mascot sticker on an expansion tank"
                  className="aspect-[4/5] max-h-[200px]"
                />
                <div className="flex flex-col gap-3">
                  <p className="text-xs uppercase tracking-[0.1em] text-[#7CC0F5] font-bold">
                    Always Stocked
                  </p>
                  <p className="text-sm text-[#E9EFF4] leading-relaxed">
                    Outfitted with Milwaukee PACKOUT storage, copper press tooling, and testing gear.
                  </p>
                  <BorderlessCta to="/about#pipes-van" tone="light">
                    See the Rig
                  </BorderlessCta>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OPEN INSTALLATION STRIP & DIRECT ENQUIRY BAND */}
      <section className="reveal-section bg-[#FAF9F6] text-[#293741] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D87C7] block mb-3">
                Recent Workmanship
              </span>
              <h2 className="text-[clamp(1.85rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0D264C]">
                Real Installations Across MA &amp; NH
              </h2>
            </div>
            <BorderlessCta to="/projects" tone="dark">
              View Real Projects
            </BorderlessCta>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col gap-3">
              <MediaFrame
                src={VERIFIED_IMAGES.aerothermFull}
                alt="Bradford White AeroTherm G2 heat pump water heater installation"
                className="aspect-[4/5]"
              />
              <div className="pt-2 border-t border-[#0D264C]/12">
                <h3 className="text-base font-bold text-[#0D264C]">Bradford White AeroTherm G2</h3>
                <p className="text-sm text-[#414B52] mt-1">Heat pump water heater &amp; expansion control</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <MediaFrame
                src={VERIFIED_IMAGES.castIronBoiler}
                alt="Cast-iron boiler near-boiler piping and multi-zone manifold"
                className="aspect-[4/5]"
              />
              <div className="pt-2 border-t border-[#0D264C]/12">
                <h3 className="text-base font-bold text-[#0D264C]">Cast-Iron Boiler &amp; Zone Piping</h3>
                <p className="text-sm text-[#414B52] mt-1">Black-iron headers &amp; zoned copper circulators</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <MediaFrame
                src={VERIFIED_IMAGES.haloSystem}
                alt="Halo whole-home water conditioning unit"
                className="aspect-[4/5]"
              />
              <div className="pt-2 border-t border-[#0D264C]/12">
                <h3 className="text-base font-bold text-[#0D264C]">Halo Whole-Home Conditioning</h3>
                <p className="text-sm text-[#414B52] mt-1">Salt-free filtration &amp; sediment protection</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <MediaFrame
                src={VERIFIED_IMAGES.customShower}
                alt="Custom brushed-nickel shower trim and rain head"
                className="aspect-[4/5]"
              />
              <div className="pt-2 border-t border-[#0D264C]/12">
                <h3 className="text-base font-bold text-[#0D264C]">Kitchen &amp; Bath Remodels</h3>
                <p className="text-sm text-[#414B52] mt-1">Custom shower valves, fixtures &amp; rough-ins</p>
              </div>
            </div>
          </div>

          {/* Direct Action Band */}
          <div className="mt-20 pt-14 border-t border-[#0D264C]/15 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <h2 className="text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.15] text-[#0D264C]">
                Need a Master Plumber in Massachusetts or New Hampshire?
              </h2>
              <p className="text-base text-[#414B52] mt-3 max-w-2xl">
                Call directly for fastest response, or send your project details to Jeremy for residential plumbing, water heaters, boilers, or whole-home filtration.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-8">
              <BorderlessCta href={BRAND_INFO.phoneHref} tone="dark">
                Call {BRAND_INFO.phoneDisplay}
              </BorderlessCta>
              <BorderlessCta to="/contact" tone="accent">
                Request a Plumbing Quote
              </BorderlessCta>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
