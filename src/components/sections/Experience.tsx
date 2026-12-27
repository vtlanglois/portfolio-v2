import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr";
import { experiences } from "@/data/experience";
import Card from "../ui/Card";
import Container from "../ui/Container";
import ExperienceCard from "../ui/ExperienceCard";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";
import TimelineConnector from "../ui/TimelineConnector";

export default function Experience() {
  return (
    <Section id="experience">
      <SectionDivider variant="wave" />
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">Experience</h2>
            <BriefcaseIcon size={30} weight="duotone" />
          </Card>
          <ul className="grid grid-cols-1 gap-3 list-none p-0">
            {experiences.map((experience, index) => (
              <li key={experience.id}>
                {/* Every second card flips, matching the timeline connectors */}
                <ExperienceCard
                  experience={experience}
                  flipped={index % 2 === 1}
                />
                {experience.isTimelineItem && (
                  <TimelineConnector flipped={index % 2 === 1} />
                )}
              </li>
            ))}
          </ul>
        </Stack>
      </Container>
    </Section>
  );
}
