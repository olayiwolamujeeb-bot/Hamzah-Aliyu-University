<template>
  <section class="px-[7vw] py-12">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Courses</p>
        <h1 class="mt-3 font-display text-3xl font-semibold">Course Registration</h1>
        <p class="mt-2 text-sm text-forest-600">Register, drop, or update your courses for the semester.</p>
      </div>
      <router-link class="rounded-full bg-forest-600 px-5 py-2 text-sm font-semibold text-white shadow-soft" to="/dashboard">
        Back to Dashboard
      </router-link>
    </div>

    <div class="mt-6 grid gap-4 md:grid-cols-2">
      <div class="rounded-2xl border border-forest-100 bg-white p-6">
        <h2 class="text-lg font-semibold text-forest-900">Registered Courses</h2>
        <p class="mt-2 text-sm text-forest-600">View and manage current registrations.</p>
      </div>
      <div class="rounded-2xl border border-forest-100 bg-white p-6">
        <h2 class="text-lg font-semibold text-forest-900">Available Courses</h2>
        <p class="mt-2 text-sm text-forest-600">Browse and add new courses.</p>
      </div>
    </div>
  </section>
</template>
