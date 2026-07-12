import type { DayCell } from "@/lib/streak";

/* Figma brand greens */
const LEVEL_COLORS = ["#ebedf0", "#f0ffe4", "#c8f0a0", "#87e03e", "#389a1a"];
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];

export function ContributionGraph({
  weeks,
  monthLabels,
}: {
  weeks: DayCell[][];
  monthLabels: { col: number; label: string }[];
}) {
  return (
    <div className="w-full overflow-x-auto">
      <div className="inline-block min-w-full">
        <div className="mb-1 flex pl-9 text-[11px] text-text-muted">
          <div className="relative flex-1" style={{ height: 14 }}>
            {monthLabels.map((m) => (
              <span
                key={`${m.col}-${m.label}`}
                className="absolute"
                style={{ left: `calc(${m.col} * (100% / ${weeks.length}))` }}
              >
                {m.label}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-[3px]">
          <div className="mr-1 flex w-8 shrink-0 flex-col gap-[3px] text-[11px] text-text-muted">
            {DAY_LABELS.map((d, i) => (
              <span key={i} className="flex h-[11px] items-center leading-none">
                {d}
              </span>
            ))}
          </div>

          <div className="flex flex-1 gap-[3px]">
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-1 flex-col gap-[3px]">
                {week.map((day) => (
                  <div
                    key={day.date}
                    className="cell"
                    style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                    title={`${day.layers} layers on ${day.date}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-2 flex items-center justify-end gap-1 pr-1 text-[11px] text-text-muted">
          <span className="mr-1">Less</span>
          {LEVEL_COLORS.slice(1).map((c) => (
            <span
              key={c}
              className="h-[10px] w-[10px] rounded-[2px]"
              style={{ backgroundColor: c }}
            />
          ))}
          <span className="ml-1">More</span>
        </div>
      </div>
    </div>
  );
}
