/*import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')*/
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'  // <- 引入 router

import './assets/main.css'

const app = createApp(App)
app.use(router)               // <- 一定要加這行
app.mount('#app')

