"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { RotateCcwIcon } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const LINE = "Doors open at six. Sound check has to finish an hour before that.";

// What has happened in the shared document by each step
const STEP = { typing: 0, select: 1, comment: 2, edit: 3, done: 4 };

function Pointer({ name, color, x, y }: { name: string; color: string; x: string; y: string }) {
  return (
    <motion.div
      className="pointer-events-none absolute z-10"
      initial={false}
      animate={{ left: x, top: y }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden
    >
      <svg width="18" height="20" viewBox="0 0 18 20" fill={color}>
        <path d="M1 1l15.5 7.2-6.7 2.2L6.6 17z" stroke="var(--surface)" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span
        className="ml-3.5 block w-max rounded-md px-2 py-0.5 text-[13px] font-medium"
        style={{ background: color, color: "var(--surface)" }}
      >
        {name}
      </span>
    </motion.div>
  );
}

export function CollabDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.55 });
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  const [typed, setTyped] = useState(0);
  const [step, setStep] = useState(STEP.typing);
  const [you, setYou] = useState<{ x: number; y: number } | null>(null);

  const finished = reduced || step === STEP.done;
  const shownStep = finished ? STEP.done : step;
  const text = finished ? LINE : LINE.slice(0, typed);

  useEffect(() => {
    if (!seen || reduced) return;
    if (typed < LINE.length) {
      const pause = LINE[typed - 1] === "." ? 420 : 34;
      const timer = setTimeout(() => setTyped(typed + 1), pause);
      return () => clearTimeout(timer);
    }
    if (step === STEP.done) return;
    const waits = [500, 900, 1900, 1300];
    const timer = setTimeout(() => setStep(step + 1), waits[step]);
    return () => clearTimeout(timer);
  }, [seen, reduced, typed, step, run]);

  function replay() {
    setTyped(0);
    setStep(STEP.typing);
    setRun(run + 1);
  }

  function follow(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    setYou({ x: event.clientX - box.left, y: event.clientY - box.top });
  }

  const day = shownStep >= STEP.edit ? "Thursday" : "Friday";

  return (
    <div
      ref={ref}
      className="panel relative min-h-[440px] overflow-hidden rounded-b-none border-b-0"
      onPointerMove={follow}
      onPointerLeave={() => setYou(null)}
    >
      <div className="flex min-h-[52px] items-center justify-between border-b border-line px-5">
        <p className="text-[14.5px] font-medium">Opening night plan</p>
        <button
          type="button"
          onClick={replay}
          disabled={!finished || reduced}
          className="-mr-2 inline-flex min-h-11 items-center gap-1.5 px-2 text-[14px] text-soft transition-opacity hover:text-ink disabled:opacity-0"
        >
          <RotateCcwIcon size={14} aria-hidden /> Replay
        </button>
      </div>

      <div className="max-w-[560px] px-6 pt-8 pb-32 text-[18px] leading-[1.7] sm:px-10">
        <p>
          Everything ships to the venue on{" "}
          <span
            className="rounded-[3px] px-0.5 transition-colors duration-300"
            style={{
              background:
                shownStep >= STEP.select && shownStep < STEP.done ? "var(--accent-fill)" : "transparent",
            }}
          >
            {day}
          </span>
          , with the lighting rig first.
        </p>
        <p className="mt-4 min-h-[3.4em]">
          {text}
          {!finished && <span className="ml-px inline-block h-[1.1em] w-0.5 translate-y-[3px] bg-ink" aria-hidden />}
        </p>
        <p
          className="mt-4 rounded-md outline-offset-8 empty:before:text-faint empty:before:content-['Add_your_own_line_here.']"
          contentEditable="plaintext-only"
          suppressContentEditableWarning
          role="textbox"
          aria-label="Add your own line to the document"
          spellCheck={false}
        />
      </div>

      <AnimatePresence>
        {shownStep >= STEP.comment && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-5 bottom-5 w-[250px] rounded-xl border border-line bg-raised p-4 text-[14.5px] leading-snug shadow-lg"
          >
            <p className="font-medium">Dev</p>
            <p className="mt-0.5 text-soft">Can we make it Thursday?</p>
            <p className="mt-2 text-accent" style={{ opacity: finished ? 1 : 0, transition: "opacity 300ms" }}>
              Resolved by Maya
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {!reduced && (
        <>
          <Pointer
            name="Maya"
            color="var(--accent)"
            x={step >= STEP.edit ? "48%" : "30%"}
            y={step >= STEP.edit ? "31%" : "61%"}
          />
          <Pointer
            name="Dev"
            color="var(--soft)"
            x={step === STEP.typing ? "78%" : step === STEP.select ? "56%" : "70%"}
            y={step === STEP.typing ? "30%" : step === STEP.select ? "24%" : "56%"}
          />
        </>
      )}
      {you && (
        <span
          className="pointer-events-none absolute z-10 rounded-md bg-ink px-2 py-0.5 text-[13px] font-medium text-bg"
          style={{ left: you.x + 14, top: you.y + 16 }}
          aria-hidden
        >
          You
        </span>
      )}
    </div>
  );
}
