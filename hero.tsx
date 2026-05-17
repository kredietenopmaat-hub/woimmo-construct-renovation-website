import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const footerLinks = {
  diensten: [
    { label: "Renovatie", href: "#services" },
    { label: "Dakwerken", href: "#services" },
    { label: "Isolatie", href: "#services" },
    { label: "Zonnepanelen", href: "#services" },
    { label: "Laadpalen", href: "#services" },
  ],
  bedrijf: [
    { label: "Over Ons", href: "#about" },
    { label: "Projecten", href: "#projects" },
    { label: "Getuigenissen", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  regio: [
    { label: "Gent", href: "#" },
    { label: "Antwerpen", href: "#" },
    { label: "Brussel", href: "#" },
    { label: "Brugge", href: "#" },
    { label: "Leuven", href: "#" },
  ],
};

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold tracking-tight">
                WOIMMO
              </span>
            </Link>
            <p className="mt-4 text-primary-foreground/70 leading-relaxed max-w-sm">
              Uw betrouwbare partner voor renovatie, dakwerken, isolatie,
              zonnepanelen en laadpalen in België. Meer dan 15 jaar ervaring in
              kwaliteitsvolle bouwprojecten.
            </p>
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-4">Diensten</h4>
            <ul className="space-y-3">
              {footerLinks.diensten.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Bedrijf</h4>
            <ul className="space-y-3">
              {footerLinks.bedrijf.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{"Regio's"}</h4>
            <ul className="space-y-3">
              {footerLinks.regio.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} WOIMMO. Alle rechten voorbehouden.
          </p>
          <div className="flex gap-6 text-sm">
            <Link
              href="#"
              className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              Privacybeleid
            </Link>
            <Link
              href="#"
              className="text-primary-foreground/60 hover:text-primary-foreground transition-colors"
            >
              Algemene voorwaarden
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
