// Centralized, editable copy and data for the HeyInturi marketing site.
// Update text here rather than inside components wherever practical.

export const siteConfig = {
  name: "HeyInturi",
  description:
    "HeyInturi helps salons and barbershops remove uncertainty from the client journey using hyper-realistic AR hairstyle try-on combined with smart AI recommendations.",
  url: "https://heyinturi.com",
};

export const navLinks = [
  { label: "Try AR Experience", href: "#ar-tryon", variant: "gradient" as const },
  { label: "Contact Us", href: "#cta", variant: "solid" as const },
];

export const hero = {
  eyebrow: "Operate a smarter salon.",
  headingLines: ["Turn Browsers Into Bookings", "Before They Sit In Your Chair"],
  highlightLine: [
    { text: "Faster decisions. ", color: "default" as const },
    { text: "Higher bookings", color: "teal" as const },
    { text: ". ", color: "default" as const },
    { text: "Happier clients.", color: "red" as const },
  ],
  body: "HeyInturi helps salons and barbershops remove uncertainty from the client journey using hyper-realistic Augmented Reality (AR) hairstyle try-on combined with smart AI recommendations.",
  cta: "Try AR Experience",
};

export const videoSection = {
  badge: "Watch HeyInturi in Action",
};

export const problems = {
  eyebrow: "The problems",
  heading: "The Problems",
  headingHighlight: "Salons and Barbershops",
  headingSuffix: "face everyday",
  subheading:
    "Running a salon isn't just about skill — it's about managing uncertainty and communication.",
  items: [
    {
      title: "Late Cancellations And No-Shows",
      body: "When clients are unsure about the final result, they hesitate, reschedule, or cancel at the last minute — directly impacting daily revenue.",
    },
    {
      title: "Long In-Chair Consultations",
      body: "Stylists spend valuable chair time explaining options, clarifying expectations, and trying to align on a vision instead of delivering the service.",
    },
    {
      title: "Customer Dissatisfaction After Appointments",
      body: "When the outcome doesn't match what a client imagined, even great work can feel disappointing, leading to complaints, poor reviews, or reduced trust.",
    },
    {
      title: "Miscommunication Between Client And Stylist",
      body: "Vague references, unclear descriptions, and assumptions create friction before the service even begins.",
    },
  ],
  footerLine: "Uncertainty before the appointment causes inefficiency during and after it.",
};

export const solution = {
  eyebrow: "The Solution",
  heading: "How HeyInturi",
  headingHighlight: "Solves",
  headingSuffix: "This",
  subheading: "HeyInturi removes uncertainty before the appointment — where it matters most.",
  items: [
    {
      title: "Increase bookings by up to 40%",
      body: "When clients can see the result in advance, hesitation disappears. They commit earlier and cancel less.",
    },
    {
      title: "Reduce consultation time",
      body: "Clients arrive with a selected look already visualized, allowing stylists to focus on execution instead of explanation.",
    },
    {
      title: "Increase client satisfaction",
      body: "Seeing the outcome beforehand dramatically reduces 'this isn't what I expected' moments, leading to better reviews and repeat visits.",
    },
    {
      title: "Create clarity for everyone",
      body: "Shared visuals, saved preferences, and session history eliminate guesswork and miscommunication.",
    },
  ],
};

export const arTryOn = {
  eyebrow: "AR Hairstyle",
  headingHighlight: "AR Hairstyle",
  headingSuffix: "Try-On That Drives Business Results",
  subheading: "HeyInturi's AR try-on is not just a visual feature — it's a conversion tool.",
  left: {
    title: "Clients can",
    items: [
      "Try unlimited hairstyles and colors in real time",
      "See how a look fits their face before booking",
      "Feel confident committing to bigger changes",
    ],
  },
  right: {
    title: "For salons, this means",
    items: [
      "Fewer last-minute cancellations",
      "Faster decisions, higher-value bookings",
      "Higher-value services booked in advance",
    ],
  },
};

export const analytics = {
  eyebrow: "Salon Owners",
  headingPrefix: "Insights & Analytics for",
  headingHighlight: "Salon Owners",
  subheading: "HeyInturi gives owners visibility into what actually drives growth.",
  panelTitle: "With the analytics dashboard, you can",
  items: [
    "Track bookings and rebooking rates",
    "Identify peak hours and top services",
    "Understand client behavior and preferences",
    "Measure how AR try-on impacts conversions",
  ],
  footerLine:
    "These insights help salon owners make informed decisions — not guesses — about staffing, pricing, and services.",
};

export const pictureWords = {
  eyebrow: "Clients communication",
  heading: "A",
  headingHighlight: "picture",
  headingSuffix: "says a Thousand Words",
  subheading:
    "HeyInturi improves communication by giving both clients and stylists a shared reference point.",
  items: [
    "Clients express what they want visually, not verbally",
    "Stylists understand expectations instantly",
    "Voice-guided flows and on-screen prompts help clients navigate choices confidently",
  ],
  footerLine:
    "This clarity reduces misunderstandings, improves outcomes, and strengthens trust between stylist and client.",
};

export const pricing = {
  eyebrow: "Packages",
  headingHighlight: "Simple Packages",
  headingSuffix: "Built for Salon Growth",
  subheading:
    "HeyInturi is designed to grow with your salon — whether you're just introducing AR-powered consultations or ready to run your entire operation on one platform.",
  plans: [
    {
      id: "gold",
      name: "Gold Package",
      tagline: "The Perfect Starting Point",
      price: "$79 USD / month",
      description:
        "The Gold package is ideal for salons and barbershops that want to reduce hesitation, shorten consultations, and increase booking confidence without changing their entire workflow.",
      featuresHeading: "What's included:",
      features: [
        {
          title: "AR Hairstyle Try-On",
          body: 'Allow clients to preview cuts, colors, and styles on their own face before booking — eliminating "what if" doubts.',
        },
        {
          title: "Client Style Cards",
          body: "Save selected looks, preferences, and visual references so both client and stylist start every appointment aligned.",
        },
      ],
      whyTitle: "Why Gold works best to start:",
      whyList: [
        "Helps reduce late cancellations caused by uncertainty",
        "Shortens in-chair consultations",
        "Improves communication between client and stylist",
        "Increases confidence before the appointment",
      ],
      whyFooter:
        "For most salons, Gold delivers fast ROI by fixing the biggest problems first — without added complexity.",
      buttonLabel: "Get Started",
      style: "gold" as const,
    },
    {
      id: "platinum",
      name: "Platinum Package",
      tagline: "Built for Full Operational Control",
      price: "$199 USD / month",
      description:
        "The Platinum package is designed for salons ready to scale, optimize operations, and gain deeper insights into performance.",
      featuresHeading: "What's included:",
      features: [
        {
          title: "Everything in Gold, plus",
          body: "All the benefits of Gold, enhanced with exclusive features and added value.",
        },
        {
          title: "Smart Booking System",
          body: "Manage appointments, confirmations, and availability seamlessly.",
        },
        {
          title: "Analytics Dashboard & Insights",
          body: "Track bookings, rebooking rates, peak hours, and service performance.",
        },
        {
          title: "Voice Command",
          body: "Handle client inquiries, confirmations, and scheduling support automatically.",
        },
      ],
      bestFor:
        "Growing salons, multi-chair operations, and owners who want data-driven decision-making.",
      buttonLabel: "Contact Us",
      style: "platinum" as const,
    },
  ],
};

export const finalCta = {
  eyebrow: "Connect your salon",
  headingPrefix: "",
  headingHighlight: "HeyInturi",
  headingSuffix: "brings intuition into the salon experience",
  subheading: "Powered by AI, proven by AR, and built for measurable business growth.",
  ctaHeading: "Ready to give your",
  ctaHeadingHighlight: "Clients",
  ctaHeadingSuffix: "Confidence?",
  highlightLine: [
    { text: "Faster decisions. ", color: "default" as const },
    { text: "Higher bookings", color: "teal" as const },
    { text: ". ", color: "default" as const },
    { text: "Happier clients.", color: "red" as const },
  ],
  button: "Connect Your Salon & Barbershop Today",
};

export const footer = {
  columns: [
    {
      heading: "Company",
      links: [
        { label: "About", href: "#" },
        { label: "Blog", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
    {
      heading: "Legal",
      links: [{ label: "Privacy Policy", href: "#" }],
    },
    {
      heading: "Documents",
      links: [{ label: "Resources", href: "#" }],
    },
  ],
  copyright: "© 2026 HeyInturi Inc. All Rights Reserved.",
};
