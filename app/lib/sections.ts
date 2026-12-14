export type SectionId = "about" | "skills" | "work" | "projects";

export interface Section {
  id: SectionId;
  label: string;
  inNav: boolean;
}

/**
 * Single source of truth for page sections. `app/page.tsx` renders one
 * `<section>` per entry and `Navbar.tsx` derives its links and the
 * IntersectionObserver targets from the same list.
 */
export const sections: readonly Section[] = [
  { id: "about", label: "About Me", inNav: true },
  { id: "skills", label: "Technical Skills", inNav: false },
  { id: "work", label: "Work History", inNav: true },
  { id: "projects", label: "Projects", inNav: true },
];

export const navSections = sections.filter((section) => section.inNav);
