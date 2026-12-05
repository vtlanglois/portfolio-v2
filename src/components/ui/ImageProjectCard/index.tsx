import { ProjectItem } from "@/types/projectTypes";
import Card from "../Card";
import TagList from "../TagList";
import Tag from "../Tag";
import GitHubLink from "../GitHubLink";
import CodePenLink from "../CodePenLink";
import FigmaLink from "../FigmaLink";
import ItchLink from "../ItchLink";
import { CalendarDotIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

/** Project card with room for an image. Set `priority` on cards near the top of a page. */
export default function ImageProjectCard({
  project,
  priority = false,
}: {
  project: ProjectItem;
  /** Loads the image right away instead of waiting until it's close to the screen */
  priority?: boolean;
}) {
  const { id, name, summary, tags, externalUrl, linkAltText, date, image } =
    project;
  const tagsLabelId = `${id}-tags-label`;

  return (
    <Card
      className={`${image ? "row-span-4" : "row-span-3"} grid grid-rows-subgrid`}
      tag="li"
    >
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={1600}
          height={900}
          sizes="(min-width: 1536px) 718px, (min-width: 1280px) 590px, (min-width: 1024px) 462px, calc(100vw - 56px)"
          priority={priority}
          className="aspect-[2/1] w-full rounded-xl object-cover"
        />
      )}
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
            <CalendarDotIcon />
            {date}
          </Tag>
        )}
      </h3>
      <p className="text-pretty max-w-prose">{summary}</p>
      <div className="flex items-start justify-between text-end">
        <div className="inline-flex items-center gap-3">
          <span id={tagsLabelId} className="sr-only">
            Tags for {name}
          </span>
          <TagList labelledBy={tagsLabelId} tags={tags} />
        </div>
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
    </Card>
  );
}
