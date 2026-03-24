import { createApp } from 'vue'
import App from './App.vue'
import { createDashboardUI } from '../src'

createApp(App).use(createDashboardUI()).mount('#app')
