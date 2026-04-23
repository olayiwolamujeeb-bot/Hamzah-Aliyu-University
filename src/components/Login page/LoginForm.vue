<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const matric = ref('')
const password = ref('')

const handleLogin = () => {
  if (!matric.value || !password.value) {
    alert('Please fill in all fields')
    return
  }

  localStorage.setItem('haoust_authed', 'true')
  router.push('/dashboard')
}
</script>

<template>
  <section class="min-h-screen bg-white px-4 py-10">
    <div class="mx-auto w-full max-w-sm overflow-hidden rounded-none bg-white px-6 py-8">
      <div class="mb-2 text-center">
        <div class="mx-auto mb-1 inline-flex items-center justify-center">
          <img src="/assets/Logo.png" alt="Hamzah Aliyu College Logo" class="h-40 w-40 object-contain" />
        </div>
        <p class="text-2xl font-bold text-green-600">Hamzah Aliyu University</p>
        <p class="text-m font-semibold text-black">Student Portal</p>
      </div>

      <transition name="fade-slide" appear>
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div class="space-y-3">
            <label class="block text-sm font-medium text-emerald-900">Matric / Reg No</label>
            <input
              v-model="matric"
              type="text"
              placeholder="HAOUST/ENG/24/0021"
              class="w-full rounded-none border border-emerald-200 bg-white px-4 py-3 text-sm text-emerald-900 placeholder:text-emerald-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div class="space-y-3">
            <label class="block text-sm font-medium text-emerald-900">Password</label>
            <input
              v-model="password"
              type="password"
              placeholder="••••••••"
              class="w-full rounded-none border border-emerald-200 bg-white px-4 py-3 text-sm text-emerald-900 placeholder:text-emerald-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
            />
          </div>

          <div class="flex items-center justify-between text-sm text-emerald-700">
            <label class="flex items-center gap-2">
              <input type="checkbox" class="h-4 w-4 rounded-none border-emerald-300 text-emerald-600 focus:ring-emerald-500" />
              Remember me
            </label>
            <button type="button" class="font-medium text-emerald-700 hover:text-emerald-900">Forgot password?</button>
          </div>

          <button
            type="submit"
            class="w-full rounded-none bg-green-600 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-emerald-700"
          >
            Sign in 
          </button>
        </form>
      </transition>
    </div>
  </section>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(18px);
}
</style>
