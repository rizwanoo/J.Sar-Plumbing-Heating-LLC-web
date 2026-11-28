import { Link } from 'react-router-dom';
import { BRAND_INFO, VERIFIED_IMAGES } from '../data/businessData';
import { BorderlessCta } from './BorderlessCta';
import { MediaFrame } from './MediaFrame';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0D264C] text-[#FAF9F6] border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Brand Identity & Logo */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Link to="/" className="inline-block w-fit">
              <img
                src={BRAND_INFO.logoTransparent}
                alt="J.Sar Plumbing & Heating LLC"
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </Link>
            <p className="text-lg sm:text-xl font-semibold text-white leading-snug max-w-md">
              {BRAND_INFO.promise}
            </p>
            <div className="text-sm text-[#B9C2CA] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>{BRAND_INFO.licensingClaim}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND_INFO.positioning}</span>
              <span aria-hidden="true">·</span>
              <span>Lowell, MA {BRAND_INFO.postalCode}</span>
            </div>

            <div className="flex flex-wrap gap-8 pt-2">
              <BorderlessCta href={BRAND_INFO.phoneHref} tone="light">
                Call {BRAND_INFO.phoneDisplay}
              </BorderlessCta>
              <BorderlessCta href={BRAND_INFO.emailHref} tone="light">
                Email Jeremy
              </BorderlessCta>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC0F5]">
              Navigation
            </h3>
            <nav aria-label="Footer Navigation" className="flex flex-col gap-3 text-[15px] font-medium">
              <Link to="/" className="text-[#E9EFF4] hover:text-[#7CC0F5] transition-colors w-fit">
                Home
              </Link>
              <Link to="/services" className="text-[#E9EFF4] hover:text-[#7CC0F5] transition-colors w-fit">
                Plumbing &amp; Heating Services
              </Link>
              <Link to="/about" className="text-[#E9EFF4] hover:text-[#7CC0F5] transition-colors w-fit">
                About Jeremy Sar
              </Link>
              <Link to="/projects" className="text-[#E9EFF4] hover:text-[#7CC0F5] transition-colors w-fit">
                Real Project Gallery
              </Link>
              <Link to="/contact" className="text-[#E9EFF4] hover:text-[#7CC0F5] transition-colors w-fit">
                Contact &amp; Enquiries
              </Link>
            </nav>

            <div className="pt-4 flex flex-col gap-2 text-sm text-[#B9C2CA]">
              <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-[#7CC0F5] mb-1">
                Social Channels
              </h4>
              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors w-fit"
              >
                Facebook — J.Sar Plumbing &amp; Heating LLC
              </a>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors w-fit"
              >
                Instagram — {BRAND_INFO.instagramHandle}
              </a>
            </div>
          </div>

          {/* Branded Fleet & Pipes Mascot Detail */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4 items-stretch">
            <div className="flex flex-col gap-2">
              <MediaFrame
                src={VERIFIED_IMAGES.pipesMascot}
                alt="Pipes robot mascot sticker by J.Sar Plumbing & Heating LLC"
                className="aspect-[4/5]"
              />
              <span className="text-xs text-[#B9C2CA]">
                &ldquo;Pipes&rdquo; — Precision &amp; consistency on every call
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <MediaFrame
                src={VERIFIED_IMAGES.sprinterVanSunset}
                alt="J.Sar Plumbing & Heating AWD Sprinter van at sunset"
                className="aspect-[4/5]"
              />
              <span className="text-xs text-[#B9C2CA]">
                Lowell, MA · Serving MA &amp; NH
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-16 pt-8 border-t border-white/12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs text-[#B9C2CA]">
          <p>
            &copy; {year} {BRAND_INFO.businessName}. Owner: {BRAND_INFO.owner}. Lowell, Massachusetts {BRAND_INFO.postalCode}.
          </p>
          <p>
            Serving {BRAND_INFO.serviceRegion} · {BRAND_INFO.phoneDisplay} · {BRAND_INFO.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
