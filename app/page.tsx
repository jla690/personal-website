import type { ComponentType } from "react";
import Footer from "./components/Footer";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Navbar from "./components/Navbar";
import Work from "./components/Work";
import Description from "./components/Description";
import { sections, type SectionId } from "./lib/sections";

const sectionContent: Record<
  SectionId,
  { className: string; Component: ComponentType }
> = {
  about: { className: "bg-base-100 px-6", Component: Description },
  skills: { className: "bg-base-200 px-6 py-20", Component: Skills },
  work: { className: "bg-base-100 px-6 py-24", Component: Work },
  projects: { className: "bg-base-200 px-6 py-20", Component: Projects },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {sections.map(({ id, label }) => {
          const { className, Component } = sectionContent[id];
          return (
            <section
              key={id}
              id={id}
              aria-label={label}
              className={className}
            >
              <Component />
            </section>
          );
        })}
      </main>
      <Footer />
    </>
  );
}
