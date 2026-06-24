import SectionBadge from "@/components/ui/SectionBadge";
import PricingCard from "@/components/ui/PricingCard";
import { pricing } from "@/lib/constants";

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="container-page flex flex-col items-center gap-6 py-14 sm:py-16 lg:gap-8 lg:py-20"
    >
      <SectionBadge tone="red">{pricing.eyebrow}</SectionBadge>

      <div className="flex max-w-3xl flex-col items-center gap-3 text-center">
        <h2 className="section-heading">
          <span className="bg-gradient-to-r from-brand-tealLight to-brand-redLight bg-clip-text text-transparent">
            {pricing.headingHighlight}
          </span>{" "}
          {pricing.headingSuffix}
        </h2>
        <p className="section-subheading">{pricing.subheading}</p>
      </div>

      <div className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-5">
        {pricing.plans.map((plan) => (
          <PricingCard
            key={plan.id}
            name={plan.name}
            tagline={plan.tagline}
            price={plan.price}
            description={plan.description}
            featuresHeading={plan.featuresHeading}
            features={plan.features}
            buttonLabel={plan.buttonLabel}
            style={plan.style}
            whyTitle={"whyTitle" in plan ? plan.whyTitle : undefined}
            whyList={"whyList" in plan ? plan.whyList : undefined}
            whyFooter={"whyFooter" in plan ? plan.whyFooter : undefined}
            bestFor={"bestFor" in plan ? plan.bestFor : undefined}
          />
        ))}
      </div>
    </section>
  );
}
