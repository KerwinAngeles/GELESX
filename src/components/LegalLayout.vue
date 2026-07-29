<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'
import FooterSection from '@/components/FooterSection.vue'

defineProps<{
  title: string
  subtitle: string
  updated: string
  sections: { id: string; heading: string }[]
}>()

const router  = useRouter()
const heroRef = ref<HTMLElement | null>(null)
const bodyRef = ref<HTMLElement | null>(null)
const activeSection = ref('')

onMounted(() => {
  gsap.fromTo(
    heroRef.value?.querySelectorAll('.hero-item') ?? [],
    { y: 24, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out', delay: 0.2 },
  )
  gsap.fromTo(bodyRef.value,
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.55 },
  )

  // Active section tracking
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(e => { if (e.isIntersecting) activeSection.value = e.target.id })
    },
    { rootMargin: '-30% 0px -60% 0px' },
  )
  document.querySelectorAll('.legal-section').forEach(el => observer.observe(el))
})

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="min-h-screen bg-[#05050a]">

    <!-- Hero -->
    <div ref="heroRef" class="border-b border-white/6 px-12 pt-36 pb-16 md:px-20 lg:px-32">
      <div class="flex flex-col gap-5 max-w-2xl">
        <button
          class="hero-item inline-flex items-center gap-2 self-start text-xs text-gray-600 hover:text-white transition-colors duration-200"
          @click="router.push('/')"
        >
          ← Back to home
        </button>
        <span class="hero-item text-[10px] font-semibold uppercase tracking-widest text-amber-400">
          Legal
        </span>
        <h1 class="hero-item text-5xl font-bold leading-tight tracking-tight text-white md:text-6xl">
          {{ title }}
        </h1>
        <p class="hero-item text-base text-gray-500 leading-relaxed">
          {{ subtitle }}
        </p>
        <p class="hero-item text-[11px] text-gray-700 font-mono">
          Last updated: {{ updated }}
        </p>
      </div>
    </div>

    <!-- Body -->
    <div ref="bodyRef" class="px-12 py-16 md:px-20 lg:px-32">
      <div class="flex flex-col gap-0 lg:flex-row lg:gap-20">

        <!-- Sidebar TOC -->
        <aside class="hidden lg:flex flex-col gap-2 w-56 shrink-0 self-start sticky top-28">
          <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-700 mb-3">
            Contents
          </p>
          <button
            v-for="s in sections"
            :key="s.id"
            class="text-left text-sm transition-colors duration-200 py-1"
            :class="activeSection === s.id ? 'text-white font-medium' : 'text-gray-600 hover:text-gray-400'"
            @click="scrollTo(s.id)"
          >
            {{ s.heading }}
          </button>
        </aside>

        <!-- Content -->
        <article class="flex-1 min-w-0 max-w-3xl">
          <slot />
        </article>

      </div>
    </div>

    <FooterSection />
  </div>
</template>
