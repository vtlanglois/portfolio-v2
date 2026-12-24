import Image from "next/image";

/** Image with an optional caption. Goes inside a `Card`, in a grid with two or more columns */
export default function Figure({
  src,
  alt,
  width,
  height,
  sizes = "(min-width: 1536px) 732px, (min-width: 1280px) 604px, (min-width: 1024px) 476px, calc(100vw - 56px)",
  children,
}: {
  /** Path from the `public` folder, such as `/images/flock-of-cats/gameplay.webp` */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** How wide the image shows on screen, so the browser can pick a file size. Defaults to half a card on large screens */
  sizes?: string;
  /** Caption shown below the image, if any */
  children?: React.ReactNode;
}) {
  return (
    <figure className="flex flex-col gap-2">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        className="h-auto w-full rounded-xl shadow-md dark:shadow-none contrast-more:shadow-none"
      />
      {children && (
        <figcaption className="text-sm text-pretty">{children}</figcaption>
      )}
    </figure>
  );
}
