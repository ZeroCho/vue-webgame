import { createApp } from 'vue';
import TicTacToe from './TicTacToe';
import store from './store';

createApp(TicTacToe).use(store).mount('#root');
