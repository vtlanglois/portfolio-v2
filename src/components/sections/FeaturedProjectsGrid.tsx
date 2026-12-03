import {
  youtubeKidControllerProject,
  atlasM1Project,
  ninetyEightCss,
  portfolioProject,
} from "@/data/projects";

import Container from "../ui/Container";
import Section from "../ui/Section";
import Stack from "../ui/Stack";
import Card from "../ui/Card";
import { ShootingStarIcon } from "@phosphor-icons/react/dist/ssr";
import ImageProjectCard from "../ui/ImageProjectCard";

export default function FeaturedProjectsGrid() {
  return (
    <Section id="featured-projects" sectionNumber={1}>
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">Featured</h2>
            <ShootingStarIcon size={30} weight="duotone" />
          </Card>
          <ul className="grid grid-rows-1 lg:grid-cols-2 gap-3 list-none p-0">
            <ImageProjectCard project={portfolioProject} priority />
            <ImageProjectCard project={ninetyEightCss} priority />
            <ImageProjectCard project={atlasM1Project} />
            <ImageProjectCard project={youtubeKidControllerProject} />
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
