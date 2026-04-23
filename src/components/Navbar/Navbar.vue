<script setup>
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()

const handleLogout = () => {
  localStorage.removeItem('haoust_authed')
  router.push('/login')
}
</script>

<template>
  <header class="sticky top-0 z-10 flex justify-between bg-white/70 px-[7vw] py-6 backdrop-blur">
    <div class="flex items-center gap-4">
      <span class="rounded-xl bg-forest-600 px-3 py-2 font-display text-sm font-bold uppercase tracking-[0.2em] text-white">
        HAOUST
      </span>
      <div>
        <p class="text-base font-semibold">Hamzah Aliyu Olanrewaju</p>
        <p class="text-sm text-forest-600">University of Science and Technology</p>
      </div>
    </div>
    <button
      v-if="route.name !== 'login'"
      class="rounded-full border border-forest-200 px-5 py-2 text-sm font-semibold text-forest-800 transition hover:border-forest-400"
      @click="handleLogout"
    >
      Logout
    </button>
  </header>
</template>
