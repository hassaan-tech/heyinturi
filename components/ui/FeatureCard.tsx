import { ReactNode } from "react";

type FeatureCardProps = {
  title: string;
  body?: string;
  icon?: ReactNode;
  tone?: "light" | "dark" | "white";
  align?: "left" | "center";
  className?: string;
};

const toneClasses: Record<NonNullable<FeatureCardProps["tone"]>, string> = {
  light: "bg-surface text-ink",
  dark: "bg-black/[0.12] text-white",
  white: "bg-white text-ink",
};

/**
 * Generic rounded card used across the Problems, Solution, AR, Analytics
 * and Picture-Words sections for repeated title + body content blocks.
 */
export default function FeatureCard({
  title,
  body,
  icon,
  tone = "light",
  align = "left",
  className = "",
}: FeatureCardProps) {
  return (
    <div
      className={`rounded-xl2 px-6 py-6 sm:px-7 sm:py-8 ${toneClasses[tone]} ${
        align === "center" ? "text-center" : "text-left"
      } ${className}`}
    >
      {icon ? <div className="mb-3 flex justify-center sm:justify-start">{icon}</div> : null}
      <h3
        className={`text-lg sm:text-xl font-semibold capitalize ${
          align === "center" ? "text-center" : ""
        }`}
      >
        {title}
      </h3>
      {body ? (
        <p
          className={`mt-2 text-sm sm:text-base leading-relaxed ${
            tone === "light" || tone === "white" ? "text-muted" : "text-white/90"
          } ${align === "center" ? "text-center" : ""}`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}
