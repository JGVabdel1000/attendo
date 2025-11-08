import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import SessionView from '../views/SessionView.vue';
import AboutView from '../views/AboutView.vue';
import { useAuthStore } from '../stores/auth';
import SessionDetailView from '../views/SessionDetailView.vue';
import EpreuvesListView from '../views/EpreuvesListView.vue';
import LocauxListView from '../views/LocauxListView.vue';
import LocalDetailView from '../views/LocalDetailView.vue';
const routes = [
  { path: '/', name: 'Home', component: HomeView },
  {
    path: '/sessions',
    name: 'Sessions',
    component: SessionView,
    meta: { requiresAuth: true }
    
  },
  {
    path: '/sessions/:id', 
    name: 'SessionDetail',
    component: SessionDetailView,
    meta: { requiresAuth: true },
    props: true,
  },
  {
    path: '/sessions/:id/:ue',
    name: 'EpreuvesList',
    component: EpreuvesListView,
    meta: { requiresAuth: true },
    props: true,
  },
  {
    path: '/sessions/:id/:ue/:epreuve',  
    name: 'LocauxList',
    component: LocauxListView,
    meta: { requiresAuth: true },
    props: true,
  },

  {
    path: '/sessions/:id/:ue/:epreuve/:localLabel',
    name: 'LocalDetail',
    component: LocalDetailView,
    meta: { requiresAuth: true },
    props: true,
  },
  
  { path: '/about', name: 'About', component: AboutView },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth) {
    const authStore = useAuthStore()
    if (!authStore.user) {
      return next({ name: 'Home' })
    }
  }
  next()
})
export default router;