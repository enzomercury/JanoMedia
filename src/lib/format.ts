import { TIMEZONE } from './settings';

const dateFmt = new Intl.DateTimeFormat('es-UY', { timeZone: TIMEZONE, day: 'numeric', month: 'long', year: 'numeric' });
const shortFmt = new Intl.DateTimeFormat('es-UY', { timeZone: TIMEZONE, day: 'numeric', month: 'short' });
const timeFmt = new Intl.DateTimeFormat('es-UY', { timeZone: TIMEZONE, hour: '2-digit', minute: '2-digit', hour12: false });
const monthFmt = new Intl.DateTimeFormat('es-UY', { timeZone: TIMEZONE, month: 'long', year: 'numeric' });

export const formatDate = (d: Date) => dateFmt.format(d);
export const formatShort = (d: Date) => shortFmt.format(d).replace('.', '');
export const formatTime = (d: Date) => timeFmt.format(d);
export const formatDateTime = (d: Date) => `${formatDate(d)}, ${formatTime(d)}`;
export const formatMonth = (d: Date) => {
  const s = monthFmt.format(d);
  return s.charAt(0).toUpperCase() + s.slice(1);
};
/** Clave año-mes en hora de Uruguay, p. ej. "2026-12". */
export const monthKey = (d: Date) => {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: TIMEZONE, year: 'numeric', month: '2-digit' }).formatToParts(d);
  return `${parts.find((p) => p.type === 'year')!.value}-${parts.find((p) => p.type === 'month')!.value}`;
};

export function youtubeId(url = ''): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|live\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
}
