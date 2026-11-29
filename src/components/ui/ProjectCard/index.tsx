import { TagItem } from "@/types/tagTypes";
import Card from "../Card";
import TagList from "../TagList";
import Tag from "../Tag";
import GitHubLink from "../GitHubLink";
import CodePenLink from "../CodePenLink";
import ItchLink from "../ItchLink";
import { CalendarDotIcon } from "@phosphor-icons/react/dist/ssr";

export default function ProjectCard({
  title,
  summary,
  tags,
  link,
  altText,
  date,
  className,
}: {
  title: string;
  summary: string;
  tags: TagItem[];
  link: string;
  altText: string;
  date: string;
  className: string;
}) {
  return (
    <Card className={className} tag="li">
      <h3 className="text-xl inline-flex lg:flex-col  flex-row items-start justify-between gap-1">
        <a
          href={link}
          tabIndex={-1}
          className="font-semibold text-balance  hover:underline"
        >
          {title}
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
        {link.includes("itch.io") ? (
          <ItchLink href={link} alt={altText} />
        ) : link.includes("github") ? (
          <GitHubLink href={link} alt={altText} />
        ) : (
          <CodePenLink href={link} alt={altText} />
        )}
      </div>
    </Card>
  );
}
