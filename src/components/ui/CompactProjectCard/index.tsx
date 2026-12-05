import "./styles.css";
import {
  ArrowSquareOutIcon,
  CalendarDotIcon,
  CaretDownIcon,
} from "@phosphor-icons/react/dist/ssr";
import { ProjectItem } from "@/types/projectTypes";
import Card from "../Card";
import Tag from "../Tag";
import TagList from "../TagList";

/** Project row for lists of smaller projects. Expands to show its details. */
export default function CompactProjectCard({
  project,
}: {
  project: ProjectItem;
}) {
  const { id, name, summary, tags, externalUrl, date } = project;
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
            <CalendarDotIcon aria-hidden />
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
          <p className="text-pretty max-w-prose">{summary}</p>
          <span id={tagsLabelId} className="sr-only">
            Tags for {name}
          </span>

          <TagList labelledBy={tagsLabelId} tags={tags} />
        </div>
      </details>
    </Card>
  );
}
