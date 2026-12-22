import type { ReactNode } from "react";
import { T } from "@/components/ui/T";

/**
 * The house heading: a strong line + a quiet line (ink-3), optional badge above and intro below.
 * Use once per section. `as` keeps the outline correct (h1 on page tops, h2 in sections).
 */
export function SectionHeading({
  strong,
  quiet,
  intro,
  badge,
  align = "left",
  as: Tag = "h2",
  size = "h2",
  id,
  wide = false,
}: {
  strong: string;
  quiet?: string;
  intro?: ReactNode;
  badge?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  size?: "display" | "h1" | "h2";
  id?: string;
  /** Lets a long quiet line stay on one row */
  wide?: boolean;
}) {
  const sizeCls = size === "display" ? "text-display" : size === "h1" ? "text-h1" : "text-h2";
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : wide ? "max-w-5xl" : "max-w-3xl"}>
      {badge && <div className={`mb-6 ${align === "center" ? "flex justify-center" : ""}`}>{badge}</div>}
      <Tag id={id} data-anim="rise" className={`font-display font-semibold ${sizeCls}`}>
        <span className="block">
          <T>{strong}</T>
        </span>
        {quiet && <span className="block text-ink-3">
            <T>{quiet}</T>
          </span>}
      </Tag>
      {intro && (
        <p data-anim="fade" style={{ ["--delay" as string]: "150ms" }} className={`mt-5 text-lead text-ink-2 ${align === "center" ? "mx-auto max-w-xl" : "max-w-xl"}`}>{intro}</p>
      )}
    </div>
  );
}
