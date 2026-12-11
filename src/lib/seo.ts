import type { Metadata } from "next";
import { BRAND_NAME, PROFESSIONAL_DESIGNATION, getSiteUrl } from "@/lib/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  image = "/og-image.png",
}: PageMetadataOptions): Metadata {
  const fullTitle =
    path === "/"
      ? `${BRAND_NAME} | ${PROFESSIONAL_DESIGNATION}`
      : `${title} | ${BRAND_NAME}`;

  const siteUrl = getSiteUrl();
  const canonicalUrl = path === "/" ? siteUrl : `${siteUrl}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "profile",
      locale: "en_KE",
      url: canonicalUrl,
      siteName: `${BRAND_NAME} — ${PROFESSIONAL_DESIGNATION}`,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${BRAND_NAME}, ${PROFESSIONAL_DESIGNATION}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
