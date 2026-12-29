"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// Same numbers as the login route in the repo: 5 requests every 60 seconds
const LIMIT = 5;
const WINDOW = 60;

export function RateLimitDemo() {
  const [count, setCount] = useState(0);
  const [left, setLeft] = useState(WINDOW);
  const open = count > 0;
  const blocked = count > LIMIT;

  useEffect(() => {
    if (!open) return;
    const timer = setInterval(() => setLeft((seconds) => seconds - 1), 1000);
    return () => clearInterval(timer);
  }, [open]);

  if (open && left <= 0) {
    setCount(0);
    setLeft(WINDOW);
  }

  function reset() {
    setCount(0);
    setLeft(WINDOW);
  }

  let message = "Press the button a few times, fast.";
  if (open) message = `Request ${count} of ${LIMIT} allowed`;
  if (blocked) message = "429 Too many requests";

  return (
    <div className="flex grow flex-col justify-between border-t border-line pt-7 lg:max-h-[440px]">
      <div>
        <div className="flex gap-2 sm:gap-3" aria-hidden>
          {Array.from({ length: LIMIT }, (_, index) => (
            <span
              key={index}
              className="relative h-28 flex-1 overflow-hidden rounded-xl border border-faint/45 bg-bg sm:h-44"
            >
              <span
                className={cn(
                  "absolute inset-0 origin-bottom transition-[transform,background-color] duration-500 ease-out",
                  blocked ? "bg-bad" : "bg-accent",
                )}
                style={{ transform: `scaleY(${index < count ? 1 : 0})` }}
              />
            </span>
          ))}
        </div>
        <p
          key={blocked ? count : "calm"}
          className={cn("mt-6 text-[24px] font-medium tracking-tight", blocked && "rl-knock text-bad")}
          aria-live="polite"
        >
          {message}
        </p>
        <p className="mt-1 text-[15px] text-soft tabular-nums">
          {open ? `The count expires in ${left} seconds.` : `${LIMIT} login attempts every ${WINDOW} seconds.`}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" className="btn btn-main" onClick={() => setCount(count + 1)}>
          Send a login request
        </button>
        <button type="button" className="btn" disabled={!open} onClick={reset}>
          Skip the wait
        </button>
      </div>
    </div>
  );
}
