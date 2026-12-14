"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RiExternalLinkLine, RiMenuLine } from "react-icons/ri";
import { useTheme } from "../hooks/useTheme";
import { navSections, sections } from "../lib/sections";

const linkClasses =
  "relative mx-2 inline-flex items-center gap-1 hover:text-base-content transition-colors";

const Navbar = () => {
  const [activeSection, setActiveSection] = useState<string>(
    navSections[0].id
  );
  const [theme, setTheme] = useTheme();
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      // Pick whichever section crosses the middle of the viewport, so
      // sections taller than the viewport can still become active.
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    // Observe every section, not just nav ones, so the highlight clears
    // instead of sticking to the previous section while reading "skills".
    for (const { id } of sections) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => menuRef.current?.removeAttribute("open");

  return (
    <nav
      aria-label="Main"
      className="navbar shadow-sm justify-between w-full sticky top-0 z-50 text-sm bg-base-100 font-medium border-b border-base-content/20"
    >
      <Link href="/" className="text-base-content mx-2 text-lg font-medium">
        Jason Li
      </Link>

      <div className="flex items-center text-base-content/60">
        <div className="hidden sm:flex items-center">
          {navSections.map(({ id, label }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={activeSection === id ? "location" : undefined}
              className={`${linkClasses} ${
                activeSection === id
                  ? "text-base-content"
                  : "text-base-content/60"
              }`}
            >
              {label}
            </Link>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClasses}
          >
            Resume
            <RiExternalLinkLine size={14} aria-hidden />
          </a>
        </div>

        <label className="toggle mx-2 text-base-content">
          <input
            type="checkbox"
            className="theme-controller"
            aria-label="Toggle color theme"
            checked={theme === "dark"}
            onChange={(e) => setTheme(e.target.checked ? "dark" : "lofi")}
          />

          <svg
            aria-hidden
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="12" cy="12" r="4"></circle>
              <path d="M12 2v2"></path>
              <path d="M12 20v2"></path>
              <path d="m4.93 4.93 1.41 1.41"></path>
              <path d="m17.66 17.66 1.41 1.41"></path>
              <path d="M2 12h2"></path>
              <path d="M20 12h2"></path>
              <path d="m6.34 17.66-1.41 1.41"></path>
              <path d="m19.07 4.93-1.41 1.41"></path>
            </g>
          </svg>

          <svg
            aria-hidden
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2"
              fill="none"
              stroke="currentColor"
            >
              <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
            </g>
          </svg>
        </label>

        <details ref={menuRef} className="dropdown dropdown-end sm:hidden">
          <summary
            className="btn btn-ghost btn-sm"
            aria-label="Open navigation menu"
          >
            <RiMenuLine size={20} aria-hidden />
          </summary>
          <ul className="menu dropdown-content mt-2 w-44 rounded-box bg-base-100 p-2 shadow">
            {navSections.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  onClick={closeMenu}
                  aria-current={activeSection === id ? "location" : undefined}
                  className={
                    activeSection === id ? "text-base-content" : undefined
                  }
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
              >
                Resume <RiExternalLinkLine size={14} aria-hidden />
              </a>
            </li>
          </ul>
        </details>
      </div>
    </nav>
  );
};

export default Navbar;
