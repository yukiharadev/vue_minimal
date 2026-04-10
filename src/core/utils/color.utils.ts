/* ==================== TYPES ==================== */

export type RGB = { r: number; g: number; b: number };
export type HSL = { h: number; s: number; l: number };

/* ==================== BASE ==================== */

const clamp = (n: number, min = 0, max = 255) =>
    Math.min(max, Math.max(min, n));

const d2h = (n: number) => n.toString(16).padStart(2, '0');

/* ==================== CONVERT ==================== */

export const hexToRgb = (hex: string): RGB | null => {
    const clean = hex.replace('#', '');
    if (clean.length !== 6) return null;

    return {
        r: parseInt(clean.slice(0, 2), 16),
        g: parseInt(clean.slice(2, 4), 16),
        b: parseInt(clean.slice(4, 6), 16),
    };
};

export const rgbToHex = (r: number, g: number, b: number): string =>
    `#${d2h(clamp(r))}${d2h(clamp(g))}${d2h(clamp(b))}`;

export const rgbToHsl = (r: number, g: number, b: number): HSL => {
    r /= 255; g /= 255; b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }

        h /= 6;
    }

    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100),
    };
};

export const hslToRgb = (h: number, s: number, l: number): RGB => {
    h /= 360; s /= 100; l /= 100;

    if (s === 0) {
        const val = Math.round(l * 255);
        return { r: val, g: val, b: val };
    }

    const hue2rgb = (p: number, q: number, t: number) => {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1/6) return p + (q - p) * 6 * t;
        if (t < 1/2) return q;
        if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
        return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;

    return {
        r: Math.round(hue2rgb(p, q, h + 1/3) * 255),
        g: Math.round(hue2rgb(p, q, h) * 255),
        b: Math.round(hue2rgb(p, q, h - 1/3) * 255),
    };
};

export const hexToHsl = (hex: string): HSL | null => {
    const rgb = hexToRgb(hex);
    if (!rgb) return null;
    return rgbToHsl(rgb.r, rgb.g, rgb.b);
};

export const hslToHex = (h: number, s: number, l: number): string => {
    const { r, g, b } = hslToRgb(h, s, l);
    return rgbToHex(r, g, b);
};

/* ==================== MANIPULATION ==================== */

export const lighten = (hex: string, amount: number) => {
    const hsl = hexToHsl(hex);
    if (!hsl) return hex;

    return hslToHex(hsl.h, hsl.s, clamp(hsl.l + amount, 0, 100));
};

export const darken = (hex: string, amount: number) =>
    lighten(hex, -amount);

export const saturate = (hex: string, amount: number) => {
    const hsl = hexToHsl(hex);
    if (!hsl) return hex;

    return hslToHex(hsl.h, hsl.s + amount, hsl.l);
};

export const desaturate = (hex: string, amount: number) =>
    saturate(hex, -amount);

export const withOpacity = (hex: string, alpha: number) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return hex;
    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
};

export const mix = (a: string, b: string, weight = 0.5) => {
    const c1 = hexToRgb(a);
    const c2 = hexToRgb(b);
    if (!c1 || !c2) return a;

    const m = (x: number, y: number) =>
        Math.round(x * (1 - weight) + y * weight);

    return rgbToHex(m(c1.r, c2.r), m(c1.g, c2.g), m(c1.b, c2.b));
};

/* ==================== ANALYSIS ==================== */

export const getLuminance = (r: number, g: number, b: number) => {
    const a = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928
            ? v / 12.92
            : Math.pow((v + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
};

export const getContrast = (a: string, b: string) => {
    const c1 = hexToRgb(a);
    const c2 = hexToRgb(b);
    if (!c1 || !c2) return 0;

    const l1 = getLuminance(c1.r, c1.g, c1.b);
    const l2 = getLuminance(c2.r, c2.g, c2.b);

    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
};

export const isLight = (hex: string) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return false;
    return getLuminance(rgb.r, rgb.g, rgb.b) > 0.5;
};

/* ==================== HELPERS ==================== */

export const getTextColor = (bg: string) =>
    isLight(bg) ? '#000000' : '#ffffff';

export const randomColor = () =>
    '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');

/* ==================== PALETTE ==================== */

export const generateShades = (hex: string) => ({
    50: lighten(hex, 45),
    100: lighten(hex, 35),
    200: lighten(hex, 25),
    300: lighten(hex, 15),
    400: lighten(hex, 5),
    500: hex,
    600: darken(hex, 5),
    700: darken(hex, 15),
    800: darken(hex, 25),
    900: darken(hex, 35),
});

/* ==================== SEMANTIC ==================== */

export const generatePalette = (primary: string) => {
    const shades = generateShades(primary);

    return {
        primary,
        shades,
        text: {
            primary: getTextColor(primary),
            secondary: getTextColor(shades[200]),
        },
        background: {
            default: '#ffffff',
            muted: shades[50],
        },
        border: shades[200],
    };
};

export const colorUtils = { 
    hexToRgb,
    rgbToHex,
    rgbToHsl,
    hslToRgb,
    hexToHsl,
    hslToHex,
    lighten,
    darken,
    saturate,
    desaturate,
    withOpacity,
    mix,
    getLuminance,
    getContrast,
    isLight,
    getTextColor,
    randomColor,
    generateShades,
    generatePalette
}