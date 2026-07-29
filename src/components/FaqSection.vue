<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface FaqItem {
  question: string
  answer: string
}

const faqs: FaqItem[] = [
  {
    question: 'What kind of products does GELESX build?',
    answer:
      'We build digital products across three core areas: Technology (web & mobile apps, infrastructure), Health (clinical platforms, patient-facing tools, wearable integrations), and Artificial Intelligence (custom models, LLM pipelines, AI agents). Every product is built from scratch, tailored to your specific problem.',
  },
  {
    question: 'How does the project process work?',
    answer:
      'We start with a discovery phase to understand your goals, users, and constraints. From there we move into design, development, and a launch phase — all with continuous feedback loops. We stay involved after launch for monitoring, iterations, and growth.',
  },
  {
    question: 'Do you work with early-stage startups or only established companies?',
    answer:
      'Both. We love working with founders who have a sharp problem to solve — whether it\'s a first MVP or a product that needs a complete overhaul. We adapt our process to the stage and budget of each partner.',
  },
  {
    question: 'How long does a typical project take?',
    answer:
      'A focused MVP typically takes 6–10 weeks. Larger platforms or AI integrations can range from 3 to 6 months. Timeline always depends on scope and complexity — we define this clearly before starting.',
  },
  {
    question: 'What technologies do you work with?',
    answer:
      'Our frontend stack is Vue 3 and React. Backend in Node.js and Python. For AI, we work with OpenAI, Anthropic, HuggingFace, and custom fine-tuned models. Infrastructure on AWS and GCP. We pick the right tool for the job, not the trendy one.',
  },
  {
    question: 'Can we work together if we already have a design?',
    answer:
      'Absolutely. We can jump in at any stage — design handoff, mid-development, or just for the AI layer. We\'re flexible and integrate cleanly into existing workflows.',
  },
]

const openIndex   = ref<number | null>(null)
const sectionRef  = ref<HTMLElement | null>(null)
const bodyRefs    = ref<HTMLElement[]>([])

function toggle(i: number) {
  const isOpen = openIndex.value === i

  // Close current
  if (openIndex.value !== null) {
    const el = bodyRefs.value[openIndex.value]
    if (el) gsap.to(el, { height: 0, opacity: 0, duration: 0.35, ease: 'power2.inOut' })
  }

  if (isOpen) {
    openIndex.value = null
    return
  }

  // Open new
  openIndex.value = i
  const el = bodyRefs.value[i]
  if (!el) return

  gsap.fromTo(
    el,
    { height: 0, opacity: 0 },
    { height: 'auto', opacity: 1, duration: 0.45, ease: 'power3.out' },
  )
}

function setBodyRef(el: unknown, i: number) {
  if (el instanceof HTMLElement) bodyRefs.value[i] = el
}

onMounted(() => {
  gsap.fromTo('.faq-heading',
    { y: 40, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: sectionRef.value, start: 'top 80%' },
    },
  )

  gsap.fromTo('.faq-row',
    { y: 24, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08,
      scrollTrigger: { trigger: sectionRef.value, start: 'top 72%' },
    },
  )
})
</script>

<template>
  <section ref="sectionRef" id="faq" class="relative px-8 py-28 md:px-14 lg:px-24">

    <!-- Header -->
    <div class="faq-heading mb-16 flex flex-col gap-4 opacity-0 md:flex-row md:items-end md:justify-between">
      <div>
        <p class="mb-3 text-xs font-mono text-gray-600">[ FAQ ]</p>
        <h2 class="text-5xl font-bold text-white md:text-6xl">
          Got questions?
        </h2>
      </div>
      <p class="max-w-xs text-sm text-gray-500 md:text-right">
        If you don't find your answer here, just reach out — we're happy to talk.
      </p>
    </div>

    <!-- Items -->
    <div class="divide-y divide-white/6">
      <div
        v-for="(faq, i) in faqs"
        :key="i"
        class="faq-row opacity-0"
      >
        <!-- Question row -->
        <button
          class="group flex w-full items-start justify-between gap-6 py-7 text-left"
          @click="toggle(i)"
        >
          <span
            class="text-lg font-medium leading-snug transition-colors duration-200 md:text-xl"
            :class="openIndex === i ? 'text-white' : 'text-gray-400 group-hover:text-white'"
          >
            {{ faq.question }}
          </span>

          <!-- Icon -->
          <span
            class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-gray-500 transition-all duration-300 group-hover:border-white/20 group-hover:text-white"
            :style="openIndex === i ? 'background: rgba(245,158,11,0.08); border-color: rgba(245,158,11,0.25); color: #f59e0b;' : ''"
          >
            <svg
              class="w-3 h-3 transition-transform duration-300"
              :style="openIndex === i ? 'transform: rotate(45deg)' : ''"
              viewBox="0 0 12 12"
              fill="none"
            >
              <line x1="6" y1="1" x2="6" y2="11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <line x1="1" y1="6" x2="11" y2="6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </span>
        </button>

        <!-- Answer -->
        <div
          :ref="(el) => setBodyRef(el, i)"
          class="overflow-hidden"
          style="height: 0; opacity: 0;"
        >
          <p class="pb-7 pr-12 text-sm leading-relaxed text-gray-500 md:text-base md:max-w-3xl">
            {{ faq.answer }}
          </p>
        </div>
      </div>

      <!-- Bottom border -->
      <div class="border-t border-white/6" />
    </div>
  </section>
</template>
