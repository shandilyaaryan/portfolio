"use client";

import "./ticket.css";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { CheckIcon } from "lucide-react";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";

type Call = { line: string; status: string; refused?: boolean };
type Row = { key: string; value: string };

type Example = {
  tab: string;
  ticket: string;
  title: string;
  /** Ticked off in order as the request reaches the API, the database and the screen */
  doneWhen: string[];
  result: string;
  /** What each layer shows before and after the button is pressed */
  screen: { title: string; before: string; after: string; action: string; done: string };
  call: { before: Call; after: Call };
  table: { name: string; before: Row[]; after: Row[] };
};

const EXAMPLES: Example[] = [
  {
    tab: "Changes",
    ticket: "GL-12",
    title: "Approve a change order",
    doneWhen: ["A manager can approve it", "The contract total updates", "The new total shows on screen"],
    result: "Approve it, and the total follows.",
    screen: {
      title: "Extra lighting, $1,200",
      before: "Change order 7",
      after: "Contract total is now $25,200",
      action: "Approve",
      done: "Approved",
    },
    call: {
      before: { line: "GET /changes/7", status: "200 OK" },
      after: { line: "POST /changes/7/approve", status: "200 OK" },
    },
    table: {
      name: "contract",
      before: [
        { key: "Original", value: "$24,000" },
        { key: "Changes", value: "$0" },
        { key: "Total", value: "$24,000" },
      ],
      after: [
        { key: "Original", value: "$24,000" },
        { key: "Changes", value: "$1,200" },
        { key: "Total", value: "$25,200" },
      ],
    },
  },
  {
    tab: "Purchasing",
    ticket: "GL-15",
    title: "Block duplicate orders",
    doneWhen: ["A second order is refused", "The first order stays as it was", "The buyer sees why"],
    result: "Nothing gets ordered twice.",
    screen: {
      title: "Stage hire, $3,400",
      before: "Ready to order",
      after: "Noor already sent order 112",
      action: "Send order",
      done: "Refused",
    },
    call: {
      before: { line: "GET /requests/stage", status: "200 OK" },
      after: { line: "POST /orders", status: "409 Conflict", refused: true },
    },
    table: {
      name: "orders, one per request",
      before: [
        { key: "Lighting", value: "111" },
        { key: "Stage hire", value: "112" },
        { key: "Catering", value: "none" },
      ],
      after: [
        { key: "Lighting", value: "111" },
        { key: "Stage hire", value: "112" },
        { key: "Catering", value: "none" },
      ],
    },
  },
  {
    tab: "Invoicing",
    ticket: "GL-19",
    title: "Invoice a finished stage",
    doneWhen: [
      "A finished stage can be invoiced",
      "It’s marked as invoiced",
      "The invoice number shows on screen",
    ],
    result: "Finish a stage, and bill it.",
    screen: {
      title: "Setup, $8,000",
      before: "Finished, not invoiced yet",
      after: "Invoice 31 is ready to send",
      action: "Create invoice",
      done: "Created",
    },
    call: {
      before: { line: "GET /stages/setup", status: "200 OK" },
      after: { line: "POST /invoices", status: "201 Created" },
    },
    table: {
      name: "stages",
      before: [
        { key: "Deposit", value: "paid" },
        { key: "Setup", value: "finished" },
        { key: "Show day", value: "planned" },
      ],
      after: [
        { key: "Deposit", value: "paid" },
        { key: "Setup", value: "invoiced" },
        { key: "Show day", value: "planned" },
      ],
    },
  },
];

const STEP_MS = 380;

/** Pressing the button runs down the layers: 1 the API answers, 2 the data changes, 3 the screen updates. */
function Stack({ example, step, onPress }: { example: Example; step: number; onPress: () => void }) {
  const { screen, call, table } = example;
  const request = step >= 1 ? call.after : call.before;
  const rows = step >= 2 ? table.after : table.before;
  const done = step >= 3;

  return (
    <ol className="ps-stack">
      <li className="paper" data-lit={done}>
        <p className="ps-layer">Screen</p>
        <div className="flex items-center justify-between gap-4" aria-live="polite">
          <div className="min-w-0">
            <p className="text-[18px] font-semibold tracking-tight">{screen.title}</p>
            <p className="text-[15px] text-soft">{done ? screen.after : screen.before}</p>
          </div>
          {done ? (
            <p className={cn("ps-done", request.refused && "text-bad")}>
              {!request.refused && <CheckIcon size={15} strokeWidth={2.5} aria-hidden />}
              {screen.done}
            </p>
          ) : (
            <button type="button" className="btn btn-main" disabled={step > 0} onClick={onPress}>
              {screen.action}
            </button>
          )}
        </div>
      </li>
      <li className="paper" data-lit={step === 1}>
        <p className="ps-layer">API</p>
        <p className="ps-code flex flex-wrap justify-between gap-x-4">
          {request.line}
          <span className={request.refused ? "text-bad" : "text-accent"}>{request.status}</span>
        </p>
      </li>
      <li className="paper" data-lit={step === 2}>
        <p className="ps-layer">
          Database <span>{table.name}</span>
        </p>
        <dl className="ps-code">
          {rows.map((row, index) => (
            <div key={row.key} data-changed={row.value !== table.before[index].value}>
              <dt>{row.key}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </li>
    </ol>
  );
}

function Feature({ example }: { example: Example }) {
  const [step, setStep] = useState(0);
  const done = step >= 3;

  useEffect(() => {
    if (step === 0 || step === 3) return;
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [step]);

  return (
    <div className="ps-screen">
      <div className="ps-half">
        <p className="ps-say">
          <span>The ticket</span>
          {example.title}
        </p>
        <div className="ps-ticket">
          <p className="flex items-center justify-between gap-4 text-[15px] text-soft">
            <span className="font-mono text-[14px]">{example.ticket}</span>
            <span className="ps-status" data-done={done}>
              {done ? "Done" : "In progress"}
            </span>
          </p>
          <p className="mt-4 text-[15px] text-soft">Done when</p>
          <ul>
            {example.doneWhen.map((item, index) => (
              <li key={item} data-met={step > index}>
                <i aria-hidden>
                  <CheckIcon size={13} strokeWidth={3} />
                </i>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="ps-half ps-after">
        <p className="ps-say">
          <span>What I ship</span>
          {example.result}
        </p>
        <Stack example={example} step={step} onPress={() => setStep(1)} />
      </div>
    </div>
  );
}

export function Ticket() {
  const [active, setActive] = useState(0);
  const example = EXAMPLES[active];
  const reduced = useReducedMotion();

  const { scrollY } = useScroll();
  const tilt = useTransform(scrollY, [0, 420], [14, 0]);
  const scale = useTransform(scrollY, [0, 420], [0.96, 1]);

  return (
    <section id="tickets" className="wrap pt-6" aria-labelledby="work-title">
      <div className="hero-window" style={{ perspective: 1500 }}>
        <motion.div
          className="ps-window"
          style={reduced ? { rotateX: 0, scale: 1 } : { rotateX: tilt, scale }}
        >
          <Feature key={example.tab} example={example} />
        </motion.div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <div>
          <h2 id="work-title" className="heading">
            From ticket to working feature
          </h2>
          <p className="mt-1 text-[16px] text-soft">Three sample tickets, made up for this page.</p>
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Choose an example">
          {EXAMPLES.map((item, index) => (
            <button
              key={item.tab}
              type="button"
              className="ps-tab"
              aria-pressed={active === index}
              onClick={() => setActive(index)}
            >
              {item.tab}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
