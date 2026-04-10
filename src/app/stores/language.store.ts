import { Language } from "@/configs/enums/language.enum";
import i18n, { loadLocaleMessages } from "@/shared/plugins/i18n.plugin";
import { defineStore } from "pinia";

const useLanguageStore = defineStore("language", {
  state: () => ({
    language: i18n.global.locale.value as Language,
  }),
  actions: {
    async setLanguage(language: Language) {
      await loadLocaleMessages(language);
      this.language = language;
    },
  },
  getters: {
    getLanguage: (state) => state.language,
  },
});

export default useLanguageStore;
