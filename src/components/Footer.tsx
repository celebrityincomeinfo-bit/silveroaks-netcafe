import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { services } from "@/data/services";
import { siteConfig, whatsappUrl } from "@/data/siteConfig";
import { scrollToSection } from "@/hooks/useScroll";
import { Logo } from "@/components/primitives";

const quickLinks = siteConfig.nav;

export default function Footer() {
  const year = new Date().getFullYear();

  const contactRows = [
    { icon: Phone, label: siteConfig.phone.display, href: `tel:${siteConfig.phone.display.replace(/[^\d+]/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", href: whatsappUrl },
    { icon: Mail, label: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: MapPin, label: siteConfig.address, href: siteConfig.mapsUrl },
  ];

  return (
    <footer className="relative border-t border-hair bg-panel">
      <div className="mx-auto max-w-[1360px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-[38ch] text-[14.5px] leading-[1.75] text-muted">
              {siteConfig.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2.5">
              {siteConfig.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target={s.url.startsWith("http") ? "_blank" : undefined}
                  rel={s.url.startsWith("http") ? "noreferrer noopener" : undefined}
                  title={s.url === "#" ? "Placeholder — add your profile URL" : undefined}
                  className="inline-flex items-center gap-1.5 rounded-full border border-hair px-4 py-2 text-[12.5px] text-muted transition-all duration-300 hover:border-signal/60 hover:text-frost"
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h2 className="u-label text-[9.5px] text-signal">Quick Links</h2>
            <ul className="mt-6 space-y-3.5">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="link-underline text-[14.5px] text-muted transition-colors duration-300 hover:text-fg"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-3">
            <h2 className="u-label text-[9.5px] text-signal">Services</h2>
            <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {services.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="link-underline text-left text-[14.5px] text-muted transition-colors duration-300 hover:text-fg"
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="u-label text-[9.5px] text-signal">Contact</h2>
            <ul className="mt-6 space-y-4">
              {contactRows.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                    className="group flex items-start gap-3 text-[14.5px] leading-snug text-muted transition-colors duration-300 hover:text-fg"
                  >
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-signal"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="min-w-0 break-words">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 border-t border-hair pt-7">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <p className="u-label text-[9.5px] leading-[1.9] text-muted/70">
              © {year} {siteConfig.name} · All rights reserved
            </p>
            <p className="font-display text-[14.5px] font-medium tracking-[-0.01em] text-frost">
              {siteConfig.tagline}
            </p>
            <p className="u-label text-[8.5px] leading-[1.9] text-muted/45">
              Frontend demonstration build
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
