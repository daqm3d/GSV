const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/pages/IndexPage.vue')
      },
      {
        path: 'vehicles',
        name: 'vehicles',
        component: () => import('@/pages/VehiclesPage.vue')
      },
      {
        path: 'maintenances',
        name: 'maintenances',
        component: () => import('@/pages/MaintenancesPage.vue')
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('@/pages/SettingsPage.vue')
      }
    ]
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
