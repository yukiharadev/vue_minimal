export const capitalize = (str: string): string => {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
};

export const capitalizeEachWord = (str: string): string => {
    return str.split(/\s+/).map(capitalize).join(' ');
};

export const truncate = (str: string, maxLength: number): string => {
    if (str.length <= maxLength) return str;
    return str.slice(0, maxLength - 3) + '...';
};

export const toKebabCase = (str: string): string => {
    return str
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/\s+/g, '-')
        .toLowerCase();
};

export const toSnakeCase = (str: string): string => {
    return str
        .replace(/([a-z])([A-Z])/g, '$1_$2')
        .replace(/\s+/g, '_')
        .toLowerCase();
};

export const toCamelCase = (str: string): string => {
    return str
        .toLowerCase()
        .replace(/[-_](.)/g, (_, g1) => g1.toUpperCase());
};

export const toPascalCase = (str: string): string => {
    return capitalize(toCamelCase(str));
};

export const toTitleCase = (str: string): string => {
    return str
        .toLowerCase()
        .split(/\s+/)
        .map(capitalize)
        .join(' ');
};

export const withoutDiacritics = (str: string): string => {
    return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
};

export const toSlug = (str: string): string => {
    return withoutDiacritics(str)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
};

export const reverse = (str: string): string => {
    return [...str].reverse().join('');
};

export const isEmpty = (str: string): boolean => {
    return str.trim().length === 0;
};

export const toIntOrNull = (str: string): number | null => {
    const num = Number.parseInt(str, 10);
    return Number.isNaN(num) ? null : num;
};

export const isValidEmail = (str: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str);
};

export const isValidURL = (str: string): boolean => {
    try {
        new URL(str);
        return true;
    } catch {
        return false;
    }
};

export const isValidPhoneNumber = (str: string): boolean => {
    return /^\+?[1-9]\d{1,14}$/.test(str);
};

export const maskEmail = (str: string): string => {
    const [local, domain] = str.split('@');
    if (!domain) return str;

    const masked =
        local.length > 2
            ? `${local[0]}***${local.slice(-1)}`
            : `${local[0]}***`;

    return `${masked}@${domain}`;
};

export const stringUtils = {
    capitalize,
    capitalizeEachWord,
    truncate,
    toKebabCase,
    toSnakeCase,
    toCamelCase,
    toPascalCase,
    toTitleCase,
    withoutDiacritics,
    toSlug,
    reverse,
    isEmpty,
    toIntOrNull,
    isValidEmail,
    isValidURL,
    isValidPhoneNumber,
    maskEmail,
};