import type { Icon } from "@phosphor-icons/react";
import Card from "../Card";
import Container from "../Container";
import Section, { SectionDivider, SectionDividerVariant } from "../Section";
import Stack from "../Stack";
import "./styles.css";

/** Turns a title like "What's next?" into an ID like "whats-next" */
function getChapterId(title: string) {
  return title
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Hill section with a heading, for pages written in MDX */
export default function Chapter({
  title,
  icon: ChapterIcon,
  divider = "auto",
  children,
}: {
  title: string;
  /** Phosphor icon to show in the heading, such as `CatIcon` */
  icon?: Icon;
  /** Shape of the hill above the chapter. Defaults to taking turns */
  divider?: SectionDividerVariant | "auto";
  children: React.ReactNode;
}) {
  return (
    <Section id={getChapterId(title)} className="chapter-section">
      <SectionDivider variant={divider} />
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">{title}</h2>
            {ChapterIcon && (
              <ChapterIcon size={30} weight="duotone" aria-hidden />
            )}
          </Card>
          {children}
        </Stack>
      </Container>
    </Section>
  );
}
