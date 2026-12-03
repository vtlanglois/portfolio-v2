import { experimentProjects } from "@/data/projects";
import { ProjectItem } from "@/types/projectTypes";
import CompactProjectCard from "../ui/CompactProjectCard";
import Container from "../ui/Container";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";
import Card from "../ui/Card";
import { FlaskIcon } from "@phosphor-icons/react/dist/ssr";

export default function ExperimentProjectsGrid() {
  return (
    <Section id="experiments" sectionNumber={5}>
      <SectionDivider />
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">
              Experiments and Demos
            </h2>
            <FlaskIcon size={30} weight="duotone" />
          </Card>
          <ul className="grid gap-1 list-none p-0">
            {experimentProjects.map((demo: ProjectItem) => (
              <CompactProjectCard key={demo.id} project={demo} />
            ))}
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
