import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export type Variant = "primary" | "secondary" | "ghost" | "inverse";
export type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "cta-win text-white",
  secondary: "border border-line bg-surface text-ink shadow-[0_10px_24px_-14px_rgb(11_60_95/0.45)] hover:border-accent",
  ghost: "text-ink hover:bg-tint",
  inverse: "bg-surface text-ink hover:bg-bg",
};
const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 text-small",
  md: "min-h-12 px-6 text-[15px]",
  lg: "min-h-14 px-7 text-body",
};

export const buttonClass = (variant: Variant = "primary", size: Size = "md", extra = "") =>
  `inline-flex items-center justify-center gap-2 rounded-[14px] font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-brand active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none aria-disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${extra}`;

/** Link styled as a button (navigation). */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: Size }) {
  return <Link {...props} className={buttonClass(variant, size, className)} />;
}

/** Real <button> (actions, forms). Shows a spinner and blocks clicks while loading. */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  children,
  ...props
}: ComponentProps<"button"> & { variant?: Variant; size?: Size; loading?: boolean; children: ReactNode }) {
  return (
    <button
      {...props}
      aria-busy={loading || undefined}
      disabled={props.disabled || loading}
      className={buttonClass(variant, size, className)}
    >
      {loading && (
        <svg viewBox="0 0 24 24" className="size-4 animate-spin motion-reduce:animate-none" aria-hidden>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" fill="none" />
          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      )}
      {children}
    </button>
  );
}
