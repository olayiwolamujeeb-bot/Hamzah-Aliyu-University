<script setup>
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar/Navbar.vue'

const route = useRoute()
</script>

<template>
  <div class="min-h-screen bg-white text-emerald-950">
    <Navbar v-if="!['login', 'dashboard'].includes(route.name)" />
    <main class="pb-16">
      <router-view />
    </main>
  </div>
</template>
