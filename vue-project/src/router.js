import {createRouter, createWebHistory} from 'vue-router';
import Home from './views/Home.vue';
import MultiplicationTable from "./views/MultiplicationTable.vue";
import AboutMe from './views/AboutMe.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/multiplication-table',
    name: 'MultiplicationTable',
    component: MultiplicationTable
  },
  {
    path: '/about-me',
    name: 'AboutMe',
    component: AboutMe
  }
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
});
