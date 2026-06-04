"use client";

import { useState } from "react";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/cn";

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-sm font-medium text-text-muted transition-colors hover:text-accent"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
        aria-label="Toggle navigation menu"
      >
        <span className="relative h-5 w-5">
          <span
            className={cn(
              "absolute left-0 block h-0.5 w-5 bg-current transition-all",
              isOpen ? "top-2.5 rotate-45" : "top-1"
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-2.5 block h-0.5 w-5 bg-current transition-opacity",
              isOpen ? "opacity-0" : "opacity-100"
            )}
          />
          <span
            className={cn(
              "absolute left-0 block h-0.5 w-5 bg-current transition-all",
              isOpen ? "top-2.5 -rotate-45" : "top-4"
            )}
          />
        </span>
        Menu
      </button>

      {isOpen && (
        <nav id="mobile-menu" className="mt-4" aria-label="Mobile navigation">
          <ul className="flex flex-col gap-1">
            {navigation.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-sm font-medium text-text-secondary transition-colors hover:text-accent"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
