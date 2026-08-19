export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function formatYear(dateStr: string | undefined | null): string {
  if (!dateStr) return 'TBA';
  const year = dateStr.slice(0, 4);
  return year || 'TBA';
}

export function formatDate(dateStr: string | undefined | null): string {
  if (!dateStr) return 'Release date unknown';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return 'Release date unknown';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatRuntime(minutes: number | null | undefined): string {
  if (!minutes || minutes <= 0) return 'Runtime unavailable';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${m}m`;
}

export function formatRating(vote: number | null | undefined): string {
  if (vote === null || vote === undefined || vote === 0) return 'N/A';
  return vote.toFixed(1);
}

export function formatVoteCount(count: number | null | undefined): string {
  if (!count) return '0';
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return String(count);
}

export function formatCurrency(amount: number | null | undefined): string {
  if (!amount || amount <= 0) return 'Undisclosed';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function debounce<Args extends unknown[]>(
  fn: (...args: Args) => void,
  delay: number
): (...args: Args) => void {
  let timer: ReturnType<typeof setTimeout> | null = null;
  return (...args: Args) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export function getCertification(
  releaseDates: { iso_3166_1: string; release_dates: { certification: string }[] }[] | undefined
): string | null {
  if (!releaseDates) return null;
  const us = releaseDates.find((r) => r.iso_3166_1 === 'US');
  const cert = us?.release_dates.find((r) => r.certification)?.certification;
  return cert || null;
}
