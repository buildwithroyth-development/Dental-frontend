import type { CSSProperties } from "react";
import Image from "next/image";
import { images } from "@/lib/images";

type Props = {
  name: string;
  alt: string;
  /** Reveals from the bottom as it scrolls into view. */
  uncover?: boolean;
  delay?: string;
  sizes?: string;
};

export function Photo({ name, alt, uncover, delay, sizes = "(max-width: 799px) 100vw, 50vw" }: Props) {
  return (
    <div
      className="ph has-img"
      data-uncover={uncover ? "" : undefined}
      style={delay ? ({ "--d": delay } as CSSProperties) : undefined}
    >
      <Image src={images[name]} alt={alt} sizes={sizes} />
    </div>
  );
}
