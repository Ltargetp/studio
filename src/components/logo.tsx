"use client";

import { cn } from "@/lib/utils";

type LogoProps = {
  isAnimated: boolean;
};

export function Logo({ isAnimated }: LogoProps) {
  return (
    <h1
      className={cn(
        "font-headline text-5xl md:text-7xl text-primary relative select-none",
      )}
    >
      Master Jo
      <span className="relative inline-block w-[1.1em] text-left">
        <span
          className={cn(
            "absolute left-0",
            isAnimated ? "animate-[joda-to-joga-d_4s_ease-in-out_forwards]" : "opacity-0"
          )}
        >
          d
        </span>
        <span
          className={cn(
            "absolute left-0",
            isAnimated ? "animate-[joda-to-joga-g_4s_ease-in-out_forwards]" : ""
          )}
        >
          g
        </span>
        <span className="opacity-0">g</span>
      </span>
      a
    </h1>
  );
}
