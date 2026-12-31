/**
 * The hero hills from the site's first version (d219514), over the Bliss sky.
 * Works like `Figure`, but draws the SVG instead of loading an image.
 *
 * The original paths had `filter` attributes that pointed to filters that
 * were commented out. Safari doesn't draw an element when its filter is
 * missing, so they're left out here.
 *
 * `data-theme="bliss"` keeps the Bliss colors no matter which theme is picked,
 * while still following light and dark mode.
 */
export default function OldHillsFigure({
  alt,
  children,
}: {
  alt: string;
  /** Caption shown below the image, if any */
  children?: React.ReactNode;
}) {
  return (
    <figure className="flex flex-col gap-2">
      <div
        data-theme="bliss"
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
            <linearGradient id="old-hills-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--sky-top)" }} />
              <stop offset="75%" style={{ stopColor: "var(--sky-bottom)" }} />
            </linearGradient>
          </defs>
          <rect width="680" height="300" fill="url(#old-hills-sky)" />
          <path
            d="M-10 200 Q60 130 160 165 Q260 195 370 140 Q460 95 560 150 Q630 185 690 160 L690 400 L-10 400 Z"
            fill="var(--hill-far)"
            opacity="0.55"
          />
          <path
            d="M-10 230 Q80 165 200 195 Q320 225 430 170 Q520 130 620 180 Q660 200 690 185 L690 400 L-10 400 Z"
            fill="var(--hill-mid)"
            opacity="0.75"
          />
          <path
            d="M-10 258 Q70 205 180 228 Q290 252 400 205 Q490 168 590 210 Q645 232 690 218 L690 400 L-10 400 Z"
            fill="var(--hill-near)"
          />
        </svg>
      </div>
      {children && (
        <figcaption className="text-sm text-pretty">{children}</figcaption>
      )}
    </figure>
  );
}
