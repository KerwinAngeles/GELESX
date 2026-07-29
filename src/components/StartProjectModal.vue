<script setup lang="ts">
import { ref, reactive, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { gsap } from 'gsap'
import { useStartProject } from '@/composables/useStartProject'

const { isOpen, close } = useStartProject()

const overlayRef  = ref<HTMLElement | null>(null)
const leftRef     = ref<HTMLElement | null>(null)
const rightRef    = ref<HTMLElement | null>(null)

const submitted  = ref(false)
const submitting = ref(false)

const form = reactive({
  name:        '',
  email:       '',
  company:     '',
  type:        '',
  timeline:    '',
  budget:      '',
  description: '',
})

const projectTypes = ['Web Application', 'Mobile App', 'AI Product', 'Health Tech Platform', 'SaaS', 'Other']
const timelines    = ['< 1 month', '1–3 months', '3–6 months', '6+ months', 'Not sure yet']
const budgets      = ['< $10k', '$10k – $50k', '$50k – $100k', '$100k+', "Let's discuss"]

onMounted(() => {
  gsap.set(overlayRef.value, { autoAlpha: 0 })
})

function runOpen() {
  document.body.style.overflow = 'hidden'

  // Pre-set starting states immediately so there's no flash before animation
  gsap.set(leftRef.value,      { x: -36, opacity: 0 })
  gsap.set(rightRef.value,     { x: 36,  opacity: 0 })
  gsap.set('.sp-left-item',    { y: 16,  opacity: 0 })
  gsap.set('.sp-field',        { y: 16,  opacity: 0 })

  const tl = gsap.timeline()
  tl.to(overlayRef.value,   { autoAlpha: 1, duration: 0.4, ease: 'power2.out' })
    .to(leftRef.value,      { x: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }, '-=0.15')
    .to(rightRef.value,     { x: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }, '<')
    .to('.sp-left-item',    { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', stagger: 0.09 }, '-=0.3')
    .to('.sp-field',        { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out', stagger: 0.06 }, '-=0.35')
}

function runClose() {
  document.body.style.overflow = ''
  gsap.to(overlayRef.value, {
    autoAlpha: 0,
    duration: 0.32,
    ease: 'power2.in',
  })
}

watch(isOpen, async (val) => {
  if (val) {
    await nextTick()  // espera que Vue termine de renderizar antes de animar
    runOpen()
  } else {
    runClose()
  }
})

function onEscape(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) close()
}

onMounted(()  => window.addEventListener('keydown', onEscape))
onUnmounted(() => window.removeEventListener('keydown', onEscape))

function handleSubmit() {
  if (!form.name || !form.email) return
  submitting.value = true
  setTimeout(() => {
    submitting.value = false
    submitted.value  = true
  }, 1400)
}

function handleReset() {
  submitted.value = false
  Object.assign(form, { name:'', email:'', company:'', type:'', timeline:'', budget:'', description:'' })
}
</script>

<template>
  <div ref="overlayRef" class="sp-overlay fixed inset-0 z-[150] flex flex-col" aria-modal="true" role="dialog">

    <div class="sp-noise absolute inset-0 pointer-events-none opacity-[0.025]" aria-hidden="true" />

    <!-- Top bar -->
    <div class="shrink-0 flex items-center justify-between px-8 pt-6 pb-2 md:px-14 lg:px-24">
      <div class="flex items-center gap-2.5">
        <svg class="w-5 h-5 text-white" viewBox="0 0 32 32" fill="none">
          <path d="M16 2L16 30M2 16L30 16M5.5 5.5L26.5 26.5M26.5 5.5L5.5 26.5"
            stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
        <span class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">GELES<span class="text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, #f59e0b, #fb923c);">X</span></span>
      </div>

      <button
        class="group flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-xs font-medium text-gray-400 hover:border-white/20 hover:text-white transition-all duration-200"
        @click="close"
        aria-label="Close"
      >
        Close
        <span class="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/12 text-[10px] group-hover:rotate-90 transition-transform duration-300">✕</span>
      </button>
    </div>

    <!-- Main split -->
    <div class="flex flex-1 min-h-0 gap-0">

      <!-- ═══ LEFT: Brand / visual panel ═══ -->
      <div ref="leftRef" class="hidden lg:flex flex-col justify-between w-[55%] px-14 xl:px-20 py-10 relative overflow-hidden">

        <!-- ── Top: headline ── -->
        <div class="flex flex-col gap-5 relative z-10">
          <h2 class="sp-left-item text-6xl font-bold leading-[1.05] tracking-tight text-white xl:text-7xl">
            Start your<br />
            next project<br />
            <em class="not-italic text-transparent bg-clip-text"
              style="background-image: linear-gradient(100deg, #f59e0b 0%, #fbbf24 100%);">
              with us.
            </em>
          </h2>
          <p class="sp-left-item text-sm text-gray-500 max-w-sm leading-relaxed">
            Tell us about your idea — we'll help scope, design, and ship it from concept to launch.
          </p>
        </div>


        <!-- ── Bottom: 3-column info (like the reference) ── -->
        <div class="sp-left-item relative z-10 grid grid-cols-3 gap-6 border-t border-white/6 pt-6">

          <div class="flex flex-col gap-3">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Studio</p>
            <div class="flex flex-col gap-1">
              <span class="text-sm text-gray-400">Remote-first</span>
              <span class="text-sm text-gray-400">Worldwide</span>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Get in touch</p>
            <div class="flex flex-col gap-1">
              <a href="mailto:info@gelesx.com"
                class="text-sm text-gray-400 hover:text-white transition-colors duration-200">
                info@gelesx.com
              </a>
              <div class="inline-flex items-center gap-1.5 mt-1 self-start">
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span class="text-xs text-emerald-500">Available now</span>
              </div>
            </div>
          </div>

          <div class="flex flex-col gap-3">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Response</p>
            <div class="flex flex-col gap-1">
              <span class="text-sm text-gray-400">Within 24h</span>
              <span class="text-sm text-gray-400">No spam, ever</span>
            </div>
          </div>

        </div>
      </div>

      <!-- Divider -->
      <div class="hidden lg:block w-px bg-white/6 shrink-0 self-stretch my-8" />

      <!-- ═══ RIGHT: Form panel ═══ -->
      <div ref="rightRef" class="flex-1 overflow-y-auto overscroll-contain px-8 md:px-12 lg:px-14 py-10">

        <!-- Success -->
        <Transition name="fade-up">
          <div v-if="submitted" class="flex flex-col items-center justify-center min-h-full gap-6 text-center py-20">
            <div class="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/8">
              <svg class="w-7 h-7 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <div>
              <h3 class="text-2xl font-bold text-white mb-2">Message received!</h3>
              <p class="text-sm text-gray-500 max-w-xs">We'll review your brief and get back within 24 hours.</p>
            </div>
            <button
              class="text-xs font-semibold uppercase tracking-widest text-amber-400 hover:text-indigo-300 transition-colors duration-200"
              @click="handleReset"
            >
              Send another →
            </button>
          </div>
        </Transition>

        <!-- Form -->
        <form v-if="!submitted" class="flex flex-col gap-7 max-w-md" @submit.prevent="handleSubmit" novalidate>

          <div class="sp-field">
            <h3 class="text-xl font-bold text-white">Tell us about your project</h3>
            <p class="mt-1 text-sm text-gray-600">No commitments — just a conversation.</p>
          </div>

          <!-- Name + Email -->
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div class="sp-field flex flex-col gap-2">
              <label class="sp-label">Full name *</label>
              <input v-model="form.name" type="text" required placeholder="Alex Johnson" class="sp-input" />
            </div>
            <div class="sp-field flex flex-col gap-2">
              <label class="sp-label">Email *</label>
              <input v-model="form.email" type="email" required placeholder="alex@company.com" class="sp-input" />
            </div>
          </div>

          <!-- Company -->
          <div class="sp-field flex flex-col gap-2">
            <label class="sp-label">Company <span class="text-gray-700 normal-case">(optional)</span></label>
            <input v-model="form.company" type="text" placeholder="Acme Inc." class="sp-input" />
          </div>

          <!-- Project type -->
          <div class="sp-field flex flex-col gap-2">
            <label class="sp-label">Type of project</label>
            <div class="relative">
              <select v-model="form.type" class="sp-input sp-select">
                <option value="" disabled>Select a category…</option>
                <option v-for="t in projectTypes" :key="t" :value="t">{{ t }}</option>
              </select>
              <span class="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-gray-600 text-xs">▾</span>
            </div>
          </div>

          <!-- Timeline + Budget -->
          <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div class="sp-field flex flex-col gap-2">
              <label class="sp-label">Timeline</label>
              <div class="relative">
                <select v-model="form.timeline" class="sp-input sp-select">
                  <option value="" disabled>When to start?</option>
                  <option v-for="t in timelines" :key="t" :value="t">{{ t }}</option>
                </select>
                <span class="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-gray-600 text-xs">▾</span>
              </div>
            </div>
            <div class="sp-field flex flex-col gap-2">
              <label class="sp-label">Budget</label>
              <div class="relative">
                <select v-model="form.budget" class="sp-input sp-select">
                  <option value="" disabled>Approx. range</option>
                  <option v-for="b in budgets" :key="b" :value="b">{{ b }}</option>
                </select>
                <span class="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-gray-600 text-xs">▾</span>
              </div>
            </div>
          </div>

          <!-- Description -->
          <div class="sp-field flex flex-col gap-2">
            <label class="sp-label">Project brief</label>
            <textarea
              v-model="form.description"
              rows="4"
              placeholder="Describe your idea, goals, and any key requirements…"
              class="sp-textarea"
            />
          </div>

          <!-- Submit -->
          <div class="sp-field flex flex-col gap-3 pb-4">
            <button
              type="submit"
              :disabled="submitting"
              class="sp-btn group relative w-full overflow-hidden rounded-xl bg-amber-500 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-amber-400 active:scale-[0.98] disabled:opacity-60"
            >
              <span v-if="!submitting" class="flex items-center justify-center gap-2">
                Send project brief
                <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </span>
              <span v-else class="flex items-center justify-center gap-2">
                <span class="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                Sending…
              </span>
            </button>

            <p class="text-[10px] text-gray-700 text-center leading-relaxed">
              By submitting you agree to our
              <a href="#" class="text-gray-600 hover:text-gray-400 underline underline-offset-2 transition-colors duration-150">Privacy Policy</a>.
            </p>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sp-overlay {
  background-color: #05050a;
}


.sp-noise {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}



/* Form labels */
.sp-label {
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: rgb(75 85 99);
}

/* Text / email / select inputs */
.sp-input {
  width: 100%;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(255,255,255,0.1);
  color: white;
  font-size: 0.875rem;
  padding: 0.6rem 0;
  outline: none;
  transition: border-color 0.2s;
}

.sp-input::placeholder { color: rgba(107,114,128,0.5); }
.sp-input:focus        { border-bottom-color: rgba(245,158,11,0.55); }

/* Select chrome reset */
.sp-select {
  appearance: none;
  cursor: pointer;
  padding-right: 1.25rem;
}

.sp-select option {
  background: #0a0a14;
  color: #e5e7eb;
}

/* Textarea */
.sp-textarea {
  width: 100%;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 0.75rem;
  color: white;
  font-size: 0.875rem;
  font-family: inherit;
  padding: 0.75rem 1rem;
  outline: none;
  resize: none;
  transition: border-color 0.2s;
}

.sp-textarea::placeholder { color: rgba(107,114,128,0.5); }
.sp-textarea:focus         { border-color: rgba(245,158,11,0.45); }

/* Transitions */
.fade-up-enter-active { transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
.fade-up-enter-from   { opacity: 0; transform: translateY(16px); }
</style>
