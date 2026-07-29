<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const pinnedRef   = ref<HTMLElement | null>(null)
const trackRef    = ref<HTMLElement | null>(null)
const progressRef = ref<HTMLElement | null>(null)
const headerRef   = ref<HTMLElement | null>(null)

const steps = [
  {
    num: '01',
    label: 'Discovery',
    title: 'We learn\nyour world.',
    desc: 'Deep dive into your problem space, market, and users. No templates — every engagement starts from scratch with full context.',
    tags: ['User Research', 'Market Analysis', 'Technical Audit', 'Goal Setting'],
  },
  {
    num: '02',
    label: 'Design',
    title: 'We shape\nthe solution.',
    desc: 'From wireframes to pixel-perfect interfaces. We design systems that are intuitive, on-brand, and built to scale from day one.',
    tags: ['UX Architecture', 'UI Design', 'Prototyping', 'Design System'],
  },
  {
    num: '03',
    label: 'Engineering',
    title: 'We build\nit right.',
    desc: 'Clean code, modern stack, rigorous testing. Speed and quality are not opposites — we prove it on every project we ship.',
    tags: ['Full-Stack Dev', 'API Design', 'Testing', 'CI/CD'],
  },
  {
    num: '04',
    label: 'Launch',
    title: 'We get you\nto market.',
    desc: 'Deployment, monitoring, and iteration. We stay post-launch to ensure your product performs and grows in the real world.',
    tags: ['Deployment', 'Monitoring', 'Analytics', 'Optimization'],
  },
]

const glowColors = [
  'rgba(245,158,11,0.10)',
  'rgba(251,146,60,0.08)',
  'rgba(251,191,36,0.07)',
  'rgba(245,158,11,0.09)',
]

function glowStyle(i: number) {
  return {
    background: `radial-gradient(ellipse at 65% 50%, ${glowColors[i]} 0%, transparent 65%)`,
  }
}

const triggers: ScrollTrigger[] = []

onMounted(() => {
  // ── Header entrance ──
  const headerST = ScrollTrigger.create({
    trigger: headerRef.value,
    start: 'top 82%',
    onEnter: () => {
      gsap.fromTo(
        headerRef.value?.querySelectorAll('.header-item') ?? [],
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.12, ease: 'power3.out' },
      )
    },
  })
  triggers.push(headerST)

  const track = trackRef.value!

  // ── Main horizontal scroll tween ──
  const tween = gsap.to(track, {
    x: () => -(track.scrollWidth - window.innerWidth),
    ease: 'none',
    scrollTrigger: {
      trigger: pinnedRef.value,
      pin: true,
      start: 'top top',
      end: () => `+=${track.scrollWidth - window.innerWidth}`,
      scrub: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        gsap.set(progressRef.value, { scaleX: self.progress })
      },
    },
  })
  if (tween.scrollTrigger) triggers.push(tween.scrollTrigger as ScrollTrigger)

  // ── Per-step content animations ──
  document.querySelectorAll<HTMLElement>('.process-step').forEach((stepEl) => {
    const st = ScrollTrigger.create({
      trigger: stepEl,
      containerAnimation: tween,
      start: 'left 78%',
      onEnter: () => {
        gsap.fromTo(
          stepEl.querySelectorAll('.step-item'),
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.1, ease: 'power3.out' },
        )
        gsap.fromTo(
          stepEl.querySelector('.step-ghost'),
          { x: 60, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: 'power3.out' },
        )
      },
    })
    triggers.push(st)
  })
})

onUnmounted(() => {
  triggers.forEach(t => t.kill())
})
</script>

<template>
  <section id="process" class="bg-[#05050a]">

    <!-- ── Section header ── -->
    <div
      ref="headerRef"
      class="border-t border-white/6 px-12 pt-24 pb-20 md:px-20 lg:px-32"
    >
      <div class="flex flex-col items-start gap-5 max-w-xl">
        <span class="header-item text-[10px] font-semibold uppercase tracking-widest text-amber-400 opacity-0">
          How we work
        </span>
        <h2 class="header-item text-5xl font-bold leading-[1.08] tracking-tight text-white md:text-6xl opacity-0">
          From idea<br />to launch.
        </h2>
        <p class="header-item text-base text-gray-500 leading-relaxed max-w-sm opacity-0">
          Four focused phases — full transparency at every step, from the first conversation to post-launch growth.
        </p>
        <div class="header-item flex items-center gap-2 mt-1 opacity-0">
          <span class="text-xs text-gray-700 font-medium">Scroll to explore</span>
          <span class="text-xs text-gray-700 scroll-arrow">→</span>
        </div>
      </div>
    </div>

    <!-- ── Pinned horizontal scroll (desktop) ── -->
    <div ref="pinnedRef" class="hidden lg:block h-screen overflow-hidden relative">

      <!-- Progress line -->
      <div class="absolute top-0 left-0 right-0 h-px bg-white/6 z-20">
        <div
          ref="progressRef"
          class="h-full origin-left"
          style="transform: scaleX(0); background: linear-gradient(90deg, #d97706 0%, #fbbf24 100%);"
        />
      </div>

      <!-- Step counter (fixed top-right) -->
      <div class="absolute top-6 right-12 lg:right-32 z-20 font-mono text-[10px] tabular-nums text-gray-700">
        {{ steps[0].num }} — {{ steps[steps.length - 1].num }}
      </div>

      <!-- Horizontal track -->
      <div ref="trackRef" class="flex h-full will-change-transform">
        <div
          v-for="(step, i) in steps"
          :key="step.num"
          class="process-step w-screen h-full shrink-0 flex items-center px-12 md:px-20 lg:px-32 relative overflow-hidden"
        >
          <!-- Per-step ambient glow -->
          <div
            class="absolute inset-0 pointer-events-none"
            :style="glowStyle(i)"
            aria-hidden="true"
          />

          <!-- Ghost number (decorative) -->
          <div
            class="step-ghost absolute right-8 bottom-0 select-none pointer-events-none opacity-0"
            aria-hidden="true"
          >
            {{ step.num }}
          </div>

          <!-- Content -->
          <div class="relative z-10 flex flex-col gap-8 max-w-lg">

            <!-- Step counter + label -->
            <div class="step-item flex items-center gap-3 opacity-0">
              <span class="font-mono text-[10px] tabular-nums text-gray-700">{{ step.num }} / 04</span>
              <div class="h-px w-6 bg-white/12" />
              <span class="text-[10px] font-semibold uppercase tracking-widest text-amber-400">
                {{ step.label }}
              </span>
            </div>

            <!-- Title -->
            <h3
              class="step-item text-5xl font-bold leading-[1.08] tracking-tight text-white xl:text-6xl whitespace-pre-line opacity-0"
            >{{ step.title }}</h3>

            <!-- Description -->
            <p class="step-item text-base text-gray-500 leading-relaxed opacity-0">
              {{ step.desc }}
            </p>

            <!-- Tags -->
            <div class="step-item flex flex-wrap gap-2 opacity-0">
              <span
                v-for="tag in step.tags"
                :key="tag"
                class="inline-flex items-center rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs font-medium text-gray-400"
              >{{ tag }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Vertical fallback (mobile / tablet) ── -->
    <div class="lg:hidden px-8 pb-24 md:px-14 flex flex-col gap-0">
      <div
        v-for="(step, i) in steps"
        :key="step.num"
        class="flex flex-col gap-5 border-t border-white/6 pt-10 pb-10"
      >
        <div class="flex items-center gap-3">
          <span class="font-mono text-[10px] text-gray-700">{{ step.num }} / 04</span>
          <div class="h-px w-6 bg-white/10" />
          <span class="text-[10px] font-semibold uppercase tracking-widest text-amber-400">{{ step.label }}</span>
        </div>
        <h3 class="text-3xl font-bold tracking-tight text-white leading-snug">
          {{ step.title.replace('\n', ' ') }}
        </h3>
        <p class="text-sm text-gray-500 leading-relaxed">{{ step.desc }}</p>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="tag in step.tags"
            :key="tag"
            class="inline-flex items-center rounded-full border border-white/8 bg-white/4 px-3 py-1 text-xs text-gray-400"
          >{{ tag }}</span>
        </div>
      </div>
    </div>

  </section>
</template>

<style scoped>
/* Ghost numbers behind each step */
.step-ghost {
  font-size: clamp(11rem, 19vw, 23rem);
  font-weight: 900;
  line-height: 0.85;
  color: transparent;
  -webkit-text-stroke: 1px rgba(255, 255, 255, 0.045);
}

/* Subtle scroll hint arrow bounce */
.scroll-arrow {
  display: inline-block;
  animation: nudge 2s ease-in-out infinite;
}

@keyframes nudge {
  0%, 100% { transform: translateX(0); }
  50%       { transform: translateX(5px); }
}
</style>
