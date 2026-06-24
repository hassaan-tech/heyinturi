import Button from "@/components/ui/Button";

type PlanFeature = { title: string; body: string };

type PricingCardProps = {
  name: string;
  tagline: string;
  price: string;
  description: string;
  featuresHeading: string;
  features: PlanFeature[];
  buttonLabel: string;
  style: "gold" | "platinum";
  whyTitle?: string;
  whyList?: string[];
  whyFooter?: string;
  bestFor?: string;
};

const containerStyles: Record<PricingCardProps["style"], string> = {
  gold: "bg-gradient-to-r from-brand-tealDark to-brand-redLight",
  platinum: "bg-platinum-gradient",
};

const featureCardStyles: Record<PricingCardProps["style"], string> = {
  gold: "bg-black/20",
  platinum: "bg-white/[0.12]",
};

/**
 * Large pricing card used for the Gold and Platinum packages.
 * Visual treatment (gradient direction, feature tile tint) is driven by `style`.
 */
export default function PricingCard({
  name,
  tagline,
  price,
  description,
  featuresHeading,
  features,
  buttonLabel,
  style,
  whyTitle,
  whyList,
  whyFooter,
  bestFor,
}: PricingCardProps) {
  return (
    <div
      className={`flex h-full flex-col justify-between rounded-xl2 px-5 py-8 sm:px-8 sm:py-10 text-white ${containerStyles[style]}`}
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3">
          <h3 className="text-3xl sm:text-4xl md:text-[48px] font-bold leading-tight">{name}</h3>
          <p className="text-base sm:text-lg md:text-xl">{tagline}</p>
        </div>
        <p className="text-3xl sm:text-4xl font-bold">{price}</p>
        <p className="text-base sm:text-lg leading-relaxed">{description}</p>

        <p className="text-lg sm:text-xl font-bold">{featuresHeading}</p>

        <div className="flex flex-col gap-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`flex flex-col gap-2 rounded-xl2 px-5 py-5 sm:px-7 sm:py-6 ${featureCardStyles[style]}`}
            >
              <h4 className="text-center text-lg sm:text-xl font-semibold capitalize">
                {feature.title}
              </h4>
              <p className="text-sm sm:text-base leading-relaxed text-white/90">{feature.body}</p>
            </div>
          ))}
        </div>

        {whyTitle && whyList ? (
          <div className="flex flex-col gap-2 rounded-xl2 bg-white px-5 py-5 sm:px-7 sm:py-6 text-ink">
            <p className="font-bold text-brand-red text-lg sm:text-xl">{whyTitle}</p>
            <ul className="list-disc space-y-1 pl-5 text-sm sm:text-base leading-relaxed">
              {whyList.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {whyFooter ? (
              <p className="pt-1 text-sm sm:text-base font-bold text-[#058383]">{whyFooter}</p>
            ) : null}
          </div>
        ) : null}

        {bestFor ? (
          <div className="flex flex-col gap-1 text-sm sm:text-base leading-relaxed">
            <p className="font-bold">Best for:</p>
            <p>{bestFor}</p>
          </div>
        ) : null}
      </div>

      <Button variant="solid" className="mt-8 w-full !bg-white !text-[#2d8383] text-xl sm:text-2xl font-bold py-3.5">
        {buttonLabel}
      </Button>
    </div>
  );
}
