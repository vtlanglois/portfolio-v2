import { codePenDemos } from "@/data/projects";
import { ProjectItem } from "@/types/projectTypes";
import Container from "../ui/Container";
import ProjectCard from "../ui/ProjectCard";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";
import Card from "../ui/Card";
import { TabsIcon } from "@phosphor-icons/react/dist/ssr";

export default function CodepenProjectsGrid() {
  return (
    <Section id="codepen-projects" sectionNumber={2}>
      <SectionDivider />
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">
              CodePen Projects
            </h2>
            <TabsIcon size={30} weight="duotone" />
          </Card>
          <ul className="grid grid-rows-1 lg:grid-cols-3 gap-3 list-none p-0">
            {codePenDemos.map((demo: ProjectItem) => (
              <ProjectCard
                key={demo.id}
                title={demo.name}
                summary={demo.summary}
                tags={demo.tags}
                link={demo.externalUrl}
                altText={demo.linkAltText}
                date={demo.date}
                className="row-span-3 grid grid-rows-subgrid"
              />
            ))}
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
