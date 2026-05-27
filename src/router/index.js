import {
  createRouter,
  createWebHistory
} from '@ionic/vue-router';

import {
  getAuth
} from 'firebase/auth';

import TabsPage from '../views/TabsPage.vue';

import Login from '../views/Login.vue';

const routes = [

  // LOGIN
  {
    path: '/',
    redirect: '/login'
  },

  {
    path: '/login',
    component: Login
  },

  // TABS
  {
    path: '/tabs/',
    component: TabsPage,

    children: [

      {
        path: '',
        redirect: '/tabs/tab1'
      },

      {
        path: 'tab1',
        component: () =>
          import('@/views/Tab1Page.vue')
      },

      {
        path: 'tab2',
        component: () =>
          import('@/views/Tab2Page.vue')
      },

      {
        path: 'tab3',
        component: () =>
          import('@/views/Tab3Page.vue')
      },

      {
        path: 'tab4',
        component: () =>
          import('@/views/Tab4Page.vue')
      }

    ]

  }

];

const router = createRouter({

  history: createWebHistory(),

  routes

});

// PROTEGER RUTAS
router.beforeEach((to, from, next) => {

  const auth = getAuth();

  const user = auth.currentUser;

  // Si NO hay login y quiere tabs
  if (

    to.path.startsWith('/tabs')
    && !user

  ) {

    next('/login');

  }

  else {

    next();

  }

});

export default router;