<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef = ref<HTMLElement | null>(null)

const values = [
  {
    num: '01',
    title: 'Quality over speed',
    desc: 'We would rather take an extra week than ship something we are not proud of. Speed matters, but not more than the product.',
    icon: `<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" fill="none"/>`,
  },
  {
    num: '02',
    title: 'Radical transparency',
    desc: 'No surprises. We communicate early, often, and honestly — especially when something is off-track. Clients are always in the loop.',
    icon: `<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M12 8v4l3 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
  },
  {
    num: '03',
    title: 'Long-term thinking',
    desc: 'We build for five years from now, not just the next demo. Architecture decisions, code quality, and technical debt are taken seriously.',
    icon: `<path d="M2 20h20M6 20V10M10 20V4M14 20V8M18 20V14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
  },
  {
    num: '04',
    title: 'People first',
    desc: 'Technology serves people, not the other way around. Every product decision starts with the end user and works backwards to the code.',
    icon: `<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="9" cy="7" r="4" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
  },
  {
    num: '05',
    title: 'Ownership mentality',
    desc: 'We treat every project as if it were our own product. That means caring about outcomes, not just deliverables.',
    icon: `<rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M7 11V7a5 5 0 0110 0v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
  },
  {
    num: '06',
    title: 'Continuous improvement',
    desc: "We never stop learning. Every project teaches us something. We carry those lessons forward into everything we build next.",
    icon: `<polyline points="23 4 23 10 17 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
  },
]

onMounted(() => {
  const header = Array.from(sectionRef.value?.querySelectorAll('.vh-item') ?? [])
  const cards  = Array.from(sectionRef.value?.querySelectorAll('.val-card') ?? [])

  gsap.set([...header, ...cards], { y: 24, opacity: 0 })

  ScrollTrigger.create({
    trigger: sectionRef.value,
    start: 'top 80%',
    onEnter: () => {
      gsap.to(header, { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out' })
      gsap.to(cards,  { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.2 })
    },
  })
})
</script>

<template>
  <section ref="sectionRef" id="values" class="bg-[#05050a] border-t border-white/6 px-12 py-24 md:px-20 lg:px-32">

    <!-- Header -->
    <div class="mb-14 flex flex-col gap-3 max-w-xl">
      <span class="vh-item text-[10px] font-semibold uppercase tracking-widest text-amber-400">
        What we stand for
      </span>
      <h2 class="vh-item text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
        Our values.
      </h2>
      <p class="vh-item text-base text-gray-500 leading-relaxed">
        The principles that guide every decision we make — from architecture to communication.
      </p>
    </div>

    <!-- Values grid -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div
        v-for="v in values"
        :key="v.num"
        class="val-card group flex flex-col gap-5 rounded-2xl border border-white/6 bg-white/2 p-7 transition-all duration-300 hover:border-amber-500/20 hover:bg-amber-500/3"
      >
        <!-- Icon -->
        <div class="flex items-center justify-between">
          <div class="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/20 bg-amber-500/8 transition-colors duration-300 group-hover:bg-amber-500/14">
            <svg viewBox="0 0 24 24" class="w-5 h-5 text-amber-400" fill="none" v-html="v.icon" />
          </div>
          <span class="font-mono text-[10px] text-gray-700">{{ v.num }}</span>
        </div>

        <!-- Text -->
        <div class="flex flex-col gap-2">
          <h3 class="text-base font-bold text-white leading-snug">{{ v.title }}</h3>
          <p class="text-sm text-gray-500 leading-relaxed">{{ v.desc }}</p>
        </div>
      </div>
    </div>

  </section>
</template>
