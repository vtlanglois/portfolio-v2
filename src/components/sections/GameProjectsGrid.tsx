import { JoystickIcon } from "@phosphor-icons/react/dist/ssr";
import {
  counterattackProject,
  flockOfCatsProject,
  forestSoundsProject,
  fpsMazeProject,
  juicyMatch3Project,
  towerDefenseProject,
} from "@/data/projects";
import Card from "../ui/Card";
import Container from "../ui/Container";
import CompactProjectCard from "../ui/CompactProjectCard";
import ImageProjectCard from "../ui/ImageProjectCard";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";

export default function GameProjectsGrid() {
  return (
    <Section id="game-projects" sectionNumber={3}>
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
          <ul className="grid grid-rows-1 lg:grid-cols-2 gap-3 list-none p-0">
            <ImageProjectCard project={flockOfCatsProject} />
            <ImageProjectCard project={towerDefenseProject} />
          </ul>
          <ul className="grid gap-1 list-none p-0">
            <CompactProjectCard project={forestSoundsProject} />
            <CompactProjectCard project={counterattackProject} />
            <CompactProjectCard project={juicyMatch3Project} />
            <CompactProjectCard project={fpsMazeProject} />
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
