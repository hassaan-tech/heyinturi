import SectionBadge from "@/components/ui/SectionBadge";
import FeatureCard from "@/components/ui/FeatureCard";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { arTryOn } from "@/lib/constants";

export default function ARTryOnSection() {
  return (
    <section
      id="ar-tryon"
      className="container-page flex flex-col items-center gap-6 py-14 sm:py-16 lg:gap-7 lg:py-20"
    >
      <SectionBadge tone="red">{arTryOn.eyebrow}</SectionBadge>

      <div className="flex max-w-3xl flex-col items-center gap-3 text-center">
        <h2 className="section-heading">
          <span className="bg-logo-gradient bg-clip-text text-transparent">
            {arTryOn.headingHighlight}
          </span>{" "}
          {arTryOn.headingSuffix}
        </h2>
        <p className="section-subheading">{arTryOn.subheading}</p>
      </div>

      <div className="grid w-full grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-5">
        {/* Left: light card */}
        <div className="flex flex-col items-center gap-4 rounded-xl2 border border-gray-200 p-4 sm:p-5">
          <h3 className="text-2xl font-semibold sm:text-3xl">{arTryOn.left.title}</h3>
          {arTryOn.left.items.map((item) => (
            <FeatureCard key={item} title={item} align="center" className="w-full" />
          ))}
          <div className="relative h-[420px] w-full overflow-hidden rounded-xl bg-white sm:h-[479px]">
            <ImagePlaceholder
              src="ar-clients-app.png"
              alt="Client view of the HeyInturi AR hairstyle try-on app"
              width={602}
              height={479}
              fill
              className="object-contain p-3"
            />
          </div>
        </div>

        {/* Right: gradient card */}
        <div className="flex flex-col items-center gap-4 rounded-xl2 bg-gradient-to-r from-brand-tealDark to-brand-redLight p-4 sm:p-5">
          <h3 className="text-2xl font-semibold text-white sm:text-3xl">{arTryOn.right.title}</h3>
          {arTryOn.right.items.map((item) => (
            <FeatureCard key={item} title={item} align="center" tone="dark" className="w-full" />
          ))}
          <div className="relative h-[420px] w-full overflow-hidden rounded-xl bg-white sm:h-[479px]">
            <ImagePlaceholder
              src="ar-salons-dashboard.png"
              alt="Salon dashboard view with bookings and AR conversion analytics"
              width={602}
              height={479}
              fill
              className="object-contain p-3"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
