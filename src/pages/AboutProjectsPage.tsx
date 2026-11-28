import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { BorderlessCta } from '../components/BorderlessCta';
import { MediaFrame } from '../components/MediaFrame';
import {
  BRAND_INFO,
  GALLERY_ITEMS,
  type GalleryItem,
  VERIFIED_IMAGES,
} from '../data/businessData';

gsap.registerPlugin(ScrollTrigger);

interface AboutProjectsPageProps {
  initialFocusGallery?: boolean;
}

const GALLERY_CATEGORIES: Array<'All Work' | GalleryItem['category']> = [
  'All Work',
  'Boilers & Heating',
  'Water Heaters',
  'Water Conditioning',
  'Drain & DWV',
  'In the Field',
];

export function AboutProjectsPage({ initialFocusGallery = false }: AboutProjectsPageProps) {
  const pageRef = useRef<HTMLDivElement>(null);
  const gallerySectionRef = useRef<HTMLElement>(null);

  const [selectedCategory, setSelectedCategory] = useState<'All Work' | GalleryItem['category']>('All Work');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All Work') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (initialFocusGallery && gallerySectionRef.current) {
      const timer = window.setTimeout(() => {
        gallerySectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [initialFocusGallery]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.about-reveal').forEach((section) => {
        gsap.from(section, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  return (
    <div ref={pageRef} className="w-full overflow-x-hidden">
      {/* 1. EDITORIAL HERO MASTHEAD — DARK NAVY OVERLAYING TRANSPARENT NAVBAR */}
      <section className="relative bg-[#0D264C] text-white pt-36 pb-20 lg:pt-44 lg:pb-28 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#7CC0F5]">
                {BRAND_INFO.businessName} · {BRAND_INFO.positioning}
              </p>

              <h1 className="text-[clamp(2.25rem,4.4vw,4rem)] font-extrabold leading-[1.07] tracking-[-0.025em] text-white">
                Jeremy Sar — Master Plumber, Craftsman &amp; Founder
              </h1>

              <p className="text-base sm:text-lg text-[#E9EFF4] leading-relaxed max-w-2xl">
                {BRAND_INFO.promise} Based in Lowell, Massachusetts ({BRAND_INFO.postalCode}), J.Sar Plumbing &amp; Heating LLC was built from the ground up on relentless learning, tidy mechanical rooms, and genuine pride in every pipe run.
              </p>

              <div className="pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#7CC0F5] font-bold mb-1">
                    Founded
                  </p>
                  <p className="text-white font-medium">{BRAND_INFO.foundedNote}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#7CC0F5] font-bold mb-1">
                    Credentials
                  </p>
                  <p className="text-white font-medium">{BRAND_INFO.licensingClaim}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#7CC0F5] font-bold mb-1">
                    Home Base
                  </p>
                  <p className="text-white font-medium">Lowell, MA {BRAND_INFO.postalCode}</p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-8">
                <a href="#gallery" className="cta-borderless text-white hover:text-[#7CC0F5]">
                  <span>Jump to Real Projects</span>
                </a>
                <BorderlessCta href={BRAND_INFO.phoneHref} tone="light">
                  Call {BRAND_INFO.phonePlain}
                </BorderlessCta>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MediaFrame
                src={VERIFIED_IMAGES.ownerVanPortrait}
                alt="Jeremy Sar holding a pipe wrench beside the wrapped J.Sar Sprinter van"
                className="aspect-[4/5] max-h-[640px] w-full shadow-2xl"
                objectPosition="center top"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE OWNER STORY — WARM STONE EDITORIAL */}
      <section className="about-reveal bg-[#FAF9F6] text-[#293741] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 grid grid-cols-12 gap-4 items-end">
              <div className="col-span-7">
                <MediaFrame
                  src={VERIFIED_IMAGES.ownerTorchPrep}
                  alt="Jeremy Sar soldering and prepping copper fittings on a jobsite"
                  className="aspect-[4/5]"
                  objectPosition="center top"
                />
              </div>
              <div className="col-span-5">
                <MediaFrame
                  src={VERIFIED_IMAGES.ownerWaterHeaterFiltration}
                  alt="Jeremy Sar standing beside a Bradford White water heater and three-stage whole-home filtration setup"
                  className="aspect-square"
                  objectPosition="center top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D87C7]">
                From Vocational Shop to Business Owner
              </span>

              <h2 className="text-[clamp(1.85rem,3.2vw,3rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0D264C]">
                Old-School Craftsmanship Paired With Modern Hydronic Precision
              </h2>

              <p className="text-base sm:text-lg text-[#414B52] leading-relaxed">
                Jeremy discovered the trade in the plumbing shop at Greater Lowell Technical High School. Determined to master both hands-on piping and real-world customer communication, he worked evenings in the plumbing department at Lowe’s early in his career—helping homeowners solve everyday problems and memorizing fittings from memory.
              </p>

              <p className="text-base text-[#414B52] leading-relaxed">
                He earned his plumbing license at 21 and launched J.Sar Plumbing &amp; Heating LLC in August 2024 at age 22. Whether framing out a multi-zone Navien combi boiler or piping a restaurant build-out, Jeremy personally oversees every detail—painting mounting boards flat black, aligning copper risers with custom standoffs, and treating every basement like a finished mechanical room.
              </p>

              <div className="pt-4 border-t border-[#0D264C]/14 flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D264C]">
                  National Trade Press Coverage
                </span>
                <div className="flex flex-wrap gap-x-10 gap-y-4">
                  <a
                    href={BRAND_INFO.plumberMagUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-borderless text-[#0D264C] hover:text-[#3D87C7]"
                  >
                    <span>Plumber Magazine Feature</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={BRAND_INFO.phcpProsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-borderless text-[#0D264C] hover:text-[#3D87C7]"
                  >
                    <span>PHCPPros Show Us Your Truck</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PIPES MASCOT & CUSTOM SPRINTER BUILD — DEEP CHARCOAL */}
      <section
        id="pipes-van"
        className="about-reveal scroll-mt-24 bg-[#1A222D] text-[#FAF9F6] py-20 lg:py-28"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC0F5]">
                Signature Rig &amp; Mascot
              </span>

              <h2 className="text-[clamp(1.85rem,3.2vw,2.9rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white">
                Why &ldquo;Pipes&rdquo; &amp; a Custom-Built Sprinter Van Matter at Your Doorstep
              </h2>

              <p className="text-base sm:text-lg text-[#E9EFF4] leading-relaxed">
                As featured in <em>PHCPPros</em>, Jeremy chose an all-wheel-drive Mercedes-Benz Sprinter built to handle unpredictable New England winters across Massachusetts and New Hampshire. Inside, he fabricated the shelving layout himself around Milwaukee PACKOUT storage so fittings, copper press tooling, and combustion meters are ready without wasted trips.
              </p>

              <p className="text-base text-[#B9C2CA] leading-relaxed">
                Alongside the wrap, Jeremy created &ldquo;Pipes&rdquo;—a custom robot mascot instead of stereotypical plumbing clipart. Pipes stands for repeatable structure, mechanical accuracy, and delivering the exact same disciplined standard at every client’s home or business.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/14">
                <MediaFrame
                  src={VERIFIED_IMAGES.pipesMascot}
                  alt="Close-up of Pipes robot mascot sticker mounted on an expansion tank"
                  className="aspect-[4/5]"
                />
                <MediaFrame
                  src={VERIFIED_IMAGES.ownerPackout}
                  alt="Jeremy Sar standing inside the organized Milwaukee PACKOUT interior of his Sprinter van"
                  className="aspect-[4/5]"
                  objectPosition="center top"
                />
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 gap-6">
              <MediaFrame
                src={VERIFIED_IMAGES.sprinterVanMain}
                alt="J.Sar Plumbing & Heating LLC AWD Sprinter van with Pipes wrap and +PIPES plate"
                className="aspect-square max-h-[540px] w-full"
              />
              <MediaFrame
                src={VERIFIED_IMAGES.sprinterVanSunset}
                alt="J.Sar wrapped Sprinter van parked at sunset"
                className="aspect-[16/10] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. OPEN PROJECT PHOTOGRAPHY GALLERY — STONE ALT */}
      <section
        id="gallery"
        ref={gallerySectionRef}
        className="about-reveal scroll-mt-24 bg-[#EEEDE8] text-[#293741] py-20 lg:py-28"
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#0D264C]/15">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D87C7] block mb-3">
                Authentic Field Archive
              </span>
              <h2 className="text-[clamp(1.85rem,3.4vw,3.15rem)] font-bold leading-[1.1] tracking-[-0.02em] text-[#0D264C]">
                Verified Project Gallery
              </h2>
              <p className="text-sm sm:text-base text-[#414B52] mt-2 max-w-xl">
                Every photograph below documents genuine J.Sar Plumbing &amp; Heating installations—select any frame to inspect piping details full-screen.
              </p>
            </div>

            {/* Borderless Typography Category Tabs — Zero Pill Boxes */}
            <div
              role="tablist"
              aria-label="Filter project photographs by category"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`bg-transparent border-0 border-b-2 pb-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.08em] cursor-pointer transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'text-[#0D264C] border-[#C9202B]'
                        : 'text-[#414B52] border-transparent hover:text-[#3D87C7]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open Asymmetric Editorial Grid — Zero Card Boxes */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredItems.map((item, idx) => (
              <figure key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect project photo: ${item.title}`}
                  className="block w-full p-0 m-0 bg-transparent border-none text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-[#3D87C7] focus-visible:outline-offset-4"
                >
                  <MediaFrame
                    src={item.src}
                    alt={item.alt}
                    className={
                      item.aspect === 'landscape'
                        ? 'aspect-[4/3] w-full'
                        : item.aspect === 'square'
                        ? 'aspect-square w-full'
                        : 'aspect-[4/5] w-full'
                    }
                    objectPosition="center center"
                  />
                </button>
                <figcaption className="mt-4 pt-3 border-t border-[#0D264C]/14 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-4 text-[11px] font-bold uppercase tracking-[0.12em] text-[#3D87C7]">
                    <span>{item.category}</span>
                    <span className="text-[#414B52]">{item.locationNote}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0D264C] group-hover:text-[#3D87C7] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#414B52] leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DIRECT CONSULTATION STRIP */}
      <section className="bg-[#FAF9F6] text-[#293741] py-16 lg:py-24 border-t border-[#0D264C]/10">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] text-[#0D264C]">
              Ready to Work Directly With Jeremy on Your Next Project?
            </h2>
            <p className="text-base text-[#414B52] mt-2">
              Serving residential and commercial clients out of Lowell, MA {BRAND_INFO.postalCode} across {BRAND_INFO.serviceRegion}.
            </p>
          </div>
          <div className="flex flex-wrap gap-8">
            <BorderlessCta href={BRAND_INFO.phoneHref} tone="dark">
              Call {BRAND_INFO.phoneDisplay}
            </BorderlessCta>
            <BorderlessCta to="/contact" tone="accent">
              Send Project Details
            </BorderlessCta>
          </div>
        </div>
      </section>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 bg-[#0D264C]/96 text-white flex flex-col justify-between p-4 sm:p-8 lg:p-10"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 border-b border-white/15 pb-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs uppercase tracking-[0.14em] text-[#7CC0F5] font-bold">
              {activeLightboxItem.category} · {activeLightboxItem.locationNote}
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo lightbox"
              className="inline-flex items-center gap-2 bg-transparent border-none text-white hover:text-[#7CC0F5] cursor-pointer text-xs font-bold uppercase tracking-[0.12em] p-2"
            >
              <span>Close (ESC)</span>
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Main Image & Navigation */}
          <div
            className="flex-1 min-h-0 flex items-center justify-center gap-4 sm:gap-8 py-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
                )
              }
              aria-label="Previous project photo"
              className="hidden sm:flex items-center justify-center p-3 bg-transparent border-none text-white/80 hover:text-white cursor-pointer"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <div className="max-h-full max-w-5xl flex flex-col items-center justify-center overflow-hidden">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[65vh] w-auto max-w-full object-contain shadow-2xl"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((prev) =>
                  prev === null ? 0 : (prev + 1) % filteredItems.length
                )
              }
              aria-label="Next project photo"
              className="hidden sm:flex items-center justify-center p-3 bg-transparent border-none text-white/80 hover:text-white cursor-pointer"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          {/* Caption & Mobile Prev/Next */}
          <div
            className="border-t border-white/15 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-3xl">
              <h3 className="text-lg sm:text-xl font-bold text-white">{activeLightboxItem.title}</h3>
              <p className="text-sm text-[#E9EFF4] mt-1">{activeLightboxItem.caption}</p>
            </div>

            <div className="flex items-center gap-6 shrink-0">
              <span className="text-xs text-[#B9C2CA] tabular-nums">
                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
              </span>
              <div className="flex sm:hidden items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev - 1 + filteredItems.length) % filteredItems.length
                    )
                  }
                  className="bg-transparent border-none text-white text-xs font-bold uppercase tracking-wider p-2"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev + 1) % filteredItems.length
                    )
                  }
                  className="bg-transparent border-none text-white text-xs font-bold uppercase tracking-wider p-2"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
