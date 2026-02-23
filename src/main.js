import { createApp } from 'vue';
import App from './App.vue';
import router from './pages/index.js'; // ✅ make sure path is correct

createApp(App).use(router).mount('#app');