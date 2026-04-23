<script setup>
const steps = [
  { title: 'Create Account', body: 'Use your JAMB or admission number to begin.' },
  { title: 'Verify Email', body: 'Confirm your email and phone number.' },
  { title: 'Upload Documents', body: 'Upload admission letter and passport.' },
  { title: 'Finish', body: 'Activate your portal access.' },
]
</script>

<template>
  <section
    class="px-[7vw] py-12"
    id="register"
    v-motion
    :initial="{ opacity: 0, y: 24 }"
    :enter="{ opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }"
  >
    <div class="flex flex-wrap items-center justify-between gap-6">
      <form
        class="w-full max-w-md rounded-3xl border border-forest-100 bg-white p-6 shadow-soft"
        v-motion
        :initial="{ opacity: 0, x: -16 }"
        :enter="{ opacity: 1, x: 0, transition: { delay: 0.05, duration: 0.5 } }"
      >
        <div class="space-y-4">
          <div>
            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">New Students</p>
            <h2 class="mt-2 font-display text-3xl font-semibold">Create your portal account</h2>
            <p class="mt-2 text-sm text-forest-600">Register once to access admissions, payments, and results.</p>
          </div>
          <label class="block text-sm font-medium text-forest-700">
            Full Name
            <input
              class="mt-2 w-full rounded-xl border border-forest-200 px-4 py-3 text-sm focus:border-forest-500 focus:outline-none"
              type="text"
              placeholder="Hamzah Aliyu"
            />
          </label>
          <label class="block text-sm font-medium text-forest-700">
            Email Address
            <input
              class="mt-2 w-full rounded-xl border border-forest-200 px-4 py-3 text-sm focus:border-forest-500 focus:outline-none"
              type="email"
              placeholder="name@example.com"
            />
          </label>
          <label class="block text-sm font-medium text-forest-700">
            Admission / JAMB Number
            <input
              class="mt-2 w-full rounded-xl border border-forest-200 px-4 py-3 text-sm focus:border-forest-500 focus:outline-none"
              type="text"
              placeholder="HAOUST/ADM/26/019"
            />
          </label>
          <label class="block text-sm font-medium text-forest-700">
            Password
            <input
              class="mt-2 w-full rounded-xl border border-forest-200 px-4 py-3 text-sm focus:border-forest-500 focus:outline-none"
              type="password"
              placeholder="••••••••"
            />
          </label>
        </div>
        <button class="mt-6 w-full rounded-full bg-forest-600 px-6 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-forest-700">
          Create Account
        </button>
      </form>

      <div
        class="max-w-xl"
        v-motion
        :initial="{ opacity: 0, x: 16 }"
        :enter="{ opacity: 1, x: 0, transition: { delay: 0.1, duration: 0.5 } }"
      >
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Registration Flow</p>
        <h3 class="mt-3 font-display text-3xl font-semibold">Fast onboarding in four steps</h3>
        <p class="mt-2 text-sm text-forest-600">Use your admission details to activate full portal access.</p>
        <div class="mt-6 grid gap-4 sm:grid-cols-2">
          <div
            v-for="step in steps"
            :key="step.title"
            class="rounded-2xl border border-forest-100 bg-white p-5"
          >
            <p class="text-sm font-semibold text-forest-900">{{ step.title }}</p>
            <p class="mt-2 text-sm text-forest-600">{{ step.body }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
