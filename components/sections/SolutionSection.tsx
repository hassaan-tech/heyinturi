import SectionBadge from "@/components/ui/SectionBadge";
import FeatureCard from "@/components/ui/FeatureCard";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { solution } from "@/lib/constants";

export default function SolutionSection() {
  return (
    <section id="solution" className="container-page flex flex-col items-center gap-6 py-14 sm:py-16 lg:gap-7 lg:py-20">
      <SectionBadge tone="gradient">{solution.eyebrow}</SectionBadge>

      <div className="flex max-w-3xl flex-col items-center gap-3 text-center">
        <h2 className="section-heading">
          {solution.heading} <span className="text-brand-teal">{solution.headingHighlight}</span>{" "}
          {solution.headingSuffix}
        </h2>
        <p className="section-subheading">{solution.subheading}</p>
      </div>

      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-5">
        {/* Bullet list */}
        <div className="flex flex-col gap-5">
          {solution.items.map((item) => (
            <FeatureCard key={item.title} title={item.title} body={item.body} />
          ))}
        </div>

        {/* Image collage */}
         <div className="relative flex w-full max-w-md flex-1 items-center justify-center py-6 lg:max-w-[588px] lg:py-0">
                <div className="relative h-[420px] w-[320px] sm:h-[520px] sm:w-[400px] lg:h-[602px] lg:w-[455px]">
                  <ImagePlaceholder
                    src="solve-phone-mockup.png"
                    alt="HeyInturi app showing an AR hairstyle before-and-after comparison on a phone"
                    width={455}
                    height={602}
                    fill
                    className="rounded-[24px] object-contain"
                    priority
                  />
        
                 
                </div>
              </div>
      </div>
    </section>
  );
}
