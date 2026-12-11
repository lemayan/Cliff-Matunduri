import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  FULL_LEGAL_NAME,
  PROFESSIONAL_DESIGNATION,
  getSiteUrl,
} from "@/lib/site";

export function StructuredData() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${BRAND_NAME} — ${PROFESSIONAL_DESIGNATION}`,
        description:
          "Personal portfolio of Cliff Matunduri, Advocate of the High Court of Kenya.",
        inLanguage: "en-KE",
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: BRAND_NAME,
        alternateName: FULL_LEGAL_NAME,
        jobTitle: PROFESSIONAL_DESIGNATION,
        description:
          "Advocate of the High Court of Kenya practising across corporate governance, company secretarial services, Public Benefit Organizations compliance, data protection, and alternative dispute resolution.",
        url: siteUrl,
        image: `${siteUrl}/images/cliff-hero-portrait.jpg`,
        email: `mailto:${CONTACT_EMAIL}`,
        telephone: CONTACT_PHONE_DISPLAY,
        worksFor: {
          "@type": "Organization",
          name: "Hashim & Lesaigor Associates Advocates",
        },
        alumniOf: [
          {
            "@type": "CollegeOrUniversity",
            name: "Kenya School of Law",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Catholic University of Eastern Africa",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "Strathmore University",
          },
          {
            "@type": "CollegeOrUniversity",
            name: "KCA University",
          },
        ],
        knowsAbout: [
          "Corporate Governance",
          "Company Secretarial Services",
          "Private Mediation",
          "Family Business Governance",
          "Public Benefit Organizations Compliance",
          "Quality and Risk Management",
          "Data Protection",
          "Alternative Dispute Resolution",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
