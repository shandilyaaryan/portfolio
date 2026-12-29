"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Logo } from "@/components/logo";
import { USER } from "@/data/user";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
];

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <header className="fixed inset-x-0 top-0 z-50 header-line border-b border-line bg-bg">
      <div className="wrap flex h-16 items-center gap-1 text-[15px]">
        <a
          href="#top"
          aria-label={USER.displayName}
          className="mr-auto inline-flex min-h-11 items-center gap-2.5 font-semibold tracking-tight max-sm:gap-2"
        >
          <Logo className="size-6 shrink-0" />
          <span className="max-sm:hidden">{USER.displayName}</span>
          <span className="max-[379px]:hidden sm:hidden">Aryan</span>
        </a>
        <nav aria-label="Main" className="flex">
          {LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className="inline-flex min-h-11 items-center px-3 text-soft transition-colors hover:text-ink max-sm:px-2 max-sm:text-[14.5px] max-[359px]:px-1.5 max-[359px]:text-[13.5px]"
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          aria-label="Switch between light and dark"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="-mr-2 grid size-11 shrink-0 place-items-center sm:mr-0 rounded-lg text-soft transition-colors hover:text-ink"
        >
          <SunIcon size={18} className="hidden dark:block" aria-hidden />
          <MoonIcon size={18} className="dark:hidden" aria-hidden />
        </button>
        <a href={`mailto:${USER.email}`} className="btn btn-main ml-2 min-h-10 px-4 max-sm:hidden">
          Email me
        </a>
      </div>
    </header>
  );
}
