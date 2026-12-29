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
    tab: "Arrivals",
    ticket: "GL-12",
    title: "Let staff check guests in",
    doneWhen: ["Staff can check in a guest", "The arrival is saved", "The guest page updates"],
    result: "One tap, and it’s saved.",
    screen: { title: "Elena Brandt", before: "Table 1", after: "Table 1", action: "Check in", done: "Here" },
    call: {
      before: { line: "POST /guests/noor/arrive", status: "200 OK" },
      after: { line: "POST /guests/elena/arrive", status: "200 OK" },
    },
    table: {
      name: "guests",
      before: [
        { key: "Noor", value: "here" },
        { key: "Elena", value: "waiting" },
        { key: "Tomás", value: "waiting" },
      ],
      after: [
        { key: "Noor", value: "here" },
        { key: "Elena", value: "here" },
        { key: "Tomás", value: "waiting" },
      ],
    },
  },
  {
    tab: "Tables",
    ticket: "GL-15",
    title: "Stop double bookings",
    doneWhen: [
      "A second booking is refused",
      "The first booking stays as it was",
      "The person booking sees why",
    ],
    result: "The second booking is refused.",
    screen: {
      title: "Table 4 for Jonas",
      before: "Tonight, 8:00",
      after: "Noor has it. Table 5 is free.",
      action: "Book",
      done: "Taken",
    },
    call: {
      before: { line: "POST /tables/4/book", status: "201 Created" },
      after: { line: "POST /tables/4/book", status: "409 Conflict", refused: true },
    },
    table: {
      name: "bookings, one per table",
      before: [
        { key: "Table 3", value: "Grace" },
        { key: "Table 4", value: "Noor" },
        { key: "Table 5", value: "free" },
      ],
      after: [
        { key: "Table 3", value: "Grace" },
        { key: "Table 4", value: "Noor" },
        { key: "Table 5", value: "free" },
      ],
    },
  },
  {
    tab: "Kitchen",
    ticket: "GL-19",
    title: "Show a live guest count",
    doneWhen: [
      "A new guest can be added",
      "The count comes from the guest list",
      "The total updates on its own",
    ],
    result: "The total keeps itself right.",
    screen: {
      title: "16 guests tonight",
      before: "Mei just called, table for 2",
      after: "Mei is on the list",
      action: "Add Mei",
      done: "Added",
    },
    call: {
      before: { line: "GET /tonight", status: "200 OK" },
      after: { line: "POST /guests", status: "201 Created" },
    },
    table: {
      name: "guests by time",
      before: [
        { key: "7:00", value: "6" },
        { key: "7:30", value: "5" },
        { key: "8:00", value: "5" },
      ],
      after: [
        { key: "7:00", value: "6" },
        { key: "7:30", value: "5" },
        { key: "8:00", value: "7" },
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
            <p className="text-[18px] font-semibold tracking-tight">
              {done && example.tab === "Kitchen" ? "18 guests tonight" : screen.title}
            </p>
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
    <section id="work" className="wrap pt-6" aria-labelledby="work-title">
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
