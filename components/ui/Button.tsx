import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from "react";

type CommonProps = {
  children: ReactNode;
  variant?: "gradient" | "solid" | "outline";
  className?: string;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  gradient:
    "bg-gradient-to-r from-brand-tealDark to-brand-redLight text-white shadow-cta hover:shadow-lg",
  solid: "bg-brand-teal text-white hover:bg-brand-tealDark",
  outline:
    "bg-white text-brand-teal border border-brand-teal hover:bg-brand-teal/5",
};

/**
 * Reusable pill-shaped call-to-action button.
 * Renders as an <a> when `href` is provided, otherwise a <button>.
 */
export default function Button({
  children,
  variant = "gradient",
  className = "",
  href,
  ...rest
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-pill px-6 py-2.5 sm:py-3 text-base sm:text-lg font-semibold transition-transform duration-200 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-teal ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
