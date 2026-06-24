import Image from "next/image";
import { existsSync } from "fs";
import path from "path";

type ImagePlaceholderProps = {
  /** Filename inside /public/assets, e.g. "hero-phone-mockup.png" */
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
};

/**
 * Renders the real asset from /public/assets when present.
 * Falls back to a clean placeholder box (with the expected filename
 * printed inside) so the layout stays intact until real images are added.
 *
 * To replace an image: drop a file with the same name into /public/assets.
 */
export default function ImagePlaceholder({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  sizes,
  fill = false,
}: ImagePlaceholderProps) {
  const absolutePath = path.join(process.cwd(), "public", "assets", src);
  const fileExists = existsSync(absolutePath);

  if (fileExists) {
    if (fill) {
      return (
        <Image
          src={`/assets/${src}`}
          alt={alt}
          fill
          className={className}
          priority={priority}
          sizes={sizes}
        />
      );
    }
    return (
      <Image
        src={`/assets/${src}`}
        alt={alt}
        width={width}
        height={height}
        className={className}
        priority={priority}
        sizes={sizes}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex items-center justify-center border border-dashed border-gray-300 bg-gray-50 text-center text-xs font-medium text-gray-400 ${
        fill ? "absolute inset-0 size-full" : ""
      } ${className}`}
      style={fill ? undefined : { width, height }}
    >
      <span className="px-2 break-words">{src}</span>
    </div>
  );
}
