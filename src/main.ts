import { createApp } from 'vue'
import '@/shared/styles/style.css'
import App from '@/App.vue'
import i18n from '@/shared/plugins/i18n.plugin'
import router from '@/ui/routes'
import { createPinia } from 'pinia'
import { PerfectScrollbarPlugin } from 'vue3-perfect-scrollbar'


const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(i18n)
app.use(PerfectScrollbarPlugin)


app.mount('#app')
