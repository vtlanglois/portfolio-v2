import ProjectsGrid from "@/components/sections/GitHubProjectsGrid";
import Hero from "@/components/ui/Hero";
import CodepenProjectsGrid from "@/components/sections/CodepenProjectsGrid";
import MiscProjectsGrid from "@/components/sections/MiscProjectsGrid";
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
      <ProjectsGrid />
      <CodepenProjectsGrid />
      <MiscProjectsGrid />
    </>
  );
}
