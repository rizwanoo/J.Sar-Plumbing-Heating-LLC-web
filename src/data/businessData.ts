export interface ServiceCategory {
  id: string;
  number: string;
  anchor: string;
  group: 'plumbing' | 'heating';
  title: string;
  subtitle: string;
  summary: string;
  details: string[];
  verifiedProjectNote?: string;
  primaryImage: string;
  primaryAlt: string;
  secondaryImage?: string;
  secondaryAlt?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Boilers & Heating' | 'Water Heaters' | 'Water Conditioning' | 'Drain & DWV' | 'In the Field';
  locationNote: string;
  caption: string;
  src: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export const BRAND_INFO = {
  businessName: 'J.Sar Plumbing & Heating LLC',
  owner: 'Jeremy Sar',
  tagline: 'A Master Plumber. A Family-Run Business. Work Done Right.',
  promise: 'Speak to a master plumber on the phone and get a master plumber at your doorstep every time.',
  licensingClaim: 'Licensed + Insured (MA & NH)',
  positioning: 'Family owned and operated',
  foundedNote: 'Founded August 2024',
  location: 'Lowell, Massachusetts, USA',
  postalCode: '01851',
  serviceRegion: 'Massachusetts & New Hampshire',
  phoneDisplay: '+1 978-905-9269',
  phonePlain: '978-905-9269',
  phoneHref: 'tel:+19789059269',
  email: 'jeremy@jsarplumbing.com',
  emailHref: 'mailto:jeremy@jsarplumbing.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61566262535142',
  instagramUrl: 'https://www.instagram.com/j.sarplumbing',
  instagramHandle: '@j.sarplumbing',
  plumberMagUrl:
    'https://www.plumbermag.com/editorial/2026/08/turning-old-school-craftsmanship-and-relentless-learning-into-a-fast-rising-plumbing-business',
  phcpProsUrl: 'https://www.phcppros.com/articles/24168-show-us-your-truck-2026',
  logoTransparent: '/assets/images/jsar-plumbing-heating/logo/jsar-logo-transparent.png',
  logoOriginal: '/assets/images/jsar-plumbing-heating/logo/jsar-logo-original.jpg',
};

export const VERIFIED_IMAGES = {
  heroArrival: '/assets/images/jsar-plumbing-heating/hero/jsar-jobsite-arrival.jpg',
  ownerVanPortrait: '/assets/images/jsar-plumbing-heating/owner/jeremy-sar-van-portrait.jpg',
  ownerPackout: '/assets/images/jsar-plumbing-heating/owner/jeremy-sar-packout.jpg',
  ownerWaterHeaterFiltration: '/assets/images/jsar-plumbing-heating/owner/jeremy-sar-water-heater-filtration.jpg',
  ownerTorchPrep: '/assets/images/jsar-plumbing-heating/owner/jeremy-sar-torch-prep.jpg',
  ownerOverheadPipe: '/assets/images/jsar-plumbing-heating/residential-plumbing/jeremy-sar-overhead-pipe.jpg',
  ownerPlywoodBoard: '/assets/images/jsar-plumbing-heating/actual-projects/jeremy-sar-plywood-board.jpg',
  dwvInspection: '/assets/images/jsar-plumbing-heating/drain-dwv/jeremy-sar-dwv-inspection.jpg',
  dwvSawCut: '/assets/images/jsar-plumbing-heating/drain-dwv/jeremy-sar-saw-cut.jpg',
  sprinterVanMain: '/assets/images/jsar-plumbing-heating/branded-vehicle/jsar-sprinter-van.jpg',
  sprinterVanSunset: '/assets/images/jsar-plumbing-heating/branded-vehicle/jsar-van-sunset.jpg',
  pipesMascot: '/assets/images/jsar-plumbing-heating/pipes-mascot/pipes-mascot-closeup.jpg',
  wallMountCraft: '/assets/images/jsar-plumbing-heating/brand/jsar-wall-mount-craft.jpg',
  navienCombi: '/assets/images/jsar-plumbing-heating/boilers-heating/navien-combi-manifold.jpg',
  castIronBoiler: '/assets/images/jsar-plumbing-heating/boilers-heating/cast-iron-boiler-piping.jpg',
  copperPressDetail: '/assets/images/jsar-plumbing-heating/boilers-heating/boiler-copper-press-detail.jpg',
  brassAirVent: '/assets/images/jsar-plumbing-heating/boilers-heating/boiler-brass-air-vent.jpg',
  aerothermClose: '/assets/images/jsar-plumbing-heating/water-heaters/bradford-white-aerotherm-g2.jpg',
  aerothermFull: '/assets/images/jsar-plumbing-heating/water-heaters/aerotherm-full-system.jpg',
  htpIndirect: '/assets/images/jsar-plumbing-heating/water-heaters/htp-indirect-water-heater.jpg',
  haloSystem: '/assets/images/jsar-plumbing-heating/water-filtration/halo-water-system-detail.jpg',
  customShower: '/assets/images/jsar-plumbing-heating/kitchen-bathroom/custom-tile-shower-fixture.jpg',
};

export const SERVICES_DATA: ServiceCategory[] = [
  {
    id: 'residential',
    number: '01',
    anchor: 'residential-plumbing',
    group: 'plumbing',
    title: 'Residential Plumbing & Fixtures',
    subtitle: 'Kitchens, Bathrooms, Leak Repairs & Domestic Repiping',
    summary:
      'Every residential service call or remodel is carried out with respect for your home—clean drop cloths, deliberate pipe routing, and fixtures built to perform without leaks or shortcuts.',
    details: [
      'Kitchen and bathroom remodel rough-ins and trim-outs',
      'Custom shower valves, rain heads, and fixture replacements',
      'Domestic hot and cold copper & PEX repiping',
      'Targeted leak diagnosis and pressure-tested pipe repairs',
      'Laundry-room plumbing and half-bath additions',
    ],
    primaryImage: VERIFIED_IMAGES.customShower,
    primaryAlt: 'Custom brushed nickel rain shower and handheld slide-bar valve installed by J.Sar Plumbing & Heating',
    secondaryImage: VERIFIED_IMAGES.ownerOverheadPipe,
    secondaryAlt: 'Jeremy Sar working on residential overhead piping in Lowell, Massachusetts',
  },
  {
    id: 'commercial',
    number: '02',
    anchor: 'commercial-plumbing',
    group: 'plumbing',
    title: 'Commercial Plumbing',
    subtitle: 'Verified Code-Compliant Build-Outs & Restaurant Piping',
    summary:
      'Commercial spaces demand exact venting, clean drainage geometry, and strict inspection readiness. Jeremy approaches commercial build-outs with the same hands-on accountability as every home installation.',
    details: [
      'Commercial sink additions and multi-station rough-in piping',
      'Code-compliant drainage and venting modifications',
      'Dedicated water distribution lines for food-service fixtures',
      'Coordinated inspection scheduling and first-pass pressure verification',
    ],
    verifiedProjectNote:
      'Verified Feature: As documented in Plumber Magazine, Jeremy personally completed a full build-out for a new Japanese noodle shop—installing additional drainage, venting, and water piping for three new sinks alongside repiping three existing sinks—passing all official inspections on schedule.',
    primaryImage: VERIFIED_IMAGES.ownerPlywoodBoard,
    primaryAlt: 'Jeremy Sar preparing a flat-black painted mounting board on site with precision saw cuts',
    secondaryImage: VERIFIED_IMAGES.wallMountCraft,
    secondaryAlt: 'Close-up of copper standoffs and ball valves mounted cleanly on painted flat-black plywood',
  },
  {
    id: 'water-heaters',
    number: '03',
    anchor: 'water-heaters',
    group: 'heating',
    title: 'Water Heater Installations',
    subtitle: 'Heat Pump Hybrid, Indirect & High-Efficiency Replacements',
    summary:
      'Hot water reliability starts with proper sizing, expansion control, and crisp copper valving. We install high-efficiency heat pump units and indirect tanks engineered for New England homes.',
    details: [
      'Bradford White AeroTherm G2 heat pump water heater installations',
      'HTP SuperStor indirect water heaters integrated with hydronic boilers',
      'Caleffi thermostatic mixing valves and Watts thermal expansion tanks',
      'Pressure gauges, full-port shutoff valves, and neat condensate drainage',
    ],
    verifiedProjectNote:
      'Documented Project: Installed a new Bradford White AeroTherm G2 65-gallon heat pump water heater paired with a Halo Ion Plus conditioner, Caleffi mixing valve, and coordinated electrical hookup.',
    primaryImage: VERIFIED_IMAGES.aerothermFull,
    primaryAlt: 'Bradford White AeroTherm G2 heat pump water heater installation with copper piping and Watts expansion tank',
    secondaryImage: VERIFIED_IMAGES.htpIndirect,
    secondaryAlt: 'HTP indirect water heater piped with vertical copper risers by J.Sar Plumbing & Heating',
  },
  {
    id: 'boilers-heating',
    number: '04',
    anchor: 'boilers-heating',
    group: 'heating',
    title: 'Boilers & Hydronic Heating Systems',
    subtitle: 'Combi Boilers, Cast-Iron Replacements & Multi-Zone Manifolds',
    summary:
      'Massachusetts and New Hampshire winters leave zero margin for sloppy heating work. Every boiler room receives flat-black painted mounting boards, Viega press copper manifolds, Webstone isolation valves, and clean electrical coordination.',
    details: [
      'Navien NCB 250/150H high-efficiency condensing combi boiler installations',
      'Saint Roch and Weil-McLain cast-iron hydronic & oil boiler replacements',
      'Gas piping, condensate drainage, and flue venting',
      'Spirotherm dirt/air separators, Axiom feeders, and Taco 007e / Grundfos circulators',
      'Combustion testing and multi-zone manifold balancing',
    ],
    verifiedProjectNote:
      'Documented Project: Navien NCB 250/150H Combi Boiler installation completed start-to-finish—including existing equipment removal, painted walls, gas piping, condensate and flue piping, domestic and hydronic water piping, electrical coordination, and combustion testing.',
    primaryImage: VERIFIED_IMAGES.navienCombi,
    primaryAlt: 'Navien combi boiler with Webstone valves, twin circulators, Spirotherm air eliminator, and Axiom feeder on flat-black board',
    secondaryImage: VERIFIED_IMAGES.castIronBoiler,
    secondaryAlt: 'Cast-iron boiler near-boiler piping with black iron fittings and zoned copper manifold',
  },
  {
    id: 'water-filtration',
    number: '05',
    anchor: 'water-conditioning',
    group: 'plumbing',
    title: 'Whole-Home Water Conditioning & Filtration',
    subtitle: 'Halo 5, Halo Ion Plus, Halo H2 Zero Ultimate & Reverse Osmosis',
    summary:
      'Water quality is one of Jeremy’s favorite specialties because clean water protects both your household fixtures and daily comfort. Every conditioner and sediment pre-filter is mounted cleanly and piped for simple service access.',
    details: [
      'Halo 5 whole-home water filtration systems with 5-micron sediment pre-filters',
      'Halo H2 Zero Ultimate salt-free whole-home water conditioners',
      'Halo Ion Plus inline scale-reduction conditioning paired with water heaters',
      'Under-sink reverse osmosis drinking water filtration systems',
    ],
    verifiedProjectNote:
      'Documented Projects: Installed Halo 5 whole-home filtration systems with 5-micron sediment pre-filters, as well as Halo H2 Zero Ultimate conditioners to protect newly upgraded home fixtures.',
    primaryImage: VERIFIED_IMAGES.haloSystem,
    primaryAlt: 'Close-up of Halo Water Systems conditioning unit installed on flat-black mounting board',
    secondaryImage: VERIFIED_IMAGES.ownerWaterHeaterFiltration,
    secondaryAlt: 'Jeremy Sar standing beside a Bradford White water heater and three-stage whole-home filtration rack',
  },
  {
    id: 'drain-dwv',
    number: '06',
    anchor: 'drain-dwv',
    group: 'plumbing',
    title: 'Drainage & DWV Piping',
    subtitle: 'Main Drain Replacements, Cast-Iron Transitions & Venting',
    summary:
      'Proper slope, clean transitions, and accessible cleanouts keep basement drain stacks trouble-free. We replace aging cast-iron sections and build new DWV runs for renovations and additions.',
    details: [
      'Main basement drain stack replacements and repairs',
      'Cast-iron to Schedule 40 PVC DWV transitions with shielded couplings',
      'New half-bath, kitchen, and laundry drainage & venting runs',
      'Underground and basement rough-in piping',
    ],
    primaryImage: VERIFIED_IMAGES.dwvInspection,
    primaryAlt: 'Jeremy Sar inspecting a basement cast-iron and PVC DWV drain stack in Lowell, MA',
    secondaryImage: VERIFIED_IMAGES.dwvSawCut,
    secondaryAlt: 'Jeremy Sar cutting PVC DWV drain pipe in a residential basement',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-navien-manifold',
    title: 'Navien Combi & Hydronic Zone Manifold',
    category: 'Boilers & Heating',
    locationNote: 'Verified J.Sar Installation',
    caption:
      'Mounted on signature flat-black plywood with Webstone purge/isolation valves, Spirotherm air separator, Axiom feeder, and twin ECM circulators.',
    src: VERIFIED_IMAGES.navienCombi,
    alt: 'Navien combi boiler piping and hydronic manifold on black board',
    aspect: 'portrait',
  },
  {
    id: 'gal-van-portrait',
    title: 'Jeremy Sar at the Sprinter Rig',
    category: 'In the Field',
    locationNote: 'Lowell, Massachusetts',
    caption:
      'Master plumber and founder Jeremy Sar beside his custom-built AWD Sprinter van outfitted with Milwaukee PACKOUT storage and the Pipes mascot wrap.',
    src: VERIFIED_IMAGES.ownerVanPortrait,
    alt: 'Jeremy Sar holding a pipe wrench beside his wrapped J.Sar Sprinter van',
    aspect: 'portrait',
  },
  {
    id: 'gal-aerotherm',
    title: 'Bradford White AeroTherm G2 System',
    category: 'Water Heaters',
    locationNote: 'Verified J.Sar Installation',
    caption:
      '65-gallon heat pump water heater piped in clean copper with a Caleffi mixing valve, pressure gauge, and Watts thermal expansion tank.',
    src: VERIFIED_IMAGES.aerothermFull,
    alt: 'Bradford White AeroTherm G2 heat pump water heater with copper risers',
    aspect: 'portrait',
  },
  {
    id: 'gal-cast-iron',
    title: 'Cast-Iron Boiler & Black-Iron Header',
    category: 'Boilers & Heating',
    locationNote: 'Verified J.Sar Installation',
    caption:
      'Precision-threaded black-iron near-boiler piping paired with multi-zone copper circulators and a pressure/temperature gauge.',
    src: VERIFIED_IMAGES.castIronBoiler,
    alt: 'Cast-iron hydronic boiler with black-iron piping and zoned copper manifold',
    aspect: 'portrait',
  },
  {
    id: 'gal-dwv-stack',
    title: 'Basement Main Drain & DWV Transition',
    category: 'Drain & DWV',
    locationNote: 'Lowell, Massachusetts',
    caption:
      'Inspecting and replacing aging basement drain piping with clean PVC runs and shielded couplings.',
    src: VERIFIED_IMAGES.dwvInspection,
    alt: 'Jeremy Sar inspecting cast-iron and PVC DWV stack in a Lowell basement',
    aspect: 'landscape',
  },
  {
    id: 'gal-shower-trim',
    title: 'Custom Brushed-Nickel Shower Trim',
    category: 'In the Field',
    locationNote: 'Verified Residential Remodel',
    caption:
      'Subway-tile shower rough-in and finished trim featuring a rain head, slide-bar handheld spray, and thermostatic valve.',
    src: VERIFIED_IMAGES.customShower,
    alt: 'Custom subway tile shower with brushed nickel rain head and handheld valve',
    aspect: 'portrait',
  },
  {
    id: 'gal-halo-water',
    title: 'Halo Whole-Home Water Conditioning',
    category: 'Water Conditioning',
    locationNote: 'Verified J.Sar Installation',
    caption:
      'Whole-home Halo filtration and conditioning mounted cleanly for long-term protection of household fixtures and piping.',
    src: VERIFIED_IMAGES.haloSystem,
    alt: 'Halo Water Systems unit close-up on black mounting board',
    aspect: 'portrait',
  },
  {
    id: 'gal-copper-press',
    title: 'Viega ProPress & Webstone Purge Assembly',
    category: 'Boilers & Heating',
    locationNote: 'Verified J.Sar Installation',
    caption:
      'Clean copper press joints and yellow-handled Webstone isolator valves for fast serviceability.',
    src: VERIFIED_IMAGES.copperPressDetail,
    alt: 'Copper press piping and Webstone purge valves beside boiler flue',
    aspect: 'portrait',
  },
  {
    id: 'gal-wh-filtration',
    title: 'Water Heater & 3-Stage Filtration Wall',
    category: 'Water Conditioning',
    locationNote: 'Verified J.Sar Installation',
    caption:
      'Jeremy beside a newly installed Bradford White heat pump water heater and three-stage whole-home filtration rack.',
    src: VERIFIED_IMAGES.ownerWaterHeaterFiltration,
    alt: 'Jeremy Sar beside Bradford White water heater and 3-stage water filtration',
    aspect: 'square',
  },
  {
    id: 'gal-htp-indirect',
    title: 'HTP Indirect Water Heater',
    category: 'Water Heaters',
    locationNote: 'Verified J.Sar Installation',
    caption:
      'HTP SuperStor indirect water heater tied into a multi-zone hydronic boiler room with vertical copper risers.',
    src: VERIFIED_IMAGES.htpIndirect,
    alt: 'HTP indirect water heater with vertical copper piping',
    aspect: 'portrait',
  },
  {
    id: 'gal-torch-prep',
    title: 'Field Soldering & Fitting Prep',
    category: 'In the Field',
    locationNote: 'Massachusetts Service Call',
    caption:
      'Jeremy prepping copper fittings on site with a MAPP torch and organized Milwaukee PACKOUT gear.',
    src: VERIFIED_IMAGES.ownerTorchPrep,
    alt: 'Jeremy Sar prepping copper pipe fittings on site with torch',
    aspect: 'portrait',
  },
  {
    id: 'gal-wall-craft',
    title: 'Signature Flat-Black Standoff Mounting',
    category: 'Boilers & Heating',
    locationNote: 'J.Sar Craft Standard',
    caption:
      'Threaded rod-and-plate copper standoffs over flat-black painted plywood—built so every mechanical room looks intentional.',
    src: VERIFIED_IMAGES.wallMountCraft,
    alt: 'Copper pipes mounted with threaded standoffs on flat-black painted plywood',
    aspect: 'portrait',
  },
];

export const SERVICE_AREA_DETAILS = {
  headquarters: 'Lowell, Massachusetts 01851',
  states: 'Massachusetts & New Hampshire',
  verifiedMentions: [
    'Lowell, MA (Home Base)',
    'Greater Lowell & Merrimack Valley, MA',
    'Southern New Hampshire (Licensed + Insured in MA & NH)',
  ],
};
