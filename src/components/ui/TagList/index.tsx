import { TagItem } from "@/types/tagTypes";
import Tag from "../Tag";
import "./styles.css";

export default function TagList({
  tags,
  direction = "row",
  labelledBy,
  className,
}: {
  tags: TagItem[];
  direction?: "row" | "col";
  labelledBy: string;
  className?: string;
}) {
  const dir = direction === "row" ? "flex-row" : "flex-row lg:flex-col";
  return (
    <ul
      aria-labelledby={labelledBy}
      className={`tag-list flex ${dir} flex-wrap gap-1 list-inside ${className}`}
    >
      {tags.map((tag) => {
        return (
          <li key={`tag-${tag.text}`}>
            {" "}
            <Tag tag={tag} />
          </li>
        );
      })}
    </ul>
  );
}
