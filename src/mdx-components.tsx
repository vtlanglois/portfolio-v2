import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import Hero from "./components/ui/Hero";
import Chapter from "./components/ui/Chapter";
import Card from "./components/ui/Card";
import ProjectCard from "./components/ui/ProjectCard";
import ImageProjectCard from "./components/ui/ImageProjectCard";
import CompactProjectCard from "./components/ui/CompactProjectCard";
import Figure from "./components/ui/Figure";
import SimilarProjects from "./components/ui/SimilarProjects";
import TagList from "./components/ui/TagList";
import HillsFigure from "./components/ui/HillsFigure";
import ThemeSelectorMock from "./components/ui/ThemeSelectorMock";
import ThemeGrid from "./components/ui/ThemeGrid";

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
    Figure,
    SimilarProjects,
    TagList,
    HillsFigure,
    ThemeSelectorMock,
    ThemeGrid,
    h2: ({ children }) => <h2 className="text-2xl font-bold">{children}</h2>,
    h3: ({ children }) => (
      <h3 className="text-lg font-bold mb-2">{children}</h3>
    ),
    // `max-w-prose` keeps lines short enough to read in full-width cards
    p: ({ children }) => <p className="max-w-prose text-pretty">{children}</p>,
    ol: (props) => (
      <ol {...props} className="max-w-prose list-decimal list-outside ps-6" />
    ),
    ul: (props) => (
      <ul {...props} className="max-w-prose list-disc list-outside ps-6" />
    ),
    // `tabIndex` lets keyboard users scroll code blocks with long lines
    pre: (props) => <pre {...props} tabIndex={0} />,
    a: ({ href = "", children }) =>
      /^https?:/.test(href) ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="underline"
        >
          {children}
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      ) : (
        <Link href={href} className="underline">
          {children}
        </Link>
      ),
  };
}
