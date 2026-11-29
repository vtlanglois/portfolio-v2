import { ProjectItem } from "@/types/projectTypes";
import Card from "../Card";
import TagList from "../TagList";
import Tag from "../Tag";
import GitHubLink from "../GitHubLink";
import CodePenLink from "../CodePenLink";
import ItchLink from "../ItchLink";
import { CalendarDotIcon } from "@phosphor-icons/react/dist/ssr";

export default function ProjectCard({ project }: { project: ProjectItem }) {
  const { name, summary, tags, externalUrl, linkAltText, date } = project;

  return (
    <Card className="row-span-3 grid grid-rows-subgrid" tag="li">
      <h3 className="text-xl inline-flex lg:flex-col  flex-row items-start justify-between gap-1">
        <a
          href={externalUrl}
          tabIndex={-1}
          className="font-semibold text-balance  hover:underline"
        >
          {name}
        </a>
        <Tag type="info" className="inline-flex items-center gap-1">
          <CalendarDotIcon />
          {date}
        </Tag>
      </h3>
      <p className="text-pretty">{summary}</p>
      <div className="flex items-start justify-between text-end">
        <div className="inline-flex items-center gap-3">
          <TagList labelledBy="skills-tag-label" tags={tags} />
        </div>
        {externalUrl.includes("itch.io") ? (
          <ItchLink href={externalUrl} alt={linkAltText} />
        ) : externalUrl.includes("github") ? (
          <GitHubLink href={externalUrl} alt={linkAltText} />
        ) : (
          <CodePenLink href={externalUrl} alt={linkAltText} />
        )}
      </div>
    </Card>
  );
}
