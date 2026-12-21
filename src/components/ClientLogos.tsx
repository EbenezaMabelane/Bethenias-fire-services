import { Plus } from 'lucide-react';
import { Reveal } from './Reveal';

export function TutLogo({ className = 'h-16 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 264 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Tshwane University of Technology (TUT) logo"
    >
      <g transform="translate(4, 8)">
        <rect x="0" y="0" width="58" height="60" rx="10" fill="#0B3B82" />
        <path d="M0 10C0 4.477 4.477 0 10 0H48C53.523 0 58 4.477 58 10V18L29 30L0 18V10Z" fill="#002B66" />
        <path d="M12 14H46V21H33V45H25V21H12V14Z" fill="#FFFFFF" />
        <rect x="0" y="49" width="29" height="11" fill="#D2232A" />
        <rect x="29" y="49" width="29" height="11" fill="#F2B705" />
      </g>
      <text
        x="76"
        y="37"
        fill="#050f1e"
        fontFamily="Bricolage Grotesque, sans-serif"
        fontSize="32"
        fontWeight="800"
        letterSpacing="0.04em"
      >
        TUT
      </text>
      <text
        x="76"
        y="53"
        fill="#33517d"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="10.2"
        fontWeight="600"
      >
        Tshwane University of Technology
      </text>
      <line x1="76" y1="62" x2="146" y2="62" stroke="#D2232A" strokeWidth="2.5" />
      <line x1="146" y1="62" x2="196" y2="62" stroke="#F2B705" strokeWidth="2.5" />
      <line x1="196" y1="62" x2="246" y2="62" stroke="#0B3B82" strokeWidth="2.5" />
    </svg>
  );
}

export function NewbridgeLogo({ className = 'h-16 w-auto' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 288 76"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="NewBridge Graduate Institute (NGI) logo"
    >
      <g transform="translate(4, 8)">
        <rect x="0" y="0" width="58" height="60" rx="10" fill="#091A33" />
        <path
          d="M11 43V17L24 37V17"
          stroke="#FFFFFF"
          strokeWidth="3.8"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M47 21C44.5 18 40.8 16.5 37 16.5C30.8 16.5 26 21.5 26 28.5C26 35.5 30.8 40.5 37 40.5C41.8 40.5 45.8 37.8 46.8 33.5H38"
          stroke="#FF5416"
          strokeWidth="3.5"
          strokeLinecap="square"
        />
        <path d="M9 50H49" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.45" />
      </g>
      <text
        x="76"
        y="34"
        fill="#050f1e"
        fontFamily="Bricolage Grotesque, sans-serif"
        fontSize="24"
        fontWeight="700"
      >
        NewBridge
      </text>
      <text
        x="76"
        y="51"
        fill="#33517d"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="11.5"
        fontWeight="600"
        letterSpacing="0.09em"
      >
        GRADUATE INSTITUTE
      </text>
      <text
        x="76"
        y="63"
        fill="#859ab7"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8.5"
        fontWeight="500"
        letterSpacing="0.14em"
      >
        NGI · SOUTH AFRICA
      </text>
    </svg>
  );
}

const PLACEHOLDER_LOGO_SLOTS = [
  'Partner Logo Slot 03',
  'Partner Logo Slot 04',
  'Partner Logo Slot 05',
  'Partner Logo Slot 06',
];

export function ClientLogosSection() {
  return (
    <section className="bg-navy-50 py-20">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-brand-orange">
                Organisations We Have Worked With
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
                Trusted by leading campuses &amp; businesses
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-navy-600">
              Showcasing Tshwane University of Technology (TUT), NewBridge Graduate Institute (NGI), and reserved spaces for your additional client logos.
            </p>
          </div>
        </Reveal>

        {/* Primary named client logos */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Reveal delayMs={60}>
            <div className="group flex min-h-[148px] items-center justify-center rounded-2xl border border-navy-200/80 bg-white px-8 py-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-orange/60 hover:shadow-xl hover:shadow-navy-900/8">
              <TutLogo className="h-16 w-auto max-w-full transition-transform duration-300 group-hover:scale-105" />
            </div>
          </Reveal>

          <Reveal delayMs={140}>
            <div className="group flex min-h-[148px] items-center justify-center rounded-2xl border border-navy-200/80 bg-white px-8 py-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-orange/60 hover:shadow-xl hover:shadow-navy-900/8">
              <NewbridgeLogo className="h-16 w-auto max-w-full transition-transform duration-300 group-hover:scale-105" />
            </div>
          </Reveal>
        </div>

        {/* Clean placeholder logo slots for the company owner's remaining partner logos */}
        <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {PLACEHOLDER_LOGO_SLOTS.map((label, idx) => (
            <Reveal key={label} delayMs={180 + idx * 60}>
              <div className="flex min-h-[96px] flex-col items-center justify-center gap-1.5 rounded-2xl border border-dashed border-navy-300 bg-white/80 px-4 py-5 text-center transition-colors duration-200 hover:border-brand-orange hover:bg-white">
                <Plus className="h-4 w-4 text-navy-400" />
                <span className="font-mono text-[11px] font-medium text-navy-600">{label}</span>
                <span className="text-[11px] text-navy-500">Client logo inserted here</span>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 text-xs leading-relaxed text-navy-600">
          Placeholder note: The logos above represent TUT and NewBridge Graduate Institute for preview purposes. Once approved, official high-resolution logo files — along with logos for any other organisations you have worked with — will be inserted here.
        </p>
      </div>
    </section>
  );
}
