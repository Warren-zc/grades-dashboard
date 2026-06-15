import { createWebHashHistory, createRouter } from 'vue-router';
import Index from '../components/Index.vue';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', redirect: '/index' },
    {
      path: '/index',
      component: Index,
      redirect: '/overview',
      children: [
        {
          path: '/overview',
          component: () => import('../components/subcomponents/ClassOverview.vue'),
        },
        {
          path: '/trend',
          component: () => import('../components/subcomponents/TrendStructure.vue'),
        },
        {
          path: '/assessment',
          component: () => import('../components/subcomponents/ComprehensiveAssessment.vue'),
        },
      ],
    },
  ],
});
export default router;
