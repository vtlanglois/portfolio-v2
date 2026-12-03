import { JoystickIcon } from "@phosphor-icons/react/dist/ssr";
import {
  flockOfCatsProject,
  fpsMazeProject,
  towerDefenseProject,
} from "@/data/projects";
import Card from "../ui/Card";
import Container from "../ui/Container";
import ProjectCard from "../ui/ProjectCard";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";

export default function GameProjectsGrid() {
  return (
    <Section id="game-projects" sectionNumber={2}>
      <SectionDivider />
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">Games</h2>
            <JoystickIcon size={30} weight="duotone" />
          </Card>
          <ul className="grid grid-rows-1 lg:grid-cols-3 gap-3 list-none p-0">
            <ProjectCard project={flockOfCatsProject} />
            <ProjectCard project={towerDefenseProject} />
            <ProjectCard project={fpsMazeProject} />
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
