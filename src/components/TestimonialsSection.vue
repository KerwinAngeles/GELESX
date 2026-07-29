<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)

const testimonials = [
  {
    quote: "GELESX transformed our vague idea into a production-ready platform in under four months. Their ability to balance speed and quality is unlike anything I've seen from an agency.",
    name: 'Jordan Mills',
    role: 'CTO',
    company: 'Structura Labs',
    initials: 'JM',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    quote: "What sets them apart is that they think like founders. They pushed back on scope when it made sense, suggested better approaches, and cared about our metrics — not just the code.",
    name: 'Elena Vasquez',
    role: 'Founder & CEO',
    company: 'Healthnode',
    initials: 'EV',
    gradient: 'from-emerald-400 to-teal-500',
  },
  {
    quote: "We migrated our entire data infrastructure to the cloud in 6 weeks with zero downtime. The team's expertise in Terraform and Kubernetes was exceptional. Truly senior-level work.",
    name: 'David Park',
    role: 'VP Engineering',
    company: 'FinStack',
    initials: 'DP',
    gradient: 'from-sky-400 to-blue-500',
  },
  {
    quote: "The AI pipeline they built processes 50k documents daily with 97% accuracy. They didn't just deliver a model — they built something we can actually maintain and improve ourselves.",
    name: 'Amara Osei',
    role: 'Head of Product',
    company: 'Legra AI',
    initials: 'AO',
    gradient: 'from-violet-400 to-purple-600',
  },
]

onMounted(() => {
  const header = Array.from(sectionRef.value?.querySelectorAll('.tst-header') ?? [])
  const cards  = Array.from(sectionRef.value?.querySelectorAll('.tst-card') ?? [])

  gsap.set([...header, ...cards], { y: 24, opacity: 0 })

  ScrollTrigger.create({
    trigger: sectionRef.value,
    start: 'top 78%',
    onEnter: () => {
      gsap.to(header, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
      gsap.to(cards,  { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power3.out', delay: 0.2 })
    },
  })
})
</script>

<template>
  <section ref="sectionRef" id="testimonials" class="bg-[#05050a] border-t border-white/6 px-12 py-24 md:px-20 lg:px-32">

    <!-- Header -->
    <div class="mb-14 flex items-end justify-between">
      <div class="flex flex-col gap-3 max-w-xl">
        <span class="tst-header text-[10px] font-semibold uppercase tracking-widest text-amber-400">
          Client stories
        </span>
        <h2 class="tst-header text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
          What clients say.
        </h2>
      </div>
      <span class="tst-header hidden text-[10px] font-mono text-gray-700 md:block">
        50+ happy clients
      </span>
    </div>

    <!-- Testimonials grid -->
    <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
      <div
        v-for="t in testimonials"
        :key="t.name"
        class="tst-card flex flex-col justify-between gap-8 rounded-2xl border border-white/6 bg-white/2 p-8 transition-all duration-300 hover:border-white/10"
      >
        <!-- Quote mark -->
        <div class="flex flex-col gap-5">
          <span class="text-3xl font-black leading-none text-amber-400/40 select-none">"</span>
          <p class="text-base text-gray-300 leading-relaxed">
            {{ t.quote }}
          </p>
        </div>

        <!-- Author -->
        <div class="flex items-center gap-4 border-t border-white/6 pt-6">
          <div
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-xs font-bold text-white"
            :class="t.gradient"
          >
            {{ t.initials }}
          </div>
          <div>
            <p class="text-sm font-semibold text-white">{{ t.name }}</p>
            <p class="text-xs text-gray-600">{{ t.role }} · {{ t.company }}</p>
          </div>
        </div>
      </div>
    </div>

  </section>
</template>
