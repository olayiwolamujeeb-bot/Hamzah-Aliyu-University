<script setup>
const tools = [
  { title: 'Manage Students', body: 'Enroll, update profiles, and verify records.', action: 'Open', to: '/admin/students' },
  { title: 'Manage Courses', body: 'Create course schedules and assign lecturers.', action: 'Manage', to: '/admin/courses' },
  { title: 'Upload Results', body: 'Upload results in bulk and approve publishing.', action: 'Upload', to: '/admin/results' },
  { title: 'Post Announcements', body: 'Broadcast updates to all departments.', action: 'Post', to: '/admin/announcements' },
  { title: 'Payment Verification', body: 'Confirm receipts and clear outstanding balances.', action: 'Review', to: '/admin/payments' },
  { title: 'Academic Calendar', body: 'Update semester dates and deadlines.', action: 'Update', to: '/admin/calendar' },
]
</script>

<template>
  <section class="bg-white/70 px-[7vw] py-12" id="admin-operations">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Admin Operations</p>
        <h2 class="mt-3 font-display text-3xl font-semibold">Control center for staff and administrators</h2>
        <p class="mt-2 text-sm text-forest-600">Keep data, courses, and communications accurate.</p>
      </div>
      <router-link
        class="rounded-full bg-forest-600 px-5 py-2 text-sm font-semibold text-white shadow-soft transition hover:bg-forest-700"
        to="/admin/students"
      >
        Open Admin Suite
      </router-link>
    </div>
    <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="tool in tools"
        :key="tool.title"
        class="flex h-full flex-col gap-3 rounded-2xl border border-forest-100 bg-white p-6"
      >
        <h3 class="text-lg font-semibold">{{ tool.title }}</h3>
        <p class="text-sm text-forest-600">{{ tool.body }}</p>
        <router-link class="mt-auto text-left text-sm font-semibold text-forest-700" :to="tool.to">
          {{ tool.action }}
        </router-link>
      </article>
    </div>
  </section>
</template>
