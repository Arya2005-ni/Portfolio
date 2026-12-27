const TOP_ITEMS = [
  'Software Engineering',
  'Full Stack Development',
  'Cybersecurity',
  'AI & Automation',
  'Industrial IoT',
  'SaaS Products',
];

const BOTTOM_ITEMS = [
  'Recursa Technologies',
  'React & TypeScript',
  'Python & OpenCV',
  'Issue-Pilot',
  'Kolhapur, India',
  'Design & Code',
];

export function MarqueeBand() {
  const topTrack = [...TOP_ITEMS, ...TOP_ITEMS];
  const bottomTrack = [...BOTTOM_ITEMS, ...BOTTOM_ITEMS];

  return (
    <div
      aria-label="Core disciplines and technologies"
      className="relative z-20 -mt-3 overflow-x-clip bg-transparent py-3 sm:-mt-4 sm:py-4"
    >
      {/* Top solid Charcoal kinetic ribbon moving LEFT */}
      <div className="marquee-wrapper relative z-20 -mx-6 -rotate-[0.9deg] overflow-hidden border-y border-[#1A1A1A] bg-[#1A1A1A] py-3.5 shadow-editorial sm:py-4">
        <div className="animate-marquee items-center">
          {topTrack.map((item, idx) => (
            <div key={`top-${item}-${idx}`} className="flex items-center">
              <span className="whitespace-nowrap px-6 font-display text-xs font-bold uppercase tracking-[0.22em] text-[#F5F2EB] sm:px-8 sm:text-sm">
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#F5F2EB]/50"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom tonal Warm Cream ribbon moving RIGHT with outlined & solid text */}
      <div className="marquee-wrapper relative z-10 -mx-6 -mt-1.5 rotate-[0.7deg] overflow-hidden border-y border-[#1A1A1A]/20 bg-[#EDE8DE] py-3 sm:py-3.5">
        <div className="animate-marquee-reverse items-center">
          {bottomTrack.map((item, idx) => (
            <div key={`bot-${item}-${idx}`} className="flex items-center">
              <span
                className={`whitespace-nowrap px-6 font-display text-xs font-extrabold uppercase tracking-[0.2em] sm:px-8 sm:text-sm ${
                  idx % 2 === 0 ? 'text-[#1A1A1A]' : 'text-stroke-charcoal'
                }`}
              >
                {item}
              </span>
              <span
                aria-hidden="true"
                className="h-1 w-4 shrink-0 bg-[#1A1A1A]/25"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
