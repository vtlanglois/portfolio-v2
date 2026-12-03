import { CircuitryIcon } from "@phosphor-icons/react/dist/ssr";
import {
  oledMatrixDisplayDemoProject,
  rgbLEDDemoProject,
} from "@/data/projects";
import { ProjectItem } from "@/types/projectTypes";
import Card from "../ui/Card";
import Container from "../ui/Container";
import ProjectCard from "../ui/ProjectCard";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";

export default function HardwareProjectsGrid() {
  return (
    <Section id="hardware-projects" sectionNumber={2}>
      <SectionDivider variant="wave" />
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">
              Hardware
            </h2>
            <CircuitryIcon size={30} weight="duotone" />
          </Card>
          <ul className="grid grid-rows-1 lg:grid-cols-2 gap-3 list-none p-0">
            <ProjectCard project={oledMatrixDisplayDemoProject} />
            <ProjectCard project={rgbLEDDemoProject} />
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
