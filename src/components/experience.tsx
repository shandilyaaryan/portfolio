import Image from "next/image";
import { EXPERIENCES } from "@/data/experiences";
import { TECH_STACK } from "@/data/tech-stack";
import { USER } from "@/data/user";
import { YearChart, type Week } from "./year-chart";

type Day = { date: string; count: number };

async function getDays(): Promise<Day[]> {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER.username}?y=last`, {
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(6000),
      });
      const data = res.ok ? await res.json() : null;
      if (data?.contributions?.length) return data.contributions;
    } catch {
      // Timed out or offline, so try again
    }
  }
  // On the live site, failing a refresh makes Next.js keep serving the last good page
  if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("GitHub contributions are unavailable");
  }
  // During a build, the page still works without the chart
  return [];
}

function toWeeks(days: Day[]): Week[] {
  const weeks: Week[] = [];
  for (let i = 0; i < days.length; i += 7) {
    const chunk = days.slice(i, i + 7);
    const start = new Date(`${chunk[0].date}T00:00:00Z`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
    weeks.push({ start, count: chunk.reduce((sum, day) => sum + day.count, 0) });
  }
  return weeks;
}

export async function Experience() {
  const days = await getDays();
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const [job] = EXPERIENCES;

  return (
    <section id="experience" className="wrap pt-32 md:pt-48">
      <h2 className="title max-w-[19ch]">From intern to <span className="whitespace-nowrap">full-time</span> at Dataring</h2>

      <div className="mt-14 grid gap-x-20 gap-y-14 md:mt-20 md:grid-cols-[5fr_7fr]">
        <div className="md:sticky md:top-28 md:self-start">
          {job.companyLogo && (
            <Image src={job.companyLogo} alt="" width={44} height={44} className="mb-4 rounded-lg" />
          )}
          <p className="max-w-[30ch] text-[21px] leading-snug text-soft">
            <a href={job.companyWebsite} target="_blank" rel="noopener" className="textlink font-medium text-ink">
              {job.companyName}
            </a>{" "}
            is where I work, fully remote, on CRM and ERP products.
          </p>
          {days.length > 0 && (
            <div className="mt-12">
              <YearChart weeks={toWeeks(days)} total={total} />
            </div>
          )}
        </div>
        <div className="space-y-14">
          {job.positions.map((position) => (
            <article key={position.id}>
              <h3 className="heading">{position.title}</h3>
              <p className="mt-1 text-[16px] text-faint">
                {position.employmentType}, {position.start} to {position.end ?? "now"}
              </p>
              <ul className="mt-4 divide-y divide-line">
                {position.bullets?.map((bullet) => (
                  <li key={bullet} className="max-w-[66ch] py-4 text-pretty text-[18px] leading-normal">
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-x-20 gap-y-6 md:mt-32 md:grid-cols-[5fr_7fr]">
        <h2 className="heading">What I work with</h2>
        <dl className="divide-y divide-line">
          {TECH_STACK.map(({ group, items }) => (
            <div key={group} className="grid gap-x-6 py-4 text-[18px] sm:grid-cols-[130px_1fr]">
              <dt className="text-faint">{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
          <div className="grid gap-x-6 py-4 text-[18px] sm:grid-cols-[130px_1fr]">
            <dt className="text-faint">Education</dt>
            <dd>Bachelor of Computer Applications (BCA)</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
