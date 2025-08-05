import { createApp } from 'vue'
import App from './App.vue'
import { PiniaColada } from '@pinia/colada'

const app = createApp(App);

app.use(PiniaColada);

app.mount('#app')
