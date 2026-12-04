import type { MDXComponents } from "mdx/types";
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
    p: ({ children }) => <p className="text-pretty">{children}</p>,
  };
}
