# Vincent Langlois's Portfolio

My personal site, and the fourth version of my portfolio. It's a more casual way to get to know me than LinkedIn.

**Visit it at [vtlanglois.dev](https://www.vtlanglois.dev)**

## The idea

The site is inspired by Frutiger Aero, 2000s tech, and Bliss, the default Windows XP wallpaper. My childhood PC had that exact image!

Each page is a set of rolling hills, and each section is a hill further down. Changing the colors turns the hills into something else, such as waves, sand dunes, lava, or ice cream. There are 23 themes, and each one has a light and dark mode. You can read about them on the [Themes page](https://www.vtlanglois.dev/themes).

## Accessibility

The site follows your device and browser settings for:

- Light and dark mode
- Reduced motion
- Reduced transparency
- Increased contrast

## Built with

- [Next.js](https://nextjs.org) and [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com) and custom CSS
- [Motion](https://motion.dev) (Framer Motion)
- [Phosphor Icons](https://phosphoricons.com)

## Running it locally

```bash
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000). Add `?theme=ocean` to the URL to start on a specific theme.

## Where things are

| Folder                    | What's in it                                         |
| ------------------------- | ---------------------------------------------------- |
| `src/app`                 | Pages, and the theme colors in `globals.css`         |
| `src/components/sections` | Larger parts of a page, such as About and Experience |
| `src/components/ui`       | Reusable components, such as cards and tags          |
| `src/data`                | Projects and skills                                  |

## Contributing

This site is built by one person, so I don't accept pull requests. If you find a bug, you're welcome to open an issue! See [`CONTRIBUTING.md`](./CONTRIBUTING.md) for more.

[`AGENTS.md`](./AGENTS.md) has the design and code guidelines for the site, and [`docs/writing-style.md`](./docs/writing-style.md) covers how I write its content.
