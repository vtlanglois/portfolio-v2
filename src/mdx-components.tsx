import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { ArrowSquareOutIcon } from "@phosphor-icons/react/dist/ssr";
import Hero from "./components/ui/Hero";
import Chapter from "./components/ui/Chapter";
import Card from "./components/ui/Card";
import ProjectCard from "./components/ui/ProjectCard";
import ImageProjectCard from "./components/ui/ImageProjectCard";
import CompactProjectCard from "./components/ui/CompactProjectCard";
import SimilarProjects from "./components/ui/SimilarProjects";
import TagList from "./components/ui/TagList";

/** Styles for Markdown elements in `.mdx` files */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Hero,
    Chapter,
    Card,
    ProjectCard,
    ImageProjectCard,
    CompactProjectCard,
    SimilarProjects,
    TagList,
    h2: ({ children }) => <h2 className="text-2xl font-bold">{children}</h2>,
    h3: ({ children }) => <h3 className="text-lg font-bold mb-2">{children}</h3>,
    p: ({ children }) => <p className="text-pretty">{children}</p>,
    ol: (props) => (
      <ol {...props} className="list-decimal list-outside ps-6" />
    ),
    ul: (props) => <ul {...props} className="list-disc list-outside ps-6" />,
    a: ({ href = "", children }) =>
      /^https?:/.test(href) ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          {children}
          <ArrowSquareOutIcon className="inline" aria-hidden />
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      ) : (
        <Link href={href} className="underline">
          {children}
        </Link>
      ),
  };
}
