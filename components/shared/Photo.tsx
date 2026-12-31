import type { CSSProperties } from "react";
import Image from "next/image";
import { images } from "@/lib/images";

type Props = {
  /** Path under public/images, without the extension. */
  name: string;
  alt: string;
  /** Reveals from the bottom as it scrolls into view. */
  uncover?: boolean;
  /** The same reveal, with a gentler settle (hero photographs). */
  mask?: boolean;
  delay?: string;
  sizes?: string;
  priority?: boolean;
};

export function Photo({ name, alt, uncover, mask, delay, priority, sizes = "(max-width: 799px) 100vw, 50vw" }: Props) {
  return (
    <div
      className="ph has-img"
      data-uncover={uncover ? "" : undefined}
      data-mask={mask && !priority ? "" : undefined}
      style={delay ? ({ "--d": delay } as CSSProperties) : undefined}
    >
      <Image src={images[name]} alt={alt} sizes={sizes} priority={priority} placeholder="blur" />
    </div>
  );
}
