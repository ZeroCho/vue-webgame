import { createApp } from 'vue';
import Router from './Router';
import router from './routes';

createApp(Router).use(router).mount('#root');
