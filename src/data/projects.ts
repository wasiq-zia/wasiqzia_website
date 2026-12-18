export type ProjectStatus = "live" | "soon" | "archived";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  status: ProjectStatus;
};

/** Open-source / free tools shelf. Add one entry (+ optional public/projects/<slug>/) per project. */
export const projects: Project[] = [
  {
    slug: "quiz",
    title: "Quiz Host",
    summary:
      "Offline quiz host for a laptop or projector — customize event name, logo, school, questions, and teams from plain text files.",
    href: "/projects/quiz",
    status: "live",
  },
];
