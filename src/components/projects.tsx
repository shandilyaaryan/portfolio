import { ArrowUpRightIcon } from "lucide-react";
import { PROJECTS, type Project } from "@/data/projects";
import { CollabDemo } from "./demos/collab-demo";
import { PaymentDemo } from "./demos/payment-demo";
import { RateLimitDemo } from "./demos/rate-limit-demo";

function Story({ project }: { project: Project }) {
  return (
    <div>
      <h3 className="heading">{project.title}</h3>
      <p className="mt-3 max-w-[50ch] text-[17.5px] leading-relaxed text-soft">{project.description}</p>
      <ul className="mt-5 space-y-1 text-[16px]">
        {project.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="mt-4 text-[14.5px] text-faint">{project.skills.join(", ")}</p>
      <div className="mt-2 flex flex-wrap gap-x-6">
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener"
            className="textlink inline-flex min-h-11 items-center gap-1 font-medium"
          >
            Open the app, with sign-in
            <ArrowUpRightIcon size={16} aria-hidden />
          </a>
        )}
        <a
          href={project.link}
          target="_blank"
          rel="noopener"
          aria-label={`Read the ${project.title} code on GitHub`}
          className="textlink inline-flex min-h-11 items-center gap-1 font-medium"
        >
          Read the code
          <ArrowUpRightIcon size={16} aria-hidden />
        </a>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="wrap pt-28 md:pt-40">
      <h2 className="title max-w-[15ch]">Three projects you can try right here</h2>

      <div className="mt-12 grid gap-4 md:mt-16 md:gap-5 lg:grid-cols-12">
        <article className="paper ice settle grid gap-10 overflow-clip p-6 pb-0 sm:p-11 sm:pb-0 lg:col-span-12 lg:grid-cols-[4fr_7fr] lg:gap-14">
          <div className="lg:pt-6 lg:pb-14">
            <Story project={PROJECTS.collabwrite} />
          </div>
          <CollabDemo />
        </article>

        <article className="tile settle flex flex-col justify-between gap-10 p-6 sm:p-9 lg:col-span-7">
          <Story project={PROJECTS.payments} />
          <PaymentDemo />
        </article>

        <article className="tile settle flex flex-col justify-between gap-10 p-6 sm:p-9 lg:col-span-5">
          <Story project={PROJECTS.camp} />
          <RateLimitDemo />
        </article>
      </div>
    </section>
  );
}
