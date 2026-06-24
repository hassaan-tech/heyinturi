import SectionBadge from "@/components/ui/SectionBadge";
import FeatureCard from "@/components/ui/FeatureCard";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { analytics } from "@/lib/constants";

export default function AnalyticsSection() {
  return (
    <section className="container-page flex flex-col items-center gap-6 py-14 sm:py-16 lg:gap-7 lg:py-20">
      <SectionBadge tone="teal">{analytics.eyebrow}</SectionBadge>

      <div className="flex max-w-3xl flex-col items-center gap-3 text-center">
        <h2 className="section-heading">
          {analytics.headingPrefix}{" "}
          <span className="text-brand-teal">{analytics.headingHighlight}</span>
        </h2>
        <p className="section-subheading">{analytics.subheading}</p>
      </div>

      <div className="flex w-full flex-col gap-4 rounded-xl2 bg-brand-gradient-vert p-4 sm:gap-5 sm:p-5">
        <h3 className="text-center text-2xl font-semibold text-white sm:text-3xl">
          {analytics.panelTitle}
        </h3>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {analytics.items.map((item) => (
            <FeatureCard
              key={item}
              title={item}
              align="center"
              tone="dark"
              className="bg-white/[0.16]"
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="relative aspect-[405/285] overflow-hidden rounded-xl">
            <ImagePlaceholder
              src="analytics-dashboard.png"
              alt="Salon analytics dashboard showing booking goals and revenue"
              width={405}
              height={285}
              fill
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[405/285] overflow-hidden rounded-xl bg-white">
            <ImagePlaceholder
              src="analytics-dashboard-2.png"
              alt="Client booking details and stylist notes panel"
              width={405}
              height={285}
              fill
              className="object-contain p-2"
            />
          </div>
          <div className="relative aspect-[405/285] overflow-hidden rounded-xl">
            <ImagePlaceholder
              src="analytics-dashboard-3.png"
              alt="Revenue trend chart for the last seven days"
              width={405}
              height={285}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <p className="max-w-4xl text-center text-base font-bold sm:text-xl">
        {analytics.footerLine}
      </p>
    </section>
  );
}
