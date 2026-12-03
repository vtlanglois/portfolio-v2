import { MailboxIcon, LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr";
import Card from "../ui/Card";
import Container from "../ui/Container";
import Section, { SectionDivider } from "../ui/Section";
import Stack from "../ui/Stack";
import { LINKEDIN_URL } from "@/constants";
import Orb from "../ui/Orb";
export default function Contact() {
  return (
    <Section id="contact" sectionNumber={5}>
      <SectionDivider />
      <Container>
        <Stack>
          <Card
            variation="heading"
            className="flex flex-row flex-wrap items-center justify-between"
          >
            <h2 className="text-2xl font-bold leading-none">Contact</h2>
            <MailboxIcon size={30} weight="duotone" />
          </Card>
          <Card
            variation="default"
            className="flex flex-row flex-wrap items-center justify-between gap-2"
          >
            <p className="text-pretty">
              Want to talk software, accessibility, or LEGO? Feel free to reach
              out on LinkedIn!
            </p>
            <Orb
              tag="a"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="themed-ui-control"
              title="Link to Vincent Langlois's LinkedIn profile (opens in new tab)"
            >
              <LinkedinLogoIcon size={32} weight="duotone" />
              Find me on LinkedIn
            </Orb>
          </Card>
        </Stack>
      </Container>
    </Section>
  );
}
