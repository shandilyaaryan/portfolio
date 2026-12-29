import { USER } from "@/data/user";

export function Hero() {
  return (
    <div id="top" className="wrap pt-28 pb-3 md:pt-34">
      <h1 className="display hero-line max-w-[14.6em]">
        I’m {USER.firstName}, a <span className="whitespace-nowrap">full-stack</span> engineer.
      </h1>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-12 gap-y-5 md:mt-7">
        <p className="max-w-[50ch] text-[18px] leading-normal text-soft md:text-[19px]">
          At Dataring I built a CRM and an ERP from the ground up. I joined as an intern in January 2026 and
          went full-time in July.
        </p>
        <a href={`mailto:${USER.email}`} className="btn btn-main sm:hidden">
          Email me
        </a>
      </div>
    </div>
  );
}
