import FeaturedProjectsGrid from "@/components/sections/FeaturedProjectsGrid";
import Hero from "@/components/ui/Hero";
import ExperimentProjectsGrid from "@/components/sections/ExperimentProjectsGrid";
import GameProjectsGrid from "@/components/sections/GameProjectsGrid";
import HardwareProjectsGrid from "@/components/sections/HardwareProjectsGrid";
import ToolsProjectsGrid from "@/components/sections/ToolsProjectsGrid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
};

export default function ProjectsPage() {
  return (
    <>
      <Hero
        title="Projects"
        description="Projects I've worked on, ranging from web development to Arduino!"
      />
      <FeaturedProjectsGrid />
      <GameProjectsGrid />
      <HardwareProjectsGrid />
      <ToolsProjectsGrid />
      <ExperimentProjectsGrid />
    </>
  );
}
