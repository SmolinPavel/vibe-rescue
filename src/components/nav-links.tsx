"use client";

import { useEffect, useState } from "react";
import { navigation } from "@/content/site";

const sectionId = (href: string) => href.split("#")[1];

/** The menu on large screens. It underlines the section being read. */
export function NavLinks() {
  const [currentId, setCurrentId] = useState<string | null>(null);

  useEffect(() => {
    // A line 40% down the screen: the section that crosses it is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setCurrentId((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? null : current;
          });
        }
      },
      { rootMargin: "-40% 0px -60% 0px" },
    );
    for (const { href } of navigation) {
      const section = document.getElementById(sectionId(href));
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <ul className="flex gap-5 text-small lg:gap-7">
      {navigation.map(({ label, href }) => (
        <li key={href}>
          <a
            href={href}
            aria-current={sectionId(href) === currentId ? "location" : undefined}
            className="inline-flex min-h-11 items-center whitespace-nowrap text-muted underline decoration-transparent decoration-2 underline-offset-[0.35em] transition-colors hover:text-ink aria-[current]:text-ink aria-[current]:decoration-butter"
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
