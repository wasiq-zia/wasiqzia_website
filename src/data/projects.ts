export type ProjectStatus = "live" | "soon" | "archived";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  href: string;
  status: ProjectStatus;
};

/** Open-source / free tools shelf. Add one entry (+ optional public/projects/<slug>/) per project. */
export const projects: Project[] = [];
