<script setup>
const services = [
  { title: 'Login / Register', body: 'Quick access for new and returning students.', action: 'Open', to: '/login' },
  { title: 'Course Registration', body: 'Register courses and track adviser approvals.', action: 'Register', to: '/courses' },
  { title: 'View Results', body: 'Download result slips and GPA reports.', action: 'View', to: '/results' },
  { title: 'Payment History', body: 'Track tuition payments and print receipts.', action: 'Payments', to: '/payments' },
  { title: 'Profile Page', body: 'Update biodata and upload documents.', action: 'Update', to: '/profile' },
  { title: 'Announcements', body: 'Department and faculty updates in real time.', action: 'Read', to: '/announcements' },
]
</script>

<template>
  <section class="px-[7vw] py-12" id="student-services">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Student Services</p>
        <h2 class="mt-3 font-display text-3xl font-semibold">Daily tools for every student</h2>
        <p class="mt-2 text-sm text-forest-600">From registration to results, everything is connected.</p>
      </div>
      <router-link
        class="rounded-full border border-forest-200 px-5 py-2 text-sm font-semibold text-forest-800 transition hover:border-forest-400"
        to="/dashboard"
      >
        Go to Student Portal
      </router-link>
    </div>
    <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="service in services"
        :key="service.title"
        class="flex h-full flex-col gap-3 rounded-2xl border border-forest-100 bg-white p-6"
      >
        <h3 class="text-lg font-semibold">{{ service.title }}</h3>
        <p class="text-sm text-forest-600">{{ service.body }}</p>
        <router-link class="mt-auto text-left text-sm font-semibold text-forest-700" :to="service.to">
          {{ service.action }}
        </router-link>
      </article>
    </div>
  </section>
</template>
