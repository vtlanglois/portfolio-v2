import PaletteDemo from "@/components/sections/ThemeDemo";
import Hero from "@/components/ui/Hero";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Themes",
};

export default function ProjectsPage() {
  return (
    <>
      <Hero
        title="Themes"
        description={
          <>
            Every theme on the site, with a note on each one. To read about how
            they were made, see the{" "}
            <Link href="/projects/portfolio" className="underline">
              Portfolio Website
            </Link>{" "}
            page.
          </>
        }
        ridge="sweeping"
      />
      <PaletteDemo />
    </>
  );
}
