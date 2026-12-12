import {
  ArrowSquareOutIcon,
  DiscIcon,
  GearIcon,
  HandPointingIcon,
  LegoIcon,
  UserCircleIcon,
} from "@phosphor-icons/react/dist/ssr";
import Card from "../ui/Card";
import Container from "../ui/Container";
import Section from "../ui/Section";
import Stack from "../ui/Stack";
import TagList from "../ui/TagList";
import { hobbyTags, mediaTags, TAGS } from "../../data/skills";

export default function About() {
  return (
    <Section id="about">
      <Container>
        <Stack>
          <div className="grid grid-rows-1">
            <Card
              variation="heading"
              className="flex flex-row flex-wrap items-center justify-between"
            >
              <h2 className="text-2xl font-bold leading-none">About Me</h2>
              <UserCircleIcon size={30} weight="duotone" />
            </Card>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-2 gap-3">
            <Card className="row-span-2 col-span-2 flex flex-col justify-between gap-3 text-pretty">
              <p className="max-w-prose">
                Born in Indiana in the 2000s, I&apos;ve always been interested
                in user-facing technology. Building things was fun, but watching
                people use them is what really got me. Understanding how
                computers and websites worked felt like learning about magic.
                But what was really magical was that someone, somewhere, decided
                to allow users to set a background photo. And somehow, a single
                default wallpaper,{" "}
                <a
                  href="https://en.wikipedia.org/wiki/Bliss_(photograph)"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline inline-flex items-center-safe"
                >
                  Bliss
                  <ArrowSquareOutIcon aria-hidden />
                  <span className="sr-only">(opens in new tab)</span>
                </a>
                , became one of the most viewed images in the world. It stuck
                with me long enough to inspire the theme for this site!
              </p>
              <p className="max-w-prose">
                At Indiana University, I studied Computer Science with a minor
                in Game Design. I learned about software engineering, game
                development, accessibility, storytelling, prototyping, and more.
                After completing my degree, I put my studies to the test at Eli
                Lilly during the initial launch and release cycles of
                LillyDirect®, which you can see on{" "}
                <a
                  href="https://www.nbcnews.com/now/video/eli-lilly-launches-new-website-to-help-patients-get-weight-loss-drugs-201386053731"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline inline-flex items-center-safe"
                >
                  NBC News
                  <ArrowSquareOutIcon aria-hidden />
                  <span className="sr-only">(opens in new tab)</span>
                </a>
                . Working on a high-visibility project taught me how to write
                and review code, work with other engineers, build around
                limitations, and work across teams to get the best possible site
                for users. I also championed accessibility on all of my
                projects. I now work on improving the logged-in experience for
                all users across Lilly&apos;s ecosystem.
              </p>
              <p className="max-w-prose">
                Outside of work, I still build things. LEGO sets, furniture,
                paintings, meals, and so much more! Give me something I can
                build, and I&apos;ll be happy. Give me something to build and
                share with others, and I&apos;ll be happier.
              </p>
            </Card>
            <Card className="row-span-1 col-span-2">
              <Stack>
                <div>
                  <h3
                    id="tech-interests"
                    className="inline-flex w-full items-center justify-between text-lg font-bold mb-2"
                  >
                    My technical interests
                    <GearIcon size={20} weight="duotone" aria-hidden />
                  </h3>
                  <TagList
                    labelledBy="tech-interests"
                    tags={[
                      TAGS.webDevelopment,
                      TAGS.accessibility,
                      TAGS.ui,
                      TAGS.ux,
                      TAGS.educationTech,
                      TAGS.gameDevelopment,
                    ]}
                  />
                </div>
                <div>
                  <h3
                    id="personal-interests"
                    className="inline-flex w-full items-center justify-between text-lg font-bold mb-2"
                  >
                    My personal interests
                    <LegoIcon size={20} weight="duotone" aria-hidden />
                  </h3>
                  <TagList
                    labelledBy="personal-interests"
                    tags={[
                      hobbyTags.nature,
                      hobbyTags.legos,
                      hobbyTags.gardening,
                      hobbyTags.cooking,
                      hobbyTags.photography,
                    ]}
                  />
                </div>
                <div>
                  <h3
                    id="favorite-media"
                    className="inline-flex w-full items-center justify-between text-lg font-bold mb-2"
                  >
                    My favorite media
                    <DiscIcon size={20} weight="duotone" aria-hidden />
                  </h3>
                  <TagList
                    labelledBy="favorite-media"
                    tags={[
                      mediaTags.houseOfLeaves,
                      mediaTags.starless,
                      mediaTags.minecraft,
                      mediaTags.cyberpunk,
                    ]}
                  />
                </div>
              </Stack>
            </Card>
            <Card className="row-span-1 col-span-2">
              <h3 className="inline-flex w-full items-center justify-between text-lg font-bold">
                Fun Facts
                <HandPointingIcon size={20} weight="duotone" aria-hidden />
              </h3>
              <ul className="list-disc list-outside ps-6 ">
                <li className="max-w-prose text-pretty">
                  I love to cook and experiment with new recipes. My favorite
                  cuisines are Mexican and Italian.
                </li>
                <li className="max-w-prose text-pretty">
                  I enjoy playing video games, especially those with rich
                  narratives and immersive worlds. An FPS never gets old though!
                </li>
                <li className="max-w-prose text-pretty">
                  I&apos;ve grown a collection of LEGO sets and comic books
                  throughout the years.
                </li>
                <li className="max-w-prose text-pretty">
                  I love taking photos, especially of nature, urban, and liminal
                  spaces.
                </li>
                <li className="max-w-prose text-pretty">
                  I enjoy writing stories and worlds, especially sci-fi and
                  modern settings.
                </li>
                <li className="max-w-prose text-pretty">
                  My favorite songs are &ldquo;Mr. Blue Sky&rdquo; by ELO,
                  &ldquo;Starless&rdquo; by King Crimson, and &ldquo;Live &
                  Learn&rdquo; by Crush 40.
                </li>
              </ul>
            </Card>
          </div>
        </Stack>
      </Container>
    </Section>
  );
}
