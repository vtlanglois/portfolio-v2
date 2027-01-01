/** Hill paths, far to near. Both sets use the same layering and opacity. */
const HILLS = {
  /** From the site's first version (d219514). All three rise and dip in the same places */
  old: [
    "M-10 200 Q60 130 160 165 Q260 195 370 140 Q460 95 560 150 Q630 185 690 160 L690 400 L-10 400 Z",
    "M-10 230 Q80 165 200 195 Q320 225 430 170 Q520 130 620 180 Q660 200 690 185 L690 400 L-10 400 Z",
    "M-10 258 Q70 205 180 228 Q290 252 400 205 Q490 168 590 210 Q645 232 690 218 L690 400 L-10 400 Z",
  ],
  /** The current home hero hills */
  current: [
    "M-10 200 Q120 155 240 175 Q340 192 450 138 Q540 100 620 145 Q655 162 690 155 L690 400 L-10 400 Z",
    "M-10 235 Q100 218 200 220 Q310 223 430 195 Q520 170 610 182 Q655 190 690 185 L690 400 L-10 400 Z",
    "M-10 258 Q80 185 180 210 Q260 240 370 228 Q480 215 580 235 Q640 244 690 238 L690 400 L-10 400 Z",
  ],
};

const FILLS = ["var(--hill-far)", "var(--hill-mid)", "var(--hill-near)"];
const OPACITIES = [0.55, 0.75, 1];

/**
 * A still picture of the hero hills over the sky, in any theme.
 * Works like `Figure`, but draws an SVG instead of loading an image.
 *
 * The old paths had `filter` attributes that pointed to filters that were
 * commented out. Safari doesn't draw an element when its filter is missing,
 * so they're left out here.
 *
 * `theme` sets `data-theme` on the figure, so it keeps that theme's colors no
 * matter which theme is picked, while still following light and dark mode.
 * Themes that only exist on one page, such as the cut themes on the portfolio
 * page, work too, as long as that page loads their CSS.
 */
export default function HillsFigure({
  hills = "current",
  theme = "bliss",
  label,
  alt,
  children,
}: {
  /** Which set of hills to draw */
  hills?: "current" | "old";
  /** Theme whose colors to use, such as `bliss` or `sepia` */
  theme?: string;
  /** Short label shown above the image, such as "Before" */
  label?: string;
  alt: string;
  /** Caption shown below the image, if any */
  children?: React.ReactNode;
}) {
  const skyId = `hills-sky-${hills}-${theme}`;
  return (
    <figure className="flex flex-col gap-2">
      {label && <p className="text-sm font-bold">{label}</p>}
      <div
        data-theme={theme}
        className="overflow-hidden rounded-xl shadow-md dark:shadow-none contrast-more:shadow-none"
      >
        <svg
          viewBox="0 0 680 300"
          role="img"
          aria-label={alt}
          className="block h-auto w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id={skyId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--sky-top)" }} />
              <stop offset="75%" style={{ stopColor: "var(--sky-bottom)" }} />
            </linearGradient>
          </defs>
          <rect width="680" height="300" fill={`url(#${skyId})`} />
          {HILLS[hills].map((d, i) => (
            <path key={d} d={d} fill={FILLS[i]} opacity={OPACITIES[i]} />
          ))}
        </svg>
      </div>
      {children && (
        <figcaption className="text-sm text-pretty">{children}</figcaption>
      )}
    </figure>
  );
}
