type SectionBadgeProps = {
  children: string;
  tone?: "red" | "teal" | "gradient";
};

const toneClasses: Record<NonNullable<SectionBadgeProps["tone"]>, string> = {
  red: "border-brand-red/70 bg-brand-red/[0.06] text-brand-red",
  teal: "border-brand-teal/70 bg-brand-tealLight/10 text-brand-teal",
  gradient:
    "border-brand-tealLight/70 bg-gradient-to-r from-brand-tealLight/10 to-brand-redLight/10 text-brand-red",
};

/**
 * Small pill-shaped label used above section headings (e.g. "The Solution").
 */
export default function SectionBadge({ children, tone = "gradient" }: SectionBadgeProps) {
  return (
    <span className={`eyebrow-badge ${toneClasses[tone]}`}>{children}</span>
  );
}
