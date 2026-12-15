<script setup>
import { ref, reactive, computed, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import SectionHeading from '../components/SectionHeading.vue'
import PaymentMethod from '../components/PaymentMethod.vue'
import CheckoutSummary from '../components/CheckoutSummary.vue'
import { plans, promoCodes, formatRupiah } from '../data/plans.js'
import { calcTotal, createOrder, simulatePayment, midtransEnabled, payWithMidtrans, claimLicense } from '../services/payment.js'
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
const payMsg = ref('')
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

async function submit() {
  if (!validate() || paying.value) return
  if (midtransEnabled) return payReal()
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
  finish()
}

async function payReal() {
  paying.value = true
  payMsg.value = ''
  try {
    const { result, orderId } = await payWithMidtrans({ planId: planId.value, promo: promo.value, name: form.name.trim(), email: form.email.trim() })
    if (result === 'paid') return finish(await claimLicense(orderId))
    payMsg.value = result === 'pending'
      ? 'Pembayaran masih menunggu. Lisensi muncul setelah pembayaran selesai.'
      : 'Popup pembayaran ditutup. Klik Bayar lagi kalau mau lanjut.'
  } catch (e) {
    payMsg.value = e.message
  }
  paying.value = false
}

function finish(serverLicense) {
  license.value = serverLicense || createLicense({ plan: plan.value, name: form.name.trim(), email: form.email.trim() })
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
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pt-10 pb-20 sm:pt-14">
    <p class="label mb-5"><RouterLink to="/harga" class="underline underline-offset-4 hover:text-ink">Harga</RouterLink> / Checkout</p>
    <SectionHeading as="h1" title="Isi data, bayar, selesai." sub="Lisensi dikirim ke emailmu, dan langsung tampil di halaman ini setelah bayar." />

    <!-- Selesai -->
    <div v-if="step === 'done'" class="panel mt-10 max-w-2xl p-8" role="status">
      <p class="label text-red">pembayaran diterima</p>
      <h2 class="mt-2 text-3xl font-black">Ini lisensimu.</h2>
      <p class="mt-1 text-ink-2">{{ plan.name }} · aktif sampai <b class="text-ink">{{ formatDate(license.expiresAt) }}</b></p>
      <div class="mt-6 flex flex-col gap-3 sm:flex-row">
        <code class="flex-1 border-2 border-ink bg-white px-4 py-3 text-center font-mono text-lg tracking-wider">{{ license.key }}</code>
        <button class="btn btn-ink" @click="copyKey">
          <i :class="copied ? 'fa-solid fa-check' : 'fa-regular fa-copy'"></i> {{ copied ? 'Tersalin' : 'Salin' }}
        </button>
      </div>
      <p class="mt-4 text-sm" aria-live="polite">
        <span v-if="emailState === 'sending'" class="text-ink-2"><i class="fa-solid fa-spinner fa-spin"></i> Mengirim ke {{ license.email }}...</span>
        <span v-else-if="emailState === 'sent'"><i class="fa-solid fa-envelope-circle-check text-red"></i> Lisensi juga sudah dikirim ke <b>{{ license.email }}</b>.</span>
        <span v-else-if="emailState === 'failed'" class="text-red">
          Email gagal terkirim. Key di atas tetap bisa disalin.
          <button class="ml-1 underline" @click="sendEmail">Kirim ulang</button>
        </span>
        <span v-else class="text-ink-2">Mode demo: email belum dikonfigurasi, jadi simpan key di atas.</span>
      </p>
      <RouterLink to="/download" class="btn btn-red mt-6">Download sekarang</RouterLink>
    </div>

    <!-- Form -->
    <div v-else class="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
      <form novalidate class="flex min-w-0 flex-col gap-8" @submit.prevent="submit">
        <fieldset class="min-w-0 border-t-2 border-ink pt-4">
          <legend class="float-left mb-4 w-full text-lg font-bold"><span class="mr-2 font-mono text-red">1</span>Data pembeli</legend>
          <div class="clear-both grid gap-4 sm:grid-cols-2">
            <label class="text-sm font-medium">Nama lengkap
              <input v-model="form.name" autocomplete="name" :aria-invalid="!!errors.name" class="field mt-1.5" />
              <span v-if="errors.name" class="mt-1 block text-xs text-red">{{ errors.name }}</span>
            </label>
            <label class="text-sm font-medium">Email
              <input v-model="form.email" type="email" autocomplete="email" :aria-invalid="!!errors.email" class="field mt-1.5" />
              <span class="mt-1 block text-xs font-normal" :class="errors.email ? 'text-red' : 'text-ink-2'">{{ errors.email || 'Lisensi dikirim ke alamat ini. Pastikan nggak typo.' }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="min-w-0 border-t-2 border-ink pt-4">
          <legend class="float-left mb-4 w-full text-lg font-bold"><span class="mr-2 font-mono text-red">2</span>Durasi</legend>
          <div class="clear-both grid grid-cols-2 gap-3">
            <label v-for="id in ['pro-1', 'pro-3']" :key="id"
              class="cursor-pointer border-2 p-4 text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-red"
              :class="planId === id ? 'border-ink bg-ink text-paper' : 'border-ink/25 bg-white hover:border-ink'">
              <input v-model="planId" type="radio" name="plan" :value="id" class="sr-only" />
              <span class="block font-bold">{{ plans[id].months }} bulan</span>
              <span :class="planId === id ? 'text-paper/65' : 'text-ink-2'">{{ formatRupiah(plans[id].price) }}</span>
            </label>
          </div>
        </fieldset>

        <fieldset class="min-w-0 border-t-2 border-ink pt-4">
          <legend class="float-left mb-4 w-full text-lg font-bold"><span class="mr-2 font-mono text-red">3</span>Metode pembayaran</legend>
          <div class="clear-both grid gap-3 sm:grid-cols-3">
            <PaymentMethod v-for="m in methods" :key="m.value" v-model="form.method" v-bind="m" />
          </div>
        </fieldset>

        <fieldset class="min-w-0 border-t-2 border-ink pt-4">
          <legend class="float-left mb-4 w-full text-lg font-bold"><span class="mr-2 font-mono text-red">4</span>Kode promo <span class="text-sm font-normal text-ink-2">(opsional)</span></legend>
          <div class="clear-both flex gap-3">
            <label for="promo" class="sr-only">Kode promo</label>
            <input id="promo" v-model="promoInput" placeholder="Coba: DEMO10" class="field flex-1 uppercase" @keydown.enter.prevent="applyPromo" />
            <button type="button" class="btn" @click="applyPromo">Terapkan</button>
          </div>
          <p v-if="promoMsg" class="mt-2 text-xs" :class="promo ? 'text-ink' : 'text-red'">{{ promoMsg }}</p>
        </fieldset>

        <p v-if="payMsg" class="text-sm text-red" role="alert">{{ payMsg }}</p>
        <button :disabled="paying" class="btn btn-red lg:hidden">Bayar {{ formatRupiah(totals.total) }}</button>
      </form>

      <CheckoutSummary :plan="plan" :totals="totals">
        <button :disabled="paying" class="btn btn-red mt-6 hidden w-full !border-red lg:flex" @click="submit">
          <i v-if="paying" class="fa-solid fa-spinner fa-spin"></i> Bayar {{ formatRupiah(totals.total) }}
        </button>
        <p class="mt-4 font-mono text-xs text-paper/50">{{ midtransEnabled ? 'Midtrans Sandbox — pakai data uji, bukan uang asli.' : 'Mode demo — pembayaran disimulasikan.' }}</p>
      </CheckoutSummary>
    </div>
  </section>

  <!-- Modal pembayaran -->
  <div v-if="step === 'pending'" class="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-5" @keydown.esc="cancel">
    <div role="dialog" aria-modal="true" aria-labelledby="pay-title" class="panel w-full max-w-sm p-7 text-center">
      <h2 id="pay-title" class="text-lg font-black">Menunggu pembayaran</h2>
      <p class="mt-1 text-sm text-ink-2">Selesaikan dalam <b class="font-mono text-ink">{{ remaining }}</b></p>
      <div class="mx-auto mt-6 grid h-40 w-40 place-items-center border-2 border-ink bg-white">
        <i v-if="form.method === 'qris'" class="fa-solid fa-qrcode text-[110px]"></i>
        <div v-else class="px-3">
          <p class="text-xs text-ink-2">{{ form.method === 'va' ? 'Nomor VA' : 'Kode bayar' }}</p>
          <p class="mt-1 font-mono text-lg font-bold">{{ order.payCode || order.id }}</p>
        </div>
      </div>
      <p class="mt-4 text-3xl font-black">{{ formatRupiah(order.total) }}</p>
      <p class="label">{{ order.id }}</p>
      <button :disabled="paying" autofocus class="btn btn-red mt-6 w-full" @click="pay">
        <i v-if="paying" class="fa-solid fa-spinner fa-spin"></i> {{ paying ? 'Mengecek...' : 'Simulasikan pembayaran berhasil' }}
      </button>
      <button :disabled="paying" class="mt-3 w-full py-2 text-sm text-ink-2 underline underline-offset-4 hover:text-ink" @click="cancel">Batal</button>
    </div>
  </div>
</template>
