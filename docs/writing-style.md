# Writing Style

How I write and lay out content on this site, mostly for project details pages. It's for me and any agents I work with.

## Tone

The site is a casual way to get to know me, so it should sound like me talking to you.

- Write in first person, with contractions.
- Use plain words and short sentences. Explain technical terms, or skip them if the point works without them.
- Be specific. "The sprites had leftover pixels" says more than "I faced technical challenges".
- Be honest about what went wrong or never got finished.
- Jokes and exclamation points are fine, just not in every paragraph.
- Skip resume phrases, such as "leveraged" or "passionate about".

## What a details page covers

A details page should show how I worked through a problem, not just that I made something. It usually covers:

1. What the project is
2. The problem
3. What I tried, what worked, and what didn't
4. What I learned
5. How it connects to my work now

These don't have to be the headings. Use names that fit the project, such as "Picking the palettes".

### Facts and credit

- Only write about things that happened. If a detail is missing, ask me or leave it out.
- Say "I" for my work and "we" for the team's.
- Credit work that isn't mine, such as art, near the top of the page. Leave out names unless the person has agreed to be included.
- If an image was recreated or edited, say so.
- Link to sources, such as articles and tools.

## Chapters and cards

A `Chapter` is one part of the story, and gets its own hill. A `Card` is one topic within it.

**Everything in a card should relate to itself.** Keep a topic's text, images, and captions in the same card. Don't give an image its own card just to put it next to the text.

Start a new card when the topic changes. For example, "Making it work" on the Flock of Cats page has one card for how the shader works, and another for what went wrong.

Why: cards stand out on this site, so each one looks like its own thing. Splitting up one topic makes the page feel busy, and makes related things look unrelated.

## Line length

Paragraphs and lists in MDX are capped with Tailwind's `max-w-prose`, which is about 65 to 75 characters per line. It's set in [`src/mdx-components.tsx`](../src/mdx-components.tsx), so pages get it automatically.

Why: at the end of each line, your eyes have to find the start of the next one. The longer the line, the easier it is to lose your place. [WCAG](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation.html) suggests 80 characters at most, as part of its strictest level (AAA). Without the cap, a full-width card could reach around 180.

**The tradeoff:** on large screens, cards with only text have empty space on the right. That's okay. I'd rather have someone think "this looks like something is missing" than "this is hard to read". The first is a quirk, and the second is an actual problem.

Don't remove the cap or add filler images to hide the space. If an image helps explain the topic, put it there.

## Images

- Use `Figure` inside a `Card`. On large screens, put it next to the text it explains.
- Most cards use two columns: text in the first, images in the second. If a card has more than one image, stack them in the second column. Change the layout when the content needs it, such as a row of palettes under the text.
- Keep images in the same card about the same size. Crop or pad them to similar shapes, so one big image doesn't sit next to a small one. If an image is tall, cap its width instead of letting it fill the column.
- When an image shows a change, put the before and after in one image, labeled and stacked in a column.
- Write alt text that describes what's in the image. Use the caption for what it means or where it came from, so they don't repeat each other.
- Make sure any text in an image that matters is readable at the size it's shown.

## Formatting

- Use a bulleted list for separate points, and a numbered list when the order or count matters.
- Start long bullets with a short bold label.
- Inside a chapter, start headings at `###`, since `Chapter` adds the `h2`.
