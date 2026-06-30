"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Fills its (relatively positioned) parent with an optimised image.
 * If the source ever fails, it swaps to an intentional textured panel
 * so a broken-image icon can never appear on a live demo.
 */
export default function ImageWithFallback({
  src,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
}: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`absolute inset-0 bg-ink-700 bg-grain ${className}`}
        style={{
          backgroundImage:
            "linear-gradient(135deg, #24262d 0%, #15161b 60%, #0e0f13 100%)",
        }}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
