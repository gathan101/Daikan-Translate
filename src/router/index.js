import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Beranda' } },
  { path: '/fitur', name: 'features', component: () => import('../views/FeaturesView.vue'), meta: { title: 'Fitur' } },
  { path: '/harga', name: 'pricing', component: () => import('../views/PricingView.vue'), meta: { title: 'Harga' } },
  { path: '/checkout', name: 'checkout', component: () => import('../views/CheckoutView.vue'), meta: { title: 'Checkout' } },
  { path: '/download', name: 'download', component: () => import('../views/DownloadView.vue'), meta: { title: 'Download' } },
  { path: '/faq', name: 'faq', component: () => import('../views/FaqView.vue'), meta: { title: 'FAQ' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: (to, from, saved) => saved || (to.hash ? { el: to.hash } : { top: 0 }),
})

router.afterEach((to) => {
  document.title = `${to.meta.title} · DaikanTL`
})

export default router
