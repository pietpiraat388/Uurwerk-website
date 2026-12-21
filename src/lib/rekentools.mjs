// Rekenregels voor /uren-naar-decimalen/, /uurtarief-berekenen/ en /werkdagen-2027/.
// Tijden rekenen in hele minuten en bedragen in hele centen, net als work-hours.mjs.

import { parseNumber } from './work-hours.mjs';

export const URENCRITERIUM = 1225;

/** Decimale uren (7,3 of 7.3) naar hele minuten: 438. Null voor leeg, NaN voor ongeldig. */
export function decimalHoursToMinutes(input) {
  const hours = parseNumber(input);
  if (hours === null || Number.isNaN(hours)) return hours;
  return Math.round(hours * 60);
}

/**
 * Minimaal uurtarief: (gewenst inkomen + kosten) ÷ declarabele uren, naar boven afgerond op
 * een cent, zodat het tarief het doel altijd haalt.
 * Gewerkte uren = werkweken × uren per week; declarabel = gewerkte uren × percentage.
 */
export function hourlyRate({ incomeCents, costsCents = 0, weeks, hoursPerWeek, billablePercent }) {
  const valid =
    Number.isInteger(incomeCents) && incomeCents >= 0 &&
    Number.isInteger(costsCents) && costsCents >= 0 &&
    Number.isFinite(weeks) && weeks > 0 && weeks <= 52 &&
    Number.isFinite(hoursPerWeek) && hoursPerWeek > 0 && hoursPerWeek <= 100 &&
    Number.isFinite(billablePercent) && billablePercent > 0 && billablePercent <= 100;
  if (!valid) throw new RangeError('Vul een inkomen, 1 tot 52 werkweken, uren per week en een percentage boven 0 in.');
  const workedHours = weeks * hoursPerWeek;
  const billableHours = (workedHours * billablePercent) / 100;
  const targetCents = incomeCents + costsCents;
  const rateCents = Math.ceil(targetCents / billableHours - 1e-9);
  return {
    workedHours,
    billableHours,
    targetCents,
    rateCents,
    meetsUrencriterium: workedHours >= URENCRITERIUM,
  };
}

/** Paaszondag volgens de Gregoriaanse kalender (anoniem algoritme van Meeus/Jones/Butcher). */
export function easterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return utcDate(year, month, day);
}

function utcDate(year, month, day) {
  return new Date(Date.UTC(year, month - 1, day));
}

function addDays(date, days) {
  return new Date(date.getTime() + days * 86_400_000);
}

export function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

/**
 * De officiële feestdagen in Nederland. Koningsdag schuift naar 26 april als 27 april op
 * zondag valt. `optional` markeert Goede Vrijdag en Bevrijdingsdag: officiële feestdagen,
 * maar of je vrij bent, regelt een cao of arbeidsovereenkomst.
 */
export function dutchHolidays(year) {
  const easter = easterSunday(year);
  const kingsDay = utcDate(year, 4, 27).getUTCDay() === 0 ? utcDate(year, 4, 26) : utcDate(year, 4, 27);
  return [
    { name: 'Nieuwjaarsdag', date: utcDate(year, 1, 1), optional: false },
    { name: 'Goede Vrijdag', date: addDays(easter, -2), optional: true },
    { name: 'Eerste paasdag', date: easter, optional: false },
    { name: 'Tweede paasdag', date: addDays(easter, 1), optional: false },
    { name: 'Koningsdag', date: kingsDay, optional: false },
    { name: 'Bevrijdingsdag', date: utcDate(year, 5, 5), optional: true },
    { name: 'Hemelvaartsdag', date: addDays(easter, 39), optional: false },
    { name: 'Eerste pinksterdag', date: addDays(easter, 49), optional: false },
    { name: 'Tweede pinksterdag', date: addDays(easter, 50), optional: false },
    { name: 'Eerste kerstdag', date: utcDate(year, 12, 25), optional: false },
    { name: 'Tweede kerstdag', date: utcDate(year, 12, 26), optional: false },
  ];
}

const isWeekday = (date) => date.getUTCDay() >= 1 && date.getUTCDay() <= 5;

/**
 * Weekdagen en werkdagen per maand. Een werkdag is maandag tot en met vrijdag zonder
 * feestdag; Goede Vrijdag en Bevrijdingsdag tellen alleen als vrij met `optionalOff`.
 */
export function workdaysByMonth(year, { optionalOff = false } = {}) {
  const off = new Set(
    dutchHolidays(year)
      .filter((holiday) => optionalOff || !holiday.optional)
      .map((holiday) => isoDate(holiday.date)),
  );
  const months = Array.from({ length: 12 }, (_, index) => ({ month: index + 1, weekdays: 0, holidays: 0, workdays: 0 }));
  for (let date = utcDate(year, 1, 1); date.getUTCFullYear() === year; date = addDays(date, 1)) {
    if (!isWeekday(date)) continue;
    const month = months[date.getUTCMonth()];
    month.weekdays += 1;
    if (off.has(isoDate(date))) month.holidays += 1;
    else month.workdays += 1;
  }
  return months;
}

export function workdaysInYear(year, options) {
  return workdaysByMonth(year, options).reduce(
    (total, month) => ({
      weekdays: total.weekdays + month.weekdays,
      holidays: total.holidays + month.holidays,
      workdays: total.workdays + month.workdays,
    }),
    { weekdays: 0, holidays: 0, workdays: 0 },
  );
}

/**
 * Jaarplanning voor een zzp'er: beschikbare werkdagen na vakantie, werkuren en declarabele
 * uren, en hoe die zich verhouden tot het urencriterium. Rekent in hele minuten.
 */
export function yearPlan({ year, minutesPerDay, vacationDays = 0, optionalOff = false, billablePercent = 100 }) {
  const valid =
    Number.isInteger(minutesPerDay) && minutesPerDay > 0 && minutesPerDay <= 24 * 60 &&
    Number.isInteger(vacationDays) && vacationDays >= 0 &&
    Number.isFinite(billablePercent) && billablePercent >= 0 && billablePercent <= 100;
  if (!valid) throw new RangeError('Vul uren per dag, vakantiedagen en een percentage van 0 tot 100 in.');
  const { workdays, weekdays, holidays } = workdaysInYear(year, { optionalOff });
  const available = Math.max(0, workdays - vacationDays);
  const workedMinutes = available * minutesPerDay;
  const billableMinutes = Math.round((workedMinutes * billablePercent) / 100);
  return {
    weekdays,
    holidays,
    workdays,
    available,
    workedMinutes,
    billableMinutes,
    urencriteriumMargin: workedMinutes - URENCRITERIUM * 60,
  };
}
