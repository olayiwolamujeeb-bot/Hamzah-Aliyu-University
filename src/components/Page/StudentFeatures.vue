<script setup>
const features = [
  { title: 'Login / Register', body: 'Secure onboarding for freshers and returning students.', to: '/login' },
  { title: 'Dashboard', body: 'Overview of GPA, timetable, and notifications.', to: '/dashboard' },
  { title: 'Course Registration', body: 'Register semester courses and track approvals.', to: '/courses' },
  { title: 'View Results', body: 'Access transcripts and downloadable result slips.', to: '/results' },
  { title: 'Payment History', body: 'Track tuition payments, receipts, and balances.', to: '/payments' },
  { title: 'Profile Page', body: 'Update biodata, guardian details, and documents.', to: '/profile' },
  { title: 'Announcements', body: 'Real-time notices from departments and faculties.', to: '/announcements' },
]
</script>

<template>
  <section class="px-[7vw] py-12" id="student-features">
    <div>
      <p class="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Student Features</p>
      <h2 class="mt-3 font-display text-3xl font-semibold">Everything students need in one portal</h2>
      <p class="mt-2 text-sm text-forest-600">Fast access to academic records, payments, and campus updates.</p>
    </div>
    <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="feature in features"
        :key="feature.title"
        class="flex h-full flex-col gap-3 rounded-2xl border border-forest-100 bg-white p-6"
      >
        <h3 class="text-lg font-semibold">{{ feature.title }}</h3>
        <p class="text-sm text-forest-600">{{ feature.body }}</p>
        <router-link class="mt-auto text-left text-sm font-semibold text-forest-700" :to="feature.to">
          Explore
        </router-link>
      </article>
    </div>
  </section>
</template>
