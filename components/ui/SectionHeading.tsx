import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal, TextReveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

/** Consistent premium section header used across every section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <span className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gold/60" />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <h2 className="max-w-4xl font-display text-4xl leading-[1.05] text-balance text-cream md:text-6xl">
        <TextReveal text={title} />
      </h2>
      {description && (
        <Reveal delay={0.15}>
          <p
            className={cn(
              "max-w-2xl font-accent text-lg text-grey md:text-xl",
              align === "center" ? "mx-auto" : ""
            )}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
