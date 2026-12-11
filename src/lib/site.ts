export interface NavItem {
  label: string;
  href: string;
}

export const BRAND_NAME = "Cliff Matunduri";
export const FULL_LEGAL_NAME = "Cliff Matunduri Nyandusi";
export const PROFESSIONAL_DESIGNATION = "Advocate of the High Court of Kenya";
export const ADMISSION_DATE_DISPLAY = "11 December 2026";
export const ADMISSION_DATE_ISO = "2026-12-11";

export const CONTACT_EMAIL = "cliffnyandusi3@gmail.com";
export const CONTACT_PHONE_DISPLAY = "+254 725 405 914";
export const CONTACT_PHONE_HREF = "tel:+254725405914";
export const CONTACT_WHATSAPP_HREF = "https://wa.me/254725405914";

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Expertise", href: "/expertise" },
  { label: "Experience", href: "/experience" },
  { label: "Education", href: "/education" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_URL?.trim()) {
    return `https://${process.env.VERCEL_URL.trim().replace(/\/+$/, "")}`;
  }
  if (process.env.NODE_ENV === "production") {
    return "https://cliff-matunduri.advocatecliff.workers.dev";
  }
  return "http://localhost:3000";
}

export function isConfiguredProductionDomain(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
      process.env.VERCEL_URL?.trim() ||
      process.env.NODE_ENV === "production"
  );
}
