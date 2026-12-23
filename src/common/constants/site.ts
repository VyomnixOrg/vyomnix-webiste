import type { NavItem, SocialLink } from "@/common/types";

export const SITE_NAME = "Vyomnix";
export const SITE_TAGLINE = "Modern IT & Digital Transformation Solutions";
export const SITE_DESCRIPTION =
  "Vyomnix is a modern IT solutions company delivering robust digital systems, scalable software products, and smart infrastructure to accelerate growth and future-proof your business.";
export const SITE_URL = "https://vyomnix.com";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#hero", id: "hero" },
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Why Us", href: "#why-us", id: "why-us" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/vyomnix",
    icon: "linkedin",
  },
  {
    label: "Twitter / X",
    href: "https://x.com/vyomnix",
    icon: "twitter",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/vyomnixinnovations/",
    icon: "instagram",
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596203432197",
    icon: "facebook",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@vyomnixinnovations",
    icon: "tiktok",
  },
];

export const SERVICE_LINKS: NavItem[] = [
  { label: "Custom Software", href: "#services", id: "services" },
  { label: "Cloud Infrastructure", href: "#services", id: "services" },
  { label: "Mobile Apps", href: "#services", id: "services" },
  { label: "AI Solutions", href: "#services", id: "services" },
  { label: "Smart Hardware", href: "#services", id: "services" },
  { label: "UI/UX Design", href: "#services", id: "services" },
];

export const CONTACT_INFO = {
  email: "hello@vyomnix.com",
  support: "support@vyomnix.com",
  phone: "+977 9744462929 9744462930",
  address: "Bhaktapur, Bagmati Province, Nepal",
} as const;

// Keep the configured mobile numbers separate when constructing dial links.
export const CONTACT_PHONES = CONTACT_INFO.phone
  .replace(/^\+977\s*/, "")
  .split(/\s+/)
  .map((number) => ({
    label: `+977 ${number}`,
    href: `tel:+977${number}`,
  }));
