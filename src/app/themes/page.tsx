import PaletteDemo from "@/components/sections/ThemeDemo";
import Hero from "@/components/ui/Hero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Themes",
};

export default function ProjectsPage() {
  return (
    <>
      <Hero
        title="Themes"
        description="Some of my thoughts on this site's design direction and available themes!"
        ridge="sweeping"
      />
      <PaletteDemo />
    </>
  );
}
