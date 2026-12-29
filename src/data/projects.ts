export type Project = {
  id: string;
  title: string;
  link: string;
  /** Deployed app, if there is one */
  live?: string;
  description: string;
  points: string[];
  skills: string[];
};

export const PROJECTS: Record<"collabwrite" | "payments" | "camp", Project> = {
  collabwrite: {
    id: "collabwrite",
    title: "Collabwrite",
    link: "https://github.com/shandilyaaryan/collabwrite",
    live: "https://collab-write-rho.vercel.app",
    description:
      "A document editor several people can write in at once, with live cursors and comments anchored to the text.",
    points: ["Documents stored and searched in Convex", "Presence and shared editing through Liveblocks"],
    skills: ["Next.js", "TypeScript", "Convex", "Liveblocks", "Tiptap", "Clerk"],
  },
  payments: {
    id: "payment-aggregator",
    title: "Payment Aggregator",
    link: "https://github.com/shandilyaaryan/payment-aggregator",
    description:
      "One payments API in front of a gateway, so merchants never deal with it directly. A payment only counts once the gateway’s signature checks out.",
    points: ["Gateways sit behind one provider interface", "GlobalPay is the one implemented so far"],
    skills: ["Bun", "TypeScript", "Express", "MongoDB"],
  },
  camp: {
    id: "project-camp",
    title: "Project Camp",
    link: "https://github.com/shandilyaaryan/project-camp",
    description:
      "A REST API for team projects, tasks and subtasks. Its auth routes are rate limited through Redis, and you can hit that limit here.",
    points: ["JWT sign-in with email verification", "Request validation with Zod, API tests with Supertest"],
    skills: ["Bun", "TypeScript", "Express", "MongoDB", "Redis", "Docker"],
  },
};
