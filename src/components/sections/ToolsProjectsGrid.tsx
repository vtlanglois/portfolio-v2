import {
  pybotProject,
  runGZDoomProject,
  obsidianMarkdownSpedUpProject,
} from "@/data/projects";
import Container from "../ui/Container";
import ProjectCard from "../ui/ProjectCard";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";
import Card from "../ui/Card";
import { PencilRulerIcon } from "@phosphor-icons/react/dist/ssr";

export default function ToolsProjectsGrid() {
  return (
    <Section id="tool-projects" sectionNumber={4}>
      <SectionDivider variant="rolling" />
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">Tools</h2>
            <PencilRulerIcon size={30} weight="duotone" />
          </Card>
          <ul className="grid grid-rows-1 lg:grid-cols-3 gap-3 list-none p-0">
            <ProjectCard project={pybotProject} />
            <ProjectCard project={runGZDoomProject} />
            <ProjectCard project={obsidianMarkdownSpedUpProject} />
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
