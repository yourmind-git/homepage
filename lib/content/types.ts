export type FaqItem = {
  question: string;
  answer: string;
};

export type Stat = {
  value: string;
  label: string;
  source?: string;
};

export type OfferCard = {
  icon: string;
  iconWidth: number;
  iconHeight: number;
  eyebrow: string;
  title: string;
  body: string;
  youGet: string;
  time: string;
  extraLabel: string;
  extra: string;
  cta: string;
  href: string;
};

export type ServiceCard = OfferCard & {
  image: string;
  imageAlt: string;
};

export type CaseCard = {
  slug: string;
  tag: string;
  metric: string;
  metricLabel: string;
  title: string;
  meta: string;
  body: string;
};

export type Step = {
  number: string;
  title: string;
  body: string;
};

export type BeforeAfterRow = {
  job: string;
  before: string;
  after: string;
};

export type Card = {
  title: string;
  body: string;
};

export type Principle = Card;

export type CaseFact = {
  label: string;
  value: string;
};

export type CaseStudy = {
  slug: string;
  pill: string;
  title: string;
  intro: string;
  facts: CaseFact[];
  logo: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  clientInfo: string;
  visual: "solidx" | "weekly-plan" | "pharmacy";
  visualCaption: string;
  challengePill: string;
  challengeTitle: string;
  challengeBody?: string;
  challengeCards: Card[];
  approachPill: string;
  approachTitle: string;
  approachBody?: string;
  approachNote?: string;
  approachSteps: Step[];
  solutionPill: string;
  solutionTitle: string;
  solutionBody?: string;
  solutionCards: Card[];
  beforeAfter?: BeforeAfterRow[];
  beforeAfterLabels?: { job: string; before: string; after: string };
  techPill: string;
  techTitle: string;
  techSteps: Step[];
  tools?: string[];
  builtWith?: string;
  resultsPill: string;
  resultsTitle: string;
  resultsBody?: string;
  results: Stat[];
  learningsPill: string;
  learningsTitle: string;
  learnings: { mark: string; title: string; body: string }[];
  nextLabel: string;
  next: string;
};

export type SiteContent = {
  localeName: string;
  brand: string;
  nav: {
    offers: string;
    results: string;
    approach: string;
    about: string;
    faq: string;
    languageToggle: string;
    languageMenu: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    pill: string;
    title: string;
    body: string;
    primary: string;
    secondary: string;
    filmTitle: string;
    filmDuration: string;
    playFilm: string;
    closeFilm: string;
    quote: string;
    quoteBy: string;
  };
  stats: Stat[];
  trusted: string;
  starter: {
    pill: string;
    title: string;
    body: string;
    note: string;
    cards: OfferCard[];
    youGet: string;
    time: string;
  };
  services: {
    pill: string;
    title: string;
    body: string;
    note: string;
    cards: ServiceCard[];
    youGet: string;
    time: string;
  };
  resultsHome: {
    pill: string;
    title: string;
    body: string;
    cards: CaseCard[];
    read: string;
  };
  approachHome: {
    pill: string;
    title: string;
    body: string;
    note: string;
    steps: Step[];
  };
  faqHome: {
    pill: string;
    title: string;
    body: string;
    calloutTitle: string;
    calloutBody: string;
    calloutCta: string;
    orEmail: string;
    items: FaqItem[];
  };
  aboutPanel: {
    pill: string;
    title: string;
    body: string;
    photoAlt: string;
    points: Card[];
  };
  closing: {
    title: string;
    body: string;
    cta: string;
    emailPrefix: string;
  };
  footer: {
    blurb: string;
    services: string;
    cases: string;
    company: string;
    contact: string;
    serviceLinks: { label: string; href: string }[];
    caseLinks: { label: string; href: string }[];
    companyLinks: { label: string; href: string }[];
    email: string;
    address: string;
    org: string;
    copyright: string;
  };
  pages: {
    offers: { pill: string; title: string; body: string };
    results: { pill: string; title: string; body: string; casesTitle: string; casesBody: string };
    approach: {
      pill: string;
      title: string;
      body: string;
      processPill: string;
      processTitle: string;
      processBody: string;
      processNote: string;
      principlesPill: string;
      principlesTitle: string;
      principles: Principle[];
    };
    about: {
      pill: string;
      title: string;
      body: string;
      missionPill: string;
      missionTitle: string;
      mission: string[];
      valuesPill: string;
      valuesTitle: string;
      values: Card[];
    };
    faq: {
      pill: string;
      title: string;
      body: string;
      generalPill: string;
      generalTitle: string;
      generalBody: string;
      workingPill: string;
      workingTitle: string;
      workingBody: string;
      general: FaqItem[];
      working: FaqItem[];
    };
    contact: {
      pill: string;
      title: string;
      body: string;
      bookingTitle: string;
      bookingBody: string;
      bookingPlaceholder: string;
      bookingNote: string;
      nextTitle: string;
      steps: Step[];
      emailTitle: string;
      emailLabel: string;
      officeLabel: string;
      companyLabel: string;
      companyValue: string;
    };
  };
  cases: Record<string, CaseStudy>;
  moreResults: { pill: string; title: string; body: string };
  weeklyPlan: {
    title: string;
    status: string;
    linn: string;
    suggestions: string[];
    approve: string;
    change: string;
    days: { day: string; tasks: { type: string; title: string; meta: string; tone: "urgent" | "tenant" | "planned" | "legal" }[] }[];
  };
  solidxMock: {
    menu: string[];
    copy: string[];
    primary: string;
    secondary: string;
  };
  metadata: {
    title: string;
    description: string;
    pages: Record<string, { title: string; description: string }>;
  };
};
