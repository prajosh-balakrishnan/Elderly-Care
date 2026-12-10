import React, { useState, type RefObject } from 'react';
import type { SiteTranslations } from '../i18n';

interface EnquirySectionProps {
  nameInputRef: RefObject<HTMLInputElement | null>;
  t: SiteTranslations['enquiry'];
}

interface SubmittedEnquiry {
  name: string;
  batch: string;
  email: string;
  mailtoUrl: string;
}

export function EnquirySection({ nameInputRef, t }: EnquirySectionProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [education, setEducation] = useState('');
  const [batchKey, setBatchKey] = useState<'full' | 'part'>('full');
  const [scholarships, setScholarships] = useState(false);
  const [message, setMessage] = useState('');
  const [errorKey, setErrorKey] = useState<keyof SiteTranslations['enquiry']['errors'] | null>(null);
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);

  const selectedBatchLabel = batchKey === 'full' ? t.fullTimeLabel : t.partTimeLabel;

  const buildMailtoUrl = () => {
    const subject = `${t.emailSubjectPrefix} — ${name.trim()} (${selectedBatchLabel})`;
    const lines = [
      t.emailGreeting,
      '',
      t.emailIntro,
      '',
      `${t.nameLabel.replace(' *', '')}: ${name.trim()}`,
      `${t.ageLabel.replace(' *', '')}: ${age.trim()}`,
      `${t.phoneLabel.replace(' *', '')}: ${phone.trim()}`,
      `${t.emailLabel.replace(' *', '')}: ${email.trim()}`,
      `${t.cityLabel.replace(' *', '')}: ${city.trim()}`,
      `${t.educationLabel.replace(' *', '')}: ${education}`,
      `${t.batchLegend.replace(' *', '')}: ${selectedBatchLabel}`,
      `${t.scholarshipLabel}: ${scholarships ? t.emailScholarshipYes : t.emailScholarshipNo}`,
      `${t.messageLabel}: ${message.trim() || '—'}`,
      '',
      t.emailFooter,
    ];
    return `mailto:CaregiverGSC@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const numericAge = Number(age);
    const phoneDigits = phone.replace(/\D/g, '');
    const trimmedEmail = email.trim();
    const trimmedCity = city.trim();

    if (!trimmedName) {
      setErrorKey('name');
      return;
    }
    if (!age || Number.isNaN(numericAge) || numericAge < 18) {
      setErrorKey('age');
      return;
    }
    if (phoneDigits.length < 10) {
      setErrorKey('phone');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorKey('email');
      return;
    }
    if (!trimmedCity) {
      setErrorKey('city');
      return;
    }
    if (!education) {
      setErrorKey('education');
      return;
    }

    setErrorKey(null);
    const mailtoUrl = buildMailtoUrl();

    const mailLink = document.createElement('a');
    mailLink.href = mailtoUrl;
    mailLink.style.display = 'none';
    document.body.appendChild(mailLink);
    mailLink.click();
    document.body.removeChild(mailLink);

    setSubmitted({
      name: trimmedName,
      batch: selectedBatchLabel,
      email: trimmedEmail,
      mailtoUrl,
    });
  };

  const handleReset = () => {
    setSubmitted(null);
    setErrorKey(null);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="bg-tertiary-container text-on-tertiary-container rounded-xl p-gutter-lg md:p-gutter-xl border border-tertiary flex flex-col gap-gutter-md shadow-md"
      >
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-tertiary text-3xl" aria-hidden="true">
            check_circle
          </span>
          <h3 className="font-headline text-headline-md text-on-tertiary-container">
            {t.thankYouTitlePrefix}, {submitted.name}!
          </h3>
        </div>
        <p className="font-body text-body-md text-on-tertiary-container text-pretty">
          {t.thankYouBody1} <strong>{submitted.batch}</strong> {t.thankYouBody2}
        </p>
        <p className="font-body text-body-sm text-on-tertiary-container/90">
          {t.thankYouCall}{' '}
          <a href="tel:+918329941460" className="underline font-semibold tabular-nums">
            +91 83299 41460
          </a>
          .
        </p>
        <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
          <a
            href={submitted.mailtoUrl}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary text-on-primary hover:bg-tertiary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              mail
            </span>
            <span className="font-label text-label-lg whitespace-nowrap">
              {t.openEmailAgain}
            </span>
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg whitespace-nowrap">{t.sendAnother}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface-container-lowest rounded-xl p-gutter-lg md:p-gutter-xl border border-outline-variant shadow-md flex flex-col gap-gutter-lg"
    >
      <div className="flex flex-col gap-gutter-xs">
        <h3 className="font-headline text-headline-md text-primary">{t.title}</h3>
        <p className="font-body text-body-md text-on-surface-variant">
          {t.subtitleBefore}{' '}
          <a href="mailto:CaregiverGSC@gmail.com" className="text-primary underline">
            CaregiverGSC@gmail.com
          </a>
          {t.subtitleAfter}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <label className="flex flex-col gap-gutter-xs sm:col-span-2">
          <span className="font-label text-label-sm text-on-surface">{t.nameLabel}</span>
          <input
            ref={nameInputRef}
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-on-surface">{t.ageLabel}</span>
          <input
            type="number"
            name="age"
            min={18}
            required
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder={t.agePlaceholder}
            className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 tabular-nums"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-on-surface">{t.phoneLabel}</span>
          <input
            type="tel"
            name="phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t.phonePlaceholder}
            className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 tabular-nums"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-on-surface">{t.emailLabel}</span>
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.emailPlaceholder}
            className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-on-surface">{t.cityLabel}</span>
          <input
            type="text"
            name="city"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder={t.cityPlaceholder}
            className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </label>

        <label className="flex flex-col gap-gutter-xs sm:col-span-2">
          <span className="font-label text-label-sm text-on-surface">{t.educationLabel}</span>
          <select
            name="education"
            required
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="">{t.educationPlaceholder}</option>
            {t.educationOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset className="flex flex-col gap-gutter-sm">
        <legend className="font-label text-label-sm text-on-surface mb-gutter-xs">
          {t.batchLegend}
        </legend>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          <label
            className={`flex items-start gap-gutter-sm p-gutter-md rounded-md border cursor-pointer transition-colors ${
              batchKey === 'full'
                ? 'bg-secondary-container border-secondary'
                : 'bg-surface-container-low border-outline-variant'
            }`}
          >
            <input
              type="radio"
              name="preferredBatch"
              value="full"
              checked={batchKey === 'full'}
              onChange={() => setBatchKey('full')}
              className="mt-1 accent-primary"
            />
            <div className="flex flex-col">
              <span className="font-title text-title-md text-primary">{t.fullTimeLabel}</span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {t.fullTimeDesc}
              </span>
            </div>
          </label>

          <label
            className={`flex items-start gap-gutter-sm p-gutter-md rounded-md border cursor-pointer transition-colors ${
              batchKey === 'part'
                ? 'bg-secondary-container border-secondary'
                : 'bg-surface-container-low border-outline-variant'
            }`}
          >
            <input
              type="radio"
              name="preferredBatch"
              value="part"
              checked={batchKey === 'part'}
              onChange={() => setBatchKey('part')}
              className="mt-1 accent-primary"
            />
            <div className="flex flex-col">
              <span className="font-title text-title-md text-primary">{t.partTimeLabel}</span>
              <span className="font-body text-body-sm text-on-surface-variant">
                {t.partTimeDesc}
              </span>
            </div>
          </label>
        </div>
      </fieldset>

      <label className="flex items-start gap-gutter-sm p-gutter-md rounded-md bg-surface-container-low border border-outline-variant cursor-pointer">
        <input
          type="checkbox"
          checked={scholarships}
          onChange={(e) => setScholarships(e.target.checked)}
          className="mt-1 rounded accent-primary"
        />
        <span className="font-body text-body-md text-on-surface">{t.scholarshipLabel}</span>
      </label>

      <label className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm text-on-surface">{t.messageLabel}</span>
        <textarea
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.messagePlaceholder}
          className="rounded-md border border-outline-variant bg-surface px-gutter-md py-gutter-sm text-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      </label>

      {errorKey && (
        <div
          role="alert"
          className="rounded-md bg-primary-container border border-error px-gutter-md py-gutter-sm font-body text-body-sm text-error"
        >
          {t.errors[errorKey]}
        </div>
      )}

      <div className="flex flex-col gap-gutter-sm">
        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change cursor-pointer shadow-sm"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            mail
          </span>
          <span className="font-label text-label-lg whitespace-nowrap">{t.submitBtn}</span>
        </button>
        <p className="font-body text-body-sm text-on-surface-variant text-center">
          {t.preferCallPrefix}{' '}
          <a href="tel:+918329941460" className="text-primary underline tabular-nums">
            +91 83299 41460
          </a>{' '}
          {t.preferCallOr}{' '}
          <a href="mailto:CaregiverGSC@gmail.com" className="text-primary underline">
            CaregiverGSC@gmail.com
          </a>
          .
        </p>
      </div>
    </form>
  );
}
