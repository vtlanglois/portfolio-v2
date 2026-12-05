import Image from "next/image";

/** Image with a caption. Goes inside a `Card`, in a grid with two or more columns */
export default function Figure({
  src,
  alt,
  width,
  height,
  children,
}: {
  /** Path from the `public` folder, such as `/images/flock-of-cats/gameplay.webp` */
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Caption shown below the image */
  children: React.ReactNode;
}) {
  return (
    <figure className="flex flex-col gap-2">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1536px) 732px, (min-width: 1280px) 604px, (min-width: 1024px) 476px, calc(100vw - 56px)"
        className="h-auto w-full rounded-xl"
      />
      <figcaption className="text-sm text-pretty">{children}</figcaption>
    </figure>
  );
}
