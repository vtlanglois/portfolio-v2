---
name: project-image
description: Turn a screenshot or photo into a WebP image for the site, and write its alt text. Use when adding an image to a project card or a details page.
---

# Add a project image

## Two kinds of images

| Kind       | Size                       | Where it goes                      | Used by                                     |
| ---------- | -------------------------- | ---------------------------------- | ------------------------------------------- |
| **Card**   | Exactly 1600x900           | `public/images/<name>.webp`        | The `image` field in `src/data/projects.ts` |
| **Figure** | Up to 1600 wide, any shape | `public/images/<slug>/<name>.webp` | `<Figure>` on a details page                |

Cards crop their image to fit, so keep the important part near the middle.

## Steps

1. **Check that it can be shared.** Ask Vince if you're unsure. Leave out screenshots of work that isn't public, and anything showing private info. If the art isn't his, the page needs to credit it.
2. **Keep the original outside the repo.** Only the WebP goes in `public/images`.
3. **Convert it** from the repo root:

   ```bash
   # Card: crops to 1600x900
   node .claude/skills/project-image/scripts/convert.mjs <input> public/images/<name>.webp --card

   # Card, keeping the top of the image instead of the middle
   node .claude/skills/project-image/scripts/convert.mjs <input> public/images/<name>.webp --card --position=top

   # Figure: keeps its shape
   node .claude/skills/project-image/scripts/convert.mjs <input> public/images/<slug>/<name>.webp
   ```

   The script prints the final size, and warns if a card image had to be stretched. Use a bigger original if you can.

   Use the final size for the `width` and `height` props on `Figure`.

4. **Look at the result** with the Read tool. Check that nothing important was cropped, and that any text that matters is readable.
5. **Write the alt text and caption.**
   - Alt text describes what's in the image, such as "Five grey cats above a tuna can, a ball of yarn, and a toy mouse".
   - The caption says what it means or where it came from. Don't repeat the alt text.
   - If the image was recreated or edited, say so in the caption.
   - Card images only get alt text, in the `image.alt` field.
6. **Add it**, either to `src/data/projects.ts` or as a `<Figure>` inside a `Card`. Keep a figure's caption on the same line as its tags.

## Notes

- If the image has a lot of empty space, crop it before converting. A smaller image takes up less of the page.
- Don't replace an image with a new one under the same name without telling Vince, since browsers may keep showing the old one.
