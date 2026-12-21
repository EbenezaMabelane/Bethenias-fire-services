const MARQUEE_ITEMS = [
  'Fire Extinguishers',
  'Swinging Hose Reels',
  'Industrial Pillar Hydrants',
  'CO₂ Clean Agent Units',
  'Layflat Canvas Hoses',
  'Forged Brass Valves',
  'Fibreglass Fire Blankets',
  'Mabopane & Gauteng Service',
];

export function MarqueeBand() {
  return (
    <div
      className="marquee-wrapper overflow-hidden bg-brand-orange py-4 text-white"
      aria-label="Core equipment ticker"
    >
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10">
            <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
              {item}
            </span>
            <span className="h-2 w-2 rotate-45 bg-navy-950/35" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  );
}
