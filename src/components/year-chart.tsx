"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export type Week = { start: string; count: number };

/** One bar per week. Hover, tap or use the arrow keys to read a week. */
export function YearChart({ weeks, total }: { weeks: Week[]; total: number }) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...weeks.map((week) => week.count), 1);
  const week = active === null ? null : weeks[active];

  function onKey(event: React.KeyboardEvent) {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const from = active ?? weeks.length - 1 - step;
    setActive(Math.max(0, Math.min(from + step, weeks.length - 1)));
  }

  function onPoint(event: React.PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const index = Math.floor(((event.clientX - box.left) / box.width) * weeks.length);
    setActive(Math.max(0, Math.min(index, weeks.length - 1)));
  }

  return (
    <figure>
      <figcaption className="mb-5 min-h-[3em] text-[16px] sm:min-h-0 text-soft tabular-nums" aria-live="polite">
        {week
          ? `${week.count} contributions in the week of ${week.start}`
          : `${total.toLocaleString("en")} GitHub contributions in the last 12 months`}
      </figcaption>
      <div
        tabIndex={0}
        role="group"
        aria-label="GitHub contributions by week. Use the left and right arrow keys to read each week."
        className="chart-grow flex h-28 items-end rounded-sm"
        onKeyDown={onKey}
        onBlur={() => setActive(null)}
        onPointerMove={onPoint}
        onPointerDown={onPoint}
        onPointerLeave={() => setActive(null)}
      >
        {weeks.map((item, index) => (
          <span key={item.start} className="flex h-full min-w-0 flex-1 items-end px-px">
            <span
              className={cn(
                "w-full rounded-t-[2px] transition-colors duration-150",
                active === index ? "bg-ink" : "bg-accent",
                active !== null && active !== index && "opacity-45",
              )}
              style={{ height: `${Math.max(1.5, (item.count / max) * 100)}%` }}
            />
          </span>
        ))}
      </div>
      <div className="mt-3 flex justify-between text-[14px] text-faint" aria-hidden>
        <span>{weeks[0].start}</span>
        <span>Now</span>
      </div>
    </figure>
  );
}
