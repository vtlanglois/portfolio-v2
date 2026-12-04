import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import Hero from "@/components/ui/Hero";
import Section, {
  SectionDivider,
  SectionDividerVariant,
} from "@/components/ui/Section";
import Stack from "@/components/ui/Stack";

export const metadata: Metadata = {
  title: "Section Test",
  robots: { index: false },
};

const variants: SectionDividerVariant[] = ["standard", "wave", "rolling"];

/** Colors go 1, 2, 3, then repeat 4, 5, 6, 5 */
function getExpectedColor(section: number) {
  if (section <= 3) return section;
  return [4, 5, 6, 5][(section - 4) % 4];
}

/**
 * Development only. Tests section and footer colors on long pages.
 * Use `?count=6` to change the number of sections.
 */
export default async function SectionTestPage({
  searchParams,
}: {
  searchParams: Promise<{ count?: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();

  const { count } = await searchParams;
  const total = Math.min(Math.max(Number(count) || 12, 1), 20);
  const sections = Array.from({ length: total }, (_, index) => index + 1);

  return (
    <>
      <Hero
        title="Section Test"
        description={`${total} sections. Add ?count=6 to the URL to change it.`}
      />
      {sections.map((section) => (
        <Section key={section} id={`section-${section}`}>
          {section > 1 && (
            <SectionDivider variant={variants[section % variants.length]} />
          )}
          <Container>
            <Stack>
              <Card variation="heading">
                <h2 className="text-2xl font-bold leading-none">
                  Section {section}
                </h2>
              </Card>
              <Card>
                <p>
                  Should use color {getExpectedColor(section)}
                  {section > 1 &&
                    `, with color ${getExpectedColor(section - 1)} behind the hill`}
                  .
                </p>
              </Card>
            </Stack>
          </Container>
        </Section>
      ))}
    </>
  );
}
