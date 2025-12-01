export function formatDate(
  date: Date | string | number,
  locale: string = 'en-US',
  options: Intl.DateTimeFormatOptions = {}
): string {
  const dateObj = new Date(date);
  return new Intl.DateTimeFormat(locale, options).format(dateObj);
}

export function getRelativeTime(
  date: Date | string | number,
  baseDate: Date = new Date()
): string {
  const dateObj = new Date(date);
  const diffMs = dateObj.getTime() - baseDate.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffDay / 365);

  if (Math.abs(diffSec) < 60) {
    return diffSec >= 0 ? 'just now' : 'just now';
  } else if (Math.abs(diffMin) < 60) {
    return formatRelative(diffMin, 'minute');
  } else if (Math.abs(diffHour) < 24) {
    return formatRelative(diffHour, 'hour');
  } else if (Math.abs(diffDay) < 30) {
    return formatRelative(diffDay, 'day');
  } else if (Math.abs(diffMonth) < 12) {
    return formatRelative(diffMonth, 'month');
  } else {
    return formatRelative(diffYear, 'year');
  }
}

function formatRelative(diff: number, unit: string): string {
  const abs = Math.abs(diff);
  const plural = abs !== 1 ? 's' : '';
  return diff > 0
    ? `in ${abs} ${unit}${plural}`
    : `${abs} ${unit}${plural} ago`;
}

export function isToday(date: Date | string | number): boolean {
  const dateObj = new Date(date);
  const today = new Date();
  return (
    dateObj.getDate() === today.getDate() &&
    dateObj.getMonth() === today.getMonth() &&
    dateObj.getFullYear() === today.getFullYear()
  );
}

export function isPast(date: Date | string | number): boolean {
  return new Date(date).getTime() < Date.now();
}

export function isFuture(date: Date | string | number): boolean {
  return new Date(date).getTime() > Date.now();
}

export function addDays(date: Date | string | number, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function startOfDay(date: Date | string | number): Date {
  const result = new Date(date);
  result.setHours(0, 0, 0, 0);
  return result;
}

export function endOfDay(date: Date | string | number): Date {
  const result = new Date(date);
  result.setHours(23, 59, 59, 999);
  return result;
}

export function diffInDays(
  date1: Date | string | number,
  date2: Date | string | number
): number {
  const d1 = new Date(date1).getTime();
  const d2 = new Date(date2).getTime();
  return Math.floor((d1 - d2) / (1000 * 60 * 60 * 24));
}
