<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const router = useRouter()

const services = [
  {
    num: '01',
    label: 'Technology',
    description: 'Robust software on modern stacks. Clean architecture, high performance, and code that still scales in five years.',
    tags: ['Frontend', 'Backend / API', 'Cloud Infra', 'DevOps'],
    accent: '#f59e0b',
    bg: 'rgba(245,158,11,0.04)',
    large: true,
  },
  {
    num: '02',
    label: 'Cloud',
    description: 'Scalable, resilient cloud infrastructure built for performance. From architecture design to full deployment and cost optimization.',
    tags: ['AWS', 'GCP', 'Kubernetes', 'Terraform'],
    accent: '#38bdf8',
    bg: 'rgba(56,189,248,0.04)',
    large: false,
  },
  {
    num: '03',
    label: 'AI',
    description: 'Custom AI models, LLM integrations and intelligent pipelines that turn raw data into decisions.',
    tags: ['LLMs', 'ML Pipelines', 'AI Agents', 'Vision'],
    accent: '#c084fc',
    bg: 'rgba(192,132,252,0.04)',
    large: false,
  },
  {
    num: '04',
    label: 'Data',
    description: 'End-to-end data platforms that collect, transform, and surface insights. From pipelines to dashboards that teams actually use.',
    tags: ['Pipelines', 'Warehousing', 'Analytics', 'Streaming'],
    accent: '#fb923c',
    bg: 'rgba(251,146,60,0.04)',
    large: true,
  },
]

const sectionRef = ref<HTMLElement | null>(null)
const triggers: ScrollTrigger[] = []

onMounted(async () => {
  await nextTick()

  const cards = Array.from(sectionRef.value?.querySelectorAll('.s-card') ?? [])
  const header = Array.from(sectionRef.value?.querySelectorAll('.h-item') ?? [])

  gsap.set([...header, ...cards], { y: 30, opacity: 0 })

  ScrollTrigger.create({
    trigger: sectionRef.value,
    start: 'top 80%',
    onEnter: () => {
      gsap.to(header, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
      gsap.to(cards,  { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power3.out', delay: 0.15 })
    },
  })
})

onUnmounted(() => triggers.forEach(t => t.kill()))
</script>

<template>
  <section ref="sectionRef" id="services" class="bg-[#05050a] border-t border-white/6 px-12 py-24 md:px-20 lg:px-32">

    <!-- Header -->
    <div class="mb-14 flex items-end justify-between">
      <div class="flex flex-col gap-3">
        <span class="h-item text-[10px] font-semibold uppercase tracking-widest text-amber-400">
          What we do
        </span>
        <h2 class="h-item text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
          Our services.
        </h2>
      </div>
      <span class="h-item hidden text-[10px] font-mono text-gray-700 md:block">
        04 areas of expertise
      </span>
    </div>

    <!-- Bento grid -->
    <div class="grid grid-cols-1 gap-4 md:grid-cols-3">

      <!--
        Row 1: Technology (2 cols) + Health (1 col)
        Row 2: AI (1 col) + Product Design (2 cols)
      -->
      <div
        v-for="(s, i) in services"
        :key="s.num"
        class="s-card group relative overflow-hidden rounded-2xl border border-white/8 p-8 flex flex-col justify-between min-h-72 transition-all duration-500 hover:border-white/14 cursor-pointer"
        :class="s.large ? 'md:col-span-2' : 'md:col-span-1'"
        :style="`background: ${s.bg};`"
        @click="router.push(`/services/${s.num}`)"
      >
        <!-- Corner accent glow -->
        <div
          class="absolute -top-16 -right-16 w-52 h-52 rounded-full pointer-events-none transition-opacity duration-500 opacity-60 group-hover:opacity-100"
          :style="`background: radial-gradient(circle, ${s.accent}18 0%, transparent 70%); filter: blur(30px);`"
          aria-hidden="true"
        />

        <!-- Ghost number -->
        <div
          class="absolute bottom-3 right-5 select-none pointer-events-none font-black leading-none transition-opacity duration-500 opacity-100 group-hover:opacity-[1]"
          :style="`font-size: clamp(5rem, 9vw, 10rem); color: transparent; -webkit-text-stroke: 1px ${s.accent}12;`"
          aria-hidden="true"
        >{{ s.num }}</div>

        <!-- Top: number badge + icon -->
        <div class="relative z-10 flex items-start justify-between">
          <div class="flex items-center gap-3">
            <span class="font-mono text-[10px] tabular-nums" :style="`color: ${s.accent}99`">{{ s.num }}</span>
            <div class="h-px w-6 opacity-20" :style="`background: ${s.accent}`" />
            <span class="text-[10px] font-semibold uppercase tracking-widest" :style="`color: ${s.accent}99`">
              {{ s.label }}
            </span>
          </div>

          <!-- Icon -->
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300"
            :style="`border-color: ${s.accent}20; background: ${s.accent}0a;`"
          >
            <!-- Technology -->
            <svg v-if="i === 0" viewBox="0 0 32 32" class="w-5 h-5" fill="none">
              <rect x="2" y="6" width="28" height="20" rx="2" :stroke="s.accent" stroke-width="1.5"/>
              <path d="M10 13l-4 3 4 3M22 13l4 3-4 3M15 21l2-10" :stroke="s.accent" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <!-- Cloud -->
            <svg v-else-if="i === 1" viewBox="0 0 32 32" class="w-5 h-5" fill="none">
              <path d="M9 26a7 7 0 1 1 2.8-13.4A9 9 0 1 1 28 22H9" :stroke="s.accent" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <!-- AI -->
            <svg v-else-if="i === 2" viewBox="0 0 32 32" class="w-5 h-5" fill="none">
              <circle cx="16" cy="16" r="4" :stroke="s.accent" stroke-width="1.5"/>
              <circle cx="5"  cy="8"  r="2" :stroke="s.accent" stroke-width="1.5"/>
              <circle cx="27" cy="8"  r="2" :stroke="s.accent" stroke-width="1.5"/>
              <circle cx="5"  cy="24" r="2" :stroke="s.accent" stroke-width="1.5"/>
              <circle cx="27" cy="24" r="2" :stroke="s.accent" stroke-width="1.5"/>
              <line x1="7"  y1="9"  x2="13" y2="13" :stroke="s.accent" stroke-width="1" opacity="0.4"/>
              <line x1="25" y1="9"  x2="19" y2="13" :stroke="s.accent" stroke-width="1" opacity="0.4"/>
              <line x1="7"  y1="23" x2="13" y2="19" :stroke="s.accent" stroke-width="1" opacity="0.4"/>
              <line x1="25" y1="23" x2="19" y2="19" :stroke="s.accent" stroke-width="1" opacity="0.4"/>
            </svg>
            <!-- Data -->
            <svg v-else viewBox="0 0 32 32" class="w-5 h-5" fill="none">
              <ellipse cx="16" cy="9" rx="10" ry="3.5" :stroke="s.accent" stroke-width="1.5"/>
              <path d="M6 9v7c0 1.93 4.48 3.5 10 3.5S26 17.93 26 16V9" :stroke="s.accent" stroke-width="1.5"/>
              <path d="M6 16v6c0 1.93 4.48 3.5 10 3.5S26 23.93 26 22v-6" :stroke="s.accent" stroke-width="1.5"/>
            </svg>
          </div>
        </div>

        <!-- Bottom: name + desc + tags -->
        <div class="relative z-10 flex flex-col gap-4">
          <h3
            class="font-bold leading-tight tracking-tight text-white transition-colors duration-300"
            :class="s.large ? 'text-3xl xl:text-4xl' : 'text-2xl xl:text-3xl'"
          >
            {{ s.label }}
          </h3>

          <p class="text-sm text-gray-500 leading-relaxed" :class="s.large ? 'max-w-md' : ''">
            {{ s.description }}
          </p>

          <div class="flex flex-wrap gap-2 pt-1">
            <span
              v-for="tag in s.tags"
              :key="tag"
              class="rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors duration-300"
              :style="`border-color: ${s.accent}20; color: ${s.accent}99; background: ${s.accent}08;`"
            >{{ tag }}</span>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>
