"use client";

import { useEffect, useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { USER } from "@/data/user";
import { Logo } from "./logo";
import { GitHubIcon, LinkedInIcon, XIcon } from "./brand-icons";

const LINKS = [
  { label: "GitHub", href: USER.github, icon: GitHubIcon },
  { label: "LinkedIn", href: USER.linkedin, icon: LinkedInIcon },
  { label: "X", href: USER.twitter, icon: XIcon },
];

function useDelhiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    function update() {
      const now = new Date().toLocaleTimeString("en-US", {
        timeZone: USER.timeZone,
        hour: "numeric",
        minute: "2-digit",
      });
      setTime(now);
    }
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

export function Contact() {
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const time = useDelhiTime();

  async function copy() {
    try {
      await navigator.clipboard.writeText(USER.email);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
    setTimeout(() => setCopied("idle"), 2200);
  }

  return (
    <footer id="contact" className="wrap pt-32 pb-8 md:pt-48">
      <div className="paper ice relative isolate overflow-clip px-6 pt-10 pb-8 sm:px-11 sm:pt-16 sm:pb-11">
        <Logo className="absolute -right-[4%] -bottom-[24%] -z-10 w-[min(470px,60%)] max-sm:-right-[12%] max-sm:-bottom-[8%] max-sm:w-[45%] text-white/30 [&_.text-accent]:text-white/55" />
        <h2 className="display">
          <span className="block">Hiring?</span> <span className="block">Tell me about your team.</span>
        </h2>
        <p className="mt-6 max-w-[44ch] text-[18px] leading-normal text-soft md:text-[19px]">
          What are you building, and who would I be working with? I’d like to hear about it.
        </p>
        <a
          href={`mailto:${USER.email}`}
          className="textlink mt-12 inline-block max-w-full text-[clamp(1.1rem,2.6vw,2rem)] max-[359px]:text-[15.5px] font-medium tracking-[-0.03em] break-words md:mt-24"
        >
          {USER.email}
        </a>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button type="button" className="btn btn-main" onClick={copy}>
            {copied === "done" ? <CheckIcon size={16} aria-hidden /> : <CopyIcon size={16} aria-hidden />}
            <span aria-live="polite">
              {copied === "done"
                ? "Copied"
                : copied === "failed"
                  ? "Couldn’t copy, select it instead"
                  : "Copy email"}
            </span>
          </button>
          <p className="min-h-[1.5em] text-soft tabular-nums">{time && `It’s ${time} here in Delhi.`}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-1 text-[15px] text-soft">
        <p className="mr-auto max-sm:w-full">
          © {new Date().getFullYear()} {USER.displayName}
        </p>
        {LINKS.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-ink"
          >
            <Icon className="size-4" /> {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
