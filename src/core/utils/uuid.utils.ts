import { v4, v7 } from 'uuid';

export const generateUUIDv4 = (): string => {
    return v4();
};

export const generateUUIDv7 = (): string => {
    return v7();
};

export const isValidUUID = (uuid: string): boolean => {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidRegex.test(uuid);
};

export const extractUUIDs = (text: string): string[] => {
    const uuidRegex = /[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}/gi;
    return text.match(uuidRegex) || [];
};

export const compareUUIDs = (uuid1: string, uuid2: string): boolean => {
    return uuid1.toLowerCase() === uuid2.toLowerCase();
};

export const isUUIDv4 = (uuid: string): boolean => {
    const uuidV4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidV4Regex.test(uuid);
};

export const isUUIDv7 = (uuid: string): boolean => {
    const uuidV7Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    return uuidV7Regex.test(uuid);
};

export const UUIDUtils = {
    generateUUIDv4,
    generateUUIDv7,
    isValidUUID,
    extractUUIDs,
    compareUUIDs,
    isUUIDv4,
    isUUIDv7
}