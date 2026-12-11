export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readTime: string;
  summary: string;
  body: readonly string[];
  tags: readonly string[];
}

/**
 * Published articles and legal notes.
 * Currently empty: no articles are fabricated prior to publication.
 * Add verified articles here to populate the Insights index and /insights/[slug] pages.
 */
export const PUBLISHED_INSIGHTS: readonly InsightArticle[] = [];

export const INSIGHT_THEMES: readonly {
  title: string;
  description: string;
}[] = [
  {
    title: "Family Business Continuity & Private Mediation",
    description:
      "Reflections on succession planning, shareholder alignment, and out-of-court settlement mechanisms for family-owned enterprises.",
  },
  {
    title: "Public Benefit Organizations & Nonprofit Stewardship",
    description:
      "Regulatory commentary on compliance transitions, board accountability, and statutory obligations under Kenya's PBO framework.",
  },
  {
    title: "Corporate Governance & Company Secretarial Practice",
    description:
      "Practical notes on entity structuring, BRS statutory compliance, and board-level risk oversight for founders and directors.",
  },
  {
    title: "Data Protection & Lawtech Policy",
    description:
      "Emerging governance perspectives at the intersection of privacy regulation, digital innovation, and institutional trust.",
  },
];
