import { createRouter, createWebHistory } from 'vue-router'
import LoginForm from './components/Login page/LoginForm.vue'
import StudentDashboard from './components/Page/StudentDashboard.vue'
import CoursesPage from './components/Templates/CoursesPage.vue'
import ResultsPage from './components/Page/ResultsPage.vue'
import PaymentsPage from './components/Page/PaymentsPage.vue'
import ProfilePage from './components/Page/ProfilePage.vue'
import AnnouncementsPage from './components/Templates/AnnouncementsPage.vue'
import TimetablePage from './components/Page/TimetablePage.vue'
import AdminStudentsPage from './components/Templates/AdminStudentsPage.vue'
import AdminCoursesPage from './components/Templates/AdminCoursesPage.vue'
import AdminResultsPage from './components/Templates/AdminResultsPage.vue'
import AdminAnnouncementsPage from './components/Templates/AdminAnnouncementsPage.vue'
import AdminPaymentsPage from './components/Templates/AdminPaymentsPage.vue'
import AdminCalendarPage from './components/Templates/AdminCalendarPage.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'login', component: LoginForm },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: StudentDashboard,
    meta: { requiresAuth: true },
  },
  { path: '/courses', name: 'courses', component: CoursesPage, meta: { requiresAuth: true } },
  { path: '/results', name: 'results', component: ResultsPage, meta: { requiresAuth: true } },
  { path: '/payments', name: 'payments', component: PaymentsPage, meta: { requiresAuth: true } },
  { path: '/profile', name: 'profile', component: ProfilePage, meta: { requiresAuth: true } },
  { path: '/announcements', name: 'announcements', component: AnnouncementsPage, meta: { requiresAuth: true } },
  { path: '/timetable', name: 'timetable', component: TimetablePage, meta: { requiresAuth: true } },
  { path: '/admin/students', name: 'admin-students', component: AdminStudentsPage, meta: { requiresAuth: true } },
  { path: '/admin/courses', name: 'admin-courses', component: AdminCoursesPage, meta: { requiresAuth: true } },
  { path: '/admin/results', name: 'admin-results', component: AdminResultsPage, meta: { requiresAuth: true } },
  { path: '/admin/announcements', name: 'admin-announcements', component: AdminAnnouncementsPage, meta: { requiresAuth: true } },
  { path: '/admin/payments', name: 'admin-payments', component: AdminPaymentsPage, meta: { requiresAuth: true } },
  { path: '/admin/calendar', name: 'admin-calendar', component: AdminCalendarPage, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  if (!to.meta.requiresAuth) return true
  const isAuthed = localStorage.getItem('haoust_authed') === 'true'
  return isAuthed ? true : { name: 'login' }
})

export default router
