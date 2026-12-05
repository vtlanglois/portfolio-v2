import { ArrowRightIcon, KanbanIcon } from "@phosphor-icons/react/dist/ssr";
import Card from "../ui/Card";
import Container from "../ui/Container";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";
import ImageProjectCard from "../ui/ImageProjectCard";
import CompactProjectCard from "../ui/CompactProjectCard";
import {
  contrastColorDemo,
  flockOfCatsProject,
  ninetyEightCss,
  obsidianMarkdownSpedUpProject,
  pybotProject,
  youtubeKidControllerProject,
} from "@/data/projects";
import Link from "next/link";

export default function Projects() {
  return (
    <Section id="projects">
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
          <Card>
            <p className="text-pretty max-w-prose">
              I&apos;ve worked on a few projects over the years, and each has
              influenced my work in one way or another. Here are some of my
              favorites!
            </p>
          </Card>
          <ul className="grid grid-rows-1 lg:grid-cols-2 gap-3 list-none p-0">
            <ImageProjectCard project={ninetyEightCss} />
            <ImageProjectCard project={flockOfCatsProject} />
          </ul>
          <ul className="grid gap-1 list-none p-0">
            <CompactProjectCard project={pybotProject} />
            <CompactProjectCard project={contrastColorDemo} />
            <CompactProjectCard project={obsidianMarkdownSpedUpProject} />
            <CompactProjectCard project={youtubeKidControllerProject} />
          </ul>
          <Card
            variation="default"
            className="flex flex-row flex-wrap items-center justify-between gap-2"
          >
            <p className="text-pretty">
              There&apos;s plenty more, from games and hardware to CSS
              experiments!
            </p>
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
