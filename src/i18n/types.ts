export type LanguageCode = 'en' | 'hi' | 'mr' | 'te' | 'bn' | 'or';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
  htmlLang: string;
}

export interface SiteTranslations {
  pageTitle: string;
  brandName: string;
  languageLabel: string;
  nav: {
    about: string;
    course: string;
    seva: string;
    life: string;
    future: string;
    apply: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    badge: string;
    headline: string;
    subheadline: string;
    applyNow: string;
    callBtn: string;
    countdownDays: string;
    countdownHours: string;
    countdownMinutes: string;
    countdownSeconds: string;
    countdownLeft: string;
    countdownAriaLabel: string;
  };
  quickFacts: {
    sectionAriaLabel: string;
    items: {
      title: string;
      description: string;
    }[];
  };
  about: {
    title: string;
    paragraphStart: string;
    sanskritQuote: string;
    paragraphEnd: string;
    cards: {
      title: string;
      description: string;
    }[];
  };
  course: {
    title: string;
    theorySubtitle: string;
    labsSubtitle: string;
    theoryTabLabel: string;
    labsTabLabel: string;
    closingNote: string;
    theoryItems: {
      title: string;
      description: string;
    }[];
    labItems: {
      title: string;
      description: string;
    }[];
  };
  seva: {
    title: string;
    subtitle: string;
    cards: {
      title: string;
      description: string;
    }[];
  };
  life: {
    title: string;
    cards: {
      title: string;
      description: string;
    }[];
  };
  stamina: {
    badge: string;
    title: string;
    items: {
      title: string;
      description: string;
    }[];
    closing: string;
  };
  future: {
    title: string;
    growTitle: string;
    careerSteps: string[];
    cards: {
      title: string;
      description: string;
    }[];
  };
  eligibility: {
    title: string;
    items: {
      label: string;
      detail: string;
    }[];
  };
  fees: {
    title: string;
    badge: string;
    description: string;
    cta: string;
  };
  plainly: {
    title: string;
    description: string;
  };
  join: {
    title: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    closingQuote: string;
    applyNow: string;
  };
  enquiry: {
    title: string;
    subtitleBefore: string;
    subtitleAfter: string;
    nameLabel: string;
    namePlaceholder: string;
    ageLabel: string;
    agePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    cityLabel: string;
    cityPlaceholder: string;
    educationLabel: string;
    educationPlaceholder: string;
    educationOptions: string[];
    batchLegend: string;
    fullTimeLabel: string;
    fullTimeDesc: string;
    partTimeLabel: string;
    partTimeDesc: string;
    scholarshipLabel: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    preferCallPrefix: string;
    preferCallOr: string;
    errors: {
      name: string;
      age: string;
      phone: string;
      email: string;
      city: string;
      education: string;
    };
    thankYouTitlePrefix: string;
    thankYouBody1: string;
    thankYouBody2: string;
    thankYouCall: string;
    openEmailAgain: string;
    sendAnother: string;
    emailGreeting: string;
    emailIntro: string;
    emailSubjectPrefix: string;
    emailScholarshipYes: string;
    emailScholarshipNo: string;
    emailFooter: string;
  };
  footer: {
    centreName: string;
    address: string;
    phoneLabel: string;
    overseasLabel: string;
    motto: string;
  };
  mobileFloat: {
    whatsapp: string;
    callNow: string;
  };
}
