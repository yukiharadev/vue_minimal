import { createApp } from 'vue'
import '@/shared/styles/style.css'
import App from '@/App.vue'
import i18n, { loadLocaleMessages } from '@/shared/plugins/i18n.plugin'
import router from '@/app/index.routes'
import { createPinia } from 'pinia'
import { PerfectScrollbarPlugin } from 'vue3-perfect-scrollbar'
import { translate } from './shared/utils'
import { Language } from '@/configs/enums/language.enum'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)
app.use(PerfectScrollbarPlugin)

router.afterEach(() => {
    const titleKey = (router.currentRoute.value.name as string).toLowerCase();
    const nameTitle = translate('common.' + titleKey);
    document.title = nameTitle ? `${nameTitle} | FilmHub` : 'FilmHub';
})

loadLocaleMessages(Language.Vietnamese).then(() => {
    app.mount('#app')
})
