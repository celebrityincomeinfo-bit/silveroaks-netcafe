/**
 * Central business configuration.
 * -----------------------------------------------------------------------------
 * Every value marked PLACEHOLDER must be replaced with the real business detail
 * before this site goes live. Nothing here is invented — items that have not been
 * supplied are clearly labelled so they are easy to find and update.
 */

export const PLACEHOLDER = "PLACEHOLDER";

export const siteConfig = {
  name: "Silveroaks NetCafe",
  shortName: "Silveroaks",
  tagline: "Connecting You to a Smarter Digital World.",
  description:
    "Silveroaks NetCafe provides convenient internet access and professional digital services in a comfortable, technology-focused environment.",

  hero: {
    eyebrow: "Silveroaks · NetCafe",
    eyebrowRight: "Digital Services Center",
    headline: "Your Digital World,",
    headlineAccent: "Connected.",
    subheading:
      "Reliable Internet, Professional Digital Services, and Smart Technology Solutions — All Under One Roof.",
    trust: ["Reliable Service", "Modern Technology", "Customer-Focused Support"],
  },

  /** PLACEHOLDER — replace with the real phone number. */
  phone: {
    display: "+00 000 000 0000",
    isPlaceholder: true,
  },

  /** PLACEHOLDER — digits only, used to build the wa.me link. */
  whatsapp: {
    display: "+00 000 000 0000",
    number: "00000000000",
    isPlaceholder: true,
  },

  /** PLACEHOLDER — replace with the real email address. */
  email: "hello@silveroaks-netcafe.example",

  /** PLACEHOLDER — replace with the real postal address. */
  address: "Full street address to be confirmed — City, Region, Postcode",

  /** PLACEHOLDER — replace with real opening hours. */
  hours: [
    { days: "Monday — Friday", time: "Opening hours to be confirmed" },
    { days: "Saturday", time: "Opening hours to be confirmed" },
    { days: "Sunday", time: "Opening hours to be confirmed" },
  ],

  /** PLACEHOLDER — replace with a real Google Maps link. */
  mapsUrl: "#",

  /** PLACEHOLDER — replace each "#" with the real profile URL. */
  socials: [
    { label: "Facebook", url: "#" },
    { label: "Instagram", url: "#" },
    { label: "X", url: "#" },
    { label: "LinkedIn", url: "#" },
  ],

  nav: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "why", label: "Why Choose Us" },
    { id: "contact", label: "Contact" },
  ],

  /** Left channel rail index. */
  rail: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "why", label: "Why" },
    { id: "process", label: "Process" },
    { id: "contact", label: "Contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

export const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
  "Hello Silveroaks NetCafe, I would like to enquire about your services.",
)}`;
