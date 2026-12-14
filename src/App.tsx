/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { CountdownBadge } from './components/CountdownBadge';
import { EnquirySection } from './components/EnquirySection';
import { FadeInSection } from './components/FadeInSection';
import { ResilientImage } from './components/ResilientImage';
import {
  CAREER_STEPS,
  HERO_IMAGE,
  LIFE_CARDS,
  PRACTICAL_LABS,
  QUICK_FACTS,
  SEVA_CARDS,
  STAMINA_IMAGE,
  THEORY_CLASSES,
  WHY_SEVA_CARDS,
} from './data/courseData';
import { LANGUAGES, TRANSLATIONS, type LanguageCode } from './i18n';

const LANG_STORAGE_KEY = 'gev_seva_language';

function getInitialLanguage(): LanguageCode {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && saved in TRANSLATIONS) {
      return saved as LanguageCode;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(() => getInitialLanguage());
  const [activeTab, setActiveTab] = useState<'theory' | 'labs'>('theory');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const enquiryNameRef = useRef<HTMLInputElement>(null);
  const theoryTabRef = useRef<HTMLButtonElement>(null);
  const labsTabRef = useRef<HTMLButtonElement>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const langMeta = LANGUAGES.find((l) => l.code === lang);
    document.documentElement.lang = langMeta?.htmlLang ?? 'en';
    document.title = t.pageTitle;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang, t.pageTitle]);

  const navLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.course, href: '#course' },
    { label: t.nav.seva, href: '#seva' },
    { label: t.nav.life, href: '#life-at-gev' },
    { label: t.nav.future, href: '#future' },
    { label: t.nav.apply, href: '#apply' },
  ];

  const scrollToApply = (e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setMobileMenuOpen(false);
    const applySection = document.getElementById('apply');
    if (applySection) {
      applySection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        enquiryNameRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    current: 'theory' | 'labs'
  ) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = current === 'theory' ? 'labs' : 'theory';
      setActiveTab(next);
      if (next === 'theory') {
        theoryTabRef.current?.focus();
      } else {
        labsTabRef.current?.focus();
      }
    }
  };

  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen">
      {/* STICKY SMOOTH-SCROLL NAVIGATION BAR */}
      <header className="sticky top-0 z-40 bg-primary/95 backdrop-blur-sm text-on-primary border-b border-on-primary/15">
        <div className="max-w-6xl mx-auto px-page-margin h-16 flex items-center justify-between gap-3">
          <a
            href="#top"
            className="inline-flex items-center gap-gutter-sm text-on-primary whitespace-nowrap shrink-0 min-w-0"
          >
            <span className="material-symbols-outlined text-secondary shrink-0" aria-hidden="true">
              eco
            </span>
            <span className="font-title text-title-md truncate max-w-[160px] sm:max-w-none">
              {t.brandName}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-sm text-on-primary/90 hover:text-secondary-container hover:underline underline-offset-4 transition-colors duration-state-change whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* Language Dropdown Toggle */}
            <div className="relative inline-flex items-center">
              <span
                className="material-symbols-outlined text-secondary text-base pointer-events-none absolute left-2.5"
                aria-hidden="true"
              >
                translate
              </span>
              <select
                aria-label={t.languageLabel}
                value={lang}
                onChange={(e) => setLang(e.target.value as LanguageCode)}
                className="appearance-none bg-on-primary/12 hover:bg-on-primary/20 text-on-primary border border-on-primary/25 rounded-full pl-8 pr-7 py-1.5 font-label text-label-sm cursor-pointer focus:outline-none focus:ring-2 focus:ring-secondary transition-colors"
              >
                {LANGUAGES.map((item) => (
                  <option
                    key={item.code}
                    value={item.code}
                    className="bg-surface text-on-surface"
                  >
                    {item.code === 'en'
                      ? item.nativeLabel
                      : `${item.nativeLabel} (${item.englishLabel})`}
                  </option>
                ))}
              </select>
              <span
                className="material-symbols-outlined text-on-primary/80 text-base pointer-events-none absolute right-2"
                aria-hidden="true"
              >
                expand_more
              </span>
            </div>

            <a
              href="tel:+918329941460"
              className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-surface text-primary hover:bg-secondary-container transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                call
              </span>
              <span className="font-label text-label-sm tabular-nums">83299 41460</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-on-primary hover:bg-on-primary/10 transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden bg-primary border-t border-on-primary/15 px-page-margin py-gutter-md flex flex-wrap gap-2"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-gutter-md py-gutter-xs rounded-full bg-on-primary/10 text-on-primary font-label text-label-sm hover:bg-secondary hover:text-on-secondary transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="pb-24 md:pb-0">
        {/* 1. HERO (TOP BANNER) */}
        <section className="relative bg-primary text-on-primary overflow-hidden">
          <div className="relative max-w-6xl mx-auto px-page-margin py-gutter-lg md:py-gutter-xl">
            <div className="relative rounded-xl overflow-hidden border border-on-primary/20 bg-primary shadow-lg">
              <ResilientImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                loading="eager"
                fetchPriority="high"
                fallbackIcon="volunteer_activism"
                className="w-full h-72 sm:h-96 md:h-[480px] object-cover object-[center_30%]"
              />
              <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-transparent pointer-events-none" />

              <div className="relative md:absolute md:inset-x-0 md:bottom-0 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md bg-primary md:bg-transparent">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-secondary-container text-on-secondary-container border border-secondary"
                  >
                    <span
                      className="material-symbols-outlined text-on-secondary-container text-base"
                      aria-hidden="true"
                    >
                      event_available
                    </span>
                    <span className="font-label text-label-sm">{t.hero.badge}</span>
                  </span>

                  <CountdownBadge labels={t.hero} />
                </div>

                <div className="flex flex-col gap-gutter-sm max-w-3xl">
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
                    {t.hero.headline}
                  </h1>
                  <p className="font-body text-body-md md:text-body-lg text-primary-container text-pretty">
                    {t.hero.subheadline}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a
                    href="#apply"
                    onClick={scrollToApply}
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-secondary text-on-secondary hover:bg-surface hover:text-primary transition-colors duration-state-change ease-state-change"
                  >
                    <span className="font-label text-label-lg whitespace-nowrap">
                      {t.hero.applyNow}
                    </span>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>

                  <a
                    href="tel:+918329941460"
                    className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-surface-container-lowest text-primary hover:bg-primary-container transition-colors duration-state-change ease-state-change"
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      call
                    </span>
                    <span className="font-label text-label-lg tabular-nums whitespace-nowrap">
                      {t.hero.callBtn}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. QUICK FACTS STRIP */}
        <FadeInSection
          ariaLabel={t.quickFacts.sectionAriaLabel}
          className="max-w-6xl mx-auto px-page-margin py-gutter-xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
            {QUICK_FACTS.map((fact, idx) => {
              const copy = t.quickFacts.items[idx] ?? fact;
              return (
                <article
                  key={fact.title}
                  className={`bg-surface-container-lowest rounded-md p-gutter-md border border-outline-variant flex flex-col gap-gutter-sm h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                    fact.colSpanClass ?? ''
                  }`}
                >
                  <span
                    className={`material-symbols-outlined ${fact.iconColorClass}`}
                    aria-hidden="true"
                  >
                    {fact.icon}
                  </span>
                  <h2 className="font-title text-title-md text-primary tabular-nums">
                    {copy.title}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {copy.description}
                  </p>
                </article>
              );
            })}
          </div>
        </FadeInSection>

        {/* 3. WHY THIS IS SEVA, NOT JUST A JOB */}
        <FadeInSection id="about" className="bg-surface-container-low py-section scroll-mt-16">
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="max-w-4xl flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                {t.about.title}
              </h2>
              <div className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm shadow-sm">
                <p className="font-body text-body-md md:text-body-lg text-on-surface text-pretty">
                  {t.about.paragraphStart}{' '}
                  <span className="font-headline italic text-primary">
                    {t.about.sanskritQuote}
                  </span>
                  {t.about.paragraphEnd}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {WHY_SEVA_CARDS.map((card, idx) => {
                const copy = t.about.cards[idx] ?? card;
                return (
                  <article
                    key={card.title}
                    className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span
                      className={`material-symbols-outlined ${card.iconColorClass}`}
                      aria-hidden="true"
                    >
                      {card.icon}
                    </span>
                    <h3 className="font-title text-title-lg text-primary">{copy.title}</h3>
                    <p className="font-body text-body-md text-on-surface-variant text-pretty">
                      {copy.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </FadeInSection>

        {/* 4. WHAT YOU WILL LEARN */}
        <FadeInSection
          id="course"
          className="max-w-6xl mx-auto px-page-margin py-section flex flex-col gap-gutter-lg scroll-mt-16"
        >
          <div className="flex flex-col gap-gutter-sm max-w-3xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              {t.course.title}
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              {activeTab === 'theory' ? t.course.theorySubtitle : t.course.labsSubtitle}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-lg">
            <div
              role="tablist"
              aria-label={t.course.title}
              className="inline-flex flex-wrap p-gutter-xs rounded-full bg-surface-container-low border border-outline-variant self-start gap-gutter-xs"
            >
              <button
                ref={theoryTabRef}
                role="tab"
                id="tab-theory"
                type="button"
                aria-selected={activeTab === 'theory'}
                aria-controls="panel-theory"
                tabIndex={activeTab === 'theory' ? 0 : -1}
                onClick={() => setActiveTab('theory')}
                onKeyDown={(e) => handleTabKeyDown(e, 'theory')}
                className={`px-gutter-lg py-gutter-sm rounded-full transition-colors duration-state-change ease-state-change cursor-pointer ${
                  activeTab === 'theory'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <span className="font-label text-label-lg whitespace-nowrap">
                  {t.course.theoryTabLabel}
                </span>
              </button>
              <button
                ref={labsTabRef}
                role="tab"
                id="tab-labs"
                type="button"
                aria-selected={activeTab === 'labs'}
                aria-controls="panel-labs"
                tabIndex={activeTab === 'labs' ? 0 : -1}
                onClick={() => setActiveTab('labs')}
                onKeyDown={(e) => handleTabKeyDown(e, 'labs')}
                className={`px-gutter-lg py-gutter-sm rounded-full transition-colors duration-state-change ease-state-change cursor-pointer ${
                  activeTab === 'labs'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                <span className="font-label text-label-lg whitespace-nowrap">
                  {t.course.labsTabLabel}
                </span>
              </button>
            </div>

            <div
              role="tabpanel"
              id="panel-theory"
              aria-labelledby="tab-theory"
              tabIndex={0}
              hidden={activeTab !== 'theory'}
              className={
                activeTab === 'theory'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch'
                  : 'hidden'
              }
            >
              {THEORY_CLASSES.map((item, idx) => {
                const copy = t.course.theoryItems[idx] ?? item;
                return (
                  <article
                    key={item.title}
                    className="bg-surface-container-lowest rounded-md p-gutter-lg border border-outline-variant flex items-start gap-gutter-md h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <span
                      className={`material-symbols-outlined ${item.iconColorClass} shrink-0`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-md text-primary">{copy.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {copy.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id="panel-labs"
              aria-labelledby="tab-labs"
              tabIndex={0}
              hidden={activeTab !== 'labs'}
              className={
                activeTab === 'labs'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch'
                  : 'hidden'
              }
            >
              {PRACTICAL_LABS.map((item, idx) => {
                const copy = t.course.labItems[idx] ?? item;
                return (
                  <article
                    key={item.title}
                    className={`bg-surface-container-lowest rounded-md p-gutter-lg border border-outline-variant flex items-start gap-gutter-md h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                      item.colSpanClass ?? ''
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined ${item.iconColorClass} shrink-0`}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-md text-primary">{copy.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {copy.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <p className="bg-tertiary-container text-on-tertiary-container rounded-lg p-gutter-md border border-tertiary font-body text-body-md text-pretty">
            {t.course.closingNote}
          </p>
        </FadeInSection>

        {/* 5. SEVA ACROSS GOVARDHAN ECOVILLAGE */}
        <FadeInSection id="seva" className="bg-surface-container-low py-section scroll-mt-16">
          <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl">
            <div className="flex flex-col gap-gutter-sm max-w-3xl">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
                {t.seva.title}
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
                {t.seva.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {SEVA_CARDS.map((card, idx) => {
                const copy = t.seva.cards[idx] ?? card;
                return (
                  <article
                    key={card.title}
                    className="bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant flex flex-col h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <ResilientImage
                      src={card.src}
                      alt={card.alt}
                      loading="lazy"
                      fallbackIcon={card.fallbackIcon}
                      fallbackLabel={copy.title}
                      className={`w-full h-56 object-cover ${card.objectPositionClass ?? 'object-center'}`}
                    />
                    <div className="p-gutter-md flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-lg text-primary">{copy.title}</h3>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {copy.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </FadeInSection>

        {/* 6. LIFE AT GOVARDHAN: FRESH AIR, FUN AND FITNESS */}
        <FadeInSection
          id="life-at-gev"
          className="max-w-6xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl scroll-mt-16"
        >
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              {t.life.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg items-stretch">
            {LIFE_CARDS.map((card, idx) => {
              const copy = t.life.cards[idx] ?? card;
              return (
                <article
                  key={card.title}
                  className="bg-surface-container-low rounded-lg overflow-hidden border border-outline-variant flex flex-col h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                >
                  <ResilientImage
                    src={card.src}
                    alt={card.alt}
                    loading="lazy"
                    fallbackIcon={card.fallbackIcon}
                    fallbackLabel={copy.title}
                    className={`w-full h-60 object-cover ${card.objectPositionClass ?? 'object-center'}`}
                  />
                  <div className="p-gutter-md flex flex-col gap-gutter-xs">
                    <h3 className="font-title text-title-md text-primary">{copy.title}</h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {copy.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </FadeInSection>

        {/* THE STAMINA CHALLENGE */}
        <FadeInSection className="bg-primary text-on-primary py-section">
          <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-center">
            <div className="flex flex-col gap-gutter-md">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-secondary text-on-secondary self-start">
                <span className="material-symbols-outlined text-on-secondary" aria-hidden="true">
                  local_fire_department
                </span>
                <span className="font-label text-label-sm">{t.stamina.badge}</span>
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
                {t.stamina.title}
              </h2>

              <div className="flex flex-col gap-gutter-sm">
                <div className="bg-surface-container-lowest text-on-surface rounded-md p-gutter-md flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-secondary shrink-0"
                    aria-hidden="true"
                  >
                    landscape
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-primary">
                      {t.stamina.items[0].title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {t.stamina.items[0].description}
                    </p>
                  </div>
                </div>

                <div className="bg-surface-container-lowest text-on-surface rounded-md p-gutter-md flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-tertiary shrink-0"
                    aria-hidden="true"
                  >
                    pool
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-primary">
                      {t.stamina.items[1].title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {t.stamina.items[1].description}
                    </p>
                  </div>
                </div>
              </div>

              <p className="font-body text-body-md md:text-body-lg text-primary-container text-pretty">
                {t.stamina.closing}
              </p>
            </div>

            <div className="rounded-xl overflow-hidden border border-on-primary/20 shadow-lg">
              <ResilientImage
                src={STAMINA_IMAGE.src}
                alt={STAMINA_IMAGE.alt}
                loading="lazy"
                fallbackIcon="landscape"
                fallbackLabel={t.stamina.items[0].title}
                className="w-full h-72 md:h-96 object-cover object-center"
              />
            </div>
          </div>
        </FadeInSection>

        {/* 7. YOUR FUTURE */}
        <FadeInSection
          id="future"
          className="max-w-6xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl scroll-mt-16"
        >
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              {t.future.title}
            </h2>
          </div>

          {/* Grow with us timeline */}
          <div className="bg-surface-container-low rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-lg text-primary">{t.future.growTitle}</h3>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
              {CAREER_STEPS.map((item, idx) => (
                <li
                  key={item.step}
                  className="bg-surface-container-lowest rounded-md p-gutter-md border border-outline-variant flex items-center gap-gutter-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 font-label text-label-sm tabular-nums ${item.badgeClass}`}
                  >
                    {item.step}
                  </span>
                  <span className="font-title text-title-md text-primary">
                    {t.future.careerSteps[idx] ?? item.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="bg-surface-container-lowest text-on-surface rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-secondary" aria-hidden="true">
                  work
                </span>
                <h3 className="font-title text-title-lg text-primary">
                  {t.future.cards[0].title}
                </h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {t.future.cards[0].description}
              </p>
            </article>

            <article className="bg-tertiary-container text-on-tertiary-container rounded-lg p-gutter-lg border border-tertiary flex flex-col gap-gutter-sm h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-tertiary" aria-hidden="true">
                  hub
                </span>
                <h3 className="font-title text-title-lg text-on-tertiary-container">
                  {t.future.cards[1].title}
                </h3>
              </div>
              <p className="font-body text-body-md text-on-tertiary-container text-pretty">
                {t.future.cards[1].description}
              </p>
            </article>

            <article className="bg-secondary-container text-on-secondary-container rounded-lg p-gutter-lg border border-secondary flex flex-col gap-gutter-sm h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  public
                </span>
                <h3 className="font-title text-title-lg text-on-secondary-container">
                  {t.future.cards[2].title}
                </h3>
              </div>
              <p className="font-body text-body-md text-on-secondary-container text-pretty">
                {t.future.cards[2].description}
              </p>
            </article>
          </div>
        </FadeInSection>

        {/* 8. WHO CAN APPLY & 9. FEES AND SUPPORT */}
        <FadeInSection className="bg-surface-container-low py-section">
          <div className="max-w-6xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
            <article className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <h2 className="font-headline text-headline-md text-primary">
                {t.eligibility.title}
              </h2>
              <ul className="flex flex-col gap-gutter-md">
                {t.eligibility.items.map((copy) => (
                  <li key={copy.label} className="flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-tertiary shrink-0"
                      aria-hidden="true"
                    >
                      check_circle
                    </span>
                    <span className="font-body text-body-md text-on-surface">
                      <strong>{copy.label}</strong> {copy.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant flex flex-col justify-between gap-gutter-md h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                  <h2 className="font-headline text-headline-md text-primary">{t.fees.title}</h2>
                  <span className="px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm tabular-nums">
                    {t.fees.badge}
                  </span>
                </div>
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {t.fees.description}
                </p>
              </div>
              <footer className="pt-gutter-sm">
                <a
                  href="tel:+918329941460"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    call
                  </span>
                  <span className="font-label text-label-lg whitespace-nowrap">{t.fees.cta}</span>
                </a>
              </footer>
            </article>
          </div>
        </FadeInSection>

        {/* 10. SAID PLAINLY, BECAUSE SEVA BEGINS IN TRUTH */}
        <FadeInSection className="max-w-4xl mx-auto px-page-margin py-gutter-xl">
          <aside className="bg-surface-container-low rounded-lg p-gutter-lg md:p-gutter-xl border border-outline flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                campaign
              </span>
              <h2 className="font-headline text-headline-md text-primary">{t.plainly.title}</h2>
            </div>
            <p className="font-body text-body-md md:text-body-lg text-on-surface text-pretty">
              {t.plainly.description}
            </p>
          </aside>
        </FadeInSection>

        {/* 11. HOW TO JOIN (3 STEPS) + CLOSING CTA + ENQUIRY FORM */}
        <FadeInSection
          id="apply"
          className="max-w-6xl mx-auto px-page-margin py-section flex flex-col gap-gutter-xl scroll-mt-16"
        >
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-primary text-balance">
              {t.join.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <article className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary font-label text-label-lg tabular-nums">
                1
              </span>
              <h3 className="font-title text-title-lg text-primary">{t.join.step1Title}</h3>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                <a href="tel:+918329941460" className="text-primary underline">
                  83299 41460
                </a>{' '}
                ·{' '}
                <a href="mailto:CaregiverGSC@gmail.com" className="text-primary underline break-all">
                  CaregiverGSC@gmail.com
                </a>
              </p>
            </article>

            <article className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary text-on-secondary font-label text-label-lg tabular-nums">
                2
              </span>
              <h3 className="font-title text-title-lg text-primary">{t.join.step2Title}</h3>
            </article>

            <article className="bg-surface-container-lowest rounded-lg p-gutter-lg border border-outline-variant flex flex-col gap-gutter-sm h-full shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-tertiary text-on-tertiary font-label text-label-lg tabular-nums">
                3
              </span>
              <h3 className="font-title text-title-lg text-primary">{t.join.step3Title}</h3>
            </article>
          </div>

          {/* Closing Call to Action Banner */}
          <div className="bg-primary text-on-primary rounded-xl p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <p className="font-headline text-headline-md md:text-headline-lg text-on-primary text-balance max-w-3xl">
              {t.join.closingQuote}
            </p>

            <a
              href="#apply-form"
              onClick={(e) => {
                e.preventDefault();
                enquiryNameRef.current?.focus();
              }}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-secondary text-on-secondary hover:bg-surface hover:text-primary transition-colors duration-state-change ease-state-change shrink-0"
            >
              <span className="font-label text-label-lg whitespace-nowrap">
                {t.join.applyNow}
              </span>
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_downward
              </span>
            </a>
          </div>

          {/* Enquiry Form */}
          <div id="apply-form" className="scroll-mt-20">
            <EnquirySection nameInputRef={enquiryNameRef} t={t.enquiry} />
          </div>
        </FadeInSection>
      </main>

      {/* 12. FOOTER */}
      <footer className="bg-surface-container-low border-t border-outline-variant py-gutter-xl pb-28 md:pb-gutter-xl">
        <div className="max-w-6xl mx-auto px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <p className="font-title text-title-lg text-primary">{t.footer.centreName}</p>
            <p className="font-body text-body-sm text-on-surface-variant">{t.footer.address}</p>
            <p className="font-body text-body-sm text-on-surface tabular-nums">
              {t.footer.phoneLabel}{' '}
              <a href="tel:+918329941460" className="text-primary underline">
                +91 83299 41460
              </a>{' '}
              /{' '}
              <a href="tel:+919382604235" className="text-primary underline">
                +91 93826 04235
              </a>{' '}
              · {t.footer.overseasLabel}{' '}
              <a href="tel:+393444706849" className="text-primary underline">
                +39 344 470 6849
              </a>
            </p>
            <p className="font-body text-body-sm text-on-surface">
              <a href="mailto:CaregiverGSC@gmail.com" className="text-primary underline">
                CaregiverGSC@gmail.com
              </a>
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-gutter-xs">
            <p className="font-headline text-headline-md text-primary">{t.footer.motto}</p>
          </div>
        </div>
      </footer>

      {/* FLOATING TAP-TO-CALL & WHATSAPP BUTTONS AT BOTTOM-RIGHT ON MOBILE */}
      <div className="md:hidden fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        <a
          href="https://wa.me/918329941460"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp +91 83299 41460"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-tertiary text-on-tertiary border border-surface-container-lowest shadow-lg min-h-[44px]"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            chat
          </span>
          <span className="font-label text-label-sm whitespace-nowrap">
            {t.mobileFloat.whatsapp}
          </span>
        </a>
        <a
          href="tel:+918329941460"
          aria-label="Call +91 83299 41460"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-secondary text-on-secondary border border-surface-container-lowest shadow-lg min-h-[44px]"
        >
          <span className="material-symbols-outlined text-lg" aria-hidden="true">
            call
          </span>
          <span className="font-label text-label-sm tabular-nums whitespace-nowrap">
            {t.mobileFloat.callNow}
          </span>
        </a>
      </div>
    </div>
  );
}
