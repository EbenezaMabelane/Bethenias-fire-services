export type PageView = 'home' | 'about' | 'services' | 'products' | 'contact';

export type ProductCategory = 'all' | 'extinguishers' | 'hoses' | 'hydrants' | 'accessories';

export interface ProductVariant {
  id: string;
  label: string;
  specNote: string;
  code: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  fireClasses: string[];
  applications: string[];
  variants: ProductVariant[];
  specs: ProductSpec[];
  image: string;
  imagePosition?: string;
  availability: string;
}

export interface HeroSlide {
  id: string;
  indexLabel: string;
  kicker: string;
  headlineLine1: string;
  headlineLine2: string;
  description: string;
  image: string;
  imagePosition: string;
  spotlightProductId: string;
  spotlightTag: string;
  primaryCtaLabel: string;
  primaryCtaAction: 'products' | 'quick-view' | 'contact';
  secondaryCtaLabel: string;
  secondaryCtaAction: 'services' | 'products' | 'contact';
}

export interface ServiceItem {
  number: string;
  title: string;
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  targetCategory: ProductCategory;
  image: string;
  imagePosition?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  sector: string;
  indexLabel: string;
}

export interface FireClassInfo {
  id: string;
  code: string;
  label: string;
  riskExamples: string;
  recommendedMedium: string;
  recommendedProductId: string;
  warning: string;
  accentBg: string;
}

export const IMAGES = {
  heroExtinguishers: '/src/assets/images/hero_extinguishers_campus_1797838297907.jpg',
  heroHoseReel: '/src/assets/images/hero_hose_reel_wall_1797838299718.jpg',
  heroHydrant: '/src/assets/images/hero_pillar_hydrant_twilight_1797838298703.jpg',
  prodCo2: '/src/assets/images/product_co2_server_room_1797838298845.jpg',
  prodValvesHose: '/src/assets/images/product_hydrant_valves_hose_1797838299650.jpg',
  prodBlanketKit: '/src/assets/images/product_fire_blanket_safety_1797838299664.jpg',
  equipmentScene: '/assets/aistudio/fire-equipment-scene_2a9eaf29.png',
  axionLogo: '/assets/aistudio/axion-logo_2e3bc176.webp',
};

export const COMPANY_INFO = {
  shortName: "Bethenia's",
  legalName: "Bethenia's Projects and Fire Services CC",
  phonePrimary: '072 989 9556',
  phoneSecondary: '068 386 0093',
  phonePrimaryHref: 'tel:0729899556',
  phoneSecondaryHref: 'tel:0683860093',
  whatsappBase: 'https://wa.me/27729899556',
  email: 'bethenia.fireservices@gmail.com',
  address: 'Block B, Mabopane Hills, Mabopane',
  region: 'Gauteng, South Africa',
  axionUrl: 'https://axionnexux.netlify.app/',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-campus',
    indexLabel: '01',
    kicker: 'Built For Campuses & Commercial Sites',
    headlineLine1: 'Fire readiness,',
    headlineLine2: 'engineered bold.',
    description:
      'From portable extinguishers to wall-mounted swinging hose reels and industrial hydrants — essential equipment supplied with fast, clear support.',
    image: IMAGES.heroExtinguishers,
    imagePosition: 'center center',
    spotlightProductId: 'dcp-extinguisher',
    spotlightTag: 'Top Requested Unit',
    primaryCtaLabel: 'Explore Equipment',
    primaryCtaAction: 'products',
    secondaryCtaLabel: 'Request a Quote',
    secondaryCtaAction: 'contact',
  },
  {
    id: 'slide-hose',
    indexLabel: '02',
    kicker: 'Fixed Corridor Response Systems',
    headlineLine1: 'Instant reach.',
    headlineLine2: 'Zero hesitation.',
    description:
      'Heavy-duty 30m swinging fire hose reels and woven layflat canvas hoses designed to keep stairwells, halls, and industrial corridors protected.',
    image: IMAGES.heroHoseReel,
    imagePosition: 'center center',
    spotlightProductId: 'fire-hose-reel',
    spotlightTag: 'Fixed Installation',
    primaryCtaLabel: 'Inspect Hose Reel',
    primaryCtaAction: 'quick-view',
    secondaryCtaLabel: 'View Services',
    secondaryCtaAction: 'services',
  },
  {
    id: 'slide-hydrant',
    indexLabel: '03',
    kicker: 'Perimeter & Site Fire Water Access',
    headlineLine1: 'Outdoor power,',
    headlineLine2: 'always on guard.',
    description:
      'Cast-iron flanged pillar hydrants, brass landing valves, and instantaneous couplings delivering reliable water access across large campuses and sites.',
    image: IMAGES.heroHydrant,
    imagePosition: 'center center',
    spotlightProductId: 'pillar-hydrant',
    spotlightTag: 'Site Infrastructure',
    primaryCtaLabel: 'Inspect Hydrant',
    primaryCtaAction: 'quick-view',
    secondaryCtaLabel: 'Full Catalog',
    secondaryCtaAction: 'products',
  },
  {
    id: 'slide-arsenal',
    indexLabel: '04',
    kicker: 'Complete Protection Lineup',
    headlineLine1: 'Prepare today.',
    headlineLine2: 'Protect tomorrow.',
    description:
      'Build an itemised quote list across extinguishers, hoses, hydrants, fire blankets, and safety cabinets — send it via email or WhatsApp in seconds.',
    image: IMAGES.equipmentScene,
    imagePosition: '62% 55%',
    spotlightProductId: 'co2-extinguisher',
    spotlightTag: 'Clean Agent Option',
    primaryCtaLabel: 'Start a Quote',
    primaryCtaAction: 'contact',
    secondaryCtaLabel: 'Browse Products',
    secondaryCtaAction: 'products',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'dcp-extinguisher',
    code: 'BP-EXT-01',
    name: 'DCP Dry Powder Extinguisher',
    category: 'extinguishers',
    categoryLabel: 'Fire Extinguishers',
    shortDescription:
      'Multi-purpose ABC stored-pressure extinguisher suited for campuses, commercial offices, warehouses, and vehicles.',
    fullDescription:
      'Versatile first-response knock-down across solid combustibles, flammable liquids, gases, and live electrical risks. Fitted with a clear dial pressure gauge, steel cylinder, and heavy-duty discharge hose.',
    fireClasses: ['Class A', 'Class B', 'Class C', 'Electrical'],
    applications: ['University Atriums & Offices', 'Warehouses & Workshops', 'Retail Spaces', 'Fleet Vehicles'],
    variants: [
      { id: 'dcp-2.5', label: '2.5 kg', specNote: 'Compact · Vehicles & small rooms', code: 'BP-EXT-01-25' },
      { id: 'dcp-4.5', label: '4.5 kg', specNote: 'Standard commercial unit', code: 'BP-EXT-01-45' },
      { id: 'dcp-9', label: '9 kg', specNote: 'High-capacity · Industrial & halls', code: 'BP-EXT-01-90' },
    ],
    specs: [
      { label: 'Extinguishing Agent', value: 'ABC Dry Chemical Powder' },
      { label: 'Cylinder Build', value: 'Powder-coated steel' },
      { label: 'Discharge Valve', value: 'Stored pressure lever' },
      { label: 'Pressure Check', value: 'Integrated dial gauge' },
    ],
    image: IMAGES.heroExtinguishers,
    imagePosition: '28% 55%',
    availability: 'Quote on request',
  },
  {
    id: 'co2-extinguisher',
    code: 'BP-EXT-02',
    name: 'CO₂ Carbon Dioxide Extinguisher',
    category: 'extinguishers',
    categoryLabel: 'Fire Extinguishers',
    shortDescription:
      'Zero-residue clean-agent unit engineered for server rooms, electrical switchboards, AV bays, and laboratories.',
    fullDescription:
      'Displaces oxygen around energized electrical equipment without leaving powdery residue that damages electronics. Includes a wide swivel discharge horn and corrosion-resistant cylinder.',
    fireClasses: ['Class B', 'Electrical'],
    applications: ['Server & IT Rooms', 'Electrical Panels', 'Campus Laboratories', 'Broadcast & AV Bays'],
    variants: [
      { id: 'co2-2', label: '2 kg', specNote: 'Wall-mount · Compact panels', code: 'BP-EXT-02-20' },
      { id: 'co2-5', label: '5 kg', specNote: 'Heavy-duty with swivel horn', code: 'BP-EXT-02-50' },
    ],
    specs: [
      { label: 'Extinguishing Agent', value: 'Carbon Dioxide (CO₂)' },
      { label: 'Residue Profile', value: 'Zero post-discharge residue' },
      { label: 'Discharge Fitting', value: 'Swivel horn & braided hose' },
      { label: 'Mounting Options', value: 'Wall bracket or floor stand' },
    ],
    image: IMAGES.prodCo2,
    imagePosition: '32% 55%',
    availability: 'Quote on request',
  },
  {
    id: 'fire-hose-reel',
    code: 'BP-HOS-01',
    name: 'Swinging Wall Fire Hose Reel',
    category: 'hoses',
    categoryLabel: 'Fire Hoses & Reels',
    shortDescription:
      'Fixed 30-metre rubber fire hose reel with smooth swinging bracket and brass jet-spray shut-off nozzle.',
    fullDescription:
      'Built for swift deployment in commercial corridors, lecture halls, stairwells, and multi-storey properties. The swinging steel drum feeds smoothly under pressure with an integrated waterway valve.',
    fireClasses: ['Class A'],
    applications: ['Academic Buildings', 'Shopping Centres', 'Apartment Blocks', 'Public Venues'],
    variants: [
      { id: 'reel-30-std', label: '30m Fixed Reel', specNote: '19mm rubber hose · Fixed frame', code: 'BP-HOS-01-30S' },
      { id: 'reel-30-swing', label: '30m Swinging Arm', specNote: 'Full pivot bracket · Waterway valve', code: 'BP-HOS-01-30P' },
    ],
    specs: [
      { label: 'Hose Length', value: '30 m reinforced coil' },
      { label: 'Internal Bore', value: '19 mm rubber delivery hose' },
      { label: 'Drum Finish', value: 'Signal red powder-coat' },
      { label: 'Nozzle Control', value: 'Jet / spray / shut-off brass' },
    ],
    image: IMAGES.heroHoseReel,
    imagePosition: '50% 48%',
    availability: 'Quote on request',
  },
  {
    id: 'layflat-fire-hose',
    code: 'BP-HOS-02',
    name: 'Layflat Canvas Fire Hose',
    category: 'hoses',
    categoryLabel: 'Fire Hoses & Reels',
    shortDescription:
      'High-tenacity woven layflat hose fitted with instantaneous quick-connect couplings for hydrant cabinets.',
    fullDescription:
      'Resists abrasion across concrete and outdoor terrain while folding flat inside steel hydrant boxes. Connects directly to landing valves and emergency branch pipes.',
    fireClasses: ['Class A'],
    applications: ['Hydrant Cabinets', 'Industrial Estates', 'Construction Sites', 'Estate Response Teams'],
    variants: [
      { id: 'lf-38-30', label: '38 mm × 30 m', specNote: 'Lightweight · Fast manoeuvring', code: 'BP-HOS-02-38' },
      { id: 'lf-65-30', label: '65 mm × 30 m', specNote: 'High flow · Hydrant line', code: 'BP-HOS-02-65' },
    ],
    specs: [
      { label: 'Jacket Build', value: 'High-tenacity synthetic weave' },
      { label: 'Coupling Type', value: 'Instantaneous quick-connect' },
      { label: 'Roll Length', value: '30 m coiled flat' },
      { label: 'Storage', value: 'Standard hydrant cabinets' },
    ],
    image: IMAGES.prodValvesHose,
    imagePosition: '62% 52%',
    availability: 'Quote on request',
  },
  {
    id: 'pillar-hydrant',
    code: 'BP-HYD-01',
    name: 'Industrial Pillar Fire Hydrant',
    category: 'hydrants',
    categoryLabel: 'Hydrants & Fittings',
    shortDescription:
      'Heavy-duty flanged cast-iron fire hydrant with twin chained outlets for external site fire water access.',
    fullDescription:
      'Provides dependable perimeter access to dedicated fire water mains across university grounds, industrial parks, and commercial precincts. Built with UV-stable enamel coating and retained dust caps.',
    fireClasses: ['Class A'],
    applications: ['University Campuses', 'Industrial Parks', 'Municipal Roadsides', 'Commercial Precincts'],
    variants: [
      { id: 'hyd-double', label: 'Double Outlet', specNote: 'Dual 65 mm outlets with caps', code: 'BP-HYD-01-D' },
      { id: 'hyd-single', label: 'Single Outlet', specNote: 'Compact perimeter hydrant', code: 'BP-HYD-01-S' },
    ],
    specs: [
      { label: 'Body Material', value: 'Heavy-duty cast iron' },
      { label: 'Outlet Protection', value: 'Chained steel dust caps' },
      { label: 'Base Mounting', value: 'Flanged vertical riser' },
      { label: 'Finish', value: 'Weather-resistant safety red' },
    ],
    image: IMAGES.heroHydrant,
    imagePosition: '70% 52%',
    availability: 'Quote on request',
  },
  {
    id: 'hydrant-valves-fittings',
    code: 'BP-HYD-02',
    name: 'Hydrant Valves & Brass Couplings',
    category: 'hydrants',
    categoryLabel: 'Hydrants & Fittings',
    shortDescription:
      'Forged brass right-angle landing valves, adaptors, and aluminium couplings for dependable riser lines.',
    fullDescription:
      'Complete hydrant risers, replacements, and hose cabinets with precision-machined valves and quick-connect hardware. Share your thread or flange detail and our team confirms exact compatibility.',
    fireClasses: ['Class A'],
    applications: ['Riser Installations', 'System Upgrades', 'Replacement Maintenance', 'Hose Box Fit-Outs'],
    variants: [
      { id: 'val-landing', label: 'Right-Angle Landing Valve', specNote: '65 mm flanged or screwed', code: 'BP-HYD-02-LV' },
      { id: 'val-adaptors', label: 'Couplings & Branch Set', specNote: 'Instantaneous outlet pack', code: 'BP-HYD-02-CP' },
    ],
    specs: [
      { label: 'Material', value: 'Forged brass / alloy' },
      { label: 'Nominal Size', value: '65 mm fire service standard' },
      { label: 'Connections', value: 'Flanged, BSP, instantaneous' },
      { label: 'Use Case', value: 'New builds & replacements' },
    ],
    image: IMAGES.prodValvesHose,
    imagePosition: '28% 48%',
    availability: 'Quote on request',
  },
  {
    id: 'fire-blanket-kit',
    code: 'BP-ACC-01',
    name: 'Fibreglass Fire Blanket',
    category: 'accessories',
    categoryLabel: 'Accessories & Signage',
    shortDescription:
      'Quick-pull woven fibreglass fire blanket housed in a bold red rigid wall case for kitchen grease fires.',
    fullDescription:
      'Smothers cooking oil flare-ups and small incipient fires instantly by cutting off oxygen. Dual pull tabs deploy cleanly from a crisp, wall-mountable hard case.',
    fireClasses: ['Class F', 'Class A'],
    applications: ['Canteens & Kitchens', 'Staff Breakrooms', 'Hospitality Venues', 'Home Kitchens'],
    variants: [
      { id: 'fb-12', label: '1.2 m × 1.2 m', specNote: 'Domestic & kitchenette', code: 'BP-ACC-01-12' },
      { id: 'fb-18', label: '1.8 m × 1.8 m', specNote: 'Commercial kitchen & lab', code: 'BP-ACC-01-18' },
    ],
    specs: [
      { label: 'Material', value: 'Woven flame-retardant fibreglass' },
      { label: 'Deployment', value: 'Dual quick-release pull tabs' },
      { label: 'Housing', value: 'Rigid red wall-mount case' },
      { label: 'Primary Risk', value: 'Cooking oils & pan fires' },
    ],
    image: IMAGES.prodBlanketKit,
    imagePosition: '30% 48%',
    availability: 'Quote on request',
  },
  {
    id: 'safety-signage-cabinets',
    code: 'BP-ACC-02',
    name: 'Protective Cabinets & Signage',
    category: 'accessories',
    categoryLabel: 'Accessories & Signage',
    shortDescription:
      'Stainless and powder-coated extinguisher cabinets paired with high-contrast safety identification signage.',
    fullDescription:
      'Protect extinguishers from weather, dust, and accidental damage while keeping fire points immediately visible in corridors, parking decks, and outdoor walkways.',
    fireClasses: ['All Zones'],
    applications: ['Escape Routes', 'Outdoor Car Parks', 'Industrial Yards', 'Multi-Storey Lobbies'],
    variants: [
      { id: 'acc-cab', label: 'Viewing-Window Cabinet', specNote: 'Indoor / weather-shielded box', code: 'BP-ACC-02-CB' },
      { id: 'acc-signs', label: 'Safety Signage Pack', specNote: 'Extinguisher, reel & exit signs', code: 'BP-ACC-02-SG' },
    ],
    specs: [
      { label: 'Cabinet Build', value: 'Brushed steel / powder-coat' },
      { label: 'Visibility', value: 'Clear inspection glass panel' },
      { label: 'Mounting', value: 'Surface or recessed wall' },
      { label: 'Accessories', value: 'Brackets, stands & covers' },
    ],
    image: IMAGES.prodBlanketKit,
    imagePosition: '58% 48%',
    availability: 'Quote on request',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Portable Fire Extinguishers',
    categoryLabel: 'First-Response Gear',
    summary:
      'Equipment guidance and supply across DCP dry powder, CO₂ clean agent, brackets, stands, and matching identification signage.',
    deliverables: [
      '2.5 kg, 4.5 kg & 9 kg DCP multi-purpose units',
      '2 kg & 5 kg residue-free CO₂ units for IT rooms',
      'Wall brackets, protective cabinets & safety signage',
    ],
    idealFor: 'Campuses, offices, workshops & retail units',
    targetCategory: 'extinguishers',
    image: IMAGES.heroExtinguishers,
  },
  {
    number: '02',
    title: 'Fire Hoses & Swinging Reels',
    categoryLabel: 'Fixed Corridor Systems',
    summary:
      'Wall-mounted swinging hose reels, 38mm & 65mm woven layflat canvas hoses, and brass jet-spray nozzles for rapid water delivery.',
    deliverables: [
      '30m swinging arm and fixed steel hose reels',
      'Woven layflat hoses with instantaneous couplings',
      'Forged brass shut-off nozzles & mounting kits',
    ],
    idealFor: 'Academic halls, apartment blocks & warehouses',
    targetCategory: 'hoses',
    image: IMAGES.heroHoseReel,
  },
  {
    number: '03',
    title: 'Hydrants, Valves & Fittings',
    categoryLabel: 'Site Water Infrastructure',
    summary:
      'External flanged pillar hydrants, forged brass right-angle landing valves, adaptors, and couplings built for tough outdoor sites.',
    deliverables: [
      'Single and double-outlet cast-iron pillar hydrants',
      '65 mm landing valves and riser connections',
      'Chained outlet caps, adaptors & branch pipes',
    ],
    idealFor: 'Industrial estates, campuses & municipal sites',
    targetCategory: 'hydrants',
    image: IMAGES.heroHydrant,
  },
  {
    number: '04',
    title: 'Readiness Support & Itemised Quotes',
    categoryLabel: 'Practical Guidance',
    summary:
      'Straightforward equipment pairing and clear written quotations so procurement officers and site managers can move quickly.',
    deliverables: [
      'Itemised quotes ready for procurement approval',
      'Risk-class pairing across offices, labs & kitchens',
      'Direct phone, email & WhatsApp response lines',
    ],
    idealFor: 'Facility managers, schools & business owners',
    targetCategory: 'all',
    image: IMAGES.prodValvesHose,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    indexLabel: '01',
    quote:
      '“The team responded quickly and made it straightforward to confirm the extinguishers and hose reels required across our campus buildings.” (placeholder)',
    author: 'Facilities Coordinator',
    role: 'Higher Education Client',
    sector: 'Education',
  },
  {
    id: 'test-2',
    indexLabel: '02',
    quote:
      '“Clear communication, accurate itemised quotations, and dependable follow-through from initial enquiry to equipment handover.” (placeholder)',
    author: 'Operations Manager',
    role: 'Commercial Property Client',
    sector: 'Commercial',
  },
  {
    id: 'test-3',
    indexLabel: '03',
    quote:
      '“A reliable partner for our fire safety equipment needs. They helped us identify the right hydrant fittings without unnecessary delays.” (placeholder)',
    author: 'Site Supervisor',
    role: 'Local Business Client',
    sector: 'Industrial',
  },
];

export const FIRE_CLASSES: FireClassInfo[] = [
  {
    id: 'class-a',
    code: 'A',
    label: 'Solid Combustibles',
    riskExamples: 'Wood, paper, cardboard, furniture, and textiles.',
    recommendedMedium: 'DCP Dry Powder, Hose Reel, or Hydrant Line',
    recommendedProductId: 'fire-hose-reel',
    warning: 'Primary risk in offices, lecture rooms, corridors, and storage spaces.',
    accentBg: 'bg-brand-orange',
  },
  {
    id: 'class-b',
    code: 'B',
    label: 'Flammable Liquids',
    riskExamples: 'Petrol, diesel, paints, thinners, and industrial solvents.',
    recommendedMedium: 'DCP Dry Powder or CO₂ Extinguisher',
    recommendedProductId: 'dcp-extinguisher',
    warning: 'Avoid directing standard water jets onto pooling liquid fuels.',
    accentBg: 'bg-navy-800',
  },
  {
    id: 'class-c',
    code: 'C',
    label: 'Flammable Gases',
    riskExamples: 'LPG cylinders, propane, and pressurised gas piping.',
    recommendedMedium: 'DCP Dry Powder Extinguisher',
    recommendedProductId: 'dcp-extinguisher',
    warning: 'Isolate the gas shut-off valve safely whenever possible.',
    accentBg: 'bg-brand-orange',
  },
  {
    id: 'class-e',
    code: 'E',
    label: 'Electrical Risks',
    riskExamples: 'Server racks, distribution boards, AV bays, and cabling.',
    recommendedMedium: 'CO₂ Clean Agent (zero residue)',
    recommendedProductId: 'co2-extinguisher',
    warning: 'Never apply water or foam directly onto live electrical gear.',
    accentBg: 'bg-navy-800',
  },
  {
    id: 'class-f',
    code: 'F',
    label: 'Cooking Oils & Fats',
    riskExamples: 'Deep fryers, commercial stove tops, and kitchen pans.',
    recommendedMedium: 'Fibreglass Fire Blanket',
    recommendedProductId: 'fire-blanket-kit',
    warning: 'Never pour water onto burning oil or grease.',
    accentBg: 'bg-brand-orange',
  },
];

export const CATEGORY_OPTIONS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Equipment' },
  { id: 'extinguishers', label: 'Extinguishers' },
  { id: 'hoses', label: 'Hoses & Reels' },
  { id: 'hydrants', label: 'Hydrants & Fittings' },
  { id: 'accessories', label: 'Accessories & Signage' },
];
