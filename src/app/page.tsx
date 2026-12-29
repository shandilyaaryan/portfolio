import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Ticket } from "@/components/ticket";
import { Projects } from "@/components/projects";

export default function Home() {
  return (
    <>
      <main className="overflow-x-clip">
        <Hero />
        <Ticket />
        <Projects />
        <Experience />
      </main>
      <Contact />
    </>
  );
}
