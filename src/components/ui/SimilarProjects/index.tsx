import Link from "next/link";
import {
  ArrowRightIcon,
  HouseIcon,
  PuzzlePieceIcon,
} from "@phosphor-icons/react/dist/ssr";
import Card from "../Card";
import Chapter from "../Chapter";

const linkClasses =
  "themed-ui-control inline-flex items-center gap-2 rounded-full p-2 font-bold opacity-80 transition duration-300 motion-reduce:transition-none motion-reduce:transform-none";

/**
 * Last chapter of a project details page. Has the heading and links to other
 * pages, and the page adds its own project cards.
 */
export default function SimilarProjects({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Chapter title="Similar Projects" icon={PuzzlePieceIcon}>
      {children}
      <Card className="flex flex-row flex-wrap items-center justify-between gap-2">
        <p className="text-pretty">Want to see what else I&apos;ve made?</p>
        <div className="flex flex-row flex-wrap gap-2">
          <Link href="/" className={linkClasses}>
            <HouseIcon size={24} weight="bold" aria-hidden /> Home
          </Link>
          <Link href="/projects" className={linkClasses}>
            View all projects{" "}
            <ArrowRightIcon size={24} weight="bold" aria-hidden />
          </Link>
        </div>
      </Card>
    </Chapter>
  );
}
