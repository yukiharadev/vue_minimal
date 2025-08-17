class StorageService {
    static getLocalStorageItem(key: string) {
        return localStorage.getItem(key);
    }

    static setLocalStorageItem(key: string, value: string) {
        localStorage.setItem(key, value);
    }

    static removeLocalStorageItem(key: string) {
        localStorage.removeItem(key);
    }

    static clearLocalStorage() {
        localStorage.clear();
    }

    static getSessionStorageItem(key: string) {
        return sessionStorage.getItem(key);
    }

    static setSessionStorageItem(key: string, value: string) {
        sessionStorage.setItem(key, value);
    }

    static removeSessionStorageItem(key: string) {
        sessionStorage.removeItem(key);
    }

    static clearSessionStorage() {
        sessionStorage.clear();
    }

    static getCookie(key: string) {
        return document.cookie.split('; ').find(row => row.startsWith(`${key}=`))?.split('=')[1];
    }

    static setCookie(key: string, value: string) {
        document.cookie = `${key}=${value}; path=/`;
    }

    static removeCookie(key: string) {
        document.cookie = `${key}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }

    static clearAllStorage() {
        localStorage.clear();
        sessionStorage.clear();
        document.cookie = '';
    }
}

export default StorageService;