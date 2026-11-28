import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { BorderlessCta } from '../components/BorderlessCta';
import { MediaFrame } from '../components/MediaFrame';
import { BRAND_INFO, SERVICE_AREA_DETAILS, VERIFIED_IMAGES } from '../data/businessData';

const ENQUIRY_SERVICE_OPTIONS = [
  'Plumbing Repair & Piping',
  'Water Heater Installation',
  'Boiler & Heating System',
  'Kitchen & Bathroom Plumbing',
  'Drainage & DWV',
  'Water Filtration / Conditioning',
  'Commercial Plumbing',
] as const;

type EnquiryServiceOption = (typeof ENQUIRY_SERVICE_OPTIONS)[number];

const PREFERRED_CONTACT_OPTIONS = ['Phone Call', 'Email', 'Text Message'] as const;

function mapInitialServiceParam(rawParam: string | null): EnquiryServiceOption[] {
  if (!rawParam) return [];
  const lower = rawParam.toLowerCase();
  const matched: EnquiryServiceOption[] = [];

  if (lower.includes('commercial')) matched.push('Commercial Plumbing');
  if (lower.includes('water heater')) matched.push('Water Heater Installation');
  if (lower.includes('boiler') || lower.includes('heating')) matched.push('Boiler & Heating System');
  if (lower.includes('filtration') || lower.includes('conditioning')) matched.push('Water Filtration / Conditioning');
  if (lower.includes('drain') || lower.includes('dwv')) matched.push('Drainage & DWV');
  if (lower.includes('residential') || lower.includes('fixture') || lower.includes('kitchen') || lower.includes('bath')) {
    matched.push('Kitchen & Bathroom Plumbing');
  }

  return matched.length > 0 ? matched : ['Plumbing Repair & Piping'];
}

interface SubmissionResult {
  ok: boolean;
  delivered?: boolean;
  mode?: string;
  referenceId?: string;
  recipient?: string;
  message: string;
}

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service');

  const [csrfToken, setCsrfToken] = useState<string>('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState<'Residential' | 'Commercial'>('Residential');
  const [services, setServices] = useState<EnquiryServiceOption[]>(() =>
    mapInitialServiceParam(initialServiceParam)
  );
  const [preferredContact, setPreferredContact] = useState<(typeof PREFERRED_CONTACT_OPTIONS)[number]>('Phone Call');
  const [description, setDescription] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<SubmissionResult | null>(null);

  const loadCsrfToken = async () => {
    try {
      const res = await fetch('/api/csrf-token', { cache: 'no-store' });
      if (res.ok) {
        const data = (await res.json()) as { token?: string };
        if (data.token) setCsrfToken(data.token);
      }
    } catch {
      // Handled smoothly on form submit if server is unreachable
    }
  };

  useEffect(() => {
    loadCsrfToken();
  }, []);

  const toggleService = (option: EnquiryServiceOption) => {
    setServices((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const mailtoFallbackHref = useMemo(() => {
    const chosenServices = services.length > 0 ? services.join(', ') : 'Plumbing & Heating Enquiry';
    const subject = encodeURIComponent(
      `Website Enquiry${result?.referenceId ? ` (${result.referenceId})` : ''} — ${chosenServices}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${fullName || 'N/A'}`,
        `Phone: ${phone || 'N/A'}`,
        `Email: ${email || 'N/A'}`,
        `Location: ${location || 'N/A'}`,
        `Property Type: ${propertyType}`,
        `Services: ${chosenServices}`,
        `Preferred Contact: ${preferredContact}`,
        '',
        'Project Details:',
        description || '',
      ].join('\n')
    );
    return `mailto:${BRAND_INFO.email}?subject=${subject}&body=${body}`;
  }, [fullName, phone, email, location, propertyType, services, preferredContact, description, result?.referenceId]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setResult(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setErrorMsg('Please provide a phone number or email address so Jeremy can reply.');
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg('Please include a brief description of your plumbing or heating work.');
      return;
    }

    setSubmitting(true);
    try {
      let tokenToSend = csrfToken;
      if (!tokenToSend) {
        const tokenRes = await fetch('/api/csrf-token', { cache: 'no-store' });
        if (tokenRes.ok) {
          const tokenJson = (await tokenRes.json()) as { token?: string };
          tokenToSend = tokenJson.token || '';
          setCsrfToken(tokenToSend);
        }
      }

      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-csrf-token': tokenToSend,
        },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          location: location.trim(),
          propertyType,
          services,
          preferredContact,
          description: description.trim(),
          companyWebsite,
        }),
      });

      const data = (await response.json()) as SubmissionResult & { error?: string };

      if (!response.ok || !data.ok) {
        if (response.status === 403) {
          await loadCsrfToken();
        }
        setErrorMsg(
          data.error ||
            `Could not submit right now. Please call ${BRAND_INFO.phoneDisplay} directly.`
        );
        return;
      }

      setResult(data);
      await loadCsrfToken();
    } catch {
      setErrorMsg(
        `Network error sending enquiry. Please call ${BRAND_INFO.phoneDisplay} or email ${BRAND_INFO.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full overflow-x-hidden bg-[#FAF9F6] text-[#293741]">
      {/* 1. OWNER TRUST HEADER — LIGHT STONE TOP COMPATIBLE WITH DARK NAVBAR */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 border-b border-[#0D264C]/12">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#3D87C7]">
                Contact {BRAND_INFO.businessName}
              </p>

              <h1 className="text-[clamp(2.25rem,4.4vw,4rem)] font-extrabold leading-[1.07] tracking-[-0.025em] text-[#0D264C]">
                Speak With Jeremy Sar Directly About Your Project
              </h1>

              <p className="text-base sm:text-lg text-[#414B52] leading-relaxed max-w-2xl">
                {BRAND_INFO.promise} Call directly for the fastest scheduling conversation or submit your project details below.
              </p>

              {/* Direct Click-to-Call & Email Strip */}
              <div className="pt-4 border-t border-[#0D264C]/14 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#3D87C7] block mb-1.5">
                    Direct Phone
                  </span>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 text-xl sm:text-2xl font-extrabold text-[#0D264C] hover:text-[#C9202B] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#C9202B] shrink-0" aria-hidden="true" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#3D87C7] block mb-1.5">
                    Direct Email
                  </span>
                  <a
                    href={BRAND_INFO.emailHref}
                    className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold text-[#0D264C] hover:text-[#3D87C7] transition-colors break-all"
                  >
                    <Mail className="w-5 h-5 text-[#3D87C7] shrink-0" aria-hidden="true" />
                    <span>{BRAND_INFO.email}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <MediaFrame
                src={VERIFIED_IMAGES.ownerPackout}
                alt="Jeremy Sar organizing Milwaukee PACKOUT tools inside the J.Sar Sprinter van"
                className="aspect-[4/5] max-h-[540px] w-full"
                objectPosition="center top"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ENQUIRY FORM & VERIFIED COVERAGE SPLIT */}
      <section className="py-20 lg:py-28 bg-[#EEEDE8]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left Column: Real Plumbing & Heating Enquiry Form (Zero Cards/Boxes) */}
            <div className="lg:col-span-7">
              <div className="mb-10">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D87C7] block mb-2">
                  Project Enquiry
                </span>
                <h2 className="text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.15] text-[#0D264C]">
                  Tell Jeremy What Needs Work
                </h2>
                <p className="text-sm sm:text-base text-[#414B52] mt-2">
                  Share your location, property type, and equipment or repair scope. Enquiries are addressed directly to {BRAND_INFO.email}.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-8">
                {/* Honeypot anti-spam trap */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="companyWebsite">Company Website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                {/* Row 1: Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="fullName"
                      className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D264C]"
                    >
                      Full Name <span className="text-[#C9202B]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      maxLength={120}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full bg-transparent border-0 border-b border-[#0D264C]/25 focus:border-[#3D87C7] focus:outline-none py-3 text-base text-[#0D264C] placeholder:text-[#414B52]/55"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="phone"
                      className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D264C]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      maxLength={40}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(978) 555-0140"
                      className="w-full bg-transparent border-0 border-b border-[#0D264C]/25 focus:border-[#3D87C7] focus:outline-none py-3 text-base text-[#0D264C] placeholder:text-[#414B52]/55"
                    />
                  </div>
                </div>

                {/* Row 2: Email & City/Town */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="email"
                      className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D264C]"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-transparent border-0 border-b border-[#0D264C]/25 focus:border-[#3D87C7] focus:outline-none py-3 text-base text-[#0D264C] placeholder:text-[#414B52]/55"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="location"
                      className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D264C]"
                    >
                      City / Town (MA or NH)
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      maxLength={140}
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Lowell, MA"
                      className="w-full bg-transparent border-0 border-b border-[#0D264C]/25 focus:border-[#3D87C7] focus:outline-none py-3 text-base text-[#0D264C] placeholder:text-[#414B52]/55"
                    />
                  </div>
                </div>

                {/* Row 3: Property Type & Preferred Contact */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D264C] block mb-3">
                      Property Type
                    </span>
                    <div className="flex items-center gap-6">
                      {(['Residential', 'Commercial'] as const).map((type) => (
                        <label
                          key={type}
                          className="inline-flex items-center gap-2.5 cursor-pointer text-sm font-semibold text-[#0D264C]"
                        >
                          <input
                            type="radio"
                            name="propertyType"
                            value={type}
                            checked={propertyType === type}
                            onChange={() => setPropertyType(type)}
                            className="accent-[#0D264C] w-4 h-4"
                          />
                          <span>{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D264C] block mb-3">
                      Preferred Reply Method
                    </span>
                    <div className="flex flex-wrap items-center gap-5">
                      {PREFERRED_CONTACT_OPTIONS.map((method) => (
                        <label
                          key={method}
                          className="inline-flex items-center gap-2 cursor-pointer text-sm font-semibold text-[#0D264C]"
                        >
                          <input
                            type="radio"
                            name="preferredContact"
                            value={method}
                            checked={preferredContact === method}
                            onChange={() => setPreferredContact(method)}
                            className="accent-[#0D264C] w-4 h-4"
                          />
                          <span>{method}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Row 4: Services Needed */}
                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D264C] block mb-3">
                    Services Needed
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-b border-[#0D264C]/14 py-4">
                    {ENQUIRY_SERVICE_OPTIONS.map((svc) => (
                      <label
                        key={svc}
                        className="inline-flex items-center gap-3 cursor-pointer text-sm text-[#293741]"
                      >
                        <input
                          type="checkbox"
                          checked={services.includes(svc)}
                          onChange={() => toggleService(svc)}
                          className="accent-[#0D264C] w-4 h-4 shrink-0"
                        />
                        <span>{svc}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Row 5: Project Description */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="description"
                    className="text-xs font-bold uppercase tracking-[0.12em] text-[#0D264C]"
                  >
                    Project Description <span className="text-[#C9202B]">*</span>
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    rows={4}
                    maxLength={2500}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your boiler, water heater, remodel, leak, or whole-home filtration project..."
                    className="w-full bg-transparent border-0 border-b border-[#0D264C]/25 focus:border-[#3D87C7] focus:outline-none py-3 text-base text-[#0D264C] placeholder:text-[#414B52]/55 resize-y"
                  />
                </div>

                {/* Validation / Server Error */}
                {errorMsg && (
                  <div
                    role="alert"
                    className="border-t-2 border-[#C9202B] pt-4 text-sm font-medium text-[#C9202B]"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Honest Submission Response */}
                {result && (
                  <div
                    role="status"
                    className={`border-t-2 pt-5 flex flex-col gap-3 ${
                      result.delivered ? 'border-[#0D264C]' : 'border-[#3D87C7]'
                    }`}
                  >
                    <p className="text-base font-bold text-[#0D264C]">
                      {result.delivered
                        ? `Enquiry Delivered (${result.referenceId})`
                        : `Enquiry Validated (${result.referenceId})`}
                    </p>
                    <p className="text-sm text-[#414B52] leading-relaxed">{result.message}</p>
                    {!result.delivered && (
                      <div className="flex flex-wrap gap-8 pt-1">
                        <BorderlessCta href={mailtoFallbackHref} tone="dark">
                          Open Pre-Filled Email to {BRAND_INFO.email}
                        </BorderlessCta>
                        <BorderlessCta href={BRAND_INFO.phoneHref} tone="accent">
                          Call {BRAND_INFO.phonePlain} Now
                        </BorderlessCta>
                      </div>
                    )}
                  </div>
                )}

                {/* Submit CTA */}
                <div className="pt-2 flex flex-wrap items-center gap-8">
                  <BorderlessCta type="submit" disabled={submitting} tone="dark">
                    {submitting ? 'Submitting Enquiry...' : 'Submit Project Enquiry'}
                  </BorderlessCta>
                  <span className="text-xs text-[#414B52]">
                    Need immediate scheduling? Call {BRAND_INFO.phoneDisplay}.
                  </span>
                </div>
              </form>
            </div>

            {/* Right Column: Verified Licensing, Service Region & Official Channels */}
            <div className="lg:col-span-5 flex flex-col gap-8 border-t lg:border-t-0 lg:border-l border-[#0D264C]/14 pt-10 lg:pt-0 lg:pl-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D87C7] block mb-2">
                  Credentials &amp; Region
                </span>
                <h3 className="text-2xl font-bold text-[#0D264C]">
                  {BRAND_INFO.businessName}
                </h3>
                <p className="text-sm text-[#414B52] mt-2 leading-relaxed">
                  {BRAND_INFO.positioning} · {BRAND_INFO.foundedNote}. Every call and installation is backed directly by owner and master plumber {BRAND_INFO.owner}.
                </p>
              </div>

              <div className="border-t border-[#0D264C]/14 pt-6 flex flex-col gap-5">
                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="w-5 h-5 text-[#3D87C7] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#0D264C]">{BRAND_INFO.licensingClaim}</p>
                    <p className="text-sm text-[#414B52] mt-0.5">
                      Licensed &amp; insured plumbing and heating contractor serving both states.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#3D87C7] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#0D264C]">
                      {SERVICE_AREA_DETAILS.headquarters}
                    </p>
                    <ul className="text-sm text-[#414B52] mt-1 flex flex-col gap-1">
                      {SERVICE_AREA_DETAILS.verifiedMentions.map((area) => (
                        <li key={area}>&mdash; {area}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#0D264C]/14 pt-6 flex flex-col gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#3D87C7]">
                  Official Social Channels
                </span>
                <a
                  href={BRAND_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#0D264C] hover:text-[#3D87C7]"
                >
                  <span>Facebook · J.Sar Plumbing &amp; Heating LLC</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-borderless text-[#0D264C] hover:text-[#3D87C7]"
                >
                  <span>Instagram · {BRAND_INFO.instagramHandle}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-2">
                <MediaFrame
                  src={VERIFIED_IMAGES.sprinterVanMain}
                  alt="J.Sar Plumbing & Heating LLC wrapped Sprinter van"
                  className="aspect-square max-h-[340px] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
