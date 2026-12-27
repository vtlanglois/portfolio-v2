import "./styles.css";
import {
  ArrowSquareOutIcon,
  CalendarDotsIcon,
  CaretDownIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ProjectItem } from "@/types/projectTypes";
import Card from "../Card";
import Tag from "../Tag";
import TagList from "../TagList";
import Image from "next/image";
import GitHubLink from "../GitHubLink";
import FigmaLink from "../FigmaLink";
import CodePenLink from "../CodePenLink";
import ItchLink from "../ItchLink";
import Link from "next/link";

/** Project row for lists of smaller projects. Expands to show its details. */
export default function CompactProjectCard({
  project,
}: {
  project: ProjectItem;
}) {
  const {
    id,
    name,
    slug,
    summary,
    tags,
    externalUrl,
    linkAltText,
    date,
    image,
  } = project;
  const tagsLabelId = `${id}-tags-label`;

  return (
    <Card tag="li" size="small" className="compact-project">
      <div className="compact-project__header">
        <h3 className="font-semibold">
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="compact-project__link"
          >
            {name}
            <ArrowSquareOutIcon aria-hidden />
            <span className="sr-only">(opens in new tab)</span>
          </a>
        </h3>
        {date && (
          <Tag type="info">
            <CalendarDotsIcon aria-hidden />
            {date}
          </Tag>
        )}
      </div>
      {/* The link stays outside of the summary, so each has its own action */}
      <details>
        <summary className="compact-project__toggle">
          <span className="sr-only">Details for {name}</span>
          <CaretDownIcon size={20} weight="bold" aria-hidden />
        </summary>
        <div className="compact-project__details">
          <div className="flex flex-col gap-3">
            <p className="text-pretty max-w-prose">{summary}</p>
            <span id={tagsLabelId} className="sr-only">
              Tags for {name}
            </span>

            <TagList labelledBy={tagsLabelId} tags={tags} />
            <div className="inline-flex items-center gap-3">
              {slug && (
                <Link
                  href={`/projects/${slug}`}
                  className="themed-ui-control inline-flex items-center gap-2 rounded-full p-2 font-bold opacity-80 transition duration-300 motion-reduce:transition-none motion-reduce:transform-none"
                >
                  Read more
                  <span className="sr-only">about {name}</span>
                </Link>
              )}
              {externalUrl.includes("itch.io") ? (
                <ItchLink href={externalUrl} alt={linkAltText} />
              ) : externalUrl.includes("github") ? (
                <GitHubLink href={externalUrl} alt={linkAltText} />
              ) : externalUrl.includes("figma.com") ? (
                <FigmaLink href={externalUrl} alt={linkAltText} />
              ) : (
                <CodePenLink href={externalUrl} alt={linkAltText} />
              )}
            </div>
          </div>

          {image && (
            <Image
              src={image.src}
              alt={image.alt}
              width={1600}
              height={900}
              sizes="(min-width: 1536px) 718px, (min-width: 1280px) 590px, (min-width: 1024px) 462px, calc(100vw - 56px)"
              className="aspect-[2/1] w-full lg:w-1/2 rounded-xl object-cover shadow-md dark:shadow-none contrast-more:shadow-none"
            />
          )}
        </div>
      </details>
    </Card>
  );
}
