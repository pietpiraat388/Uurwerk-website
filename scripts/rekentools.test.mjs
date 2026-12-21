import test from 'node:test';
import assert from 'node:assert/strict';
import {
  decimalHoursToMinutes,
  dutchHolidays,
  easterSunday,
  hourlyRate,
  isoDate,
  workdaysByMonth,
  workdaysInYear,
  yearPlan,
} from '../src/lib/rekentools.mjs';

// Feestdagen zoals Rijksoverheid ze publiceert (officiële feestdagen 2026 en 2027).
const RIJKSOVERHEID = {
  2026: ['2026-01-01', '2026-04-03', '2026-04-05', '2026-04-06', '2026-04-27', '2026-05-05', '2026-05-14', '2026-05-24', '2026-05-25', '2026-12-25', '2026-12-26'],
  2027: ['2027-01-01', '2027-03-26', '2027-03-28', '2027-03-29', '2027-04-27', '2027-05-05', '2027-05-06', '2027-05-16', '2027-05-17', '2027-12-25', '2027-12-26'],
};

test('holidays match the official Rijksoverheid list for 2026 and 2027', () => {
  for (const [year, dates] of Object.entries(RIJKSOVERHEID)) {
    assert.deepEqual(dutchHolidays(Number(year)).map((holiday) => isoDate(holiday.date)), dates, year);
  }
});

test('easter falls on known dates, including early and late years', () => {
  assert.equal(isoDate(easterSunday(2024)), '2024-03-31');
  assert.equal(isoDate(easterSunday(2025)), '2025-04-20');
  assert.equal(isoDate(easterSunday(2038)), '2038-04-25');
  assert.equal(isoDate(easterSunday(2008)), '2008-03-23');
});

test('kings day moves to 26 april when 27 april is a sunday', () => {
  const kingsDay = (year) => isoDate(dutchHolidays(year).find((holiday) => holiday.name === 'Koningsdag').date);
  assert.equal(kingsDay(2025), '2025-04-26');
  assert.equal(kingsDay(2027), '2027-04-27');
});

test('2027 has 261 weekdays and 256 workdays per month as counted on the calendar', () => {
  const months = workdaysByMonth(2027);
  assert.deepEqual(months.map((month) => month.weekdays), [21, 20, 23, 22, 21, 22, 22, 22, 22, 21, 22, 23]);
  assert.deepEqual(months.map((month) => month.workdays), [20, 20, 22, 21, 19, 22, 22, 22, 22, 21, 22, 23]);
  assert.deepEqual(workdaysInYear(2027), { weekdays: 261, holidays: 5, workdays: 256 });
});

test('goede vrijdag and bevrijdingsdag off in 2027 leaves 254 workdays', () => {
  const months = workdaysByMonth(2027, { optionalOff: true });
  assert.equal(months[2].workdays, 21);
  assert.equal(months[4].workdays, 18);
  assert.deepEqual(workdaysInYear(2027, { optionalOff: true }), { weekdays: 261, holidays: 7, workdays: 254 });
});

test('christmas on a weekend costs no workday', () => {
  assert.equal(workdaysByMonth(2027)[11].holidays, 0);
  assert.equal(workdaysByMonth(2026)[11].holidays, 1);
});

test('year plan: 25 vacation days at 8 hours gives 1,848 hours, above the 1,225-hour criterion', () => {
  const plan = yearPlan({ year: 2027, minutesPerDay: 480, vacationDays: 25, billablePercent: 60 });
  assert.equal(plan.available, 231);
  assert.equal(plan.workedMinutes, 1848 * 60);
  assert.equal(plan.billableMinutes, Math.round(1848 * 0.6 * 60));
  assert.equal(plan.urencriteriumMargin, (1848 - 1225) * 60);
});

test('year plan: part-time 4 hours a day falls short of 1,225 hours', () => {
  const plan = yearPlan({ year: 2027, minutesPerDay: 240, vacationDays: 30 });
  assert.equal(plan.available, 226);
  assert.equal(plan.workedMinutes, 904 * 60);
  assert.ok(plan.urencriteriumMargin < 0);
});

test('year plan never goes below zero available days', () => {
  assert.equal(yearPlan({ year: 2027, minutesPerDay: 480, vacationDays: 400 }).workedMinutes, 0);
});

test('year plan rejects impossible input', () => {
  for (const input of [{ minutesPerDay: 0 }, { minutesPerDay: 480, vacationDays: -1 }, { minutesPerDay: 480, billablePercent: 120 }, { minutesPerDay: 7.5 }]) {
    assert.throws(() => yearPlan({ year: 2027, ...input }), RangeError);
  }
});

test('hourly rate divides income plus costs by billable hours and rounds up to a cent', () => {
  const result = hourlyRate({ incomeCents: 6_000_000, costsCents: 1_000_000, weeks: 46, hoursPerWeek: 40, billablePercent: 60 });
  assert.equal(result.workedHours, 1840);
  assert.equal(result.billableHours, 1104);
  // 70.000 ÷ 1.104 = 63,4057…; naar boven afgerond op een cent.
  assert.equal(result.rateCents, 6341);
  assert.equal(result.meetsUrencriterium, true);
});

test('a rate just above a whole cent still rounds up, so the target is reached', () => {
  // € 100 over 3 uur = 33,333…; € 33,33 × 3 = € 99,99 haalt het doel niet.
  assert.equal(hourlyRate({ incomeCents: 10_000, weeks: 1, hoursPerWeek: 3, billablePercent: 100 }).rateCents, 3334);
});

test('an exact rate is not rounded up an extra cent', () => {
  // 50.000 ÷ 1.000 uur = precies € 50,00.
  assert.equal(hourlyRate({ incomeCents: 5_000_000, costsCents: 0, weeks: 40, hoursPerWeek: 25, billablePercent: 100 }).rateCents, 5000);
});

test('a short working year is flagged below the urencriterium', () => {
  const result = hourlyRate({ incomeCents: 3_000_000, weeks: 40, hoursPerWeek: 30, billablePercent: 70 });
  assert.equal(result.workedHours, 1200);
  assert.equal(result.meetsUrencriterium, false);
});

test('hourly rate rejects zero billable time instead of dividing by zero', () => {
  for (const input of [{ weeks: 0 }, { hoursPerWeek: 0 }, { billablePercent: 0 }, { weeks: 53 }, { incomeCents: -1 }]) {
    assert.throws(() => hourlyRate({ incomeCents: 100, weeks: 46, hoursPerWeek: 40, billablePercent: 60, ...input }), RangeError);
  }
});

test('decimal hours to whole minutes, with comma or point', () => {
  assert.equal(decimalHoursToMinutes('7,3'), 438);
  assert.equal(decimalHoursToMinutes('7.75'), 465);
  assert.equal(decimalHoursToMinutes('0,1'), 6);
  assert.equal(decimalHoursToMinutes('1,999'), 120);
  // Een punt met drie cijfers is bij uren een decimaalteken, geen duizendtal.
  assert.equal(decimalHoursToMinutes('0.125'), 8);
  assert.equal(decimalHoursToMinutes('7.125'), 428);
  assert.equal(decimalHoursToMinutes(''), null);
  assert.ok(Number.isNaN(decimalHoursToMinutes('7:30')));
  assert.ok(Number.isNaN(decimalHoursToMinutes('-2')));
});
