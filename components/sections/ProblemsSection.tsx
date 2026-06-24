import SectionBadge from "@/components/ui/SectionBadge";
import FeatureCard from "@/components/ui/FeatureCard";
import { problems } from "@/lib/constants";

const icons = [
  // Clock / cancellation
  <svg key="0" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} className="h-6 w-6">
    <circle cx="11" cy="13" r="7" />
    <path strokeLinecap="round" d="M11 9.5V13l2.5 1.5M8 2.5h6M18.5 7l1.5-1.5" />
  </svg>,
  // Conversation / people
  <svg key="1" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 19v-1a3 3 0 0 1 3-3h2a3 3 0 0 1 3 3v1M9 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM14.5 19v-.5a2.5 2.5 0 0 1 2.5-2.5h1a2.5 2.5 0 0 1 2.5 2.5v.5M17.5 13.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
  </svg>,
  // Thumbs down / dissatisfaction
  <svg key="2" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 14V4M3 14h2.5a1.5 1.5 0 0 1 1.5 1.5v2A2.5 2.5 0 0 0 9.5 20l.5-5h6a2 2 0 0 0 2-2.4l-1.2-6A2 2 0 0 0 15 5H7" />
  </svg>,
  // Speech bubbles / miscommunication
  <svg key="3" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8} className="h-6 w-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a4.5 4.5 0 0 1-4.5 4.5H9l-4 3v-3.4A4.5 4.5 0 0 1 3 11.5v-4A4.5 4.5 0 0 1 7.5 3h9A4.5 4.5 0 0 1 21 7.5v4Z" />
  </svg>,
];

export default function ProblemsSection() {
  return (
    <section id="problems" className="container-page flex flex-col items-center gap-6 py-14 sm:py-16 lg:gap-7 lg:py-20">
      <SectionBadge tone="red">{problems.eyebrow}</SectionBadge>

      <div className="flex max-w-3xl flex-col items-center gap-3 text-center">
        <h2 className="section-heading">
          {problems.heading}{" "}
          <span className="text-brand-red">{problems.headingHighlight}</span>{" "}
          {problems.headingSuffix}
        </h2>
        <p className="section-subheading">{problems.subheading}</p>
      </div>

      <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
        {problems.items.map((item, idx) => (
          <FeatureCard
            key={item.title}
            title={item.title}
            body={item.body}
            icon={
              <span className="flex h-[46px] w-[46px] items-center justify-center rounded-[5px] bg-brand-red">
                {icons[idx % icons.length]}
              </span>
            }
          />
        ))}
      </div>

      <div className="w-full rounded-xl2 bg-surface px-6 py-4 text-center">
        <p className="text-lg font-semibold capitalize text-brand-red sm:text-xl">
          {problems.footerLine}
        </p>
      </div>
    </section>
  );
}
