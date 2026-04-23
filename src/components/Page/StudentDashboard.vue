<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const sidebarOpen = ref(false)
const sidebarCollapsed = ref(false)
const showNotifications = ref(false)
const currentLanguage = ref('EN')
const isDownloading = ref(false)
const profileImage = ref(null)

const student = {
  name: 'Mujeeb Olawale Olayiwola',
  matric: '25/47XMC/674',
  faculty: 'Faculty of Information and Communication Technology',
  department: 'Department of Telecommunication Engineering',
  programme: 'B.Tech. Telecommunication Engineering (IDEL-Regular)',
  specialization: 'No Specialization',
  mode: 'Full Time',
  level: '400L',
  status: 'Active',
}

const profileFields = [
  { label: 'Full Name', value: student.name, icon: 'user', tone: 'bg-emerald-100 text-emerald-700' },
  { label: 'Matriculation Number', value: student.matric, icon: 'id', tone: 'bg-sky-100 text-sky-700' },
  { label: 'Faculty', value: student.faculty, icon: 'building', tone: 'bg-lime-100 text-lime-700' },
  { label: 'Department', value: student.department, icon: 'folder', tone: 'bg-orange-100 text-orange-700' },
  { label: 'Programme', value: student.programme, icon: 'document', tone: 'bg-violet-100 text-violet-700' },
  { label: 'Specialization', value: student.specialization, icon: 'spark', tone: 'bg-pink-100 text-pink-700' },
  { label: 'Mode', value: student.mode, icon: 'clock', tone: 'bg-amber-100 text-amber-700' },
  { label: 'Level', value: student.level, icon: 'level', tone: 'bg-cyan-100 text-cyan-700' },
]

const quickActions = [
  { label: 'Check Results', route: '/results', icon: 'chart', tone: 'from-emerald-100 to-emerald-50 text-emerald-800' },
  { label: 'Course Registration', route: '/courses', icon: 'document', tone: 'from-sky-100 to-sky-50 text-sky-800' },
  { label: 'Pay School Fees', route: '/payments', icon: 'wallet', tone: 'from-lime-100 to-lime-50 text-lime-800' },
  { label: 'Download Receipts', route: '/payments', icon: 'download', tone: 'from-orange-100 to-orange-50 text-orange-800' },
  { label: 'View Profile', route: '/profile', icon: 'user', tone: 'from-violet-100 to-violet-50 text-violet-800' },
]

const menuItems = [
  { label: 'Dashboard', icon: 'grid', route: '/dashboard' },
  { label: 'Academics', icon: 'book', route: '/courses' },
  { label: 'Payments', icon: 'wallet', route: '/payments' },
  { label: 'Profile', icon: 'user', route: '/profile' },
  { label: 'Results', icon: 'chart', route: '/results' },
  { label: 'Courses Management', icon: 'building', route: '/courses' },
  { label: 'Rate Lecturers', icon: 'spark', route: '/announcements' },
  { label: 'Timetable', icon: 'clock', route: '/timetable' },
  { label: 'Logout', icon: 'id', action: 'logout' },
]

const alerts = [
  'New result update available',
  'Fee payment reminder for this week',
  'Course registration portal is open',
  'Profile information incomplete',
  'Upcoming seminar on AI in Telecommunications',
  'Library books due in 3 days',
]

const currentDate = computed(() =>
  new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }),
)

const initials = computed(() => student.name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase())

const uiCopy = {
  EN: {
    portal: 'Student Portal',
    welcome: 'Welcome Mujeeb Olawale',
    subtitle: 'Access your academic records, payments, and tools from one dashboard.',
    studentInfo: 'Student Information',
    overview: 'Profile Overview',
    actionCentre: 'Action Centre',
    quickActions: 'Quick Actions',
    tools: '5 tools',
    openTool: 'Open portal tool',
    notifications: 'Notifications',
    noNotifications: 'No new notifications',
    status: 'Status',
  },
  FR: {
    portal: 'Portail Etudiant',
    welcome: 'Bienvenue Mujeeb Olawale',
    subtitle: 'Accedez a vos dossiers academiques, paiements et outils depuis un seul tableau de bord.',
    studentInfo: 'Informations Etudiant',
    overview: 'Apercu du Profil',
    actionCentre: "Centre d'Actions",
    quickActions: 'Actions Rapides',
    tools: '5 outils',
    openTool: "Ouvrir l'outil du portail",
    notifications: 'Notifications',
    noNotifications: 'Aucune nouvelle notification',
    status: 'Statut',
  },
}

const uiText = computed(() => uiCopy[currentLanguage.value])

const handleMenuClick = (item) => {
  if (item.action === 'logout') {
    localStorage.removeItem('haoust_authed')
    router.push('/login')
    sidebarOpen.value = false
    showNotifications.value = false
    return
  }

  router.push(item.route)
  sidebarOpen.value = false
  showNotifications.value = false
}

const toggleLanguage = () => {
  currentLanguage.value = currentLanguage.value === 'EN' ? 'FR' : 'EN'
}

const toggleNotifications = () => {
  showNotifications.value = !showNotifications.value
}

const handleDownload = () => {
  if (isDownloading.value) return

  isDownloading.value = true
  const summary = [
    'Hamzah Aliyu University Student Dashboard',
    `Name: ${student.name}`,
    `Matric No: ${student.matric}`,
    `Faculty: ${student.faculty}`,
    `Department: ${student.department}`,
    `Programme: ${student.programme}`,
    `Level: ${student.level}`,
    `Status: ${student.status}`,
  ].join('\n')

  const blob = new Blob([summary], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'student-dashboard-summary.txt'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
  isDownloading.value = false
}

const openSettings = () => {
  showNotifications.value = false
  router.push('/profile')
}

const handleImageUpload = (event) => {
  const [file] = event.target.files || []
  if (!file) return

  profileImage.value = URL.createObjectURL(file)
}

const iconPaths = {
  menu: 'M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5',
  download: 'M12 3v10.5m0 0 4.5-4.5M12 13.5 7.5 9m-3 9.75h15',
  bell: 'M14.25 18.75a2.25 2.25 0 0 1-4.5 0M6 8.25a6 6 0 1 1 12 0c0 6.75 2.25 7.5 2.25 7.5H3.75S6 15 6 8.25Z',
  language: 'M12 3c4.97 0 9 4.03 9 9s-4.03 9-9 9-9-4.03-9-9 4.03-9 9-9Zm0 0c2.2 2.1 3.5 5.18 3.5 9S14.2 18.9 12 21m0-18C9.8 5.1 8.5 8.18 8.5 12s1.3 6.9 3.5 9m-8-9h16.5',
  settings: 'M10.5 6h3m-7.39 1.61 2.12 2.12m7.54-2.12-2.12 2.12M6 10.5v3m12-3v3m-2.61 4.89-2.12-2.12m-5.54 2.12 2.12-2.12M10.5 18h3',
  grid: 'M4.5 4.5h6.75v6.75H4.5Zm8.25 0h6.75v6.75h-6.75ZM4.5 12.75h6.75v6.75H4.5Zm8.25 0h6.75v6.75h-6.75Z',
  book: 'M4.5 5.25A2.25 2.25 0 0 1 6.75 3h10.5v15.75H6.75A2.25 2.25 0 0 0 4.5 21V5.25Zm0 0A2.25 2.25 0 0 1 6.75 3',
  wallet: 'M3.75 6.75h13.5A2.25 2.25 0 0 1 19.5 9v6A2.25 2.25 0 0 1 17.25 17.25H6A2.25 2.25 0 0 1 3.75 15V6.75Zm0 0V6A2.25 2.25 0 0 1 6 3.75h9',
  user: 'M15.75 6.75a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 19.5a7.5 7.5 0 0 1 15 0',
  id: 'M3.75 6.75A2.25 2.25 0 0 1 6 4.5h12A2.25 2.25 0 0 1 20.25 6.75v10.5A2.25 2.25 0 0 1 18 19.5H6a2.25 2.25 0 0 1-2.25-2.25V6.75Zm4.5 3h6.75M8.25 13.5h3.75',
  building: 'M4.5 21V6.75A2.25 2.25 0 0 1 6.75 4.5h10.5A2.25 2.25 0 0 1 19.5 6.75V21',
  folder: 'M3.75 7.5A2.25 2.25 0 0 1 6 5.25h3l1.5 1.5h7.5A2.25 2.25 0 0 1 20.25 9v7.5A2.25 2.25 0 0 1 18 18.75H6A2.25 2.25 0 0 1 3.75 16.5V7.5Z',
  document: 'M7.5 3.75h6l3 3v13.5H7.5A2.25 2.25 0 0 1 5.25 18V6A2.25 2.25 0 0 1 7.5 3.75Z',
  spark: 'm12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z',
  clock: 'M12 6v6l4.5 2.25M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  chart: 'M6.75 17.25v-6m5.25 6V6.75m5.25 10.5v-3.75M4.5 21h15',
  check: 'M4.5 12.75 9 17.25 19.5 6.75',
  level: 'M7.5 16.5h9M7.5 12h6m-6-4.5h9',
}
</script>

<template>
  <div>
    <section class="min-h-screen bg-green-600 font-body text-slate-900">
      <div class="flex min-h-screen">
        <div v-if="sidebarOpen" class="fixed inset-0 z-40 lg:hidden">
          <div class="absolute inset-0 bg-slate-950/35" @click="sidebarOpen = false" />
          <aside class="absolute inset-y-0 left-0 w-72 border-r border-emerald-800 bg-emerald-700 p-5 text-white">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <img src="/assets/Logo.png" alt="University logo" class="h-24 w-24 rounded-2xl p-2 object-contain" />
                <div>
                  <p class="font-display text-lg font-semibold text-white">Hamzah Aliyu University</p>
                  <p class="text-xs text-emerald-100">{{ uiText.portal }}</p>
                </div>
              </div>
              <button class="rounded-2xl border border-white/15 p-2 text-white" @click="sidebarOpen = false">x</button>
            </div>
            <div class="mt-8 space-y-2">
              <button
                v-for="item in menuItems"
                :key="item.label"
                class="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium text-white transition hover:bg-white/10"
                @click="handleMenuClick(item)"
              >
                <span class="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths[item.icon]" /></svg>
                </span>
                {{ item.label }}
              </button>
            </div>
          </aside>
        </div>

        <aside class="hidden border-r border-emerald-800 bg-emerald-700 px-4 py-6 text-white transition-all duration-300 lg:flex lg:flex-col" :class="sidebarCollapsed ? 'w-24' : 'w-72'">
          <div class="flex items-center" :class="sidebarCollapsed ? 'justify-center' : 'justify-between gap-3'">
            <div class="flex items-center gap-3" :class="sidebarCollapsed ? 'flex-col' : ''">
              <img src="/assets/Logo.png" alt="University logo" class="h-24 w-24 p-2 object-contain" />
              <div v-if="!sidebarCollapsed">
                <p class="font-display text-sm font-semibold text-white">Hamzah Aliyu University</p>
                <p class="text-xs text-emerald-100">{{ uiText.portal }}</p>
              </div>
            </div>
            <button v-if="!sidebarCollapsed" class="rounded-2xl border border-white/15 p-2 text-white" @click="sidebarCollapsed = true">&lt;</button>
          </div>
          <button v-if="sidebarCollapsed" class="mt-6 rounded-2xl border border-white/15 p-2 text-white" @click="sidebarCollapsed = false">&gt;</button>
          <div class="mt-8 flex-1 space-y-2">
            <button
              v-for="item in menuItems"
              :key="item.label"
              class="flex w-full items-center rounded-2xl px-3 py-3 text-left text-sm font-medium text-white transition hover:bg-white/10"
              :class="sidebarCollapsed ? 'justify-center' : 'gap-3'"
              @click="handleMenuClick(item)"
            >
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-white">
                <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths[item.icon]" /></svg>
              </span>
              <span v-if="!sidebarCollapsed">{{ item.label }}</span>
            </button>
          </div>
        </aside>

        <main class="flex-1 bg-white p-3 sm:p-4 md:p-6 xl:p-8">
          <header class="text-white">
            <div class="rounded-[2rem] bg-green-600 px-4 py-5 shadow-[0_24px_60px_rgba(22,101,52,0.18)] sm:px-5 md:px-6 md:py-6">
              <div class="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div class="flex items-start gap-3 sm:gap-4">
                  <button class="rounded-2xl bg-white/15 p-2.5 transition hover:bg-white/20 sm:p-3 lg:hidden" @click="sidebarOpen = true">
                    <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths.menu" /></svg>
                  </button>
                  <div class="min-w-0 rounded-[1.5rem] bg-white/10 px-4 py-4 sm:px-5">
                    <p class="font-display text-2xl font-semibold leading-tight sm:text-3xl">{{ uiText.welcome }}</p>
                    <p class="mt-2 text-xs text-emerald-100 sm:text-sm">{{ currentDate }}</p>
                  </div>
                </div>

                <div class="relative flex flex-wrap gap-2 sm:gap-3 lg:justify-end">
                  <button class="rounded-2xl bg-white/15 p-2.5 transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60 sm:p-3" :disabled="isDownloading" @click="handleDownload">
                    <svg class="mx-auto h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths.download" /></svg>
                  </button>
                  <button class="relative rounded-2xl bg-white/15 p-2.5 transition hover:bg-white/20 sm:p-3" @click="toggleNotifications">
                    <svg class="mx-auto h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths.bell" /></svg>
                    <span class="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[10px] font-semibold text-emerald-700">{{ alerts.length }}</span>
                  </button>
                  <button class="flex items-center justify-center gap-1 rounded-2xl bg-white/15 px-3 py-2.5 text-xs font-medium transition hover:bg-white/20 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm" @click="toggleLanguage">
                    <svg class="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths.language" /></svg>
                    {{ currentLanguage }}
                  </button>
                  <button class="rounded-2xl bg-white/15 p-2.5 transition hover:bg-white/20 sm:p-3" @click="openSettings">
                    <svg class="mx-auto h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths.settings" /></svg>
                  </button>

                  <div v-if="showNotifications" class="absolute right-0 top-full z-20 mt-3 w-72 rounded-[1.5rem] bg-white p-4 text-slate-900 shadow-2xl">
                    <p class="text-sm font-semibold text-emerald-700">{{ uiText.notifications }}</p>
                    <div v-if="alerts.length" class="mt-3 space-y-2">
                      <div v-for="alert in alerts" :key="alert" class="rounded-2xl bg-emerald-50 px-3 py-2 text-sm text-slate-700">
                        {{ alert }}
                      </div>
                    </div>
                    <p v-else class="mt-3 text-sm text-slate-500">{{ uiText.noNotifications }}</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <section class="mt-4 grid gap-4 sm:mt-6 sm:gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
            <article class="rounded-[1.75rem] border border-emerald-100 bg-white p-4 shadow-[0_18px_40px_rgba(15,23,42,0.06)] sm:p-5 md:rounded-[2rem]">
              <div class="flex flex-col gap-5">
                <div class="flex flex-col gap-4 rounded-[1.5rem] bg-gradient-to-r from-emerald-50 via-white to-lime-50 p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p class="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600">{{ uiText.studentInfo }}</p>
                    <h1 class="mt-2 font-display text-xl font-semibold text-slate-900 sm:text-2xl">{{ uiText.overview }}</h1>
                    <p class="mt-2 text-sm text-slate-600">{{ student.programme }}</p>
                  </div>
                  <div class="flex flex-col gap-3 sm:items-end">
                    <label class="group relative flex h-28 w-28 cursor-pointer items-center justify-center overflow-hidden rounded-[1.75rem] border-2 border-dashed border-emerald-300 bg-white/80 text-center transition hover:border-emerald-500 hover:bg-emerald-50">
                      <img v-if="profileImage" :src="profileImage" alt="Student profile" class="h-full w-full object-cover" />
                      <div v-else class="px-3">
                        <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-3xl bg-emerald-700 text-base font-semibold text-white">
                          {{ initials }}
                        </div>
                        <p class="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">Upload Photo</p>
                      </div>
                      <input class="hidden" type="file" accept="image/*" @change="handleImageUpload" />
                    </label>
                    <div>
                      <p class="font-display text-sm font-semibold text-emerald-800 sm:text-base">{{ student.name }}</p>
                      <span class="mt-2 inline-flex rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white sm:px-4 sm:text-xs">
                        {{ student.status }}
                      </span>
                    </div>
                  </div>
                </div>

                <div class="grid gap-3 sm:gap-4 sm:grid-cols-2">
                  <div v-for="field in profileFields" :key="field.label" class="rounded-[1.35rem] border border-emerald-100 bg-[linear-gradient(180deg,#ffffff_0%,#f7fcf8_100%)] p-3.5 transition hover:border-emerald-200 hover:bg-emerald-50/40 sm:rounded-[1.5rem] sm:p-4">
                    <div class="flex items-start gap-3">
                      <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl sm:h-11 sm:w-11" :class="field.tone">
                        <svg class="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths[field.icon]" /></svg>
                      </span>
                      <div class="min-w-0">
                        <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">{{ field.label }}</p>
                        <p class="mt-1.5 text-sm font-semibold leading-6 text-slate-900">{{ field.value }}</p>
                      </div>
                    </div>
                  </div>

                  <div class="rounded-[1.35rem] border border-emerald-100 bg-[linear-gradient(180deg,#ffffff_0%,#f7fcf8_100%)] p-3.5 sm:rounded-[1.5rem] sm:p-4">
                    <div class="flex items-start gap-3">
                      <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 sm:h-11 sm:w-11">
                        <svg class="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths.check" /></svg>
                      </span>
                      <div>
                        <p class="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">{{ uiText.status }}</p>
                        <span class="mt-2 inline-flex rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white sm:px-4 sm:text-xs">{{ student.status }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </article>

            <aside class="rounded-[1.75rem] border border-emerald-100 bg-white p-4 shadow-[0_18px_40px_rgba(15,23,42,0.06)] sm:p-5 md:rounded-[2rem] md:p-6">
              <div class="flex items-center justify-between gap-3">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600">{{ uiText.actionCentre }}</p>
                  <h2 class="mt-2 font-display text-lg font-semibold text-slate-900 sm:text-xl">{{ uiText.quickActions }}</h2>
                </div>
                <span class="rounded-2xl bg-emerald-100 px-3 py-2 text-xs font-semibold text-emerald-700">{{ uiText.tools }}</span>
              </div>

              <div class="mt-5 space-y-3">
                <button v-for="action in quickActions" :key="action.label" class="group flex w-full items-center gap-3 rounded-[1.35rem] border border-transparent bg-gradient-to-r px-3.5 py-3.5 text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:rounded-[1.5rem] sm:px-4 sm:py-4" :class="action.tone" @click="router.push(action.route)">
                  <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white/80 shadow-sm sm:h-12 sm:w-12">
                    <svg class="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path :d="iconPaths[action.icon]" /></svg>
                  </span>
                  <div class="flex-1">
                    <p class="font-display text-sm font-semibold sm:text-[15px]">{{ action.label }}</p>
                    <p class="mt-1 text-xs opacity-80 sm:text-sm">{{ uiText.openTool }}</p>
                  </div>
                  <svg class="h-4 w-4 transition duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m9 6 6 6-6 6" /></svg>
                </button>
              </div>
            </aside>
          </section>
        </main>
      </div>
    </section>
  </div>
</template>
