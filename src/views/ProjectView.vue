<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '@/data/projects'
import FooterSection from '@/components/FooterSection.vue'

gsap.registerPlugin(ScrollTrigger)

const route  = useRoute()
const router = useRouter()

const project = computed(() => projects.find((p) => p.id === route.params.id))
const prevProject = computed(() => {
  const i = projects.findIndex((p) => p.id === route.params.id)
  return i > 0 ? projects[i - 1] : null
})
const nextProject = computed(() => {
  const i = projects.findIndex((p) => p.id === route.params.id)
  return i < projects.length - 1 ? projects[i + 1] : null
})

const heroRef   = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const triggers: ScrollTrigger[] = []

onMounted(() => {
  if (!project.value) return

  // Hero entrance
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  tl.fromTo('.pv-num',     { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.2)
    .fromTo('.pv-title',   { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.35)
    .fromTo('.pv-meta',    { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.65)
    .fromTo('.pv-tagline', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, 0.8)

  // Content sections stagger
  const sections = contentRef.value?.querySelectorAll('.pv-section')
  if (sections) {
    gsap.fromTo(sections,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.12,
        scrollTrigger: { trigger: contentRef.value, start: 'top 80%' },
      },
    )
  }

  // Nav projects
  gsap.fromTo('.pv-nav',
    { y: 30, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: '.pv-nav', start: 'top 90%' },
    },
  )
})

onUnmounted(() => {
  triggers.forEach((t) => t.kill())
})
</script>

<template>
  <div v-if="project" class="min-h-screen bg-[#05050a] text-white">

    <!-- Back nav -->
    <div class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 md:px-14 lg:px-24">
      <button
        class="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-gray-500 hover:text-white transition-colors duration-200"
        @click="router.push('/')"
      >
        <span class="transition-transform duration-200 group-hover:-translate-x-1">←</span>
        All Projects
      </button>
      <span class="text-xs font-mono text-gray-700">GELESX</span>
    </div>

    <!-- Hero -->
    <section ref="heroRef" class="relative flex min-h-screen flex-col justify-end overflow-hidden px-8 pb-16 pt-32 md:px-14 lg:px-24">

      <!-- Grid bg -->
      <div class="absolute inset-0 pointer-events-none"
        style="background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px); background-size: 60px 60px;"
        aria-hidden="true" />

      <!-- Glow -->
      <div class="absolute top-1/4 right-0 w-[50vw] h-[60vh] pointer-events-none"
        :style="`background: radial-gradient(ellipse at right, ${project.accent}18 0%, transparent 65%); filter: blur(80px);`"
        aria-hidden="true" />

      <!-- Watermark number -->
      <span
        class="absolute right-8 top-20 select-none text-[22vw] font-black leading-none md:right-14 lg:right-24"
        :style="`color: ${project.accent}06;`"
        aria-hidden="true"
      >{{ project.num }}</span>

      <!-- Content -->
      <div class="relative z-10">
        <div class="pv-num mb-4 flex items-center gap-4 opacity-0">
          <span class="text-xs font-mono" :style="`color: ${project.accent}`">{{ project.num }}</span>
          <span class="h-px w-8" :style="`background: ${project.accent}50`" />
          <span
            v-for="tag in project.tags" :key="tag"
            class="rounded-full border px-3 py-1 text-xs font-medium"
            :style="`border-color: ${project.accent}30; color: ${project.accent}; background: ${project.accent}0d;`"
          >{{ tag }}</span>
          <span class="ml-auto text-xs text-gray-600">{{ project.year }}</span>
        </div>

        <h1 class="pv-title opacity-0 text-[13vw] font-black leading-none tracking-tight text-white md:text-[11vw] lg:text-[9vw]">
          {{ project.name }}
        </h1>

        <div class="pv-meta mt-6 h-px w-full opacity-0" :style="`background: ${project.accent}20`" />

        <p class="pv-tagline mt-6 max-w-xl text-lg text-gray-400 opacity-0 md:text-xl">
          {{ project.tagline }}
        </p>
      </div>
    </section>

    <!-- Visual — captura real si el proyecto la tiene -->
    <section v-if="project.image" class="px-8 py-12 md:px-14 lg:px-24">
      <div
        class="relative overflow-hidden rounded-2xl border"
        :style="`border-color: ${project.accent}20;`"
      >
        <img :src="project.image" :alt="project.name" class="w-full h-auto" />
        <div
          class="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border px-3 py-1.5 backdrop-blur-md"
          :style="`border-color: ${project.accent}25; background: ${project.accent}0d;`"
        >
          <span class="h-1.5 w-1.5 rounded-full animate-pulse" :style="`background: ${project.accent}`" />
          <span class="text-xs font-medium" :style="`color: ${project.accent}`">Live</span>
        </div>
      </div>
    </section>

    <!-- Visual mockup — dos paneles -->
    <section v-else class="px-8 py-12 md:px-14 lg:px-24">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">

        <!-- Panel 1: Dashboard / main view -->
        <div
          class="relative h-[50vh] overflow-hidden rounded-2xl border"
          :style="`background: linear-gradient(145deg, ${project.gradientFrom}, ${project.gradientTo}); border-color: ${project.accent}20;`"
        >
          <div class="absolute inset-0 pointer-events-none"
            :style="`background: radial-gradient(ellipse at 20% 30%, ${project.accent}14 0%, transparent 60%);`" />

          <!-- Browser mockup -->
          <div class="absolute inset-5 flex flex-col overflow-hidden rounded-xl border border-white/8 bg-black/40 backdrop-blur-sm">
            <div class="flex shrink-0 items-center gap-1.5 border-b border-white/8 px-3 py-2">
              <span class="h-2 w-2 rounded-full bg-red-500/50" />
              <span class="h-2 w-2 rounded-full bg-yellow-500/50" />
              <span class="h-2 w-2 rounded-full bg-green-500/50" />
              <div class="ml-2 flex-1 h-1.5 rounded-full bg-white/8" />
            </div>
            <div class="flex flex-1 overflow-hidden">
              <!-- Sidebar -->
              <div class="hidden w-32 shrink-0 flex-col gap-2 border-r border-white/5 p-3 sm:flex">
                <div class="h-1.5 w-16 rounded-full" :style="`background: ${project.accent}30`" />
                <div v-for="i in 5" :key="i"
                  class="flex items-center gap-1.5 rounded-md p-1.5"
                  :class="i === 2 ? 'bg-white/5' : ''"
                >
                  <div class="h-3 w-3 rounded shrink-0" :style="`background: ${project.accent}${i === 2 ? '40' : '12'}`" />
                  <div class="h-1.5 flex-1 rounded-full bg-white/8" />
                </div>
              </div>
              <!-- Content grid -->
              <div class="flex flex-1 flex-col gap-3 p-3">
                <div class="flex items-center justify-between">
                  <div class="h-3 w-20 rounded-full" :style="`background: ${project.accent}25`" />
                  <div class="h-5 w-14 rounded-full" :style="`background: ${project.accent}20`" />
                </div>
                <div class="grid grid-cols-2 gap-2">
                  <div v-for="i in 4" :key="i"
                    class="flex flex-col gap-1.5 rounded-lg border border-white/5 p-3"
                    :style="`background: ${project.accent}05`"
                  >
                    <div class="h-2 w-3/4 rounded-full bg-white/10" />
                    <div class="h-4 w-1/2 rounded-full" :style="`background: ${project.accent}${i === 1 ? '35' : '12'}`" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Label -->
          <div class="absolute bottom-4 left-4 flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full" :style="`background: ${project.accent}`" />
            <span class="text-xs font-mono text-gray-600">Dashboard view</span>
          </div>
        </div>

        <!-- Panel 2: Detail / mobile view -->
        <div
          class="relative h-[50vh] overflow-hidden rounded-2xl border"
          :style="`background: linear-gradient(145deg, ${project.gradientTo}, ${project.gradientFrom}); border-color: ${project.accent}15;`"
        >
          <div class="absolute inset-0 pointer-events-none"
            :style="`background: radial-gradient(ellipse at 80% 70%, ${project.accent}10 0%, transparent 60%);`" />

          <!-- Phone mockup centered -->
          <div class="absolute inset-0 flex items-center justify-center">
            <div class="relative w-36 sm:w-44">
              <!-- Phone frame -->
              <div class="relative overflow-hidden rounded-[2rem] border-2 border-white/12 bg-black/60 backdrop-blur-sm"
                style="aspect-ratio: 9/19;"
              >
                <!-- Notch -->
                <div class="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-3 rounded-full bg-black/80 z-10" />
                <!-- Screen content -->
                <div class="flex flex-col gap-3 p-4 pt-8">
                  <!-- Header -->
                  <div class="flex items-center justify-between">
                    <div class="h-2 w-12 rounded-full" :style="`background: ${project.accent}40`" />
                    <div class="h-4 w-4 rounded-full" :style="`background: ${project.accent}25`" />
                  </div>
                  <!-- Hero card -->
                  <div class="rounded-xl p-3 flex flex-col gap-2"
                    :style="`background: ${project.accent}12; border: 1px solid ${project.accent}20`"
                  >
                    <div class="h-2 w-3/4 rounded-full bg-white/15" />
                    <div class="h-5 w-1/2 rounded-full" :style="`background: ${project.accent}35`" />
                    <div class="h-1.5 w-full rounded-full bg-white/8" />
                    <div class="h-1.5 w-4/5 rounded-full bg-white/8" />
                  </div>
                  <!-- List items -->
                  <div v-for="i in 3" :key="i" class="flex items-center gap-2 rounded-lg p-2 bg-white/4">
                    <div class="h-6 w-6 rounded-lg shrink-0" :style="`background: ${project.accent}${i === 1 ? '30' : '12'}`" />
                    <div class="flex flex-col gap-1 flex-1">
                      <div class="h-1.5 w-3/4 rounded-full bg-white/12" />
                      <div class="h-1 w-1/2 rounded-full bg-white/6" />
                    </div>
                  </div>
                </div>
              </div>
              <!-- Phone shadow -->
              <div class="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full blur-xl"
                :style="`background: ${project.accent}25`" />
            </div>
          </div>

          <!-- Label -->
          <div class="absolute bottom-4 left-4 flex items-center gap-2">
            <span class="h-1.5 w-1.5 rounded-full" :style="`background: ${project.accent}`" />
            <span class="text-xs font-mono text-gray-600">Mobile view</span>
          </div>

          <!-- Live badge -->
          <div
            class="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border px-3 py-1.5 backdrop-blur-md"
            :style="`border-color: ${project.accent}25; background: ${project.accent}0d;`"
          >
            <span class="h-1.5 w-1.5 rounded-full animate-pulse" :style="`background: ${project.accent}`" />
            <span class="text-xs font-medium" :style="`color: ${project.accent}`">Live</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Details -->
    <section ref="contentRef" class="px-8 py-16 md:px-14 lg:px-24">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">

        <!-- Left: about + challenge + outcome -->
        <div class="flex flex-col gap-12">
          <div class="pv-section opacity-0">
            <p class="mb-4 text-xs font-mono uppercase tracking-widest text-gray-600">About the project</p>
            <p class="text-lg leading-relaxed text-gray-300 md:text-xl">{{ project.description }}</p>
          </div>

          <div class="pv-section h-px w-full bg-white/6 opacity-0" />

          <div class="pv-section grid grid-cols-1 gap-8 opacity-0 sm:grid-cols-2">
            <div>
              <p class="mb-3 text-xs font-mono uppercase tracking-widest text-gray-600">The Challenge</p>
              <p class="text-sm leading-relaxed text-gray-400">{{ project.challenge }}</p>
            </div>
            <div>
              <p class="mb-3 text-xs font-mono uppercase tracking-widest text-gray-600">The Outcome</p>
              <p class="text-sm leading-relaxed text-gray-400">{{ project.outcome }}</p>
            </div>
          </div>
        </div>

        <!-- Right: meta card -->
        <div class="pv-section opacity-0">
          <div
            class="sticky top-28 rounded-2xl border p-6 flex flex-col gap-6"
            :style="`border-color: ${project.accent}20; background: ${project.accent}06;`"
          >
            <a
              v-if="project.url"
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5"
              :style="`background: ${project.accent}; color: #05050a;`"
            >
              Visitar proyecto
              <span class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </a>
            <div v-if="project.url" class="h-px w-full bg-white/6" />
            <div>
              <p class="mb-2 text-xs font-mono uppercase tracking-widest text-gray-600">Role</p>
              <p class="text-sm font-medium text-white">{{ project.role }}</p>
            </div>
            <div class="h-px w-full bg-white/6" />
            <div>
              <p class="mb-2 text-xs font-mono uppercase tracking-widest text-gray-600">Duration</p>
              <p class="text-sm font-medium text-white">{{ project.duration }}</p>
            </div>
            <div class="h-px w-full bg-white/6" />
            <div>
              <p class="mb-3 text-xs font-mono uppercase tracking-widest text-gray-600">Tech Stack</p>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in project.stack" :key="tech"
                  class="rounded-md border px-2.5 py-1 text-xs font-medium"
                  :style="`border-color: ${project.accent}25; color: ${project.accent}; background: ${project.accent}0d;`"
                >{{ tech }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Prev / Next navigation -->
    <section class="pv-nav border-t border-white/6 px-8 py-12 opacity-0 md:px-14 lg:px-24">
      <div class="grid grid-cols-2 gap-4">

        <!-- Prev -->
        <button
          v-if="prevProject"
          class="group flex flex-col items-start gap-2 rounded-2xl border border-white/6 p-6 text-left hover:border-white/12 transition-colors duration-200"
          @click="router.push(`/projects/${prevProject.id}`)"
        >
          <span class="text-xs font-mono text-gray-600 group-hover:text-gray-400 transition-colors duration-200">← Previous</span>
          <span class="text-xl font-bold text-white">{{ prevProject.name }}</span>
          <span class="text-xs text-gray-600">{{ prevProject.tags.join(' · ') }}</span>
        </button>
        <div v-else />

        <!-- Next -->
        <button
          v-if="nextProject"
          class="group flex flex-col items-end gap-2 rounded-2xl border border-white/6 p-6 text-right hover:border-white/12 transition-colors duration-200"
          @click="router.push(`/projects/${nextProject.id}`)"
        >
          <span class="text-xs font-mono text-gray-600 group-hover:text-gray-400 transition-colors duration-200">Next →</span>
          <span class="text-xl font-bold text-white">{{ nextProject.name }}</span>
          <span class="text-xs text-gray-600">{{ nextProject.tags.join(' · ') }}</span>
        </button>
        <div v-else />
      </div>
    </section>

    <FooterSection />
  </div>

  <!-- 404 fallback -->
  <div v-else class="flex min-h-screen items-center justify-center">
    <div class="text-center">
      <p class="text-6xl font-black text-white mb-4">404</p>
      <button class="text-gray-500 hover:text-white transition-colors" @click="router.push('/')">← Back home</button>
    </div>
  </div>
</template>
