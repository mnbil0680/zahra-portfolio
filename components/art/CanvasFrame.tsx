import Image from "next/image";
import type { ResolvedImage } from "@/lib/types";
import { cn } from "@/lib/cn";

type Props = {
  image: ResolvedImage;
  sizes: string;
  preload?: boolean;
  interactive?: boolean;
  className?: string;
};

/**
 * Sharp-cornered canvas on a wall. Paintings are never cropped: the frame takes
 * the painting's own aspect ratio and the image sits inside with object-contain.
 */
export function CanvasFrame({ image, sizes, preload, interactive, className }: Props) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-none bg-cream shadow-canvas",
        interactive &&
          "transition-shadow duration-[var(--dur-base)] ease-out hover:shadow-lift",
        className
      )}
      style={{ aspectRatio: `${image.width} / ${image.height}` }}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        preload={preload}
        placeholder={image.blurDataURL ? "blur" : "empty"}
        blurDataURL={image.blurDataURL}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
