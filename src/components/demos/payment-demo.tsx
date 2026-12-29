"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Step = { from: number; to: number; label: string; bad?: boolean };

const LANES = ["Shop", "Aggregator", "GlobalPay"];

const GOOD: Step[] = [
  { from: 0, to: 1, label: "Create payment" },
  { from: 1, to: 2, label: "Place signed order" },
  { from: 2, to: 1, label: "Webhook: paid" },
  { from: 1, to: 1, label: "Signature matches" },
  { from: 1, to: 2, label: "0000 Success" },
];

const FORGED: Step[] = [
  { from: 0, to: 1, label: "Create payment" },
  { from: 1, to: 2, label: "Place signed order" },
  { from: 2, to: 1, label: "Forged webhook: paid", bad: true },
  { from: 1, to: 1, label: "Signature doesn’t match", bad: true },
  { from: 1, to: 2, label: "9999 Invalid Signature", bad: true },
];

const STEP_MS = 850;

function Row({ step, shown }: { step: Step; shown: boolean }) {
  const left = Math.min(step.from, step.to);
  const check = step.from === step.to;
  const back = step.to < step.from;
  const tone = step.bad ? "text-bad" : "text-accent";

  return (
    <li className="relative h-[68px]" style={{ opacity: shown ? 1 : 0 }} aria-hidden={!shown}>
      {check ? (
        <span
          className={cn(
            "absolute top-1/2 left-1/2 w-max -translate-1/2 rounded-lg border border-current bg-raised px-3 py-1.5 text-[14px] font-medium transition-transform duration-500 ease-out",
            tone,
            shown ? "scale-100" : "scale-75",
          )}
        >
          {step.label}
        </span>
      ) : (
        <span
          className={cn("absolute top-0 h-full w-1/3", tone)}
          style={{ left: `${(left + 0.5) * (100 / 3)}%` }}
        >
          <span className="absolute inset-x-0 bottom-6 px-1 text-center text-[14px] leading-tight text-balance text-ink max-sm:text-[13px]">
            {step.label}
          </span>
          <span
            className="absolute inset-x-1.5 bottom-3 h-0.5 bg-current transition-transform duration-700 ease-out"
            style={{ transformOrigin: back ? "right" : "left", transform: `scaleX(${shown ? 1 : 0})` }}
          />
          <span
            className="absolute bottom-[7px] size-3 rounded-full bg-current transition-[left] duration-700 ease-out"
            style={{ left: shown === back ? "4px" : "calc(100% - 16px)" }}
          />
        </span>
      )}
    </li>
  );
}

export function PaymentDemo() {
  const [forged, setForged] = useState(false);
  const [shown, setShown] = useState(GOOD.length);
  const steps = forged ? FORGED : GOOD;
  const running = shown < steps.length;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setShown(shown + 1), shown === 0 ? 120 : STEP_MS);
    return () => clearTimeout(timer);
  }, [running, shown]);

  function send(withForgery: boolean) {
    setForged(withForgery);
    setShown(0);
  }

  let status = "PENDING";
  if (!forged && shown >= 4) status = "SUCCESS";

  return (
    <div className="border-t border-line pt-7">
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="btn btn-main" disabled={running} onClick={() => send(false)}>
          Send a payment
        </button>
        <button type="button" className="btn" disabled={running} onClick={() => send(true)}>
          Forge the webhook
        </button>
        <p className="text-[15px] text-soft sm:ml-auto" aria-live="polite">
          Transaction{" "}
          <span className={cn("font-mono text-[14px] font-medium", status === "SUCCESS" ? "text-accent" : "text-ink")}>
            {status}
          </span>
        </p>
      </div>

      <div className="relative mx-auto mt-8 max-w-[860px]">
        <div className="grid grid-cols-3 text-center text-[15px] font-medium">
          {LANES.map((lane) => (
            <p key={lane}>{lane}</p>
          ))}
        </div>
        <div className="absolute inset-x-0 top-9 bottom-0 grid grid-cols-3" aria-hidden>
          {LANES.map((lane) => (
            <i key={lane} className="mx-auto w-px bg-line" />
          ))}
        </div>
        <ol className="relative mt-5">
          {steps.map((step, index) => (
            <Row key={`${forged}-${index}`} step={step} shown={index < shown} />
          ))}
        </ol>
      </div>
    </div>
  );
}
