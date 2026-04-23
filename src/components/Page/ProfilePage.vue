<template>
  <section class="px-[7vw] py-12">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Profile</p>
        <h1 class="mt-3 font-display text-3xl font-semibold">Student Profile</h1>
        <p class="mt-2 text-sm text-forest-600">Update personal details, guardian info, and documents.</p>
      </div>
      <router-link class="rounded-full bg-forest-600 px-5 py-2 text-sm font-semibold text-white shadow-soft" to="/dashboard">
        Back to Dashboard
      </router-link>
    </div>

    <div class="mt-6 rounded-2xl border border-forest-100 bg-white p-6">
      <p class="text-sm text-forest-600">Profile form will appear here.</p>
    </div>
  </section>
</template>
