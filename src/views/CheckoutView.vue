<script setup>
import { ref, reactive, computed, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import SectionHeading from '../components/SectionHeading.vue'
import PaymentMethod from '../components/PaymentMethod.vue'
import CheckoutSummary from '../components/CheckoutSummary.vue'
import { plans, promoCodes, formatRupiah } from '../data/plans.js'
import { calcTotal, createOrder, simulatePayment } from '../services/payment.js'
import { createLicense, formatDate } from '../composables/useLicense.js'
import { sendLicenseEmail, emailEnabled } from '../services/email.js'

const route = useRoute()
const planId = ref(plans[route.query.plan]?.months ? route.query.plan : 'pro-1')
const plan = computed(() => plans[planId.value])

const form = reactive({ name: '', email: '', method: 'qris' })
const errors = reactive({ name: '', email: '' })
const promoInput = ref('')
const promo = ref('')
const promoMsg = ref('')
const totals = computed(() => calcTotal(plan.value, promo.value))

const methods = [
  { value: 'qris', icon: 'fa-solid fa-qrcode', label: 'QRIS', hint: 'Scan pakai m-banking atau e-wallet apa pun' },
  { value: 'ewallet', icon: 'fa-solid fa-wallet', label: 'E-wallet', hint: 'GoPay, OVO, DANA' },
  { value: 'va', icon: 'fa-solid fa-building-columns', label: 'Virtual Account', hint: 'BCA, BNI, Mandiri, BRI' },
]

const step = ref('form') // form → pending → done
const order = ref(null)
const license = ref(null)
const paying = ref(false)
const emailState = ref('idle') // idle | sending | sent | failed | off
const copied = ref(false)
const now = ref(Date.now())
let timer

const remaining = computed(() => {
  const s = Math.max(0, Math.floor((order.value?.expiresAt - now.value) / 1000))
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
})

function applyPromo() {
  const code = promoInput.value.trim().toUpperCase()
  if (promoCodes[code]) {
    promo.value = code
    promoMsg.value = `Kode ${code} dipakai.`
  } else {
    promo.value = ''
    promoMsg.value = 'Kode nggak dikenali, coba lagi.'
  }
}

function validate() {
  errors.name = form.name.trim().length >= 2 ? '' : 'Isi nama dulu, minimal 2 huruf.'
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ? '' : 'Format email belum benar.'
  return !errors.name && !errors.email
}

function submit() {
  if (!validate()) return
  order.value = createOrder({ plan: plan.value, method: form.method, total: totals.value.total })
  step.value = 'pending'
  timer = setInterval(() => (now.value = Date.now()), 1000)
}

function cancel() {
  clearInterval(timer)
  step.value = 'form'
}

async function pay() {
  paying.value = true
  await simulatePayment()
  clearInterval(timer)
  license.value = createLicense({ plan: plan.value, name: form.name.trim(), email: form.email.trim() })
  paying.value = false
  step.value = 'done'
  sendEmail()
}

async function sendEmail() {
  if (!emailEnabled) return (emailState.value = 'off')
  emailState.value = 'sending'
  try {
    await sendLicenseEmail(license.value)
    emailState.value = 'sent'
  } catch {
    emailState.value = 'failed'
  }
}

async function copyKey() {
  await navigator.clipboard.writeText(license.value.key)
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}

onUnmounted(() => clearInterval(timer))

const inputClass = 'mt-2 w-full rounded-lg border bg-panel-2 px-4 py-3 text-sm outline-none focus:border-accent'
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:pt-20">
    <p class="mb-4 text-xs text-muted"><RouterLink to="/harga" class="hover:text-white">Harga</RouterLink> / Checkout</p>
    <SectionHeading as="h1" title="Isi data, bayar, selesai." sub="Lisensi dikirim ke emailmu, dan langsung tampil di halaman ini setelah bayar." />

    <!-- Selesai -->
    <div v-if="step === 'done'" class="mt-10 max-w-2xl rounded-2xl border border-accent/40 bg-panel p-8" role="status">
      <i class="fa-solid fa-circle-check text-3xl text-accent"></i>
      <h2 class="mt-4 text-2xl font-bold">Pembayaran masuk. Ini lisensimu.</h2>
      <p class="mt-1 text-muted">{{ plan.name }} · aktif sampai <b class="text-white">{{ formatDate(license.expiresAt) }}</b></p>
      <div class="mt-6 flex flex-col gap-3 sm:flex-row">
        <code class="flex-1 rounded-lg border border-line bg-panel-2 px-4 py-3 text-center font-mono text-lg tracking-wider">{{ license.key }}</code>
        <button class="rounded-lg bg-panel-2 px-5 py-3 text-sm font-semibold hover:bg-line" @click="copyKey">
          <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'"></i> {{ copied ? 'Tersalin' : 'Salin' }}
        </button>
      </div>
      <p class="mt-4 text-sm" aria-live="polite">
        <span v-if="emailState === 'sending'" class="text-muted"><i class="fa-solid fa-spinner fa-spin"></i> Mengirim ke {{ license.email }}...</span>
        <span v-else-if="emailState === 'sent'" class="text-accent"><i class="fa-solid fa-envelope-circle-check"></i> Lisensi juga sudah dikirim ke <b>{{ license.email }}</b>.</span>
        <span v-else-if="emailState === 'failed'" class="text-brand">
          Email gagal terkirim. Key di atas tetap bisa disalin.
          <button class="ml-1 underline" @click="sendEmail">Kirim ulang</button>
        </span>
        <span v-else class="text-muted">Mode demo: email belum dikonfigurasi, jadi simpan key di atas.</span>
      </p>
      <RouterLink to="/download" class="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-semibold hover:bg-brand-dark">
        Download & aktifkan <i class="fa-solid fa-arrow-right text-xs"></i>
      </RouterLink>
    </div>

    <!-- Form -->
    <div v-else class="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
      <form novalidate class="flex flex-col gap-6 rounded-2xl border border-line bg-panel p-6 sm:p-8" @submit.prevent="submit">
        <fieldset>
          <legend class="font-bold">01 Informasi pembeli</legend>
          <div class="mt-4 grid gap-4 sm:grid-cols-2">
            <label class="text-sm text-muted">Nama lengkap
              <input v-model="form.name" autocomplete="name" :aria-invalid="!!errors.name" :class="[inputClass, errors.name ? 'border-brand' : 'border-line']" class="text-white" />
              <span v-if="errors.name" class="mt-1 block text-xs text-brand">{{ errors.name }}</span>
            </label>
            <label class="text-sm text-muted">Email
              <input v-model="form.email" type="email" autocomplete="email" :aria-invalid="!!errors.email" :class="[inputClass, errors.email ? 'border-brand' : 'border-line']" class="text-white" />
              <span class="mt-1 block text-xs" :class="errors.email ? 'text-brand' : ''">{{ errors.email || 'Lisensi dikirim ke alamat ini. Pastikan nggak typo.' }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend class="font-bold">Durasi</legend>
          <div class="mt-4 grid grid-cols-2 gap-3">
            <label v-for="id in ['pro-1', 'pro-3']" :key="id"
              class="cursor-pointer rounded-xl border p-4 text-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent"
              :class="planId === id ? 'border-accent bg-accent/10' : 'border-line bg-panel-2'">
              <input v-model="planId" type="radio" name="plan" :value="id" class="sr-only" />
              <span class="block font-semibold">{{ plans[id].months }} bulan</span>
              <span class="text-muted">{{ formatRupiah(plans[id].price) }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend class="font-bold">02 Metode pembayaran</legend>
          <div class="mt-4 grid gap-3 sm:grid-cols-3">
            <PaymentMethod v-for="m in methods" :key="m.value" v-model="form.method" v-bind="m" />
          </div>
        </fieldset>

        <fieldset>
          <legend class="font-bold">03 Kode promo <span class="font-normal text-muted">(opsional)</span></legend>
          <div class="mt-4 flex gap-3">
            <label for="promo" class="sr-only">Kode promo</label>
            <input id="promo" v-model="promoInput" placeholder="Coba: DEMO10" class="flex-1 rounded-lg border border-line bg-panel-2 px-4 py-3 text-sm uppercase outline-none focus:border-accent" @keydown.enter.prevent="applyPromo" />
            <button type="button" class="rounded-lg bg-accent/15 px-5 text-sm font-semibold text-accent hover:bg-accent/25" @click="applyPromo">Terapkan</button>
          </div>
          <p v-if="promoMsg" class="mt-2 text-xs" :class="promo ? 'text-accent' : 'text-brand'">{{ promoMsg }}</p>
        </fieldset>

        <button class="rounded-lg bg-brand px-5 py-3 font-semibold transition hover:bg-brand-dark lg:hidden">Bayar {{ formatRupiah(totals.total) }}</button>
      </form>

      <CheckoutSummary :plan="plan" :totals="totals">
        <button class="mt-6 hidden w-full rounded-lg bg-brand px-5 py-3 font-semibold transition hover:bg-brand-dark lg:block" @click="submit">
          Bayar {{ formatRupiah(totals.total) }} <i class="fa-solid fa-arrow-right ml-1 text-xs"></i>
        </button>
        <p class="mt-4 flex items-center gap-2 text-xs text-muted"><i class="fa-solid fa-lock"></i> Mode demo — pembayaran disimulasikan.</p>
      </CheckoutSummary>
    </div>
  </section>

  <!-- Modal pembayaran -->
  <div v-if="step === 'pending'" class="fixed inset-0 z-50 grid place-items-center bg-black/70 p-5 backdrop-blur-sm" @keydown.esc="cancel">
    <div role="dialog" aria-modal="true" aria-labelledby="pay-title" class="w-full max-w-sm rounded-2xl border border-line bg-panel p-7 text-center">
      <h2 id="pay-title" class="text-lg font-bold">Nunggu pembayaran...</h2>
      <p class="mt-1 text-sm text-muted">Selesaikan dalam <b class="font-mono text-white">{{ remaining }}</b></p>
      <div class="mx-auto mt-6 grid h-40 w-40 place-items-center rounded-xl bg-white text-ink">
        <i v-if="form.method === 'qris'" class="fa-solid fa-qrcode text-[110px]"></i>
        <div v-else class="px-3">
          <p class="text-xs text-gray-500">{{ form.method === 'va' ? 'Nomor VA' : 'Kode bayar' }}</p>
          <p class="mt-1 font-mono text-lg font-bold">{{ order.payCode || order.id }}</p>
        </div>
      </div>
      <p class="mt-4 text-2xl font-extrabold">{{ formatRupiah(order.total) }}</p>
      <p class="text-xs text-muted">{{ order.id }}</p>
      <button :disabled="paying" autofocus class="mt-6 w-full rounded-lg bg-brand px-5 py-3 font-semibold hover:bg-brand-dark disabled:opacity-60" @click="pay">
        <i v-if="paying" class="fa-solid fa-spinner fa-spin"></i> {{ paying ? 'Mengecek...' : 'Simulasikan pembayaran berhasil' }}
      </button>
      <button :disabled="paying" class="mt-2 w-full rounded-lg px-5 py-2 text-sm text-muted hover:text-white" @click="cancel">Batal</button>
    </div>
  </div>
</template>
