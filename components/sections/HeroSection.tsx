import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { hero } from "@/lib/constants";

const highlightColor: Record<string, string> = {
  default: "text-ink",
  teal: "text-brand-teal",
  red: "text-brand-red",
};

export default function HeroSection() {
  return (
    <section className="container-page flex flex-col items-center gap-12 py-14 sm:py-16 lg:flex-row lg:items-center lg:gap-10 lg:py-20">
      {/* Left: copy */}
      <div className="flex w-full max-w-xl flex-col items-start gap-8 lg:max-w-none lg:flex-1">
        <div className="flex flex-col items-start gap-3">
          <p className="text-3xl font-bold leading-tight text-ink sm:text-4xl md:text-[60px] md:leading-[1.05] md:tracking-[-1.5px]">
            {hero.eyebrow}
          </p>
          <h1 className="text-2xl font-semibold capitalize leading-tight text-ink sm:text-3xl md:text-[40px]">
            {hero.headingLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="text-lg font-bold leading-snug sm:text-2xl">
            {hero.highlightLine.map((part) => (
              <span key={part.text} className={highlightColor[part.color]}>
                {part.text}
              </span>
            ))}
          </p>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg md:text-xl">
            {hero.body}
          </p>
        </div>

        <Button href="#ar-tryon" variant="gradient" className="px-6 py-3 text-lg sm:text-xl md:text-2xl">
          {hero.cta}
        </Button>
      </div>

      {/* Right: phone mockup with before/after cards */}
      <div className="relative flex w-full max-w-md flex-1 items-center justify-center py-6 lg:max-w-[588px] lg:py-0">
        <div className="relative h-[420px] w-[320px] sm:h-[520px] sm:w-[400px] lg:h-[602px] lg:w-[455px]">
          <ImagePlaceholder
            src="hero-phone-mockup.png"
            alt="HeyInturi app showing an AR hairstyle before-and-after comparison on a phone"
            width={455}
            height={602}
            fill
            className="rounded-[24px] object-contain"
            priority
          />

         
        </div>
      </div>
    </section>
  );
}
