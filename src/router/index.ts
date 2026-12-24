import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import WorkDetailView from '../views/WorkDetailView.vue';
import PROJECT_DETAILS from '../projectDetails';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/:section(work)/:id(alan|army|teamgrit)',
    name: 'work-detail',
    component: WorkDetailView,
  },
  {
    path: '/:section(experience)/:id(cce2025|gdg-golang-korea|pycon_korea)',
    name: 'experience-detail',
    component: WorkDetailView,
  },
  {
    path: '/:section(projects)/:id(project1|project2)',
    name: 'project-detail',
    component: WorkDetailView,
    beforeEnter: (to) => PROJECT_DETAILS[to.params.id as string] || { path: '/' },
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  scrollBehavior: (to, from, savedPosition) => savedPosition || { top: 0 },
});

export default router;
