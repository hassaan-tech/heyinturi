import SectionBadge from "@/components/ui/SectionBadge";
import Button from "@/components/ui/Button";
import { finalCta } from "@/lib/constants";

const highlightColor: Record<string, string> = {
  default: "text-ink",
  teal: "text-brand-teal",
  red: "text-brand-red",
};

export default function FinalCTASection() {
  return (
    <section id="cta" className="container-page flex flex-col items-center gap-6 py-14 sm:py-16 lg:gap-7 lg:py-20">
      <SectionBadge tone="gradient">{finalCta.eyebrow}</SectionBadge>

      <div className="flex max-w-3xl flex-col items-center gap-3 text-center">
        <h2 className="section-heading">
          <span className="bg-logo-gradient bg-clip-text text-transparent">
            {finalCta.headingHighlight}
          </span>{" "}
          {finalCta.headingSuffix}
        </h2>
        <p className="section-subheading">{finalCta.subheading}</p>
      </div>

      <div className="w-full rounded-xl2 border border-brand-tealDark bg-gradient-to-r from-brand-tealLight/10 to-brand-redLight/10 px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <p className="text-2xl font-bold leading-tight sm:text-4xl">
            {finalCta.ctaHeading} <span className="text-brand-red">{finalCta.ctaHeadingHighlight}</span>{" "}
            {finalCta.ctaHeadingSuffix}
          </p>
          <p className="text-lg font-bold sm:text-2xl">
            {finalCta.highlightLine.map((part) => (
              <span key={part.text} className={highlightColor[part.color]}>
                {part.text}
              </span>
            ))}
          </p>
          <Button href="#" variant="gradient" className="w-full px-6 py-3 text-base sm:w-auto sm:text-xl md:text-2xl">
            {finalCta.button}
          </Button>
        </div>
      </div>
    </section>
  );
}
