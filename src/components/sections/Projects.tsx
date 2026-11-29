import { ArrowRightIcon, KanbanIcon } from "@phosphor-icons/react/dist/ssr";
import Card from "../ui/Card";
import Container from "../ui/Container";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";
import ProjectCard from "../ui/ProjectCard";
import {
  obsidianMarkdownSpedUpProject,
  cssSubgridDemo,
  pybotProject,
  contrastColorDemo,
} from "@/data/projects";
import Link from "next/link";

export default function Projects() {
  return (
    <Section id="projects" sectionNumber={4}>
      <SectionDivider />
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">Projects</h2>
            <KanbanIcon size={30} weight="duotone" />
          </Card>
          <ul className="grid grid-rows-2 lg:grid-cols-2 gap-3 list-none p-0">
            <ProjectCard
              title={pybotProject.name}
              summary={pybotProject.summary}
              tags={pybotProject.tags}
              link={pybotProject.externalUrl}
              altText={pybotProject.linkAltText}
              date={pybotProject.date}
              className="row-span-3 grid grid-rows-subgrid"
            />
            <ProjectCard
              title={cssSubgridDemo.name}
              summary={cssSubgridDemo.summary}
              tags={cssSubgridDemo.tags}
              link={cssSubgridDemo.externalUrl}
              altText={cssSubgridDemo.linkAltText}
              date={cssSubgridDemo.date}
              className="row-span-3 grid grid-rows-subgrid"
            />
            <ProjectCard
              title={contrastColorDemo.name}
              summary={contrastColorDemo.summary}
              tags={contrastColorDemo.tags}
              link={contrastColorDemo.externalUrl}
              altText={contrastColorDemo.linkAltText}
              date={contrastColorDemo.date}
              className="row-span-3 grid grid-rows-subgrid"
            />
            <ProjectCard
              title={obsidianMarkdownSpedUpProject.name}
              summary={obsidianMarkdownSpedUpProject.summary}
              tags={obsidianMarkdownSpedUpProject.tags}
              link={obsidianMarkdownSpedUpProject.externalUrl}
              altText={obsidianMarkdownSpedUpProject.linkAltText}
              date={obsidianMarkdownSpedUpProject.date}
              className="row-span-3 grid grid-rows-subgrid"
            />
          </ul>
          <Card
            size="small"
            variation="interface"
            className="flex items-center justify-end"
          >
            <Link
              href="/projects"
              className="themed-ui-control inline-flex items-center gap-2 rounded-full p-2 font-bold opacity-80 transition duration-300 motion-reduce:transition-none motion-reduce:transform-none"
            >
              View all projects <ArrowRightIcon size={24} weight="bold" />
            </Link>
          </Card>
        </Stack>
      </Container>
    </Section>
  );
}
