// Rekenregels voor /uren-berekenen/. Alles rekent in hele minuten en hele centen,
// zodat afrondingen pas bij het tonen gebeuren.

export const MINUTES_PER_DAY = 1440;
export const MAX_DAYS = 31;
export const MAX_TIME_ITEMS = 40;
export const MAX_LABEL_LENGTH = 40;

const decimalFormat = new Intl.NumberFormat('nl-NL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const euroFormat = new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' });
const integerFormat = new Intl.NumberFormat('nl-NL', { maximumFractionDigits: 0 });

function clean(input) {
  return String(input ?? '').trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Kloktijd naar minuten na middernacht (0 t/m 1440).
 * Accepteert 8, 08, 830, 0830, 8:30, 8.30, 8,30, 8u30, 8h30 en 24:00.
 * Geeft null voor lege invoer en NaN voor ongeldige invoer.
 */
export function parseClock(input) {
  const value = clean(input).replace(/\s*uur$/, '').replace(/\s/g, '');
  if (value === '') return null;
  let hours;
  let minutes;
  let match = value.match(/^(\d{1,2})[:.,uh](\d{2})$/);
  if (match) {
    hours = Number(match[1]);
    minutes = Number(match[2]);
  } else if ((match = value.match(/^(\d{1,2})[uh]?$/))) {
    hours = Number(match[1]);
    minutes = 0;
  } else if ((match = value.match(/^(\d{1,2})(\d{2})$/))) {
    hours = Number(match[1]);
    minutes = Number(match[2]);
  } else {
    return NaN;
  }
  if (minutes > 59 || hours > 24 || (hours === 24 && minutes > 0)) return NaN;
  return hours * 60 + minutes;
}

/** Minuten na middernacht als HH:MM; 1440 blijft 24:00. */
export function formatClock(minutes) {
  if (minutes === MINUTES_PER_DAY) return '24:00';
  const normalized = ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const hours = Math.floor(normalized / 60);
  return `${String(hours).padStart(2, '0')}:${String(normalized % 60).padStart(2, '0')}`;
}

/**
 * Pauze in minuten. Een kaal getal is minuten (30), daarnaast werken 1:15, 1u15, 1u en 45m.
 * Geeft null voor leeg (geen pauze) en NaN voor ongeldig.
 */
export function parsePause(input) {
  const value = clean(input);
  if (value === '') return null;
  const minutesOnly = value.match(/^(\d{1,4})\s*(?:m|min|minuten)?$/);
  if (minutesOnly) return Number(minutesOnly[1]);
  const hm = value.match(/^(\d{1,2})\s*(?:[:.]|u|uur|h)\s*(\d{2})?\s*(?:m|min|minuten)?$/);
  if (hm) {
    const minutes = Number(hm[2] ?? 0);
    if (minutes > 59) return NaN;
    return Number(hm[1]) * 60 + minutes;
  }
  return NaN;
}

/**
 * Een bedrag of getal met Nederlandse of Engelse notatie: 45, 45,5, 45,50, 1.250,00 of 45.50.
 * Geeft null voor leeg en NaN voor ongeldig of negatief.
 */
export function parseNumber(input) {
  const value = normalizeNumber(input);
  return typeof value === 'string' ? Number(value) : value;
}

function normalizeNumber(input) {
  let value = clean(input).replace(/[€%\s]/g, '');
  if (value === '') return null;
  if (value.includes(',')) {
    value = value.replace(/\.(?=\d{3}(?:\D|$))/g, '').replace(',', '.');
  } else if (/^\d{1,3}(\.\d{3})+$/.test(value)) {
    value = value.replace(/\./g, '');
  }
  return /^\d+(\.\d+)?$/.test(value) ? value : NaN;
}

/**
 * Een aantal uren: 7,75, 7.75 of 7.125. Anders dan bij bedragen is een punt zonder komma
 * altijd een decimaalteken, want 7.125 uur bedoelt niemand als 7125 uur.
 * Geeft null voor leeg en NaN voor ongeldig of negatief.
 */
export function parseHours(input) {
  const value = clean(input).replace(/\s/g, '');
  if (!value.includes(',') && /^\d+\.\d+$/.test(value)) return Number(value);
  return parseNumber(value);
}

/** Bedrag in euro naar hele centen, zonder afrondingsfouten van kommagetallen. */
export function parseMoneyToCents(input) {
  const value = normalizeNumber(input);
  if (typeof value !== 'string') return value;
  const [euros, fraction = ''] = value.split('.');
  const digits = fraction.padEnd(3, '0');
  return Number(euros) * 100 + Number(digits.slice(0, 2)) + (Number(digits[2]) >= 5 ? 1 : 0);
}

/**
 * Een aantal uren, zoals normuren: 8, 7,6, 7:36, 7u36 of 40 uur. Geeft hele minuten,
 * null voor leeg en NaN voor ongeldig.
 */
export function parseHoursAmount(input) {
  const value = clean(input).replace(/\s*(?:uur|u|h)$/, '');
  if (value === '') return null;
  const hm = value.match(/^(\d{1,3})\s*(?::|u|uur|h)\s*(\d{2})\s*(?:m|min)?$/);
  if (hm) {
    const minutes = Number(hm[2]);
    return minutes > 59 ? NaN : Number(hm[1]) * 60 + minutes;
  }
  const hours = parseHours(value);
  return hours === null || Number.isNaN(hours) ? hours : Math.round(hours * 60);
}

/**
 * Uren (decimaal toegestaan) plus minuten naar hele minuten.
 * Lege velden tellen als 0; zijn beide leeg, dan is de regel leeg (null).
 */
export function hoursAndMinutes(hoursInput, minutesInput) {
  const hours = parseHours(hoursInput);
  const minutesValue = clean(minutesInput);
  const minutes = minutesValue === '' ? null : /^\d+$/.test(minutesValue) ? Number(minutesValue) : NaN;
  if (hours === null && minutes === null) return null;
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return NaN;
  return Math.round((hours ?? 0) * 60) + (minutes ?? 0);
}

/**
 * Duur van één dienst. Valt de eindtijd vóór of op de begintijd, dan loopt de dienst
 * door na middernacht. Gelijke begin- en eindtijd betekent 0 minuten.
 */
export function shiftDuration(start, end, pause = 0) {
  if (![start, end].every((value) => Number.isInteger(value) && value >= 0 && value <= MINUTES_PER_DAY)) {
    throw new RangeError('Ongeldige begin- of eindtijd.');
  }
  const pauseMinutes = pause ?? 0;
  if (!Number.isInteger(pauseMinutes) || pauseMinutes < 0) throw new RangeError('Ongeldige pauze.');
  const from = start === MINUTES_PER_DAY ? 0 : start;
  const overnight = end < from;
  const span = overnight ? end + MINUTES_PER_DAY - from : end - from;
  if (pauseMinutes > span) throw new RangeError('De pauze is langer dan de tijd tussen begin en eind.');
  return { span, worked: span - pauseMinutes, overnight };
}

/**
 * Telt diensten op en berekent optioneel overuren en een bruto bedrag.
 * @param {{start:number,end:number,pause?:number|null}[]} shifts
 * @param {{normMinutes?:number|null, normPeriod?:'dag'|'week', rateCents?:number|null, overtimePercent?:number|null}} options
 */
export function summarizeShifts(shifts, options = {}) {
  const { normMinutes = null, normPeriod = 'dag', rateCents = null, overtimePercent = null } = options;
  const days = shifts.map((shift) => {
    const duration = shiftDuration(shift.start, shift.end, shift.pause ?? 0);
    const overtime = normMinutes !== null && normPeriod === 'dag' ? Math.max(0, duration.worked - normMinutes) : 0;
    const shortfall = normMinutes !== null && normPeriod === 'dag' ? Math.max(0, normMinutes - duration.worked) : 0;
    return { ...duration, overtime, shortfall };
  });
  const worked = days.reduce((sum, day) => sum + day.worked, 0);
  let overtime = 0;
  let shortfall = 0;
  let normTotal = null;
  if (normMinutes !== null) {
    if (normPeriod === 'week') {
      normTotal = normMinutes;
      overtime = Math.max(0, worked - normMinutes);
      shortfall = Math.max(0, normMinutes - worked);
    } else {
      normTotal = normMinutes * days.length;
      overtime = days.reduce((sum, day) => sum + day.overtime, 0);
      shortfall = days.reduce((sum, day) => sum + day.shortfall, 0);
    }
  }
  const regular = worked - overtime;
  let pay = null;
  if (rateCents !== null) {
    const percent = overtimePercent ?? 100;
    const regularCents = Math.round((rateCents * regular) / 60);
    const overtimeCents = Math.round((rateCents * overtime * percent) / 6000);
    pay = { regularCents, overtimeCents, totalCents: regularCents + overtimeCents, percent };
  }
  return {
    days,
    count: days.length,
    worked,
    average: days.length > 0 ? Math.round(worked / days.length) : 0,
    overtime,
    shortfall,
    regular,
    normTotal,
    pay,
  };
}

/** Telt regels { sign: 1 | -1, minutes } op; de uitkomst kan negatief zijn. */
export function sumDurations(items) {
  return items.reduce((sum, item) => sum + (item.sign < 0 ? -1 : 1) * item.minutes, 0);
}

/** Minuten als uren:minuten, zoals 7:45, 38:05 of −1:30. */
export function formatHM(totalMinutes) {
  const rounded = Math.round(totalMinutes);
  const sign = rounded < 0 ? '−' : '';
  const absolute = Math.abs(rounded);
  return `${sign}${Math.floor(absolute / 60)}:${String(absolute % 60).padStart(2, '0')}`;
}

/** Minuten als decimale uren met twee decimalen en een komma: 465 → 7,75. */
export function formatDecimalHours(totalMinutes) {
  const value = totalMinutes / 60;
  return decimalFormat.format(Object.is(value, -0) ? 0 : value).replace('-', '−');
}

/** Minuten in woorden, bijvoorbeeld voor schermlezers: 7 uur en 45 minuten. */
export function formatHoursInWords(totalMinutes) {
  const rounded = Math.round(totalMinutes);
  const prefix = rounded < 0 ? 'min ' : '';
  const absolute = Math.abs(rounded);
  const hours = Math.floor(absolute / 60);
  const minutes = absolute % 60;
  const parts = [];
  if (hours > 0 || minutes === 0) parts.push(`${integerFormat.format(hours)} uur`);
  if (minutes > 0) parts.push(`${minutes} ${minutes === 1 ? 'minuut' : 'minuten'}`);
  return prefix + parts.join(' en ');
}

/** Meer dan een etmaal als dagen, uren en minuten: 1 dag, 3 uur en 15 minuten. */
export function formatDaysHM(totalMinutes) {
  const absolute = Math.abs(Math.round(totalMinutes));
  const days = Math.floor(absolute / MINUTES_PER_DAY);
  const rest = absolute % MINUTES_PER_DAY;
  const parts = [`${integerFormat.format(days)} ${days === 1 ? 'dag' : 'dagen'}`];
  const hours = Math.floor(rest / 60);
  const minutes = rest % 60;
  if (hours > 0) parts.push(`${hours} uur`);
  if (minutes > 0) parts.push(`${minutes} ${minutes === 1 ? 'minuut' : 'minuten'}`);
  const text = parts.length > 1 ? `${parts.slice(0, -1).join(', ')} en ${parts.at(-1)}` : parts[0];
  return (totalMinutes < 0 ? 'min ' : '') + text;
}

export function formatEuro(cents) {
  return euroFormat.format(cents / 100);
}

export function formatMinutesCount(totalMinutes) {
  return integerFormat.format(Math.round(totalMinutes)).replace('-', '−');
}

/** Rij voor de omrekentabel minuten → decimale uren. */
export function minutesToDecimal(minutes) {
  return decimalFormat.format(minutes / 60);
}

function clockToken(minutes) {
  return Number.isInteger(minutes) ? formatClock(minutes).replace(':', '') : '';
}

function integerToken(value) {
  return Number.isFinite(value) ? String(Math.round(value)) : '';
}

/**
 * Invoer naar een compacte, leesbare URL-fragmenttekst. Alleen genormaliseerde waarden
 * gaan mee; ongeldige velden worden leeg gelaten.
 */
export function encodeState(state) {
  const params = [];
  if (state.mode === 'optellen') {
    params.push('modus=optellen');
    const items = (state.items ?? []).filter((item) => Number.isFinite(item.minutes));
    if (items.length > 0) params.push(`t=${items.map((item) => `${item.sign < 0 ? '-' : ''}${Math.round(item.minutes)}`).join(';')}`);
    return params.join('&');
  }
  const days = (state.days ?? []).map((day) => [
    encodeURIComponent((day.label ?? '').slice(0, MAX_LABEL_LENGTH)),
    clockToken(day.start),
    clockToken(day.end),
    integerToken(day.pause),
  ].join(','));
  params.push(`d=${days.join(';')}`);
  if (Number.isFinite(state.normMinutes)) params.push(`norm=${Math.round(state.normMinutes)}`, `per=${state.normPeriod === 'week' ? 'week' : 'dag'}`);
  if (Number.isFinite(state.rateCents)) params.push(`tarief=${Math.round(state.rateCents)}`);
  if (Number.isFinite(state.overtimePercent) && state.overtimePercent !== 100) params.push(`toeslag=${Math.round(state.overtimePercent)}`);
  return params.join('&');
}

function decodeInteger(value, max) {
  if (value === undefined || !/^\d{1,7}$/.test(value)) return null;
  const number = Number(value);
  return number <= max ? number : null;
}

function decodeClock(value) {
  if (!value) return null;
  const minutes = parseClock(value);
  return Number.isNaN(minutes) ? null : minutes;
}

/** Leest een fragment van encodeState terug. Geeft null als er geen rekenstand in staat. */
export function decodeState(fragment) {
  const text = String(fragment ?? '').replace(/^#/, '');
  if (!/(^|&)(d|t|modus)=/.test(text)) return null;
  const params = {};
  for (const part of text.split('&')) {
    const index = part.indexOf('=');
    if (index > 0) params[part.slice(0, index)] = part.slice(index + 1);
  }
  if (params.modus === 'optellen') {
    const items = (params.t ?? '').split(';').slice(0, MAX_TIME_ITEMS).flatMap((token) => {
      const match = token.match(/^(-?)(\d{1,6})$/);
      return match ? [{ sign: match[1] ? -1 : 1, minutes: Number(match[2]) }] : [];
    });
    return { mode: 'optellen', items };
  }
  const days = (params.d ?? '').split(';').filter((row) => row !== '').slice(0, MAX_DAYS).map((row) => {
    const [label = '', start, end, pause] = row.split(',');
    let decodedLabel = '';
    try {
      decodedLabel = decodeURIComponent(label);
    } catch {
      decodedLabel = '';
    }
    return {
      label: decodedLabel.slice(0, MAX_LABEL_LENGTH),
      start: decodeClock(start),
      end: decodeClock(end),
      pause: decodeInteger(pause, MINUTES_PER_DAY),
    };
  });
  const normMinutes = decodeInteger(params.norm, 7 * MINUTES_PER_DAY);
  return {
    mode: 'werk',
    days,
    normMinutes,
    normPeriod: params.per === 'week' ? 'week' : 'dag',
    rateCents: decodeInteger(params.tarief, 10_000_000),
    overtimePercent: decodeInteger(params.toeslag, 1000) ?? 100,
  };
}
