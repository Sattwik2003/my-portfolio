import type { ProjectItem } from '../data/portfolioData';

interface ProjectStagePreviewProps {
  project: ProjectItem;
  expanded?: boolean;
}

export function ProjectStagePreview({
  project,
  expanded = false,
}: ProjectStagePreviewProps) {
  const heightClass = expanded ? 'h-72 sm:h-96' : 'h-64';

  return (
    <div
      className={`relative w-full ${heightClass} rounded-xl bg-[#111114] border border-[#F4EFE6]/12 overflow-hidden flex flex-col justify-between p-5 select-none`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#F4EFE6]/10 pb-3">
        <div className="flex items-center gap-2">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: project.accentTone }}
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F4EFE6]/70">
            {project.id}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#F4EFE6]/50 tabular-nums">
          {project.year}
        </span>
      </div>

      {/* Bespoke Interactive Wireframe / Telemetry Stage per Project */}
      <div className="my-auto py-4">
        {project.previewVariant === 'ecommerce' && (
          <div className="grid grid-cols-12 gap-3 items-center">
            <div className="col-span-7 space-y-2.5">
              <div className="h-3 w-24 rounded-sm bg-[#E2B97F]/30" />
              <div className="font-serif italic text-2xl text-[#F4EFE6]">
                Atelier Storefront
              </div>
              <div className="flex gap-2 pt-1">
                <span className="px-2.5 py-1 rounded-full bg-[#F4EFE6]/10 font-mono text-[10px] text-[#F4EFE6]/80">
                  CART (02)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#E2B97F] font-mono text-[10px] text-[#09090B] font-medium">
                  CHECKOUT →
                </span>
              </div>
            </div>
            <div className="col-span-5 grid grid-cols-2 gap-2">
              {[1, 2, 3, 4].map((slot) => (
                <div
                  key={slot}
                  className="aspect-square rounded-lg border border-[#F4EFE6]/12 bg-[#09090B]/70 p-2 flex flex-col justify-between"
                >
                  <div className="w-full h-1/2 rounded bg-[#F4EFE6]/[0.06]" />
                  <div className="h-1.5 w-2/3 rounded bg-[#E2B97F]/50" />
                </div>
              ))}
            </div>
          </div>
        )}

        {project.previewVariant === 'portfolio' && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="font-sans text-xl font-bold uppercase tracking-tight text-[#F4EFE6]">
                SP. MONOLITH
              </span>
              <span className="font-mono text-[10px] text-[#E2B97F]">
                GLSL // 60FPS
              </span>
            </div>
            <div className="relative h-24 rounded-lg border border-[#E2B97F]/30 bg-[#09090B] overflow-hidden flex items-center justify-center">
              <div className="absolute inset-x-0 top-1/2 h-px bg-[#E2B97F]/25" />
              <div className="absolute inset-y-0 left-1/3 w-px bg-[#F4EFE6]/10" />
              <div className="absolute inset-y-0 left-2/3 w-px bg-[#F4EFE6]/10" />
              <span className="relative font-serif italic text-lg text-[#E2B97F]">
                Spatial Contour Mesh
              </span>
            </div>
          </div>
        )}

        {project.previewVariant === 'taskapp' && (
          <div className="space-y-2.5">
            {[
              { label: 'Schema Sync & Auth Rules', status: 'DONE', active: false },
              { label: 'Realtime Board Listeners', status: 'LIVE', active: true },
              { label: 'Keyboard Triage Shortcuts', status: 'QUEUE', active: false },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#F4EFE6]/10 bg-[#09090B]/70"
              >
                <span className="font-sans text-xs text-[#F4EFE6]/85">
                  {row.label}
                </span>
                <span
                  className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                    row.active
                      ? 'bg-[#E2B97F] text-[#09090B] font-medium'
                      : 'bg-[#F4EFE6]/10 text-[#F4EFE6]/65'
                  }`}
                >
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        )}

        {project.previewVariant === 'weather' && (
          <div className="grid grid-cols-12 gap-3 items-center">
            <div className="col-span-6">
              <div className="font-mono text-[10px] text-[#F4EFE6]/55">
                KOLKATA · 22.57°N
              </div>
              <div className="font-sans text-4xl font-bold tabular-nums text-[#F4EFE6] mt-1">
                28°<span className="text-[#E2B97F]">C</span>
              </div>
              <div className="font-mono text-[11px] text-[#F4EFE6]/65 mt-1">
                HUMIDITY 64% · WIND 12 KT
              </div>
            </div>
            <div className="col-span-6 h-24 rounded-lg border border-[#F4EFE6]/10 bg-[#09090B]/80 p-3 flex items-end gap-1.5">
              {[38, 52, 68, 84, 72, 60, 48, 65].map((bar, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t-sm transition-all"
                  style={{
                    height: `${bar}%`,
                    backgroundColor:
                      idx === 3 ? '#E2B97F' : 'rgba(244, 239, 230, 0.22)',
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {project.previewVariant === 'blog' && (
          <div className="space-y-2.5 px-1">
            <div className="flex items-center justify-between font-mono text-[10px] text-[#E2B97F]">
              <span>ISSUE NO. 14</span>
              <span>PUBLISHED</span>
            </div>
            <div className="font-serif italic text-2xl leading-tight text-[#F4EFE6]">
              On Structural Clarity in Web Architecture
            </div>
            <div className="space-y-1.5 pt-1">
              <div className="h-1.5 w-full rounded bg-[#F4EFE6]/15" />
              <div className="h-1.5 w-5/6 rounded bg-[#F4EFE6]/12" />
              <div className="h-1.5 w-2/3 rounded bg-[#F4EFE6]/10" />
            </div>
          </div>
        )}

        {project.previewVariant === 'analytics' && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {[
                { k: 'REACH', v: '142.8K' },
                { k: 'ENGAGEMENT', v: '+24.6%' },
                { k: 'RETENTION', v: '68.2%' },
              ].map((stat) => (
                <div
                  key={stat.k}
                  className="p-2.5 rounded-lg border border-[#F4EFE6]/10 bg-[#09090B]/70"
                >
                  <div className="font-mono text-[9px] text-[#F4EFE6]/50">
                    {stat.k}
                  </div>
                  <div className="font-sans text-sm font-semibold tabular-nums text-[#F4EFE6] mt-0.5">
                    {stat.v}
                  </div>
                </div>
              ))}
            </div>
            <div className="h-12 rounded-lg border border-[#F4EFE6]/10 bg-[#09090B]/60 px-3 flex items-center justify-between">
              <span className="font-mono text-[10px] text-[#E2B97F]">
                SERIES VELOCITY
              </span>
              <div className="flex items-end gap-1 h-7">
                {[30, 45, 40, 70, 62, 88, 95].map((v, i) => (
                  <span
                    key={i}
                    className="w-2 rounded-t-sm bg-[#E2B97F]/70"
                    style={{ height: `${v}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Stack Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#F4EFE6]/10 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded bg-[#F4EFE6]/[0.06] font-mono text-[10px] text-[#F4EFE6]/75"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="font-mono text-[10px] text-[#E2B97F]">CASE STUDY →</span>
      </div>
    </div>
  );
}
