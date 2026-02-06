import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import FetchEx from './components/FetchEx.vue'
import FetchDummyJson from './components/FetchDummyJson.vue'

// createApp(App).mount('#app')
createApp(FetchEx).mount('#app')

