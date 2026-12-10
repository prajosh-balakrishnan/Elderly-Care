import { useEffect, useState } from 'react';
import type { SiteTranslations } from '../i18n';

const BATCH_START_MS = new Date('2027-01-06T06:00:00+05:30').getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function getTimeRemaining(): TimeRemaining {
  const diff = BATCH_START_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, expired: false };
}

interface CountdownBadgeProps {
  labels: SiteTranslations['hero'];
}

export function CountdownBadge({ labels }: CountdownBadgeProps) {
  const [remaining, setRemaining] = useState<TimeRemaining>(() => getTimeRemaining());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  if (remaining.expired) {
    return null;
  }

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div
      aria-label={labels.countdownAriaLabel}
      className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-primary/90 text-on-primary border border-on-primary/25 font-label text-label-sm tabular-nums"
    >
      <span className="material-symbols-outlined text-secondary text-base" aria-hidden="true">
        schedule
      </span>
      <span>
        {remaining.days}
        {labels.countdownDays} : {pad(remaining.hours)}
        {labels.countdownHours} : {pad(remaining.minutes)}
        {labels.countdownMinutes} : {pad(remaining.seconds)}
        {labels.countdownSeconds} {labels.countdownLeft}
      </span>
    </div>
  );
}
