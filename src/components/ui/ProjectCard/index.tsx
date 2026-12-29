import { ProjectItem } from "@/types/projectTypes";
import Card from "../Card";
import TagList from "../TagList";
import Tag from "../Tag";
import GitHubLink from "../GitHubLink";
import CodePenLink from "../CodePenLink";
import FigmaLink from "../FigmaLink";
import ItchLink from "../ItchLink";
import { CalendarDotsIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export default function ProjectCard({ project }: { project: ProjectItem }) {
  const { id, name, slug, summary, tags, externalUrl, linkAltText, date } =
    project;
  const tagsLabelId = `${id}-tags-label`;

  return (
    <Card className="row-span-3 grid grid-rows-subgrid" tag="li">
      <h3 className="text-xl inline-flex flex-col items-start justify-between gap-1">
        <a
          href={externalUrl}
          tabIndex={-1}
          className="font-semibold text-balance  hover:underline"
        >
          {name}
        </a>
        {date && (
          <Tag type="info" className="inline-flex items-center gap-1">
            <CalendarDotsIcon />
            {date}
          </Tag>
        )}
      </h3>
      <p className="text-pretty max-w-prose">{summary}</p>
      {/* Same layout as ImageProjectCard, so both kinds of cards line up */}
      <div
        className={`flex ${slug ? "flex-col xl:flex-row gap-3" : ""} items-start justify-between`}
      >
        <div className="inline-flex items-center gap-3">
          <span id={tagsLabelId} className="sr-only">
            Tags for {name}
          </span>
          <TagList labelledBy={tagsLabelId} tags={tags} />
        </div>
        <div className="w-full inline-flex flex-1 gap-3 items-stretch justify-end">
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
    </Card>
  );
}
