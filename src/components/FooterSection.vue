<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useStartProject } from '@/composables/useStartProject'

gsap.registerPlugin(ScrollTrigger)

const { open } = useStartProject()
const year = new Date().getFullYear()

const ctaRef    = ref<HTMLElement | null>(null)
const gridRef   = ref<HTMLElement | null>(null)
const triggers: ScrollTrigger[] = []

const work = [
  { label: 'Services',  href: '#services' },
  { label: 'Projects',  href: '#projects' },
  { label: 'Process',   href: '#process'  },
  { label: 'FAQ',       href: '#faq'      },
]

const socials = [
  {
    label: 'LinkedIn',
    href: '#',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>`,
  },
  {
    label: 'GitHub',
    href: '#',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
  },
  {
    label: 'Twitter / X',
    href: '#',
    icon: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  },
]

onMounted(() => {
  // CTA headline animation
  const ctaST = ScrollTrigger.create({
    trigger: ctaRef.value,
    start: 'top 82%',
    onEnter: () => {
      gsap.fromTo(
        ctaRef.value?.querySelectorAll('.cta-item') ?? [],
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out' },
      )
    },
  })
  triggers.push(ctaST)

  // Footer grid animation
  const gridST = ScrollTrigger.create({
    trigger: gridRef.value,
    start: 'top 88%',
    onEnter: () => {
      gsap.fromTo(
        gridRef.value?.querySelectorAll('.grid-col') ?? [],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' },
      )
    },
  })
  triggers.push(gridST)
})

onUnmounted(() => triggers.forEach(t => t.kill()))
</script>

<template>
  <footer class="bg-[#05050a]">

    <!-- ── Pre-footer CTA ── -->
    <div ref="ctaRef" class="relative overflow-hidden border-t border-white/6 px-12 py-24 md:px-20 lg:px-32">

      <!-- Background glow -->
      <div
        class="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] pointer-events-none"
        style="background: radial-gradient(ellipse at center top, rgba(245,158,11,0.09) 0%, transparent 65%); filter: blur(80px);"
        aria-hidden="true"
      />

      <div class="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">

        <!-- Left: headline -->
        <div class="flex flex-col gap-4">
          <span class="cta-item text-[10px] font-semibold uppercase tracking-widest text-amber-400 opacity-0">
            Let's talk
          </span>
          <h2 class="cta-item text-5xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl xl:text-7xl opacity-0">
            Ready to build<br />
            something<br />
            <em class="not-italic text-transparent bg-clip-text"
              style="background-image: linear-gradient(90deg, #f59e0b, #fbbf24);">
              great?
            </em>
          </h2>
          <p class="cta-item text-base text-gray-500 max-w-sm leading-relaxed opacity-0">
            Tell us about your project. We'll get back to you within 24 hours.
          </p>
        </div>

        <!-- Right: CTA + availability -->
        <div class="cta-item flex flex-col items-start gap-4 lg:items-end opacity-0">
          <button
            class="group inline-flex items-center gap-3 rounded-full bg-amber-500 px-8 py-4 text-sm font-semibold text-white hover:bg-amber-400 transition-colors duration-200 whitespace-nowrap"
            @click="open"
          >
            Start a project
            <span class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:translate-x-0.5">→</span>
          </button>

          <div class="flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span class="text-xs text-gray-600">Available for new projects</span>
          </div>
        </div>
      </div>
    </div>

    <!-- ── Footer grid ── -->
    <div ref="gridRef" class="border-t border-white/6 px-12 pt-16 pb-12 md:px-20 lg:px-32">
      <div class="grid grid-cols-2 gap-12 md:grid-cols-2 lg:grid-cols-[2.5fr_1fr_1fr_1fr]">

        <!-- Brand col -->
        <div class="grid-col col-span-2 flex flex-col gap-6 lg:col-span-1 opacity-0">
          <div class="flex items-center gap-2.5">
            <svg class="w-6 h-6 text-white" viewBox="0 0 32 32" fill="none">
              <path d="M16 2L16 30M2 16L30 16M5.5 5.5L26.5 26.5M26.5 5.5L5.5 26.5"
                stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
            <span class="text-sm font-bold tracking-tight text-white">GELES<span class="text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, #f59e0b, #fb923c);">X</span></span>
          </div>

          <p class="text-sm text-gray-500 leading-relaxed max-w-xs">
            A product studio at the intersection of Technology, Health & Artificial Intelligence.
          </p>

          <!-- Location + timezone -->
          <div class="flex flex-col gap-1.5">
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-semibold uppercase tracking-widest text-gray-700">Remote-first</span>
              <span class="text-gray-800">·</span>
              <span class="text-[10px] font-semibold uppercase tracking-widest text-gray-700">Worldwide</span>
            </div>
            <a href="mailto:info@gelesx.com"
              class="text-xs text-gray-600 hover:text-white transition-colors duration-200">
              info@gelesx.com
            </a>
          </div>
        </div>

        <!-- Work col -->
        <div class="grid-col flex flex-col gap-5 opacity-0">
          <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Work</p>
          <ul class="flex flex-col gap-3">
            <li v-for="link in work" :key="link.label">
              <a :href="link.href"
                class="text-sm text-gray-500 hover:text-white transition-colors duration-200">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Legal col -->
        <div class="grid-col flex flex-col gap-5 opacity-0">
          <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Legal</p>
          <ul class="flex flex-col gap-3">
            <li><RouterLink to="/privacy" class="text-sm text-gray-500 hover:text-white transition-colors duration-200">Privacy Policy</RouterLink></li>
            <li><RouterLink to="/terms"   class="text-sm text-gray-500 hover:text-white transition-colors duration-200">Terms of Service</RouterLink></li>
            <li><RouterLink to="/cookies" class="text-sm text-gray-500 hover:text-white transition-colors duration-200">Cookie Policy</RouterLink></li>
          </ul>
        </div>

        <!-- Social col -->
        <div class="grid-col flex flex-col gap-5 opacity-0">
          <p class="text-[10px] font-semibold uppercase tracking-widest text-gray-600">Follow us</p>
          <ul class="flex flex-col gap-3">
            <li v-for="s in socials" :key="s.label">
              <a :href="s.href"
                class="group inline-flex items-center gap-2.5 text-sm text-gray-500 hover:text-white transition-colors duration-200">
                <span class="text-gray-700 group-hover:text-white transition-colors duration-200" v-html="s.icon" />
                {{ s.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- ── Bottom bar ── -->
    <div class="border-t border-white/6 px-12 py-5 md:px-20 lg:px-32">
      <div class="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <p class="text-[11px] text-gray-700">
          © {{ year }} GELES<span class="text-transparent bg-clip-text" style="background-image: linear-gradient(135deg, #f59e0b, #fb923c);">X</span>. All rights reserved.
        </p>
        <div class="flex items-center gap-4">
          <span class="text-[11px] text-gray-800">Tech · Health · AI</span>
          <span class="h-3 w-px bg-white/8" />
          <span class="text-[11px] text-gray-800">Built for the future</span>
        </div>
      </div>
    </div>

  </footer>
</template>
