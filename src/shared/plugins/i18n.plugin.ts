import { createI18n } from "vue-i18n";
import { Language } from "@/configs/enums/language.enum";

const i18n = createI18n({
    locale: Language.Vietnamese,
    legacy: false,
    globalInjection: true,
    fallbackLocale: Language.Vietnamese,
    messages: {},
});

const loadedLocales = new Set<string>();

export async function loadLocaleMessages(locale: Language): Promise<void> {
    if (loadedLocales.has(locale)) {
        i18n.global.locale.value = locale as typeof i18n.global.locale.value;
        return;
    }

    const messages = await import(`@/assets/locales/${locale}.json`);
    i18n.global.setLocaleMessage(locale, messages);
    loadedLocales.add(locale);
    i18n.global.locale.value = locale as typeof i18n.global.locale.value;
}

export default i18n;
