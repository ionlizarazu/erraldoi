import type { ReactNode } from "react";
import PageTitle, { type TitleVariant } from "./PageTitle";

interface PageHeaderProps {
  title: ReactNode;
  as?: "h1" | "h2";
  variant?: TitleVariant;
  align?: "left" | "center";
  subtitle?: ReactNode;
  meta?: ReactNode;
  accent?: boolean;
  className?: string;
  titleClassName?: string;
  children?: ReactNode;
}

export default function PageHeader({
  title,
  as,
  variant = "page",
  align = "left",
  subtitle,
  meta,
  accent = true,
  className = "",
  titleClassName = "mb-6",
  children,
}: PageHeaderProps) {
  return (
    <header
      className={`${
        align === "center" ? "text-center" : "text-left"
      } ${className}`}
    >
      <PageTitle
        as={as}
        variant={variant}
        align={align}
        accent={accent}
        className={titleClassName}
      >
        {title}
      </PageTitle>
      {subtitle && (
        <p className="text-on-surface-variant text-lg leading-relaxed font-light italic mb-2">
          {subtitle}
        </p>
      )}
      {meta && (
        <p className="text-outline text-xs uppercase tracking-widest font-bold mb-8">
          {meta}
        </p>
      )}
      {children}
    </header>
  );
}
