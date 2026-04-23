<script setup>
const features = [
  { title: 'Manage Students', body: 'Enroll, update profiles, and monitor academic standing.', to: '/admin/students' },
  { title: 'Manage Courses', body: 'Create course schedules, assign lecturers, and control capacity.', to: '/admin/courses' },
  { title: 'Upload Results', body: 'Bulk upload scores, approvals, and publish results.', to: '/admin/results' },
  { title: 'Post Announcements', body: 'Share campus-wide updates and urgent notices.', to: '/admin/announcements' },
]
</script>

<template>
  <section class="bg-white/70 px-[7vw] py-12" id="admin-features">
    <div>
      <p class="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Admin Features</p>
      <h2 class="mt-3 font-display text-3xl font-semibold">Tools for registrars and department admins</h2>
      <p class="mt-2 text-sm text-forest-600">Maintain student records, courses, and announcements from one hub.</p>
    </div>
    <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <article
        v-for="feature in features"
        :key="feature.title"
        class="flex h-full flex-col gap-3 rounded-2xl border border-forest-100 bg-white p-6"
      >
        <h3 class="text-lg font-semibold">{{ feature.title }}</h3>
        <p class="text-sm text-forest-600">{{ feature.body }}</p>
        <router-link class="mt-auto text-left text-sm font-semibold text-forest-700" :to="feature.to">
          Open
        </router-link>
      </article>
    </div>
  </section>
</template>
