import clsx from "clsx";
import { IMAGES, type ImageName } from "@/lib/images";
import s from "./Media.module.scss";

type MediaProps = {
  name: ImageName;
  alt: string;
  /** Only the first screen's main image should set this (preloaded, not lazy). */
  priority?: boolean;
  sizes?: string;
  /** CSS object-position, so the subject stays in frame, e.g. "50% 30%". */
  position?: string;
  className?: string;
};

// Fills its parent (the parent sets the size and the crop shape). Explicit width/height avoid layout shift.
export function Media({ name, alt, priority = false, sizes = "(min-width: 1024px) 50vw, 100vw", position, className }: MediaProps) {
  const [width, height] = IMAGES[name];
  return (
    <img
      className={clsx(s.media, className)}
      src={`/images/${name}-1600.webp`}
      srcSet={`/images/${name}-800.webp 800w, /images/${name}-1600.webp 1600w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
