# Contributing

This is my personal portfolio, so it's meant to be built by one person. The code is public so people can see how it's made, but **I don't accept pull requests or outside code changes**.

You're welcome to suggest fixes, though!

## Suggesting a fix

Found a bug, typo, or accessibility issue? Please [open an issue](https://github.com/vtlanglois/portfolio-v2/issues/new), and I'll make the change myself if it's a good fit. It helps to include:

- What happened, and what you expected to happen
- The page and theme you were on
- Your browser and device
- Any settings that may matter, such as dark mode, reduced motion, or increased contrast
- A screenshot, if you have one

## How I track work

The rest of this is for me and any agents I work with.

Every feature and major bug gets a ticket before work starts. This gets the info out of my head and out of an agent's context, and puts it somewhere we can both use later.

### When to make a ticket

| Make a ticket                                | Skip the ticket                           |
| -------------------------------------------- | ----------------------------------------- |
| New features, pages, sections, or components | Typos and small text changes              |
| Redesigns and large refactors                | Small style tweaks                        |
| Bugs that affect how people use the site     | Formatting and cleanup                    |
| Ideas I want to come back to                 | Dependency patches                        |
| Work that needs research or a decision first | Minor updates to `AGENTS.md` or this file |

If something needs to be fixed right away, fix it first. Make a ticket after if there's more to do or remember.

If a small change starts to grow, stop and make a ticket.

### Writing a ticket

A ticket doesn't need to be super detailed. It should have enough that I could pick it up in a month and know what to do.

Start the title with a verb, such as "Add", "Fix", "Redesign", or "Review". Then use this format:

```md
What this is and why I want to do it, in a few sentences. Link any related tickets.

## Approach

1. The main steps, in order
2. Any options, if I haven't decided yet

## Considerations

- Things that could go wrong or be forgotten
- Tickets that need to be done first
```

Small tickets can just be the first part. Bugs should also say how to make the bug happen, with a screenshot if it's visual.

Before making a ticket, check that there isn't one already. If a ticket gets too big, split it into sub-issues.

Tickets are public. Leave out private links, file paths on my computer, work info that isn't public, and the names of people who haven't agreed to be included.

### Labels

Every ticket gets at least one label:

- `enhancement`: new features, redesigns, refactors, and text changes
- `bug`: something that's broken or hard to use
- `documentation`: changes to docs, such as `README.md` or `AGENTS.md`

### Status

Add each ticket to the [project board](https://github.com/users/vtlanglois/projects/2):

- **Backlog:** ideas, or work that's waiting on something else
- **Ready:** has enough info to start
- **In progress:** being worked on now
- **In review:** done, but I still need to check it
- **Done:** finished and on `main`

### Commits

Commits follow the rules in [`AGENTS.md`](./AGENTS.md#contributing). Include the ticket number so it closes on its own, such as `feat: add contact section (closes #12)`.
