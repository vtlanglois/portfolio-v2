import FeaturedProjectsGrid from "@/components/sections/FeaturedProjectsGrid";
import Hero from "@/components/ui/Hero";
import ExperimentProjectsGrid from "@/components/sections/ExperimentProjectsGrid";
import GameProjectsGrid from "@/components/sections/GameProjectsGrid";
import HardwareProjectsGrid from "@/components/sections/HardwareProjectsGrid";
import ToolsProjectsGrid from "@/components/sections/ToolsProjectsGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects made by Vincent Langlois. Includes games, hardware, tools, and CSS demos.",
};

export default function ProjectsPage() {
  return (
    <>
      <Hero
        title="Projects"
        description="Games, hardware, and CSS demos might not seem related, but each one taught me something I used later. Making games got me into accessibility and UI/UX, which translated well to web development. Arduino projects taught me how to approach unfamiliar fields, and small demos let me test out new ideas on their own."
      />
      <FeaturedProjectsGrid />
      <ToolsProjectsGrid />
      <GameProjectsGrid />
      <HardwareProjectsGrid />
      <ExperimentProjectsGrid />
    </>
  );
}
