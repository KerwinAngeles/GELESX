<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { gsap } from 'gsap'
import { useStartProject } from '@/composables/useStartProject'

const { open: openProject } = useStartProject()

const links = [
  { label: 'Services',     href: '#services',     num: '01' },
  { label: 'Projects',     href: '#projects',     num: '02' },
  { label: 'About',        href: '#about',        num: '03' },
  { label: 'FAQ',          href: '#faq',          num: '04' },
]

const menuOpen   = ref(false)
const overlayRef = ref<HTMLElement | null>(null)
const navRef     = ref<HTMLElement | null>(null)
const footerRef  = ref<HTMLElement | null>(null)
const panelRef   = ref<HTMLElement | null>(null)

onMounted(() => {
  gsap.fromTo(navRef.value,
    { y: -20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.2 },
  )
  gsap.set(overlayRef.value, { autoAlpha: 0 })
  gsap.set('.nav-link-item', { y: 64, opacity: 0 })
  gsap.set('.nav-num',       { opacity: 0, x: -10 })
  gsap.set(panelRef.value,   { opacity: 0, x: 20 })
  gsap.set(footerRef.value,  { opacity: 0, y: 16 })
})

function openMenu() {
  menuOpen.value = true
  const tl = gsap.timeline()

  tl.to(overlayRef.value,    { autoAlpha: 1, duration: 0.35, ease: 'power2.out' })
    .to('.nav-link-item',    { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', stagger: 0.07 }, '-=0.1')
    .to('.nav-num',          { opacity: 1, x: 0, duration: 0.4, ease: 'power3.out', stagger: 0.07 }, '<')
    .to(panelRef.value,      { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3')
    .to(footerRef.value,     { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }, '-=0.2')
}

function closeMenu() {
  const tl = gsap.timeline({
    onComplete: () => {
      menuOpen.value = false
      gsap.set('.nav-link-item', { y: 64, opacity: 0 })
      gsap.set('.nav-num',       { opacity: 0, x: -10 })
      gsap.set(panelRef.value,   { opacity: 0, x: 20 })
      gsap.set(footerRef.value,  { opacity: 0, y: 16 })
    },
  })

  tl.to([footerRef.value, panelRef.value], { opacity: 0, duration: 0.2, ease: 'power2.in' })
    .to('.nav-link-item', { y: 30, opacity: 0, duration: 0.3, ease: 'power2.in', stagger: 0.04 }, '-=0.1')
    .to(overlayRef.value, { autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, '-=0.1')
}

function navigate(href: string) {
  closeMenu()
  setTimeout(() => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }, 500)
}

const hoveredLink = ref<string | null>(null)
</script>

<template>
  <!-- Barra compacta centrada -->
  <header ref="navRef" class="fixed top-0 left-0 right-0 z-50 flex justify-center pt-5 opacity-0">
    <div class="nav-pill flex items-center gap-1 rounded-xl border border-white/12 bg-[#0a0a14]/90 backdrop-blur-md px-2 py-2">
      <a href="/" class="flex items-center justify-center h-9 w-9 rounded-lg hover:bg-white/5 transition-colors duration-200">
        <svg class="w-5 h-5 text-white" viewBox="0 0 32 32" fill="none">
          <path d="M16 2L16 30M2 16L30 16M5.5 5.5L26.5 26.5M26.5 5.5L5.5 26.5"
            stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      </a>
      <span class="h-5 w-px bg-white/10 mx-1" />
      <button
        class="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/25 bg-amber-500/10 hover:bg-amber-500/18 px-4 py-2 text-sm font-medium text-amber-300 transition-colors duration-200"
        @click="openProject"
      >
        Start a project →
      </button>
      <span class="h-5 w-px bg-white/10 mx-1" />
      <button
        class="flex items-center justify-center h-9 w-9 rounded-lg hover:bg-white/5 transition-colors duration-200 text-white"
        aria-label="Open menu"
        @click="openMenu"
      >
        <svg class="w-4 h-4" viewBox="0 0 16 16" fill="none">
          <line x1="2" y1="5" x2="14" y2="5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          <line x1="2" y1="11" x2="14" y2="11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </button>
    </div>
  </header>

  <!-- Overlay full-screen -->
  <div ref="overlayRef" class="menu-overlay fixed inset-0 z-[60] flex flex-col">

    <!-- Noise texture overlay -->
    <div class="absolute inset-0 pointer-events-none noise-bg opacity-[0.03]" aria-hidden="true" />

    <!-- Accent glow -->
    <div class="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full pointer-events-none"
      style="background: radial-gradient(ellipse, rgba(245,158,11,0.08) 0%, transparent 65%); filter: blur(80px);"
      aria-hidden="true" />
    <div class="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
      style="background: radial-gradient(ellipse, rgba(251,146,60,0.06) 0%, transparent 65%); filter: blur(80px);"
      aria-hidden="true" />

    <!-- Top bar -->
    <div class="flex justify-center pt-5 shrink-0">
      <div class="nav-pill flex items-center gap-1 rounded-xl border border-white/12 bg-[#0a0a14]/90 backdrop-blur-md px-2 py-2">
        <a href="/" class="flex items-center justify-center h-9 w-9 rounded-lg hover:bg-white/5 transition-colors duration-200">
          <svg class="w-5 h-5 text-white" viewBox="0 0 32 32" fill="none">
            <path d="M16 2L16 30M2 16L30 16M5.5 5.5L26.5 26.5M26.5 5.5L5.5 26.5"
              stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
        </a>
        <span class="h-5 w-px bg-white/10 mx-1" />
        <button
          class="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/25 bg-amber-500/10 hover:bg-amber-500/18 px-4 py-2 text-sm font-medium text-amber-300 transition-colors duration-200"
          @click="closeMenu(); openProject()"
        >
          Start a project →
        </button>
        <span class="h-5 w-px bg-white/10 mx-1" />
        <button
          class="flex items-center justify-center h-9 w-9 rounded-lg hover:bg-white/5 transition-colors duration-200 text-white"
          aria-label="Close menu"
          @click="closeMenu"
        >
          <svg class="w-4 h-4" viewBox="0 0 16 16" fill="none">
            <line x1="3" y1="3" x2="13" y2="13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="13" y1="3" x2="3" y2="13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
    </div>

    <!-- Main content: split layout -->
    <div class="flex flex-1 overflow-hidden px-8 md:px-14 lg:px-24 pt-12 pb-6 gap-16">

      <!-- Left: Nav links -->
      <nav class="flex flex-col justify-center gap-1 flex-1">
        <div
          v-for="link in links"
          :key="link.label"
          class="nav-link-item group relative"
          @mouseenter="hoveredLink = link.num"
          @mouseleave="hoveredLink = null"
        >
          <button class="relative flex items-baseline gap-5 py-2 text-left w-full" @click="navigate(link.href)">
            <!-- Number -->
            <span
              class="nav-num text-xs font-mono tabular-nums transition-colors duration-200 w-6 shrink-0"
              :style="hoveredLink === link.num ? 'color: #f59e0b' : 'color: #374151'"
            >
              {{ link.num }}
            </span>

            <!-- Label -->
            <span
              class="text-5xl font-bold leading-none transition-all duration-300 md:text-6xl lg:text-7xl"
              :style="hoveredLink === link.num
                ? 'color: white; transform: translateX(8px)'
                : 'color: rgba(255,255,255,0.65); transform: translateX(0px)'"
            >
              {{ link.label }}
            </span>

            <!-- Arrow -->
            <span
              class="text-lg transition-all duration-300 ml-auto self-center"
              :style="hoveredLink === link.num
                ? 'color: #f59e0b; opacity: 1; transform: translate(0px, -2px)'
                : 'color: #374151; opacity: 0; transform: translate(-6px, 2px)'"
            >
              ↗
            </span>
          </button>
        </div>
      </nav>

      <!-- Right: Info panel (hidden on mobile) -->
      <aside ref="panelRef" class="hidden lg:flex flex-col justify-between w-72 shrink-0 py-2">

        <!-- Top: tagline -->
        <div class="flex flex-col gap-6">
          <div class="h-px w-full bg-white/8" />
          <p class="text-sm text-gray-500 leading-relaxed">
            We build digital products at the intersection of
            <span class="text-white">Technology</span>,
            <span class="text-white">Cloud</span>,
            <span class="text-white">AI</span> &
            <span class="text-white">Data</span>.
          </p>

          <!-- Status badge -->
          <div class="inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/20 bg-emerald-500/8 px-3 py-1.5">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span class="text-xs font-medium text-emerald-400">Available for new projects</span>
          </div>
        </div>

        <!-- Bottom: socials -->
        <div class="flex flex-col gap-4">
          <div class="h-px w-full bg-white/8" />
          <div class="flex items-center gap-4">
            <a href="#" class="text-[10px] uppercase tracking-widest text-gray-600 hover:text-white transition-colors duration-200">GitHub</a>
            <a href="#" class="text-[10px] uppercase tracking-widest text-gray-600 hover:text-white transition-colors duration-200">LinkedIn</a>
            <a href="#" class="text-[10px] uppercase tracking-widest text-gray-600 hover:text-white transition-colors duration-200">Twitter / X</a>
          </div>
        </div>
      </aside>
    </div>

    <!-- Footer -->
    <div ref="footerRef" class="shrink-0 px-8 pb-7 md:px-14 lg:px-24">
      <div class="flex flex-col gap-3 border-t border-white/6 pt-5 md:flex-row md:items-center md:justify-between">
        <a href="mailto:info@gelesx.com"
          class="text-xs font-medium uppercase tracking-widest text-gray-600 hover:text-white transition-colors duration-200">
          info@gelesx.com
        </a>
        <div class="flex items-center gap-6">
          <RouterLink to="/privacy" class="text-xs uppercase tracking-widest text-gray-600 hover:text-white transition-colors duration-200">Privacy</RouterLink>
          <RouterLink to="/terms"   class="text-xs uppercase tracking-widest text-gray-600 hover:text-white transition-colors duration-200">Terms</RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.nav-pill {
  box-shadow: 0 0 0 1px rgba(255,255,255,0.04), 0 4px 24px rgba(0,0,0,0.5);
}

.menu-overlay {
  background-color: #05050a;
}

.noise-bg {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  background-size: 200px 200px;
}
</style>
