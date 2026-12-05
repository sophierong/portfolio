"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";

type UnrollImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const UnrollImage = ({ src, alt, width, height }: UnrollImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      style={{ aspectRatio: `${width} / ${height}` }}
      className="relative w-full shrink-0 max-w-100 md:max-w-80 lg:max-w-90 overflow-hidden bg-neutral-200 dark:bg-neutral-800"
    >
      {/* Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 animate-pulse bg-neutral-300 dark:bg-neutral-700" />
      )}

      {/* Inner motion.div unrolls inside reserved box w/o layout shift */}
      <motion.div
        initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
        animate={
          isLoaded
            ? { clipPath: "inset(0 0 0% 0)", opacity: 1 }
            : { clipPath: "inset(0 0 100% 0)", opacity: 0 }
        }
        transition={{
          duration: 1.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width: 768px) 400px, (max-width: 1024px) 320px, 360px"
          priority
          onLoad={() => setIsLoaded(true)}
          className="block h-full w-full object-cover"
        />
      </motion.div>
    </div>
  );
};
