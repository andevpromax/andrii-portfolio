"use client";

import { useEffect, useState } from "react";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/cn";

export function Navigation() {
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    navigation.forEach(({ href }) => {
      const id = href.replace("#", "");
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-20% 0px -60% 0px" }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <nav aria-label="Main navigation" className="hidden lg:block">
      <ul className="flex flex-col gap-1">
        {navigation.map(({ label, href }) => {
          const id = href.replace("#", "");
          const isActive = activeSection === id;

          return (
            <li key={href}>
              <a
                href={href}
                className={cn(
                  "group flex items-center gap-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-accent"
                    : "text-text-muted hover:text-text-primary"
                )}
              >
                <span
                  className={cn(
                    "h-px transition-all",
                    isActive
                      ? "w-12 bg-accent"
                      : "w-6 bg-text-muted group-hover:w-10 group-hover:bg-text-primary"
                  )}
                />
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
