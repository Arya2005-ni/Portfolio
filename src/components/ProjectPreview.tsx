import type { ProjectItem } from '../data/portfolio';

interface ProjectPreviewProps {
  type: ProjectItem['previewType'];
}

/**
 * Clean, bespoke dual-tone UI previews for all 4 projects.
 * Strictly Warm Cream (#F5F2EB) & Charcoal (#1A1A1A).
 */
export function ProjectPreview({ type }: ProjectPreviewProps) {
  if (type === 'issue-pilot') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1A1A1A] p-4">
        <div className="flex items-center justify-between border-b border-[#F5F2EB]/15 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5F2EB] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F5F2EB]" />
            </span>
            <span className="font-mono text-[10px] font-semibold tracking-wide text-[#F5F2EB]">
              ISSUE-PILOT // TRIAGE BOARD
            </span>
          </div>
          <span className="rounded border border-[#F5F2EB]/25 bg-[#F5F2EB]/10 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#F5F2EB]">
            LIVE
          </span>
        </div>
        <div className="mt-3 grid flex-1 grid-cols-3 gap-2">
          {[
            { label: 'OPEN', count: '12', accent: 'bg-[#F5F2EB]/35' },
            { label: 'TRIAGED', count: '5', accent: 'bg-[#F5F2EB]' },
            { label: 'RESOLVED', count: '28', accent: 'bg-[#F5F2EB]/60' },
          ].map((col, idx) => (
            <div key={col.label} className="flex flex-col gap-1.5 rounded-lg bg-[#F5F2EB]/[0.07] p-2">
              <div className="flex items-center justify-between">
                <span className="text-[8px] font-bold tracking-wider text-[#F5F2EB]/65">
                  {col.label}
                </span>
                <span className="font-mono text-[8px] text-[#F5F2EB]/50">{col.count}</span>
              </div>
              <div className="rounded border border-[#F5F2EB]/12 bg-[#1A1A1A] p-1.5">
                <div className={`mb-1 h-1 w-8 rounded-full ${col.accent}`} />
                <div className="h-1 w-full rounded bg-[#F5F2EB]/20" />
                <div className="mt-1 h-1 w-2/3 rounded bg-[#F5F2EB]/10" />
              </div>
              {idx < 2 && (
                <div className="rounded border border-[#F5F2EB]/10 bg-[#1A1A1A] p-1.5 opacity-80">
                  <div className="mb-1 h-1 w-6 rounded-full bg-[#F5F2EB]/30" />
                  <div className="h-1 w-4/5 rounded bg-[#F5F2EB]/15" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'lifeflow') {
    const bars = [42, 68, 54, 84, 62, 90, 74];
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1A1A1A] p-4">
        <div className="flex items-center justify-between border-b border-[#F5F2EB]/15 pb-2.5">
          <span className="font-mono text-[10px] font-semibold tracking-wide text-[#F5F2EB]">
            LIFEFLOW // DASHBOARD
          </span>
          <span className="rounded border border-[#F5F2EB]/20 bg-[#F5F2EB]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#F5F2EB]/80">
            WEEK
          </span>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { k: 'FOCUS', v: '04' },
            { k: 'DONE', v: '11' },
            { k: 'FLOW', v: 'DAY' },
          ].map((m) => (
            <div
              key={m.k}
              className="rounded-lg border border-[#F5F2EB]/10 bg-[#F5F2EB]/[0.06] px-2.5 py-2"
            >
              <p className="text-[8px] font-semibold tracking-wider text-[#F5F2EB]/50">{m.k}</p>
              <p className="mt-0.5 font-mono text-[11px] font-bold text-[#F5F2EB]">{m.v}</p>
            </div>
          ))}
        </div>
        <div className="mt-2.5 flex h-16 items-end justify-between gap-1.5 rounded-lg border border-[#F5F2EB]/10 bg-[#F5F2EB]/[0.05] px-3 py-2.5">
          {bars.map((h, i) => (
            <div
              key={i}
              style={{ height: `${h}%` }}
              className={`flex-1 rounded-sm ${i === 5 ? 'bg-[#F5F2EB]' : 'bg-[#F5F2EB]/35'}`}
            />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'e-tongue') {
    const readings = [
      { label: 'S1', pct: 78 },
      { label: 'S2', pct: 46 },
      { label: 'S3', pct: 88 },
      { label: 'S4', pct: 60 },
      { label: 'S5', pct: 34 },
    ];
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1A1A1A] p-4">
        <div className="flex items-center justify-between border-b border-[#F5F2EB]/15 pb-2.5">
          <span className="font-mono text-[10px] font-semibold tracking-wide text-[#F5F2EB]">
            E-TONGUE // SENSOR ARRAY
          </span>
          <span className="rounded border border-[#F5F2EB]/20 bg-[#F5F2EB]/10 px-1.5 py-0.5 font-mono text-[9px] text-[#F5F2EB]/80">
            IOT
          </span>
        </div>
        <div className="mt-3 flex flex-1 flex-col justify-center gap-2 rounded-lg border border-[#F5F2EB]/10 bg-[#F5F2EB]/[0.05] p-3">
          {readings.map((r) => (
            <div key={r.label} className="flex items-center gap-2.5">
              <span className="w-5 font-mono text-[9px] font-semibold text-[#F5F2EB]/60">
                {r.label}
              </span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#F5F2EB]/12">
                <div
                  style={{ width: `${r.pct}%` }}
                  className="h-full rounded-full bg-[#F5F2EB]"
                />
              </div>
              <span className="w-7 text-right font-mono text-[9px] text-[#F5F2EB]/75">
                {r.pct}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // hammer-time
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#1A1A1A] p-4">
      <div className="flex items-center justify-between border-b border-[#F5F2EB]/15 pb-2.5">
        <span className="font-mono text-[10px] font-semibold tracking-wide text-[#F5F2EB]">
          HAMMERTIME // TRACK LIMITS
        </span>
        <span className="rounded border border-[#F5F2EB]/30 bg-[#F5F2EB] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#1A1A1A]">
          FLAGGED
        </span>
      </div>

      <div className="relative mt-3 flex flex-1 flex-col items-center justify-center overflow-hidden rounded-lg border border-[#F5F2EB]/15 bg-[#F5F2EB]/[0.04] p-3">
        {/* Subtle technical grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(245,242,235,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,242,235,0.2) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />
        {/* Track boundary line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[64%] h-[2px] -rotate-3 bg-[#F5F2EB]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[68%] h-[1px] -rotate-3 border-t border-dashed border-[#F5F2EB]/45"
        />

        {/* Monumental poster label */}
        <p className="relative z-10 -mt-5 font-display text-lg font-extrabold tracking-[0.14em] text-[#F5F2EB]/90 sm:text-xl">
          HAMMERTIME
        </p>

        {/* Vehicle detection box crossing boundary */}
        <div className="absolute bottom-[18%] left-[52%] z-10 flex h-8 w-20 -translate-x-1/2 items-center justify-center border border-dashed border-[#F5F2EB] bg-[#F5F2EB]/15">
          <span className="font-mono text-[7px] font-bold tracking-wider text-[#F5F2EB]">
            CAR • REVIEW
          </span>
        </div>

        <span className="absolute bottom-2 left-2.5 font-mono text-[8px] uppercase tracking-[0.18em] text-[#F5F2EB]/55">
          CV • MOTORSPORT
        </span>
        <span className="absolute bottom-2 right-2.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#F5F2EB]/55">
          LIMIT LINE
        </span>
      </div>
    </div>
  );
}
