import {
  youtubeKidControllerProject,
  atlasM1Project,
  pybotProject,
} from "@/data/projects";

import { ProjectItem } from "@/types/projectTypes";
import Container from "../ui/Container";
import ProjectCard from "../ui/ProjectCard";
import Section from "../ui/Section";
import Stack from "../ui/Stack";
import Card from "../ui/Card";
import { ShootingStarIcon } from "@phosphor-icons/react/dist/ssr";

export default function FeaturedProjectsGrid() {
  return (
    <Section id="featured-projects" sectionNumber={1}>
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">
              Featured
            </h2>
            <ShootingStarIcon size={30} weight="duotone" />
          </Card>
          <ul className="grid grid-rows-1 lg:grid-cols-3 gap-3 list-none p-0">
            <ProjectCard project={atlasM1Project} />
            <ProjectCard project={youtubeKidControllerProject} />
            <ProjectCard project={pybotProject} />
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
