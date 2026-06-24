import SectionBadge from "@/components/ui/SectionBadge";
import FeatureCard from "@/components/ui/FeatureCard";
import { pictureWords } from "@/lib/constants";

export default function PictureWordsSection() {
  return (
    <section className="container-page flex flex-col items-center gap-6 py-14 sm:py-16 lg:gap-7 lg:py-20">
      <SectionBadge tone="red">{pictureWords.eyebrow}</SectionBadge>

      <div className="flex max-w-3xl flex-col items-center gap-3 text-center">
        <h2 className="section-heading">
          {pictureWords.heading} <span className="text-brand-red">{pictureWords.headingHighlight}</span>{" "}
          {pictureWords.headingSuffix}
        </h2>
        <p className="section-subheading">{pictureWords.subheading}</p>
      </div>

      <div className="flex w-full flex-col gap-5">
        {pictureWords.items.map((item) => (
          <FeatureCard key={item} title={item} align="center" className="py-7 sm:py-8" />
        ))}
      </div>

      <div className="w-full rounded-xl2 bg-surface px-6 py-4 text-center">
        <p className="text-lg font-semibold capitalize text-brand-red sm:text-xl">
          {pictureWords.footerLine}
        </p>
      </div>
    </section>
  );
}
