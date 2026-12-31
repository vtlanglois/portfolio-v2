---
name: ticket
description: Write a GitHub issue for this repo and add it to the Portfolio Revamp board. Use when Vince asks for a ticket or issue, or when work needs one under CONTRIBUTING.md.
---

# Write a ticket

Issues follow [`CONTRIBUTING.md`](../../../CONTRIBUTING.md). Read its "How I track work" section first, since it's the source of truth for the format and labels. This skill covers the steps around it.

## Before writing

1. **Check that Vince asked for it.** If he didn't, suggest the ticket in one line and wait. Don't create tickets on your own.
2. **Look for an existing ticket**, open or closed:
   ```bash
   gh issue list --state all --search "<keywords>" --limit 20
   ```
   If one exists, suggest updating it instead.
3. **Find related tickets**, such as a parent like #87 for details pages, or tickets that need to be done first.
4. **Check if related tickets are already done in the code**, even if they're still open. Look at the repo and git history. If the work is in place or close enough to use, don't list it as a blocker. Tell Vince it may be ready to close instead.

## Writing it

- Title starts with a verb, such as "Add", "Fix", "Rewrite", or "Convert".
- Open with a few sentences on what it is and why. Write in Vince's voice, using "I" and "my".
- Add `## Approach` (numbered) and `## Considerations` (bullets). Small tickets can skip them.
- Bugs say how to make the bug happen.
- Follow [`docs/writing-style.md`](../../../docs/writing-style.md) for tone: plain words, short sentences.
- Only include facts from Vince, the repo, or the conversation. Don't add plans he didn't mention.

## Privacy check

Issues are public. Before creating one, remove:

- Private links, such as shared drives, Figma files, and recordings
- File paths on Vince's computer
- Work that isn't public, or that he hasn't said he can share
- Names of people who haven't agreed to be included
- Ideas Vince wants to keep to himself

If you're unsure, ask him.

## Creating it

1. Show Vince the draft if he hasn't seen what it'll say. If he gave enough detail and asked you to make it, go ahead.
2. Create it, with a label and Vince as the assignee:
   ```bash
   gh issue create --title "<title>" --body-file <file> --label enhancement --assignee @me
   ```
   Labels are `enhancement`, `bug`, and `documentation`.
3. Add it to the board and set its status:
   ```bash
   ITEM=$(gh project item-add 2 --owner @me --url <issue-url> --format json -q .id)
   PROJECT=$(gh project view 2 --owner @me --format json -q .id)
   gh project field-list 2 --owner @me --format json   # find the Status field and option IDs
   gh project item-edit --id "$ITEM" --project-id "$PROJECT" --field-id <status-field-id> --single-select-option-id <option-id>
   ```
   - **Backlog:** an idea, or waiting on something else
   - **Ready:** has enough info to start
4. Only set Priority or Size if Vince asks. He sets those himself.
5. If it belongs under a parent ticket, link it as a sub-issue:
   ```bash
   CHILD_ID=$(gh api repos/vtlanglois/portfolio-v2/issues/<child> -q .id)
   gh api repos/vtlanglois/portfolio-v2/issues/<parent>/sub_issues -F sub_issue_id=$CHILD_ID
   ```
   This needs the issue's ID, not its number.

## After

Tell Vince the number, title, status, and anything you decided for him, such as the status or parent. Keep it short.
