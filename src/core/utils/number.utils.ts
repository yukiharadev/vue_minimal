
export const isPositive = (n: number): boolean => n > 0;
export const isNegative = (n: number): boolean => n < 0;
export const isZero = (n: number): boolean => n === 0;

export const isBetween = (n: number, min: number, max: number): boolean =>
    n >= min && n <= max;

export const isInRangeExclusive = (n: number, min: number, max: number): boolean =>
    n > min && n < max;

export const clamp = (n: number, min: number, max: number): number =>
    Math.min(Math.max(n, min), max);

export const abs = (n: number): number => Math.abs(n);
export const squared = (n: number): number => n * n;
export const distance = (a: number, b: number): number => Math.abs(a - b);

export const round = (n: number, decimals: number = 0): number => {
    const f = 10 ** decimals;
    return Math.round(n * f) / f;
};

export const floor = (n: number, decimals: number = 0): number => {
    const f = 10 ** decimals;
    return Math.floor(n * f) / f;
};

export const ceil = (n: number, decimals: number = 0): number => {
    const f = 10 ** decimals;
    return Math.ceil(n * f) / f;
};

export const truncate = (n: number, decimals: number = 0): number => {
    const f = 10 ** decimals;
    return Math.trunc(n * f) / f;
};


export const randomInt = (min: number, max: number): number =>
    Math.floor(Math.random() * (max - min + 1)) + min;

export const randomFloat = (min: number, max: number): number =>
    Math.random() * (max - min) + min;

export const randomBoolean = (): boolean => Math.random() < 0.5;

export const randomItem = <T>(arr: T[]): T =>
    arr[Math.floor(Math.random() * arr.length)];

export const sum = (arr: number[]): number =>
    arr.reduce((a, b) => a + b, 0);

export const average = (arr: number[]): number =>
    arr.length ? sum(arr) / arr.length : 0;

export const min = (arr: number[]): number => Math.min(...arr);
export const max = (arr: number[]): number => Math.max(...arr);

export const normalize = (n: number, min: number, max: number): number =>
    max === min ? 0 : (n - min) / (max - min);

export const mapRange = (
    n: number,
    inMin: number,
    inMax: number,
    outMin: number,
    outMax: number
): number =>
    inMax === inMin
        ? outMin
        : ((n - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;

export const lerp = (a: number, b: number, t: number): number =>
    a + (b - a) * t;

export const gcd = (a: number, b: number): number => {
    while (b !== 0) [a, b] = [b, a % b];
    return Math.abs(a);
};

export const lcm = (a: number, b: number): number =>
    Math.abs(a * b) / gcd(a, b);

export const isPrime = (n: number): boolean => {
    if (n <= 1) return false;
    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) return false;
    }
    return true;
};

export const factorial = (n: number): number => {
    if (n < 0) throw new Error('Negative');
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
};

// convert
export const toHex = (n: number): string => n.toString(16);
export const fromHex = (s: string): number => parseInt(s, 16);

export const toBinary = (n: number): string => n.toString(2);
export const fromBinary = (s: string): number => parseInt(s, 2);

export const toOctal = (n: number): string => n.toString(8);
export const fromOctal = (s: string): number => parseInt(s, 8);

// format
export const toCompact = (n: number, d: number = 1): string => {
    const a = Math.abs(n);
    if (a >= 1e9) return (n / 1e9).toFixed(d) + 'B';
    if (a >= 1e6) return (n / 1e6).toFixed(d) + 'M';
    if (a >= 1e3) return (n / 1e3).toFixed(d) + 'K';
    return n.toString();
};

export const toCompactLong = (n: number, d: number = 1): string => {
    const a = Math.abs(n);
    if (a >= 1e9) return (n / 1e9).toFixed(d) + ' billion';
    if (a >= 1e6) return (n / 1e6).toFixed(d) + ' million';
    if (a >= 1e3) return (n / 1e3).toFixed(d) + ' thousand';
    return n.toString();
};

export const toCurrency = (
    n: number,
    locale: string = 'en-US',
    currency: string = 'USD'
): string =>
    new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
    }).format(n);

export const toFixed = (n: number, d: number = 2): string =>
    n.toFixed(d);

export const toPercent = (n: number, d: number = 2): string =>
    (n * 100).toFixed(d) + '%';

export const toOrdinal = (n: number): string => {
    const s = ['th', 'st', 'nd', 'rd'];
    const v = n % 100;
    return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

export const toRoman = (n: number): string => {
    if (n <= 0 || n >= 4000) throw new Error('Out of range');
    const map: Record<number, string> = {
        1000: 'M', 900: 'CM', 500: 'D', 400: 'CD',
        100: 'C', 90: 'XC', 50: 'L', 40: 'XL',
        10: 'X', 9: 'IX', 5: 'V', 4: 'IV', 1: 'I',
    };
    let r = '';
    for (const k of Object.keys(map).map(Number).sort((a, b) => b - a)) {
        while (n >= k) {
            r += map[k];
            n -= k;
        }
    }
    return r;
};


export const isInteger = (n: number): boolean => Number.isInteger(n);

export const isFloat = (n: number): boolean =>
    Number.isFinite(n) && !Number.isInteger(n);

export const isNaNValue = (n: number): boolean => Number.isNaN(n);

export const isFiniteNumber = (n: number): boolean =>
    Number.isFinite(n);

export const numberUtils = {
    isPositive,
    isNegative,
    isZero,
    isBetween,
    isInRangeExclusive,
    clamp,
    abs,
    squared,
    distance,
    round,
    floor,
    ceil,
    truncate,
    randomInt,
    randomFloat,
    randomBoolean,
    randomItem,
    sum,
    average,
    min,
    max,
    normalize,
    mapRange,
    lerp,
    gcd,
    lcm,
    isPrime,
    factorial,
    toHex,
    fromHex,
    toBinary,
    fromBinary,
    toOctal,
    fromOctal,
    toCompact,
    toCompactLong,
    toCurrency,
    toFixed,
    toPercent,
    toOrdinal,
    toRoman,
    isInteger,
    isFloat,
    isNaNValue,
    isFiniteNumber
};