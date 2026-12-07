import { createApp } from 'vue'
import App from './app/App.vue'
import '@fontsource-variable/inter'
import '@fontsource-variable/cormorant-garamond'
import '@fontsource-variable/cormorant-garamond/wght-italic.css'
import router from './app/router'
import './shared/styles/main.css'
import './shared/styles/main.scss'

createApp(App).use(router).mount('#app')


