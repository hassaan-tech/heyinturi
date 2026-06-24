import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://heyinturi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "HeyInturi — Turn Browsers Into Bookings",
    template: "%s | HeyInturi",
  },
  description:
    "HeyInturi helps salons and barbershops remove uncertainty from the client journey using hyper-realistic AR hairstyle try-on combined with smart AI recommendations.",
  keywords: [
    "AR hairstyle try-on",
    "salon software",
    "barbershop booking",
    "salon analytics",
    "augmented reality hair",
  ],
  openGraph: {
    title: "HeyInturi — Turn Browsers Into Bookings",
    description:
      "Faster decisions. Higher bookings. Happier clients. See how HeyInturi's AR hairstyle try-on helps salons and barbershops grow.",
    url: siteUrl,
    siteName: "HeyInturi",
    type: "website",
    images: [
      {
        url: "/assets/og-image.png",
        width: 1200,
        height: 630,
        alt: "HeyInturi — AR hairstyle try-on for salons and barbershops",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HeyInturi — Turn Browsers Into Bookings",
    description:
      "Faster decisions. Higher bookings. Happier clients. AR hairstyle try-on for salons and barbershops.",
    images: ["/assets/og-image.png"],
  },
  icons: {
    icon: "/assets/logo.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
