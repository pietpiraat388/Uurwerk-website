import test from 'node:test';
import assert from 'node:assert/strict';
import {
  decodeState,
  encodeState,
  formatClock,
  formatDaysHM,
  formatDecimalHours,
  formatEuro,
  formatHM,
  formatHoursInWords,
  hoursAndMinutes,
  minutesToDecimal,
  parseClock,
  parseHoursAmount,
  parseMoneyToCents,
  parseNumber,
  parsePause,
  shiftDuration,
  sumDurations,
  summarizeShifts,
} from '../src/lib/work-hours.mjs';

const t = (clock) => parseClock(clock);

test('clock times in every common Dutch notation', () => {
  for (const [input, minutes] of [
    ['08:30', 510], ['8:30', 510], ['8.30', 510], ['8,30', 510], ['8u30', 510], ['8h30', 510],
    ['830', 510], ['0830', 510], ['8', 480], ['08', 480], ['8u', 480], ['8 uur', 480], [' 17:15 ', 1035],
    ['0', 0], ['00:00', 0], ['23:59', 1439], ['24:00', 1440], ['2400', 1440], ['24', 1440],
  ]) {
    assert.equal(parseClock(input), minutes, input);
  }
  assert.equal(parseClock(''), null);
  assert.equal(parseClock('   '), null);
});

test('impossible or ambiguous clock times are rejected instead of guessed', () => {
  for (const input of ['25:00', '24:01', '8:60', '8:5', '999', '12345', 'abc', '-8:00', '8:30:00', '7,5']) {
    assert.ok(Number.isNaN(parseClock(input)), input);
  }
});

test('clock formatting pads hours and keeps 24:00', () => {
  assert.equal(formatClock(510), '08:30');
  assert.equal(formatClock(0), '00:00');
  assert.equal(formatClock(1440), '24:00');
  assert.equal(formatClock(1439), '23:59');
});

test('pause accepts minutes and hours notation', () => {
  assert.equal(parsePause('30'), 30);
  assert.equal(parsePause('45 min'), 45);
  assert.equal(parsePause('90'), 90);
  assert.equal(parsePause('1:15'), 75);
  assert.equal(parsePause('1u15'), 75);
  assert.equal(parsePause('1u'), 60);
  assert.equal(parsePause('0'), 0);
  assert.equal(parsePause(''), null);
  assert.ok(Number.isNaN(parsePause('1:75')));
  assert.ok(Number.isNaN(parsePause('half uur')));
  assert.ok(Number.isNaN(parsePause('-30')));
});

test('a regular day: end minus start minus pause', () => {
  assert.deepEqual(shiftDuration(t('08:45'), t('17:15'), 30), { span: 510, worked: 480, overnight: false });
  assert.deepEqual(shiftDuration(t('09:00'), t('17:00'), 0), { span: 480, worked: 480, overnight: false });
  assert.equal(shiftDuration(t('08:30'), t('17:00'), null).worked, 510);
});

test('night shifts that cross midnight', () => {
  assert.deepEqual(shiftDuration(t('22:00'), t('06:30'), 30), { span: 510, worked: 480, overnight: true });
  assert.deepEqual(shiftDuration(t('23:30'), t('00:15'), 0), { span: 45, worked: 45, overnight: true });
  assert.deepEqual(shiftDuration(t('22:00'), t('00:00'), 0), { span: 120, worked: 120, overnight: true });
  assert.deepEqual(shiftDuration(t('22:00'), t('24:00'), 0), { span: 120, worked: 120, overnight: false });
  assert.deepEqual(shiftDuration(t('00:00'), t('24:00'), 0), { span: 1440, worked: 1440, overnight: false });
  assert.deepEqual(shiftDuration(t('24:00'), t('08:00'), 0), { span: 480, worked: 480, overnight: false });
});

test('equal start and end is zero, and a pause longer than the shift is an error', () => {
  assert.deepEqual(shiftDuration(t('08:00'), t('08:00'), 0), { span: 0, worked: 0, overnight: false });
  assert.throws(() => shiftDuration(t('09:00'), t('09:20'), 30), RangeError);
  assert.throws(() => shiftDuration(NaN, 600, 0), RangeError);
  assert.throws(() => shiftDuration(480, 1441, 0), RangeError);
  assert.throws(() => shiftDuration(480, 600, -5), RangeError);
});

test('a full week adds up exactly, including a night shift', () => {
  const week = [
    { start: t('08:30'), end: t('17:00'), pause: 30 },
    { start: t('08:30'), end: t('17:15'), pause: 30 },
    { start: t('09:00'), end: t('18:30'), pause: 45 },
    { start: t('08:00'), end: t('12:00'), pause: 0 },
    { start: t('22:00'), end: t('06:30'), pause: 30 },
  ];
  const summary = summarizeShifts(week);
  // 8:00 + 8:15 + 8:45 + 4:00 + 8:00 = 37:00
  assert.equal(summary.worked, 37 * 60);
  assert.equal(summary.count, 5);
  assert.equal(summary.average, 444);
  assert.equal(summary.days[4].overnight, true);
  assert.equal(summary.overtime, 0);
  assert.equal(summary.pay, null);
});

test('overtime with a daily norm counts each day separately', () => {
  const summary = summarizeShifts([
    { start: t('08:00'), end: t('17:30'), pause: 30 }, // 9:00
    { start: t('08:00'), end: t('15:30'), pause: 30 }, // 7:00
  ], { normMinutes: 480, normPeriod: 'dag' });
  assert.equal(summary.worked, 960);
  assert.equal(summary.overtime, 60);
  assert.equal(summary.shortfall, 60);
  assert.equal(summary.normTotal, 960);
  assert.deepEqual(summary.days.map((day) => day.overtime), [60, 0]);
});

test('overtime with a weekly norm only counts the week total', () => {
  const days = [
    { start: t('08:00'), end: t('17:30'), pause: 30 },
    { start: t('08:00'), end: t('15:30'), pause: 30 },
  ];
  const even = summarizeShifts(days, { normMinutes: 960, normPeriod: 'week' });
  assert.equal(even.overtime, 0);
  assert.equal(even.shortfall, 0);
  const over = summarizeShifts(days, { normMinutes: 900, normPeriod: 'week' });
  assert.equal(over.overtime, 60);
  assert.equal(over.regular, 900);
  const under = summarizeShifts(days, { normMinutes: 1000, normPeriod: 'week' });
  assert.equal(under.shortfall, 40);
});

test('gross pay uses exact minutes and an optional overtime percentage', () => {
  // 7:45 tegen € 45,50 = 7,75 × 45,50 = € 352,625 → € 352,63
  const plain = summarizeShifts([{ start: t('09:00'), end: t('17:15'), pause: 30 }], { rateCents: 4550 });
  assert.equal(plain.worked, 465);
  assert.equal(plain.pay.totalCents, 35263);

  // 20 minuten tegen € 60 is precies € 20, niet € 19,80 (0,33 uur)
  const twenty = summarizeShifts([{ start: t('10:00'), end: t('10:20'), pause: 0 }], { rateCents: 6000 });
  assert.equal(twenty.pay.totalCents, 2000);

  // 9 uur, norm 8 per dag, € 40 per uur, overuren tegen 125%: 8 × 40 + 1 × 50 = € 370
  const overtime = summarizeShifts([{ start: t('08:00'), end: t('17:30'), pause: 30 }], {
    normMinutes: 480, normPeriod: 'dag', rateCents: 4000, overtimePercent: 125,
  });
  assert.deepEqual(overtime.pay, { regularCents: 32000, overtimeCents: 5000, totalCents: 37000, percent: 125 });

  // Zonder toeslag tellen overuren tegen het gewone tarief.
  const noPremium = summarizeShifts([{ start: t('08:00'), end: t('17:30'), pause: 30 }], {
    normMinutes: 480, normPeriod: 'dag', rateCents: 4000,
  });
  assert.equal(noPremium.pay.totalCents, 36000);
});

test('an empty set of days gives zeros, not NaN', () => {
  const summary = summarizeShifts([], { normMinutes: 480, rateCents: 5000 });
  assert.equal(summary.worked, 0);
  assert.equal(summary.average, 0);
  assert.equal(summary.overtime, 0);
  assert.equal(summary.pay.totalCents, 0);
});

test('adding and subtracting durations', () => {
  assert.equal(sumDurations([{ sign: 1, minutes: 165 }, { sign: 1, minutes: 90 }]), 255); // 2:45 + 1:30 = 4:15
  assert.equal(sumDurations([{ sign: 1, minutes: 60 }, { sign: -1, minutes: 135 }]), -75);
  assert.equal(sumDurations([]), 0);
});

test('hours and minutes fields, with decimal hours', () => {
  assert.equal(hoursAndMinutes('7', '45'), 465);
  assert.equal(hoursAndMinutes('7,75', ''), 465);
  assert.equal(hoursAndMinutes('7.75', ''), 465);
  assert.equal(hoursAndMinutes('', '90'), 90);
  assert.equal(hoursAndMinutes('0,33', ''), 20);
  assert.equal(hoursAndMinutes('7.125', ''), 428);
  assert.equal(hoursAndMinutes('', ''), null);
  assert.ok(Number.isNaN(hoursAndMinutes('7:45', '')));
  assert.ok(Number.isNaN(hoursAndMinutes('7', '4,5')));
});

test('norm hours as whole, decimal or hours:minutes', () => {
  assert.equal(parseHoursAmount('8'), 480);
  assert.equal(parseHoursAmount('40 uur'), 2400);
  assert.equal(parseHoursAmount('7,6'), 456);
  assert.equal(parseHoursAmount('7.125'), 428);
  assert.equal(parseHoursAmount('7:36'), 456);
  assert.equal(parseHoursAmount('7u36'), 456);
  assert.equal(parseHoursAmount('38u'), 2280);
  assert.equal(parseHoursAmount(''), null);
  assert.ok(Number.isNaN(parseHoursAmount('7:75')));
  assert.ok(Number.isNaN(parseHoursAmount('acht')));
});

test('numbers and money in Dutch and English notation', () => {
  assert.equal(parseNumber('45'), 45);
  assert.equal(parseNumber('45,5'), 45.5);
  assert.equal(parseNumber('1.250,75'), 1250.75);
  assert.equal(parseNumber('1.250'), 1250);
  assert.equal(parseNumber('45.50'), 45.5);
  assert.equal(parseNumber('125%'), 125);
  assert.equal(parseNumber(''), null);
  assert.ok(Number.isNaN(parseNumber('-5')));
  assert.ok(Number.isNaN(parseNumber('abc')));
  assert.equal(parseMoneyToCents('€ 45,50'), 4550);
  assert.equal(parseMoneyToCents('0,29'), 29);
  assert.equal(parseMoneyToCents('1,005'), 101);
  assert.equal(parseMoneyToCents('1.250,00'), 125000);
  assert.equal(parseMoneyToCents(''), null);
});

test('display formats', () => {
  assert.equal(formatHM(465), '7:45');
  assert.equal(formatHM(2325), '38:45');
  assert.equal(formatHM(5), '0:05');
  assert.equal(formatHM(-75), '−1:15');
  assert.equal(formatDecimalHours(465), '7,75');
  assert.equal(formatDecimalHours(557), '9,28'); // 9:17
  assert.equal(formatDecimalHours(-75), '−1,25');
  assert.equal(formatDecimalHours(0), '0,00');
  assert.equal(formatHoursInWords(465), '7 uur en 45 minuten');
  assert.equal(formatHoursInWords(60), '1 uur');
  assert.equal(formatHoursInWords(1), '1 minuut');
  assert.equal(formatHoursInWords(0), '0 uur');
  assert.equal(formatDaysHM(1635), '1 dag, 3 uur en 15 minuten');
  assert.equal(formatDaysHM(2880), '2 dagen');
  assert.equal(formatEuro(35263).replace(/\s/g, ' '), '€ 352,63');
  assert.equal(formatEuro(174375).replace(/\s/g, ' '), '€ 1.743,75');
});

test('minutes to decimal table values', () => {
  const expected = { 1: '0,02', 5: '0,08', 10: '0,17', 15: '0,25', 20: '0,33', 25: '0,42', 30: '0,50', 40: '0,67', 45: '0,75', 50: '0,83', 55: '0,92', 60: '1,00' };
  for (const [minutes, decimal] of Object.entries(expected)) assert.equal(minutesToDecimal(Number(minutes)), decimal, minutes);
});

test('URL state round-trips without losing input', () => {
  const state = {
    mode: 'werk',
    days: [
      { label: 'Maandag', start: 510, end: 1020, pause: 30 },
      { label: 'Nacht; 1, & #2', start: 1320, end: 390, pause: 30 },
      { label: 'Woensdag', start: null, end: null, pause: null },
    ],
    normMinutes: 480,
    normPeriod: 'dag',
    rateCents: 4550,
    overtimePercent: 125,
  };
  const encoded = encodeState(state);
  assert.match(encoded, /^d=Maandag,0830,1700,30;/);
  assert.ok(!encoded.includes('#'));
  assert.deepEqual(decodeState(`#${encoded}`), state);

  const sum = { mode: 'optellen', items: [{ sign: 1, minutes: 465 }, { sign: -1, minutes: 90 }] };
  assert.equal(encodeState(sum), 'modus=optellen&t=465;-90');
  assert.deepEqual(decodeState('modus=optellen&t=465;-90'), sum);
});

test('hostile or unrelated fragments are ignored or clamped', () => {
  assert.equal(decodeState(''), null);
  assert.equal(decodeState('#faq'), null);
  const decoded = decodeState(`d=${'%E0%A4%A,9999,abc,-5;'.repeat(50)}&norm=999999999&tarief=x`);
  assert.equal(decoded.days.length, 31);
  assert.deepEqual(decoded.days[0], { label: '', start: null, end: null, pause: null });
  assert.equal(decoded.normMinutes, null);
  assert.equal(decoded.rateCents, null);
  assert.equal(decoded.overtimePercent, 100);
});
