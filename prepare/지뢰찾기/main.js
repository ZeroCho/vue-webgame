import { createApp } from 'vue';
import MineSearch from './MineSearch';
import store from './store';

createApp(MineSearch).use(store).mount('#root');
