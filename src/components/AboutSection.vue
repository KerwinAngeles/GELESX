<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)

const stats = [
  { value: '50+',    label: 'Projects delivered' },
  { value: '4',      label: 'Core focus areas' },
  { value: '2021',   label: 'Founded' },
  { value: '100%',   label: 'Remote-first' },
]

onMounted(() => {
  const items = Array.from(sectionRef.value?.querySelectorAll('.ab-item') ?? [])
  gsap.set(items, { y: 28, opacity: 0 })

  ScrollTrigger.create({
    trigger: sectionRef.value,
    start: 'top 78%',
    onEnter: () => gsap.to(items, {
      y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
    }),
  })
})
</script>

<template>
  <section ref="sectionRef" id="about" class="bg-[#05050a] border-t border-white/6 px-12 py-24 md:px-20 lg:px-32">

    <div class="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">

      <!-- Left: text -->
      <div class="flex flex-col gap-8">
        <div class="flex flex-col gap-3">
          <span class="ab-item text-[10px] font-semibold uppercase tracking-widest text-amber-400">
            About us
          </span>
          <h2 class="ab-item text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
            We are<br />GELES<span class="text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, #f59e0b, #fb923c);">X</span>.
          </h2>
        </div>

        <p class="ab-item text-base text-gray-400 leading-relaxed max-w-lg">
          GELESX is a product studio specializing in Technology, Cloud, AI and Data. We partner with startups and established companies to build software that solves real problems at scale.
        </p>

        <p class="ab-item text-base text-gray-500 leading-relaxed max-w-lg">
          We don't just write code — we think in products. Every engagement starts with a deep understanding of your users, your market, and your technical constraints. Then we build.
        </p>

        <div class="ab-item inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/20 bg-emerald-500/6 px-4 py-2">
          <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span class="text-xs font-medium text-emerald-400">Currently available for new projects</span>
        </div>
      </div>

      <!-- Right: stats grid -->
      <div class="flex flex-col justify-center gap-6">
        <div class="grid grid-cols-2 gap-4">
          <div
            v-for="stat in stats"
            :key="stat.label"
            class="ab-item flex flex-col gap-2 rounded-2xl border border-white/6 bg-white/2 p-6"
          >
            <span class="text-4xl font-black tracking-tight text-white">{{ stat.value }}</span>
            <span class="text-xs font-medium text-gray-600 uppercase tracking-widest">{{ stat.label }}</span>
          </div>
        </div>

        <div class="ab-item rounded-2xl border border-amber-500/15 bg-amber-500/5 p-6 flex flex-col gap-3">
          <p class="text-[10px] font-semibold uppercase tracking-widest text-amber-400/70">Our mission</p>
          <p class="text-sm text-gray-400 leading-relaxed">
            To build products that genuinely improve how people work, live, and make decisions — through thoughtful engineering and obsessive attention to quality.
          </p>
        </div>
      </div>
    </div>

  </section>
</template>
