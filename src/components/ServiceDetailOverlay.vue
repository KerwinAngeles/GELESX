<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { gsap } from 'gsap'
import { useServiceDetail } from '@/composables/useServiceDetail'
import { useStartProject } from '@/composables/useStartProject'

const { isOpen, activeService, origin, close } = useServiceDetail()
const { open: openProject } = useStartProject()

const overlayRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)

// ── Extended detail per service ──
const details: Record<string, {
  tagline: string
  full: string
  capabilities: string[]
  approach: string
  stack: string[]
}> = {
  '01': {
    tagline: 'Built to last. Built to scale.',
    full: 'We engineer products with long-term maintainability at their core. From frontend to cloud infrastructure, every decision is made with scalability, performance, and developer experience in mind.',
    capabilities: [
      'Custom web & mobile applications',
      'API design & microservices architecture',
      'Cloud infrastructure & DevOps',
      'CI/CD pipelines & automation',
      'Performance auditing & optimization',
    ],
    approach: 'Architecture first, code second. We map out the full system before writing the first line — ensuring clean boundaries and zero tech debt from day one.',
    stack: ['Vue.js', 'React', 'Node.js', 'Python', 'PostgreSQL', 'AWS', 'Docker'],
  },
  '02': {
    tagline: 'Scale without limits.',
    full: 'We design and operate cloud infrastructure that is resilient, observable, and cost-efficient. Whether you\'re migrating, scaling, or building cloud-native from day one, we make sure your infrastructure never becomes a bottleneck.',
    capabilities: [
      'Cloud architecture & multi-cloud strategy',
      'AWS, GCP & Azure deployment',
      'Kubernetes & container orchestration',
      'Infrastructure as Code (Terraform)',
      'Cost optimization & FinOps',
    ],
    approach: 'Infrastructure as a product. We treat your cloud environment with the same engineering discipline as application code — versioned, tested, and automated end-to-end.',
    stack: ['AWS', 'GCP', 'Azure', 'Kubernetes', 'Terraform', 'Docker', 'Helm'],
  },
  '03': {
    tagline: 'From raw data to real decisions.',
    full: 'We build AI systems that are production-ready, not just impressive demos. From fine-tuned language models to intelligent automation pipelines, we close the gap between AI potential and business value.',
    capabilities: [
      'LLM fine-tuning & RAG systems',
      'AI agent design & orchestration',
      'Computer vision pipelines',
      'ML model deployment & monitoring',
      'Intelligent data extraction',
    ],
    approach: 'Production over demos. We focus on reliability, latency, and cost efficiency — building AI systems that perform consistently in the real world, not just in controlled tests.',
    stack: ['Python', 'OpenAI', 'LangChain', 'PyTorch', 'FastAPI', 'Pinecone'],
  },
  '04': {
    tagline: 'Turn data into decisions.',
    full: 'We build end-to-end data platforms that collect, transform, and surface insights across your organization. From raw event streams to executive dashboards, we turn data into a competitive advantage.',
    capabilities: [
      'Data pipeline design & engineering',
      'Cloud data warehousing & modeling',
      'Real-time streaming architectures',
      'Business intelligence & dashboards',
      'Data quality & governance frameworks',
    ],
    approach: 'Data as a product. We apply software engineering rigor to data work — versioned transformations, tested pipelines, and observable systems that teams can trust and act on.',
    stack: ['PostgreSQL', 'Snowflake', 'dbt', 'Apache Kafka', 'Spark', 'Airflow', 'Tableau'],
  },
}

function currentDetail() {
  return activeService.value ? details[activeService.value.num] : null
}

onMounted(() => {
  gsap.set(overlayRef.value, { autoAlpha: 0, clipPath: 'circle(0% at 50% 50%)' })
  window.addEventListener('keydown', onEscape)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onEscape)
})

function onEscape(e: KeyboardEvent) {
  if (e.key === 'Escape' && isOpen.value) handleClose()
}

watch(isOpen, async (val) => {
  if (val) {
    await nextTick()
    runOpen()
  }
})

function runOpen() {
  const { x, y } = origin.value
  document.body.style.overflow = 'hidden'

  const items = contentRef.value?.querySelectorAll('.d-item') ?? []
  gsap.set(items, { y: 28, opacity: 0 })

  const tl = gsap.timeline()
  tl.set(overlayRef.value, { autoAlpha: 1 })
    .fromTo(overlayRef.value,
      { clipPath: `circle(0% at ${x}% ${y}%)` },
      { clipPath: `circle(150% at ${x}% ${y}%)`, duration: 0.85, ease: 'power4.inOut' },
    )
    .to(items,
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out' },
      '-=0.25',
    )
}

function handleClose() {
  const items = contentRef.value?.querySelectorAll('.d-item') ?? []
  const tl = gsap.timeline({
    onComplete: () => {
      document.body.style.overflow = ''
      close()
      gsap.set(overlayRef.value, { autoAlpha: 0, clipPath: 'circle(0% at 50% 50%)' })
    },
  })

  tl.to(items, { y: -18, opacity: 0, duration: 0.22, stagger: 0.04, ease: 'power2.in' })
    .to(overlayRef.value,
      { clipPath: 'circle(0% at 50% 50%)', duration: 0.65, ease: 'power4.inOut' },
      '-=0.05',
    )
}
</script>

<template>
  <div
    ref="overlayRef"
    class="fixed inset-0 z-[180] overflow-y-auto bg-[#05050a]"
    aria-modal="true"
    role="dialog"
  >
    <!-- Accent glow -->
    <div
      v-if="activeService"
      class="pointer-events-none fixed top-0 right-0 w-[600px] h-[500px]"
      :style="`background: radial-gradient(ellipse at top right, ${activeService.accent}10 0%, transparent 65%); filter: blur(80px);`"
      aria-hidden="true"
    />

    <!-- Ghost number watermark -->
    <div
      v-if="activeService"
      class="pointer-events-none fixed bottom-0 right-0 select-none leading-none font-black"
      :style="`font-size: clamp(14rem, 28vw, 32rem); color: transparent; -webkit-text-stroke: 1px ${activeService.accent}07;`"
      aria-hidden="true"
    >{{ activeService.num }}</div>

    <div ref="contentRef" class="relative z-10 min-h-screen flex flex-col px-12 md:px-20 lg:px-32">

      <!-- Top bar -->
      <div class="d-item flex items-center justify-between py-8 shrink-0">
        <div class="flex items-center gap-3">
          <svg class="w-5 h-5 text-white" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L16 30M2 16L30 16M5.5 5.5L26.5 26.5M26.5 5.5L5.5 26.5"
              stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
          <span v-if="activeService" class="font-mono text-[10px] text-gray-600">
            {{ activeService.num }} / 04
          </span>
        </div>

        <button
          class="group flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-4 py-2 text-xs font-medium text-gray-400 hover:border-white/20 hover:text-white transition-all duration-200"
          @click="handleClose"
        >
          Back
          <span class="inline-flex h-5 w-5 items-center justify-center rounded-full border border-white/12 text-[10px] group-hover:rotate-90 transition-transform duration-300">✕</span>
        </button>
      </div>

      <!-- Hero headline -->
      <div v-if="activeService" class="d-item pt-8 pb-4">
        <span
          class="text-[10px] font-semibold uppercase tracking-widest"
          :style="`color: ${activeService.accent}`"
        >{{ currentDetail()?.tagline }}</span>
        <h1 class="mt-4 font-black leading-[0.95] tracking-tighter text-white"
          style="font-size: clamp(3.5rem, 8vw, 9rem);">
          {{ activeService.label }}
        </h1>
      </div>

      <!-- Divider -->
      <div class="d-item h-px bg-white/6 my-10" />

      <!-- Main content split -->
      <div v-if="activeService" class="d-item flex flex-col gap-16 lg:flex-row lg:gap-24 pb-24">

        <!-- LEFT: description + capabilities -->
        <div class="flex flex-col gap-10 lg:w-3/5">

          <div class="flex flex-col gap-4">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">About</p>
            <p class="text-lg text-gray-300 leading-relaxed max-w-xl">
              {{ currentDetail()?.full }}
            </p>
          </div>

          <div class="flex flex-col gap-5">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Capabilities</p>
            <ul class="flex flex-col gap-3">
              <li
                v-for="(cap, ci) in currentDetail()?.capabilities"
                :key="ci"
                class="flex items-start gap-4"
              >
                <span
                  class="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                  :style="`background: ${activeService.accent}`"
                />
                <span class="text-base text-gray-400">{{ cap }}</span>
              </li>
            </ul>
          </div>
        </div>

        <!-- RIGHT: approach + stack + CTA -->
        <div class="flex flex-col gap-10 lg:w-2/5">

          <div class="flex flex-col gap-4 rounded-2xl border border-white/6 bg-white/2 p-6">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Our approach</p>
            <p class="text-sm text-gray-400 leading-relaxed">
              {{ currentDetail()?.approach }}
            </p>
          </div>

          <div class="flex flex-col gap-4">
            <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Tech & tools</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tool in currentDetail()?.stack"
                :key="tool"
                class="rounded-full border px-3 py-1.5 text-xs font-medium"
                :style="`border-color: ${activeService.accent}22; color: ${activeService.accent}cc; background: ${activeService.accent}0a;`"
              >{{ tool }}</span>
            </div>
          </div>

          <!-- CTA -->
          <button
            class="group inline-flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/4 px-6 py-5 transition-all duration-300 hover:border-white/20 hover:bg-white/6"
            @click="openProject(); handleClose()"
          >
            <div class="flex flex-col items-start gap-0.5">
              <span class="text-sm font-semibold text-white">Start a project</span>
              <span class="text-xs text-gray-600">Let's build something with {{ activeService.label }}</span>
            </div>
            <span
              class="flex h-10 w-10 items-center justify-center rounded-full border text-sm transition-all duration-300 group-hover:scale-110"
              :style="`border-color: ${activeService.accent}40; color: ${activeService.accent}; background: ${activeService.accent}0d;`"
            >→</span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
