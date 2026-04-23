<template>
  <section class="px-[7vw] py-12">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-xs font-semibold uppercase tracking-[0.3em] text-forest-700">Payments</p>
        <h1 class="mt-3 font-display text-3xl font-semibold">Fees & Payment History</h1>
        <p class="mt-2 text-sm text-forest-600">Pay fees, view receipts, and track balances.</p>
      </div>
      <router-link class="rounded-full bg-forest-600 px-5 py-2 text-sm font-semibold text-white shadow-soft" to="/dashboard">
        Back to Dashboard
      </router-link>
    </div>

    <div class="mt-6 grid gap-4 md:grid-cols-2">
      <div class="rounded-2xl border border-forest-100 bg-white p-6">
        <h2 class="text-lg font-semibold text-forest-900">Outstanding Fees</h2>
        <p class="mt-2 text-sm text-forest-600">View outstanding balances.</p>
      </div>
      <div class="rounded-2xl border border-forest-100 bg-white p-6">
        <h2 class="text-lg font-semibold text-forest-900">Receipts</h2>
        <p class="mt-2 text-sm text-forest-600">Download receipts for paid fees.</p>
      </div>
    </div>
  </section>
</template>
