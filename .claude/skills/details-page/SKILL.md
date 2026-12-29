---
name: details-page
description: "Set up a new project details page in MDX, with everything it needs to be found and linked. Use when starting a details page for a project, such as one of the pages under #87."
---

# Set up a details page

Details pages live at `src/app/projects/<slug>/page.mdx`. The Flock of Cats page (`src/app/projects/flock-of-cats/page.mdx`) is the working example. Read it before starting.

Vince writes these pages. Set up the structure, help with images and facts, and leave his parts for him.

## Before starting

1. Read [`docs/writing-style.md`](../../../docs/writing-style.md), especially "What a details page covers", "Facts and credit", and "Chapters and cards".
2. Find the project's ticket (usually a sub-issue of #87) and its entry in `src/data/projects.ts`.
3. Ask Vince what sources he has, such as writeups, Git history, screenshots, or recordings. Only write from those. If something is missing, leave a TODO for him instead of filling it in.

## Checklist

- [ ] **Page:** create `src/app/projects/<slug>/page.mdx` from the template below
- [ ] **Card link:** add `slug: "<slug>"` to the project in `src/data/projects.ts`. Every project card shows a details link when a slug is set
- [ ] **Sitemap:** add the page to `src/app/sitemap.ts`, using the `https://www.vtlanglois.dev` URL with `www`
- [ ] **Images:** use the `project-image` skill. Put them in `public/images/<slug>/`
- [ ] **Credit:** if any art, sound, or code isn't Vince's, say so near the top of the page
- [ ] **Similar projects:** pick two related projects for the end of the page
- [ ] **Check it:** run `npx tsc --noEmit && npx eslint src`, then load the page on the dev server. ESLint doesn't check `.mdx` files yet (#90), so loading the page is what catches MDX mistakes

## Template

```mdx
import { InfoIcon, LightbulbIcon } from "@phosphor-icons/react/dist/ssr";
import { exampleProject, otherProject, anotherProject } from "@/data/projects";

export const metadata = {
  title: exampleProject.name,
  description: exampleProject.summary,
};

<Hero
  title={exampleProject.name}
  description="One sentence on what this page is about."
>
  <span id="example-tags" className="sr-only">
    Tags for {exampleProject.name}
  </span>
  <TagList labelledBy="example-tags" tags={exampleProject.tags} />
</Hero>

<Chapter title="The project" icon={InfoIcon}>

<Card className="grid lg:grid-cols-2 gap-4 items-start">

<div className="flex flex-col gap-3">

What the project is.

</div>

<Figure
  src="/images/example/screenshot.webp"
  width={1600}
  height={900}
  alt="What's in the image"
>
  What the image shows, or where it came from.
</Figure>

</Card>

</Chapter>

<Chapter title="What I learned" icon={LightbulbIcon}>

<Card>

{/* TODO (Vince) */}

</Card>

</Chapter>

<SimilarProjects>

<ul className="grid grid-rows-1 lg:grid-cols-2 gap-3 list-none p-0">
  <ImageProjectCard project={otherProject} />
  <ImageProjectCard project={anotherProject} />
</ul>

</SimilarProjects>
```

## Rules that are easy to miss

- **Keep `Hero`, each `Chapter`, and `SimilarProjects` at the top level** of the file. Section colors count the children of `<main>`, so wrapping them breaks the colors.
- **Headings inside a chapter start at `###`**, since `Chapter` adds the `h2`. Chapter titles become their IDs, so keep them short.
- **Leave blank lines around Markdown inside JSX**, or MDX treats it as plain text.
- **Components don't need importing.** `Hero`, `Chapter`, `Card`, `Figure`, `TagList`, `SimilarProjects`, and the project cards come from `src/mdx-components.tsx`. Icons and project data do need imports.
- **Import icons from `@phosphor-icons/react/dist/ssr`.**
- **Use logical properties**, such as `ps-6` instead of `pl-6`.
- **Literal tags such as `<ul>` don't get the MDX styles**, so style them yourself.
- **Keep a `Figure` caption on the same line as its tags.**

## After

Tell Vince what's set up, what's left for him, and what you couldn't check, such as how the page looks in a browser. Don't commit unless he asks.
