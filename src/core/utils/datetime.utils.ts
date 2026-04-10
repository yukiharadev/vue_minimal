import dayjs, { type ConfigType, type ManipulateType, type OpUnitType } from 'dayjs';
import calendar from 'dayjs/plugin/calendar';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);
dayjs.extend(calendar);
dayjs.extend(customParseFormat);

const d = (date?: ConfigType, format?: string) =>
    format ? dayjs(date, format) : dayjs(date);

/* ==================== COMPARISON ==================== */

export const isBefore = (a: ConfigType, b: ConfigType) =>
    d(a).isBefore(d(b));

export const isAfter = (a: ConfigType, b: ConfigType) =>
    d(a).isAfter(d(b));

export const isSame = (a: ConfigType, b: ConfigType, unit?: OpUnitType) =>
    d(a).isSame(d(b), unit);

/* ==================== RELATIVE CHECK ==================== */

export const isFuture = (date: ConfigType) => d(date).isAfter(d());
export const isPast = (date: ConfigType) => d(date).isBefore(d());

export const isSameUnit = (
    date: ConfigType,
    amount: number,
    unit: ManipulateType
) => d(date).isSame(d().add(amount, unit), unit);

export const isToday = (date: ConfigType) => isSame(date, d(), 'day');
export const isTomorrow = (date: ConfigType) => isSameUnit(date, 1, 'day');
export const isYesterday = (date: ConfigType) => isSameUnit(date, -1, 'day');

export const isThisWeek = (date: ConfigType) => isSame(date, d(), 'week');
export const isNextWeek = (date: ConfigType) => isSameUnit(date, 1, 'week');
export const isLastWeek = (date: ConfigType) => isSameUnit(date, -1, 'week');

export const isThisMonth = (date: ConfigType) => isSame(date, d(), 'month');
export const isNextMonth = (date: ConfigType) => isSameUnit(date, 1, 'month');
export const isLastMonth = (date: ConfigType) => isSameUnit(date, -1, 'month');

export const isThisYear = (date: ConfigType) => isSame(date, d(), 'year');
export const isNextYear = (date: ConfigType) => isSameUnit(date, 1, 'year');
export const isLastYear = (date: ConfigType) => isSameUnit(date, -1, 'year');

export const isWeekend = (date: ConfigType) => {
    const day = d(date).day();
    return day === 0 || day === 6;
};

/* ==================== MANIPULATION ==================== */

export const add = (date: ConfigType, amount: number, unit: ManipulateType) =>
    d(date).add(amount, unit).toDate();

export const addDays = (date: ConfigType, n: number) => add(date, n, 'day');
export const addMonths = (date: ConfigType, n: number) => add(date, n, 'month');
export const addYears = (date: ConfigType, n: number) => add(date, n, 'year');

/* ==================== DIFFERENCE ==================== */

export const diff = (
    a: ConfigType,
    b: ConfigType,
    unit: ManipulateType
) => d(a).diff(d(b), unit);

export const diffInDays = (a: ConfigType, b: ConfigType) => diff(a, b, 'day');
export const diffInMonths = (a: ConfigType, b: ConfigType) => diff(a, b, 'month');
export const diffInYears = (a: ConfigType, b: ConfigType) => diff(a, b, 'year');
export const diffInHours = (a: ConfigType, b: ConfigType) => diff(a, b, 'hour');
export const diffInMinutes = (a: ConfigType, b: ConfigType) => diff(a, b, 'minute');
export const diffInSeconds = (a: ConfigType, b: ConfigType) => diff(a, b, 'second');

/* ==================== RANGE ==================== */

export const startOf = (date: ConfigType, unit: OpUnitType) =>
    d(date).startOf(unit).toDate();

export const endOf = (date: ConfigType, unit: OpUnitType) =>
    d(date).endOf(unit).toDate();

export const startOfDay = (date: ConfigType) => startOf(date, 'day');
export const endOfDay = (date: ConfigType) => endOf(date, 'day');
export const startOfWeek = (date: ConfigType) => startOf(date, 'week');
export const endOfWeek = (date: ConfigType) => endOf(date, 'week');
export const startOfMonth = (date: ConfigType) => startOf(date, 'month');
export const endOfMonth = (date: ConfigType) => endOf(date, 'month');
export const startOfYear = (date: ConfigType) => startOf(date, 'year');
export const endOfYear = (date: ConfigType) => endOf(date, 'year');

/* ==================== FORMAT ==================== */

export const format = (date: ConfigType, fmt = 'YYYY-MM-DD') =>
    d(date).format(fmt);

export const toISOString = (date: ConfigType) => d(date).toISOString();
export const toUnix = (date: ConfigType) => d(date).unix();
export const toRelative = (date: ConfigType) => d(date).fromNow();
export const toCalendar = (date: ConfigType) => d(date).calendar();

export const toTimeString = (date: ConfigType) =>
    d(date).format('HH:mm:ss');

export const toShortMonth = (date: ConfigType) =>
    d(date).format('MMM');

export const toDay = (date: ConfigType) =>
    d(date).date().toString();

export const toMonth = (date: ConfigType) =>
    (d(date).month() + 1).toString();

/* ==================== PARSE ==================== */

export const parse = (str: string, format = 'YYYY-MM-DD') =>
    d(str, format).toDate();

export const fromUnix = (ts: number) =>
    d(ts * 1000).toDate();

export const fromISO = (str: string) =>
    d(str).toDate();

/* ==================== QUARTER ==================== */

export const startOfQuarter = (date: ConfigType) => {
    const m = d(date).month();
    return d(date).month(Math.floor(m / 3) * 3).startOf('month').toDate();
};

export const endOfQuarter = (date: ConfigType) => {
    const m = d(date).month();
    return d(date).month(Math.floor(m / 3) * 3 + 2).endOf('month').toDate();
};

/* ==================== MISC ==================== */

export const isLeapYear = (year: number) =>
    (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

export const isValidDate = (date: ConfigType) =>
    d(date).isValid();

export const calculateAge = (
    birthDate: ConfigType,
    ref: ConfigType = new Date()
) => {
    const b = d(birthDate);
    const r = d(ref);
    let age = r.year() - b.year();

    if (
        r.month() < b.month() ||
        (r.month() === b.month() && r.date() < b.date())
    ) age--;

    return age;
};

export const dateTimeUtils = {
    isBefore,
    isAfter,
    isSame,
    isFuture,
    isPast,
    isSameUnit,
    isToday,
    isTomorrow,
    isYesterday,
    isThisWeek,
    isNextWeek,
    isLastWeek,
    isThisMonth,
    isNextMonth,
    isLastMonth,
    isThisYear,
    isNextYear,
    isLastYear,
    isWeekend,
    add,
    addDays,
    addMonths,
    addYears,
    diff,
    diffInDays,
    diffInMonths,
    diffInYears,
    diffInHours,
    diffInMinutes,
    diffInSeconds,
    startOfDay,
    endOfDay,
    startOfWeek,
    endOfWeek,
    startOfMonth,
    endOfMonth,
    startOfYear,
    endOfYear,
    format,
    toISOString,
    toUnix,
    toRelative,
    toCalendar,
    toTimeString,
    toShortMonth,
    toDay,
    toMonth,
    parse,
    fromUnix,
    fromISO,
    startOfQuarter,
    endOfQuarter,
    isLeapYear,
    isValidDate,
    calculateAge
};  

//EXAMPLE USAGE
// console.log(isToday(new Date())); // true
// console.log(addDays(new Date(), 5)); // date 5 days from now
// console.log(diffInDays('2024-01-01', '2023-01-01')); // 365
// console.log(format(new Date(), 'MMMM D, YYYY')); // e.g. "June 10, 2024"
// console.log(parse('2024-06-10')); // Date object for June 10, 2024
// console.log(calculateAge('1990-01-01')); // age based on birthdate
// console.log(isLeapYear(2020)); // true
// console.log(isValidDate('2024-02-30')); // false
// console.log(toRelative('2024-01-01')); // e.g. "in 5 months"
// console.log(toCalendar('2024-01-01')); // e.g. "Next year"
