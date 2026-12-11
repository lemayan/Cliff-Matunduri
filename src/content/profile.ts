export interface PortraitAsset {
  src: string;
  width: number;
  height: number;
  aspectClass: "aspect-[4/5]" | "aspect-[3/4]";
  alt: string;
  caption: string;
}

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  summary: string;
  highlights: readonly string[];
  tags: readonly string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  qualification: string;
  period: string;
  distinction?: string;
  category: string;
  focusNote: string;
}

export interface ExpertiseArea {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  lead: string;
  capabilities: readonly string[];
}

export const PORTRAITS: Record<
  "hero" | "about" | "editorial" | "admissionCelebration" | "admissionFormal",
  PortraitAsset
> = {
  hero: {
    src: "/images/cliff-hero-portrait.jpg",
    width: 1024,
    height: 1279,
    aspectClass: "aspect-[4/5]",
    alt: "Portrait of Cliff Matunduri, Advocate of the High Court of Kenya, in a dark pinstripe double-breasted suit",
    caption: "Cliff Matunduri — Advocate of the High Court of Kenya",
  },
  about: {
    src: "/images/cliff-about-portrait.jpg",
    width: 988,
    height: 1234,
    aspectClass: "aspect-[4/5]",
    alt: "Seated studio portrait of Cliff Matunduri, Advocate of the High Court of Kenya, looking calmly toward the camera",
    caption: "Thoughtful counsel grounded in institutional clarity and governance rigor",
  },
  editorial: {
    src: "/images/cliff-editorial-portrait.jpg",
    width: 1024,
    height: 1280,
    aspectClass: "aspect-[4/5]",
    alt: "Full-length formal studio portrait of Cliff Matunduri in tailored pinstripe suiting",
    caption: "Advisory discipline across corporate, nonprofit, and dispute-resolution mandates",
  },
  admissionCelebration: {
    src: "/images/cliff-admission-celebration.jpg",
    width: 960,
    height: 1280,
    aspectClass: "aspect-[3/4]",
    alt: "Cliff Matunduri smiling in ceremonial Advocate of the High Court of Kenya wig, bands, and black gown",
    caption: "Admitted to the Bar as an Advocate of the High Court of Kenya — 11 December 2026",
  },
  admissionFormal: {
    src: "/images/cliff-admission-formal.jpg",
    width: 960,
    height: 1280,
    aspectClass: "aspect-[3/4]",
    alt: "Formal portrait of Cliff Matunduri wearing the judicial wig, bands, and gown of an Advocate of the High Court of Kenya",
    caption: "Sworn commitment to professional integrity, ethics, and the rule of law",
  },
};

export const HERO_CONTENT = {
  eyebrow: "Advocate of the High Court of Kenya",
  headline: "Law. Governance. Institutional Integrity.",
  introduction:
    "Cliff Matunduri advises enterprises, family-owned businesses, startups, and public benefit organizations across corporate governance, regulatory compliance, company secretarial practice, data protection, and private dispute resolution.",
  primaryCta: { label: "Explore Profile", href: "/about" },
  secondaryCta: { label: "Make an Inquiry", href: "/contact" },
};

export const PRACTICE_PILLARS: readonly {
  title: string;
  description: string;
  href: string;
}[] = [
  {
    title: "Corporate & Secretarial Governance",
    description:
      "Entity structuring, Business Registration Service (BRS) incorporation and filings for companies limited by shares and guarantee, commercial drafting, and board advisory support.",
    href: "/expertise#corporate-secretarial",
  },
  {
    title: "Family Business Mediation & Continuity",
    description:
      "Confidential mediation, negotiation, stakeholder alignment, and succession-oriented governance advisory designed to resolve commercial and familial friction without destructive litigation.",
    href: "/expertise#family-mediation",
  },
  {
    title: "PBO, Nonprofit & Risk Compliance",
    description:
      "Regulatory guidance under the Public Benefit Organizations (PBO) framework, internal policy controls, data protection compliance, and board-level governance risk mitigation.",
    href: "/expertise#pbo-nonprofit",
  },
];

export const ABOUT_CONTENT = {
  leadHeading: "Precision in counsel. Stewardship in governance.",
  paragraphs: [
    "Cliff Matunduri Nyandusi, professionally known as Cliff Matunduri, is an Advocate of the High Court of Kenya whose practice bridges corporate legal advisory, institutional governance, alternative dispute resolution, and regulatory compliance.",
    "Practising as an Associate at Hashim & Lesaigor Associates Advocates, he works alongside founders, boards, family-owned enterprises, startups, and nonprofit institutions on business structuring, investments and fundraising documentation, statutory filings through the Business Registration Service (BRS), labour and commercial dispute settlement, land and conveyancing support, and data protection readiness.",
    "Alongside private practice, Cliff leads policy and civic governance initiatives at Innovate4Change, organizing stakeholder dialogues and research that strengthen institutional accountability and public participation. His perspective on modern regulation has also been shaped by legal-technology research within Lawyers Hub’s Africa Lawtech Programme and early judicial exposure at the Milimani Law Courts.",
    "Informed by legal training at the Catholic University of Eastern Africa and the Kenya School of Law, specialized data protection training at Strathmore University, and ongoing Certified Secretaries preparation at KCA University, he approaches every mandate with discretion, clarity, and enduring institutional focus.",
  ],
  philosophyPoints: [
    {
      label: "Preventive Governance",
      detail:
        "Designing clear constitutional documents, internal controls, and compliance calendars before friction escalates into costly disputes.",
    },
    {
      label: "Constructive Resolution",
      detail:
        "Prioritizing structured negotiation and mediation—particularly in employment and family-enterprise settings—to preserve value and working relationships.",
    },
    {
      label: "Modern Regulatory Fluency",
      detail:
        "Integrating company secretarial discipline, PBO statutory compliance, and data protection standards into practical advice for evolving organizations.",
    },
  ],
  admissionSection: {
    eyebrow: "11 December 2026",
    heading: "A defining milestone. A continuing commitment.",
    body: [
      "On 11 December 2026, Cliff Matunduri was formally admitted to the Roll of Advocates as an Advocate of the High Court of Kenya.",
      "This milestone marks the transition from intensive vocational formation, judicial attachment, and holding over in legal practice into full standing at the Kenyan Bar—carrying forward a disciplined commitment to legal clarity, ethical stewardship, and institutional service.",
    ],
  },
};

export const EXPERTISE_AREAS: readonly ExpertiseArea[] = [
  {
    id: "family-mediation",
    number: "01",
    title: "Private Mediation & Family Business Governance",
    shortTitle: "Family Business & Mediation",
    lead: "Discreet dispute resolution and governance architecture tailored to the continuity and stewardship of family-owned enterprises.",
    capabilities: [
      "Private mediation and out-of-court dispute resolution",
      "Structured negotiation and commercial settlement processes",
      "Family business governance frameworks and stakeholder alignment",
      "Conflict management across founding generations and shareholders",
      "Succession and governance continuity advisory support",
    ],
  },
  {
    id: "corporate-secretarial",
    number: "02",
    title: "Corporate Advisory & Company Secretarial Services",
    shortTitle: "Corporate & Secretarial",
    lead: "End-to-end corporate structuring, statutory maintenance, and board support for startups, private companies, and entities limited by guarantee.",
    capabilities: [
      "Registration and maintenance of companies limited by shares and guarantee via the Business Registration Service (BRS)",
      "Corporate structuring, investments, and fundraising legal support",
      "Drafting and review of commercial agreements, resolutions, and legal advisory opinions",
      "Regulatory filings, statutory compliance, and corporate record stewardship",
      "Board support and ongoing corporate governance advisory",
    ],
  },
  {
    id: "pbo-nonprofit",
    number: "03",
    title: "Charities, Nonprofits & PBO Regulatory Advisory",
    shortTitle: "Charities & PBO Law",
    lead: "Governance and statutory compliance advisory enabling charities, foundations, and public benefit organizations to operate with institutional integrity.",
    capabilities: [
      "Regulatory obligations and compliance under the Public Benefit Organizations (PBO) framework",
      "Nonprofit governance structures and constitution alignment",
      "Organizational policy development and governance advisory",
      "Stakeholder engagement and accountability frameworks",
      "Advisory support for community initiatives and civic engagement programs",
    ],
  },
  {
    id: "quality-risk",
    number: "04",
    title: "Quality, Governance & Risk Management",
    shortTitle: "Quality & Risk Management",
    lead: "Systematic identification and mitigation of legal, statutory, and continuity risks across corporate boards and growing organizations.",
    capabilities: [
      "Institutional governance risk assessment and compliance monitoring",
      "Internal controls and organizational policy framework design",
      "Dispute and conflict risk prevention for family-owned businesses",
      "Succession and operational continuity risk planning",
      "Board-level risk reporting for statutory filings and corporate records",
      "Continuous improvement of internal governance and compliance processes",
    ],
  },
  {
    id: "data-lawtech",
    number: "05",
    title: "Data Protection & Legal Technology Governance",
    shortTitle: "Data Protection & Lawtech",
    lead: "Practical regulatory guidance at the convergence of privacy obligations, digital governance, and emerging legal-technology frameworks.",
    capabilities: [
      "Client advisory on data protection compliance and risk mitigation",
      "Governance alignment for startups and technology-enabled enterprises",
      "Legal and regulatory research across technology, innovation, and public policy",
      "Cross-disciplinary policy translation with regulators and technology practitioners",
    ],
  },
  {
    id: "dispute-commercial",
    number: "06",
    title: "Dispute Resolution, Employment & Commercial Practice",
    shortTitle: "Dispute & Commercial",
    lead: "Grounded practical representation and transactional support across workplace disputes, arbitration, commercial matters, and property transactions.",
    capabilities: [
      "Participation in mediation and negotiation for labour-related disputes and settlements",
      "Support across arbitration proceedings and commercial dispute preparation",
      "Employment advisory and workplace regulatory compliance",
      "Assistance in commercial, land, and conveyancing transactions",
      "Preparation of legal research, pleadings, and formal advisory opinions",
    ],
  },
];

export const EXPERIENCE_ITEMS: readonly ExperienceEntry[] = [
  {
    id: "hashim-lesaigor",
    organization: "Hashim & Lesaigor Associates Advocates",
    role: "Associate",
    period: "January 2026 – Present",
    summary:
      "Advising corporate, startup, and nonprofit clients across structuring, statutory compliance, dispute resolution, commercial drafting, and regulatory risk—continuing with the firm through holding over and into full admission to the Bar.",
    highlights: [
      "Advise clients on legal compliance, corporate governance, investments, fundraising, and business structuring matters.",
      "Support registration and maintenance of companies limited by shares and companies limited by guarantee through the Business Registration Service (BRS).",
      "Advise organizations on regulatory obligations under the Public Benefit Organizations (PBO) framework and applicable statutory regimes.",
      "Participate in mediation and negotiation processes, including labour-related disputes and out-of-court settlements.",
      "Assist in arbitration, employment, commercial, land, and conveyancing matters while ensuring strict regulatory compliance.",
      "Draft and review commercial agreements, corporate documentation, and legal advisory opinions.",
      "Advise clients on data protection, risk management, and corporate compliance frameworks.",
    ],
    tags: ["Corporate Advisory", "BRS & PBO", "Mediation & Arbitration", "Data Protection"],
  },
  {
    id: "innovate4change",
    organization: "Innovate4Change",
    role: "Project Lead",
    period: "April 2024 – Present",
    summary:
      "Leading a youth-centered policy and governance initiative dedicated to civic participation, legislative innovation, and accountable institutional dialogue.",
    highlights: [
      "Lead a youth-focused policy and governance initiative promoting civic participation, legislative innovation, and stakeholder engagement.",
      "Provide policy advisory services and coordinate governance-focused programs addressing social and institutional challenges.",
      "Organize stakeholder forums, policy discussions, and leadership initiatives advancing accountability, transparency, and public participation.",
      "Lead research and publication initiatives addressing governance, law, policy, and community development issues.",
    ],
    tags: ["Policy Advisory", "Civic Governance", "Stakeholder Forums", "Research"],
  },
  {
    id: "lawyers-hub",
    organization: "Lawyers Hub",
    role: "Africa Lawtech Programme",
    period: "March 2024 – July 2024",
    summary:
      "Contributed legal and regulatory research within a pan-African ecosystem examining the intersection of law, technology, and institutional innovation.",
    highlights: [
      "Conducted legal and regulatory research on emerging issues at the intersection of law, technology, governance, and innovation.",
      "Supported implementation of projects involving legal innovation, stakeholder engagement, and policy development.",
      "Collaborated with legal practitioners, technology professionals, regulators, and innovators to promote knowledge sharing and capacity building.",
    ],
    tags: ["Lawtech Research", "Regulatory Policy", "Legal Innovation"],
  },
  {
    id: "milimani-courts",
    organization: "Milimani Law Courts",
    role: "Court Attachment",
    period: "Judicial Attachment Experience",
    summary:
      "Gained foundational litigation and courtroom exposure observing judicial administration, case preparation, and procedural practice across divisions.",
    highlights: [
      "Conducted legal research, drafted legal documents, and observed court proceedings across diverse areas of law.",
      "Assisted with case preparation, client interactions, and court administration processes.",
    ],
    tags: ["Court Procedure", "Legal Research", "Case Preparation"],
  },
];

export const BAR_ADMISSION_MILESTONE = {
  title: "Admission to the Roll of Advocates",
  designation: "Advocate of the High Court of Kenya",
  date: "11 December 2026",
  description:
    "Formally admitted to the Kenyan Bar as an Advocate of the High Court of Kenya—marking the culmination of academic legal study, postgraduate vocational training at the Kenya School of Law, and practical formation in chambers.",
};

export const EDUCATION_ITEMS: readonly EducationEntry[] = [
  {
    id: "strathmore-cipts",
    institution: "Strathmore University",
    qualification: "CIPTs Data Protection",
    period: "July 2026 – August 2026",
    category: "Specialist Regulatory Training",
    focusNote:
      "Focused training in data protection frameworks, compliance, and privacy governance.",
  },
  {
    id: "kenya-school-of-law",
    institution: "Kenya School of Law",
    qualification: "Post-Graduate Diploma in Law",
    period: "2026",
    category: "Vocational Legal Training",
    focusNote:
      "Vocational postgraduate legal training preceding admission to the Roll of Advocates on 11 December 2026.",
  },
  {
    id: "kca-university",
    institution: "KCA University",
    qualification: "Professional Course in Certified Secretaries",
    period: "May 2021 – Present",
    category: "Corporate Secretarial & Governance",
    focusNote:
      "Professional qualification track in corporate governance, statutory compliance, and company secretarial practice.",
  },
  {
    id: "cuea-llb",
    institution: "Catholic University of Eastern Africa",
    qualification: "Bachelor's Degree in Law",
    distinction: "Second Class Upper Division",
    period: "Commenced September 2020",
    category: "Undergraduate Legal Education",
    focusNote:
      "Foundational legal education awarded with Second Class Upper Division honours.",
  },
  {
    id: "moi-forces-academy",
    institution: "Moi Forces Academy",
    qualification: "Kenya Certificate of Secondary Education",
    distinction: "Grade: B+",
    period: "2016 – 2019",
    category: "Secondary Education",
    focusNote: "Secondary education completed prior to university legal studies.",
  },
];
