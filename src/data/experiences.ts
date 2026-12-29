export type Position = {
  id: string;
  title: string;
  employmentType: string;
  start: string;
  end?: string;
  bullets?: string[];
  skills?: string[];
};

export type Experience = {
  id: string;
  companyName: string;
  companyWebsite?: string;
  companyLogo?: string;
  location?: string;
  isCurrentEmployer?: boolean;
  positions: Position[];
};

export const EXPERIENCES: Experience[] = [
  {
    id: "dataring",
    companyName: "Dataring",
    companyWebsite: "https://getdataring.com",
    companyLogo: "/dataring-icon.png",
    location: "Remote",
    isCurrentEmployer: true,
    positions: [
      {
        id: "dataring-swe",
        title: "Software Engineer",
        employmentType: "Full-time",
        start: "Jul 2026",
        bullets: [
          "Built a CRM, now live, and an ERP from the ground up on Frappe, from the data model to the interface.",
          "Lead development of both, and guide and review another engineer’s work.",
          "Work closely with the people who use them to scope requests and share progress.",
          "The ERP covers estimates, contracts, scheduling, purchasing and invoicing, with e-signing, QuickBooks sync and Playwright end-to-end tests.",
          "240+ pull requests merged since going full-time in July.",
        ],
        skills: ["Frappe", "Python", "Vue", "JavaScript", "Playwright"],
      },
      {
        id: "dataring-swe-intern",
        title: "Software Engineer Intern",
        employmentType: "Internship",
        start: "Jan 2026",
        end: "Jun 2026",
        bullets: [
          "Raised 140+ pull requests across the CRM and ERP codebases in under six months.",
          "Built production features on Frappe for both products: workflows, business logic, integrations and the Vue front end.",
          "Converted to a full-time role at the end of the internship.",
        ],
        skills: ["Frappe", "Python", "Vue", "JavaScript"],
      },
    ],
  },
];
