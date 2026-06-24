import { footer } from "@/lib/constants";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";

export default function Footer() {
  return (
    <footer className="bg-white px-5 pb-8 pt-10 sm:px-6 lg:px-20">
      <div className="container-page flex flex-col gap-14 sm:gap-16">
        <div className="flex flex-col items-start gap-10 sm:flex-row sm:justify-between sm:gap-8">
          <div className="flex items-center gap-2">
            <ImagePlaceholder
              src="footer-logo.svg"
              alt="HeyInturi logo"
              width={160}
              height={160}
            />
            
          </div>

          <div className="grid grid-cols-2 gap-8 sm:flex sm:gap-16 lg:gap-36">
            {footer.columns.map((col) => (
              <div key={col.heading} className="flex flex-col gap-3">
                <p className="text-sm font-bold tracking-tight text-brand-red">{col.heading}</p>
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-sm text-ink/80 hover:text-brand-teal"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-sm text-ink/70 sm:text-left">{footer.copyright}</p>
      </div>
    </footer>
  );
}
