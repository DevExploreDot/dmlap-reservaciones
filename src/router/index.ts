
import { createRouter, createWebHistory } from 'vue-router'
import PortalView from '@/view/PortalView.vue'
import ReservationView from '@/view/ReservationView.vue'
import EventConfiguratorView from '@/view/EventConfiguratorView.vue'
import BuffetBrunchView from '@/view/BuffetBrunchView.vue'
const routes = [
  {
    path: '/',
    name: 'portal',
    component: PortalView,
  },
  {
    path: "/reservation",
    name: "Reservation",
    component: ReservationView,
  },
  {
    path: '/cotizar-evento',
    name: 'event-configurator',
    component: EventConfiguratorView
  },
  {
    path: '/buffet-branch',
    name: 'buffet de branch',
    component: BuffetBrunchView
  }
]
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
