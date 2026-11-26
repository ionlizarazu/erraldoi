import type { HTMLAttributes, ReactNode } from "react";

export type TitleVariant = "page" | "hero" | "compact" | "section";

interface PageTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: "h1" | "h2";
  variant?: TitleVariant;
  align?: "left" | "center";
  accent?: boolean;
}

const variants: Record<TitleVariant, string> = {
  page: "text-display text-primary",
  hero: "text-display text-white",
  compact: "text-display-sm text-primary",
  section: "text-3xl sm:text-4xl text-primary",
};

export default function PageTitle({
  children,
  as: Tag = "h1",
  variant = "page",
  align = "left",
  accent = false,
  className = "",
  ...rest
}: PageTitleProps) {
  return (
    <Tag
      className={[
        "font-headline font-extrabold text-balance break-words hyphens-auto",
        variants[variant],
        align === "center" ? "text-center" : "text-left",
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
      {accent && (
        <span
          aria-hidden="true"
          className={`mt-2 block h-1 w-30 rounded-full bg-tertiary-fixed-dim ${
            align === "center" ? "mx-auto" : ""
          }`}
        />
      )}
    </Tag>
  );
}
