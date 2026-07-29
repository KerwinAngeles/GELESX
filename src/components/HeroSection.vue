<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const sectionRef  = ref<HTMLElement | null>(null)
const badgeRef    = ref<HTMLElement | null>(null)
const headlineRef = ref<HTMLElement | null>(null)
const subRef      = ref<HTMLElement | null>(null)
const ctaRef      = ref<HTMLElement | null>(null)
const marqueeRef  = ref<HTMLElement | null>(null)
const glowRef     = ref<HTMLElement | null>(null)

const partners = [
  'Vue.js', 'TypeScript', 'Node.js', 'Python', 'TensorFlow',
  'React', 'Docker', 'AWS', 'OpenAI', 'Tailwind',
  'Vue.js', 'TypeScript', 'Node.js', 'Python', 'TensorFlow',
  'React', 'Docker', 'AWS', 'OpenAI', 'Tailwind',
]

const triggers: ScrollTrigger[] = []

onMounted(() => {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  tl.fromTo(badgeRef.value,    { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.4)
    .fromTo(headlineRef.value, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, 0.65)
    .fromTo(subRef.value,      { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.95)
    .fromTo(ctaRef.value,      { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 1.1)
    .fromTo(marqueeRef.value,  { opacity: 0 },         { opacity: 1, duration: 0.8 },       1.4)

  // Scroll-out: content sube y se desvanece
  const contentEls = [badgeRef.value, headlineRef.value, subRef.value, ctaRef.value]

  contentEls.forEach((el, i) => {
    if (!el) return
    const t = ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        const p = self.progress
        gsap.set(el, {
          y: -40 * p * (1 + i * 0.3),
          opacity: 1 - p * 1.6,
        })
      },
    })
    triggers.push(t)
  })

  // Parallax glow
  const glowT = ScrollTrigger.create({
    trigger: sectionRef.value,
    start: 'top top',
    end: 'bottom top',
    scrub: 1.5,
    onUpdate: (self) => {
      gsap.set(glowRef.value, {
        y: self.progress * 80,
        opacity: 1 - self.progress * 0.6,
      })
    },
  })
  triggers.push(glowT)

  // Marquee fade out
  const marqueeT = ScrollTrigger.create({
    trigger: sectionRef.value,
    start: 'top top',
    end: '40% top',
    scrub: 1,
    onUpdate: (self) => {
      gsap.set(marqueeRef.value, { opacity: 1 - self.progress * 2 })
    },
  })
  triggers.push(marqueeT)
})

onUnmounted(() => {
  triggers.forEach((t) => t.kill())
})
</script>

<template>
  <section
    ref="sectionRef"
    class="relative flex min-h-screen items-center overflow-hidden px-12 pt-28 pb-24 md:px-20 lg:px-32"
  >
    <!-- Aurora blobs -->
    <div
      ref="glowRef"
      class="absolute -top-20 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full pointer-events-none"
      style="background: radial-gradient(ellipse at center, rgba(245,158,11,0.12) 0%, rgba(245,158,11,0.03) 50%, transparent 70%); filter: blur(80px);"
      aria-hidden="true"
    />
    <div
      class="absolute bottom-0 -left-20 w-[500px] h-[400px] rounded-full pointer-events-none"
      style="background: radial-gradient(ellipse at center, rgba(251,191,36,0.07) 0%, transparent 70%); filter: blur(80px);"
      aria-hidden="true"
    />
    <div
      class="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
      style="background: radial-gradient(ellipse at center, rgba(251,146,60,0.07) 0%, transparent 70%); filter: blur(80px);"
      aria-hidden="true"
    />

    <!-- Content centered -->
    <div class="relative z-10 flex w-full items-center justify-center">

      <!-- Center: content -->
      <div class="flex flex-col items-center text-center gap-6 max-w-3xl">

        <!-- Badge -->
        <div ref="badgeRef" class="opacity-0">
          <span class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-gray-300 backdrop-blur-sm">
            <span class="h-1.5 w-1.5 rounded-full bg-amber-400" />
            Technology · Cloud · AI · Data
          </span>
        </div>

        <!-- Headline -->
        <h1
          ref="headlineRef"
          class="opacity-0 text-5xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl xl:text-7xl"
        >
          We build products<br />
          that <em
            class="not-italic text-transparent bg-clip-text"
            style="background-image: linear-gradient(90deg, #f59e0b, #fbbf24);"
          >shape the future.</em>
        </h1>

        <!-- Subtitle -->
        <p ref="subRef" class="opacity-0 max-w-lg text-base text-gray-400 md:text-lg leading-relaxed">
          GELES<span class="text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, #f59e0b, #fb923c);">X</span> is a product studio specializing in Technology, Cloud, AI & Data — building software that solves real problems at scale.
        </p>

        <!-- CTA -->
        <div ref="ctaRef" class="opacity-0 flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#projects"
            class="group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110"
            style="background-image: linear-gradient(90deg, #f59e0b, #fb923c);"
          >
            See our work
            <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </a>

        </div>
      </div>
    </div>

    <!-- Marquee -->
    <div ref="marqueeRef" class="opacity-0 absolute bottom-10 left-0 right-0 flex flex-col gap-5">
      <!-- Label -->
      <p class="text-center text-[11px] font-medium tracking-widest text-gray-700 uppercase">
        trusted by 50+ clients worldwide
      </p>

      <!-- Scrolling strip with fade edges -->
      <div class="marquee-wrapper overflow-hidden max-w-2xl mx-auto">
        <div class="flex items-center gap-16 marquee-track whitespace-nowrap">
          <span
            v-for="(name, i) in partners"
            :key="i"
            class="text-sm font-semibold text-white/30 shrink-0 tracking-wide"
          >
            {{ name }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>

.marquee-wrapper {
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent 0%,
    rgba(0,0,0,1) 18%,
    rgba(0,0,0,1) 82%,
    transparent 100%
  );
  mask-image: linear-gradient(
    90deg,
    transparent 0%,
    rgba(0,0,0,1) 18%,
    rgba(0,0,0,1) 82%,
    transparent 100%
  );
}

.marquee-track {
  animation: marquee 28s linear infinite;
  width: max-content;
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
</style>
