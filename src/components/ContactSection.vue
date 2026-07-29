<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)
const sending    = ref(false)
const sent       = ref(false)

const form = ref({
  name:    '',
  email:   '',
  project: '',
  message: '',
})

const projectTypes = ['Tech Product', 'Health Platform', 'AI Integration', 'Product Design', 'Other']

async function submit() {
  if (!form.value.name || !form.value.email || !form.value.message) return
  sending.value = true
  await new Promise((r) => setTimeout(r, 1400))
  sending.value = false
  sent.value    = true
}

onMounted(() => {
  gsap.fromTo('.contact-heading',
    { y: 50, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 80%' },
    },
  )

  gsap.fromTo('.contact-form',
    { y: 40, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 70%' },
    },
  )

  gsap.fromTo('.contact-info',
    { x: 30, opacity: 0 },
    {
      x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 70%' },
    },
  )
})
</script>

<template>
  <section ref="sectionRef" id="contact" class="relative px-8 py-28 md:px-14 lg:px-24">

    <!-- Glow -->
    <div
      class="absolute bottom-0 right-0 w-[600px] h-[400px] pointer-events-none"
      style="background: radial-gradient(ellipse at bottom right, rgba(99,102,241,0.1) 0%, transparent 65%); filter: blur(80px);"
      aria-hidden="true"
    />

    <!-- Header -->
    <div class="contact-heading mb-16 opacity-0">
      <p class="mb-4 text-xs font-mono text-gray-600">[ Contact ]</p>
      <h2 class="text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
        Let's build something<br />
        <em class="not-italic text-transparent bg-clip-text"
          style="background-image: linear-gradient(90deg, #818cf8, #38bdf8);">
          remarkable.
        </em>
      </h2>
    </div>

    <div class="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">

      <!-- Form -->
      <div class="contact-form opacity-0">
        <Transition name="fade" mode="out-in">
          <!-- Success state -->
          <div v-if="sent" key="success" class="flex flex-col items-start gap-6 py-12">
            <div class="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-500/10 border border-indigo-500/20">
              <svg class="w-6 h-6 text-indigo-400" viewBox="0 0 24 24" fill="none">
                <path d="M5 12l4 4L19 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div>
              <h3 class="text-2xl font-bold text-white mb-2">Message sent!</h3>
              <p class="text-gray-500 text-sm">We'll get back to you within 24 hours.</p>
            </div>
          </div>

          <!-- Form state -->
          <form v-else key="form" class="flex flex-col gap-5" @submit.prevent="submit">

            <!-- Name + Email -->
            <div class="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div class="input-group">
                <label class="input-label">Name</label>
                <input
                  v-model="form.name"
                  type="text"
                  placeholder="John Doe"
                  class="input-field"
                  required
                />
              </div>
              <div class="input-group">
                <label class="input-label">Email</label>
                <input
                  v-model="form.email"
                  type="email"
                  placeholder="john@company.com"
                  class="input-field"
                  required
                />
              </div>
            </div>

            <!-- Project type -->
            <div class="input-group">
              <label class="input-label">Type of project</label>
              <div class="flex flex-wrap gap-2 mt-1">
                <button
                  v-for="type in projectTypes"
                  :key="type"
                  type="button"
                  class="rounded-full border px-4 py-1.5 text-xs font-medium transition-all duration-200"
                  :class="form.project === type
                    ? 'border-indigo-500/50 bg-indigo-500/10 text-indigo-400'
                    : 'border-white/8 text-gray-500 hover:border-white/15 hover:text-gray-300'"
                  @click="form.project = type"
                >
                  {{ type }}
                </button>
              </div>
            </div>

            <!-- Message -->
            <div class="input-group">
              <label class="input-label">Tell us about your project</label>
              <textarea
                v-model="form.message"
                rows="5"
                placeholder="Describe what you're building, the problem you're solving, and where you need help..."
                class="input-field resize-none"
                required
              />
            </div>

            <!-- Submit -->
            <button
              type="submit"
              class="group relative mt-2 flex items-center justify-center gap-3 overflow-hidden rounded-full bg-indigo-600 px-8 py-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-indigo-500 disabled:opacity-60"
              :disabled="sending"
            >
              <span v-if="!sending">
                Send message →
              </span>
              <span v-else class="flex items-center gap-2">
                <svg class="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="3"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Sending...
              </span>
            </button>
          </form>
        </Transition>
      </div>

      <!-- Info sidebar -->
      <div class="contact-info flex flex-col justify-between gap-12 opacity-0 lg:py-2">

        <!-- Availability -->
        <div class="flex flex-col gap-6">
          <div class="inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/20 bg-emerald-500/8 px-4 py-2">
            <span class="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span class="text-xs font-medium text-emerald-400">Available for new projects</span>
          </div>

          <div class="flex flex-col gap-1">
            <p class="text-xs font-mono uppercase tracking-widest text-gray-600">Response time</p>
            <p class="text-lg font-semibold text-white">Within 24 hours</p>
          </div>
        </div>

        <!-- Divider -->
        <div class="h-px w-full bg-white/6" />

        <!-- Contact details -->
        <div class="flex flex-col gap-6">
          <div>
            <p class="mb-1 text-xs font-mono uppercase tracking-widest text-gray-600">Email</p>
            <a
              href="mailto:info@gelesx.com"
              class="text-base font-medium text-white hover:text-indigo-400 transition-colors duration-200"
            >
              info@gelesx.com
            </a>
          </div>
          <div>
            <p class="mb-2 text-xs font-mono uppercase tracking-widest text-gray-600">Socials</p>
            <div class="flex items-center gap-5">
              <a href="#" class="text-sm text-gray-500 hover:text-white transition-colors duration-200">GitHub</a>
              <a href="#" class="text-sm text-gray-500 hover:text-white transition-colors duration-200">LinkedIn</a>
              <a href="#" class="text-sm text-gray-500 hover:text-white transition-colors duration-200">Twitter / X</a>
            </div>
          </div>
        </div>

        <!-- Divider -->
        <div class="h-px w-full bg-white/6" />

        <!-- Quote -->
        <p class="text-sm italic text-gray-600 leading-relaxed">
          "We don't just write code — we partner with you to ship products that matter."
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.input-label {
  display: block;
  margin-bottom: 6px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #4b5563;
}

.input-field {
  width: 100%;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 14px;
  color: white;
  outline: none;
  transition: border-color 0.2s, background 0.2s;
}

.input-field::placeholder {
  color: #374151;
}

.input-field:focus {
  border-color: rgba(129, 140, 248, 0.4);
  background: rgba(129, 140, 248, 0.04);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
