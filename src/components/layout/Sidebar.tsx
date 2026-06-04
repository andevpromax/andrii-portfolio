"use client";

import { profile } from "@/data/profile";
import { Navigation } from "./Navigation";
import { MobileNav } from "./MobileNav";
import { SocialLinks } from "../ui/SocialLinks";

export function Sidebar() {
  return (
    <aside className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-1/2 lg:max-w-md lg:flex-col lg:justify-between lg:py-24 px-6 pt-16 pb-8 md:px-12 lg:px-16 xl:px-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {profile.name}
        </h1>
        <h2 className="mt-3 text-lg font-medium text-accent">
          {profile.role}
        </h2>
        <p className="mt-4 max-w-xs text-text-secondary leading-relaxed">
          {profile.intro}
        </p>

        <div className="mt-12">
          <Navigation />
        </div>

        <div className="mt-8">
          <MobileNav />
        </div>
      </div>

      <div className="mt-8 lg:mt-0">
        <SocialLinks />
      </div>
    </aside>
  );
}
