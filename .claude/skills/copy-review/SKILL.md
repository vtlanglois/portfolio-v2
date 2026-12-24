---
name: copy-review
description: Review text on the site and suggest changes, without editing. Use when Vince asks for feedback on copy, such as the hero, About Me, project summaries, Skills, or a details page.
---

# Review copy

Vince likes to type his own copy, so this skill gives suggestions. Don't edit files unless he asks you to apply specific changes.

## Before reviewing

1. Read [`docs/writing-style.md`](../../../docs/writing-style.md). It's what the copy is checked against.
2. Read the current text from the files, not from memory, since Vince often edits between reviews. Check `git diff` to see what changed.
3. If this is a follow-up review, focus on what changed and what's still left. Don't repeat suggestions he already turned down.

## What to look for

In rough order of importance:

1. **Mistakes:** broken sentences, missing words, typos, and sentences that no longer make sense after an edit.
2. **Facts:** claims that are hard to prove, or that don't match the rest of the site, such as a title, date, or number. Never suggest adding experience or claims that Vince hasn't given you.
3. **Clarity:** whether a reader learns what Vince did, and why it matters.
4. **Tone:** resume phrases such as "passionate" or "leveraged", formal words, and repetition. Compare it to the parts that already sound like him.
5. **Consistency:** how the same thing is written across the site, such as "UI/UX" vs "UI / UX".
6. **Small things:** punctuation, capitalization, and formatting.

## Site-specific notes

- The Skills section lists what Vince wants to be hired for, so don't suggest adding skills only because a project uses them. The Languages card is the exception, and lists everything he can write and troubleshoot in.
- Overlap between About Me, the interests tags, and Fun Facts is okay.
- Mentioning that a project was made for a class is fine.

## How to give feedback

- Group suggestions under **Needs fixing**, **Worth a look**, and **Small fixes**. Skip empty groups.
- Quote the exact text you mean, so he can find it.
- Give one or two options for rewording, written in his voice. Recommend one.
- Say why when it isn't obvious, in one sentence.
- Keep it short. If the copy is in good shape, say so.

## Applying changes

When Vince asks you to apply something:

- Change only what he approved, and keep his wording everywhere else.
- Fixing obvious typos along the way is fine. Mention them.
- Run `npx tsc --noEmit && npx eslint src`, since JSX text needs escaped quotes and apostrophes.
- Don't commit unless he asks.
