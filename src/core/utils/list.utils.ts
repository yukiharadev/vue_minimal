export const chunk = <T>(arr: T[], size: number): T[][] => {
    const result: T[][] = [];
    if (size <= 0) return result;
    for (let i = 0; i < arr.length; i += size) {
        result.push(arr.slice(i, i + size));
    }
    return result;
};

export const flatten = <T>(arr: T[][]): T[] => arr.flat();

export const deepFlatten = (arr: any[]): any[] => arr.flat(Infinity);

export const unique = <T>(arr: T[]): T[] => Array.from(new Set(arr));

export const uniqBy = <T, K>(arr: T[], keyFn: (item: T) => K): T[] => {
    const seen = new Set<K>();
    return arr.filter(item => {
        const key = keyFn(item);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
};

export const groupBy = <T, K extends PropertyKey>(
    arr: T[],
    keyFn: (item: T) => K
): Record<K, T[]> => {
    return arr.reduce((groups, item) => {
        const key = keyFn(item);
        (groups[key] ||= []).push(item);
        return groups;
    }, {} as Record<K, T[]>);
};

export const keyBy = <T, K extends PropertyKey>(
    arr: T[],
    keyFn: (item: T) => K
): Record<K, T> => {
    return arr.reduce((obj, item) => {
        obj[keyFn(item)] = item;
        return obj;
    }, {} as Record<K, T>);
};

export const countBy = <T, K extends PropertyKey>(
    arr: T[],
    keyFn: (item: T) => K
): Record<K, number> => {
    return arr.reduce((counts, item) => {
        const key = keyFn(item);
        counts[key] = (counts[key] || 0) + 1;
        return counts;
    }, {} as Record<K, number>);
};

export const sortBy = <T>(arr: T[], keyFn: (item: T) => any): T[] => {
    return [...arr].sort((a, b) => {
        const va = keyFn(a);
        const vb = keyFn(b);
        if (va == null) return 1;
        if (vb == null) return -1;
        if (va < vb) return -1;
        if (va > vb) return 1;
        return 0;
    });
};

export const sortByMulti = <T>(
    arr: T[],
    fns: ((item: T) => any)[]
): T[] => {
    return [...arr].sort((a, b) => {
        for (const fn of fns) {
            const va = fn(a);
            const vb = fn(b);
            if (va < vb) return -1;
            if (va > vb) return 1;
        }
        return 0;
    });
};

export const shuffle = <T>(arr: T[]): T[] => {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
};

export const zip = <T, U>(arr1: T[], arr2: U[]): [T, U][] => {
    const length = Math.min(arr1.length, arr2.length);
    const result: [T, U][] = [];
    for (let i = 0; i < length; i++) {
        result.push([arr1[i], arr2[i]]);
    }
    return result;
};

export const unzip = <T, U>(arr: [T, U][]): [T[], U[]] => {
    const a: T[] = [];
    const b: U[] = [];
    for (const [x, y] of arr) {
        a.push(x);
        b.push(y);
    }
    return [a, b];
};

export const range = (start: number, end: number, step = 1): number[] => {
    const result: number[] = [];
    if (step === 0) return result;

    if (step > 0) {
        for (let i = start; i < end; i += step) result.push(i);
    } else {
        for (let i = start; i > end; i += step) result.push(i);
    }

    return result;
};

export const repeat = <T>(arr: T[], times: number): T[] => {
    const result: T[] = [];
    for (let i = 0; i < times; i++) result.push(...arr);
    return result;
};

export const rotate = <T>(arr: T[], positions: number): T[] => {
    const len = arr.length;
    if (!len) return [];
    const pos = ((positions % len) + len) % len;
    return arr.slice(pos).concat(arr.slice(0, pos));
};

export const partition = <T>(
    arr: T[],
    predicate: (item: T) => boolean
): [T[], T[]] => {
    const t: T[] = [];
    const f: T[] = [];
    for (const item of arr) {
        (predicate(item) ? t : f).push(item);
    }
    return [t, f];
};

export const difference = <T>(arr: T[], values: T[]): T[] => {
    const set = new Set(values);
    return arr.filter(item => !set.has(item));
};

export const intersection = <T>(arr1: T[], arr2: T[]): T[] => {
    const set = new Set(arr2);
    return arr1.filter(item => set.has(item));
};

export const compact = <T>(
    arr: (T | null | undefined | false | 0 | '')[]
): T[] => arr.filter(Boolean) as T[];

export const flatMap = <T, R>(
    arr: T[],
    fn: (item: T) => R[]
): R[] => arr.flatMap(fn);

export const take = <T>(arr: T[], n: number): T[] => arr.slice(0, n);

export const takeRight = <T>(arr: T[], n: number): T[] => arr.slice(-n);

export const drop = <T>(arr: T[], n: number): T[] => arr.slice(n);

export const dropRight = <T>(arr: T[], n: number): T[] =>
    arr.slice(0, -n);

export const last = <T>(arr: T[]): T | undefined =>
    arr[arr.length - 1];

export const isEmpty = (arr: any[]): boolean => arr.length === 0;

export const sumBy = <T>(
    arr: T[],
    fn: (item: T) => number
): number => arr.reduce((sum, item) => sum + fn(item), 0);

export const averageBy = <T>(
    arr: T[],
    fn: (item: T) => number
): number => (arr.length ? sumBy(arr, fn) / arr.length : 0);

export const minBy = <T>(
    arr: T[],
    fn: (item: T) => number
): T | undefined => {
    if (!arr.length) return undefined;
    return arr.reduce((min, item) =>
        fn(item) < fn(min) ? item : min
    );
};

export const maxBy = <T>(
    arr: T[],
    fn: (item: T) => number
): T | undefined => {
    if (!arr.length) return undefined;
    return arr.reduce((max, item) =>
        fn(item) > fn(max) ? item : max
    );
};