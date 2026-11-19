import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

export default function Card({
  className,
  ...props
}: ComponentPropsWithoutRef<"article">) {
  return (
    <article
      className={twMerge(
        "bg-elev py-4.5 overflow-hidden rounded-md border border-line-strong transition-colors duration-(--dur-l) ease-brand",
        className,
      )}
      {...props}
    />
  );
}
