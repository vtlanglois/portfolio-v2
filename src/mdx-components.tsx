import type { MDXComponents } from "mdx/types";

/** Styles for Markdown elements in `.mdx` files */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ children }) => <h2 className="text-2xl font-bold">{children}</h2>,
    p: ({ children }) => <p className="text-pretty">{children}</p>,
    ...components,
  };
}
