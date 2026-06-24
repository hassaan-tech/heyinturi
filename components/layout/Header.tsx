"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

const navLinks = [
  { label: "Problems", href: "#problems" },
  { label: "Solution", href: "#solution" },
  { label: "AR Try-On", href: "#ar-tryon" },
  { label: "Pricing", href: "#pricing" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/80 backdrop-blur-[10px]">
      <div className="container-page flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2" aria-label="HeyInturi home">
          <span
            className="bg-logo-gradient bg-clip-text text-2xl font-bold text-transparent"
            style={{ WebkitBackgroundClip: "text" }}
          >
            HeyInturi
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-brand-teal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Button href="#ar-tryon" variant="gradient" className="px-4 py-2 text-sm">
            Try AR Experience
          </Button>
          <Button href="#cta" variant="solid" className="px-4 py-2 text-sm">
            Contact Us
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-5 w-5"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu panel */}
      {open ? (
        <div id="mobile-menu" className="border-t border-black/5 bg-white lg:hidden">
          <nav className="container-page flex flex-col gap-4 py-5" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-medium text-ink/80"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-2">
              <Button href="#ar-tryon" variant="gradient" className="w-full text-sm">
                Try AR Experience
              </Button>
              <Button href="#cta" variant="solid" className="w-full text-sm">
                Contact Us
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
