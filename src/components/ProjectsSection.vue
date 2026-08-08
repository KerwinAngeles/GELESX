<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from '@/data/projects'
import type { Project } from '@/data/projects'

gsap.registerPlugin(ScrollTrigger)

const router = useRouter()

const sectionRef    = ref<HTMLElement | null>(null)
const previewRef    = ref<HTMLElement | null>(null)
const activeProject = ref<Project | null>(null)
const hoveredNum    = ref<string | null>(null)

// Rastrear última posición del mouse para snapshot antes de mostrar el preview
let lastMouseX = -999
let lastMouseY = -999
let xTo: ((v: number) => void) | null = null
let yTo: ((v: number) => void) | null = null

// Guardar solo los triggers de este componente
const ownTriggers: ScrollTrigger[] = []

function onMouseMove(e: MouseEvent) {
  lastMouseX = e.clientX + 24
  lastMouseY = e.clientY - 120
  xTo?.(lastMouseX)
  yTo?.(lastMouseY)
}

function onRowEnter(project: Project) {
  hoveredNum.value    = project.num
  activeProject.value = project

  // Snap a la posición actual del cursor ANTES de hacer visible — evita el flash en (0,0)
  gsap.set(previewRef.value, { x: lastMouseX, y: lastMouseY })
  gsap.killTweensOf(previewRef.value, 'opacity,scale')
  gsap.to(previewRef.value, { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' })
}

function onRowLeave(project: Project) {
  hoveredNum.value  = null
  const leaving     = project

  gsap.killTweensOf(previewRef.value, 'opacity,scale')
  gsap.to(previewRef.value, {
    opacity: 0,
    scale: 0.92,
    duration: 0.25,
    ease: 'power2.in',
    onComplete: () => {
      if (activeProject.value?.num === leaving.num) activeProject.value = null
    },
  })
}

onMounted(() => {
  // Inicializar quickTo — GSAP controla x/y desde aquí
  gsap.set(previewRef.value, { opacity: 0, scale: 0.92, x: -999, y: -999 })
  xTo = gsap.quickTo(previewRef.value, 'x', { duration: 0.45, ease: 'power3.out' })
  yTo = gsap.quickTo(previewRef.value, 'y', { duration: 0.45, ease: 'power3.out' })

  window.addEventListener('mousemove', onMouseMove)

  // Resetear estado visible de filas antes de animar (importante al volver de una ruta)
  const heading = sectionRef.value?.querySelector('.projects-heading') as HTMLElement | null
  const rows    = sectionRef.value?.querySelectorAll<HTMLElement>('.project-row')

  if (heading) gsap.set(heading, { opacity: 0 })
  if (rows)    gsap.set(rows,    { y: 30, opacity: 0 })

  // Pequeño delay para que el DOM y ScrollTrigger estén estables tras la navegación
  setTimeout(() => {
    ScrollTrigger.refresh()

    const t1 = ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(heading, { opacity: 1, duration: 0.9, ease: 'power3.out' })
      },
    })

    const t2 = ScrollTrigger.create({
      trigger: sectionRef.value,
      start: 'top 72%',
      once: true,
      onEnter: () => {
        if (rows) gsap.to(rows, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.08 })
      },
    })

    ownTriggers.push(t1, t2)
  }, 150)
})

onUnmounted(() => {
  window.removeEventListener('mousemove', onMouseMove)
  // Solo matar los triggers de este componente
  ownTriggers.forEach((t) => t.kill())
  ownTriggers.length = 0
  xTo = null
  yTo = null
})
</script>

<template>
  <section ref="sectionRef" id="projects" class="relative px-8 py-28 md:px-14 lg:px-24">

    <!-- Preview flotante -->
    <div
      ref="previewRef"
      class="project-preview-cursor"
    >
      <Transition name="preview-swap" mode="out-in">
        <div
          v-if="activeProject"
          :key="activeProject.num"
          class="h-full w-full flex flex-col items-center justify-center gap-4 relative overflow-hidden"
          :style="`background: linear-gradient(135deg, ${activeProject.gradientFrom}, ${activeProject.gradientTo});`"
        >
          <div
            class="absolute inset-0 rounded-2xl border"
            :style="`border-color: ${activeProject.accent}30;`"
          />
          <div
            class="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-24 rounded-full"
            :style="`background: radial-gradient(ellipse, ${activeProject.accent}30 0%, transparent 70%); filter: blur(20px);`"
          />

          <!-- Captura real, si el proyecto la tiene -->
          <img
            v-if="activeProject.image"
            :src="activeProject.image"
            :alt="activeProject.name"
            class="relative w-72 rounded-xl border border-white/10 object-cover object-top shadow-xl"
            style="aspect-ratio: 16/10;"
          />

          <!-- Browser mockup genérico -->
          <div v-else class="relative w-72 rounded-xl overflow-hidden border border-white/10 bg-black/40">
            <div class="flex items-center gap-1.5 px-3 py-2 border-b border-white/10">
              <span class="h-2 w-2 rounded-full bg-red-500/60" />
              <span class="h-2 w-2 rounded-full bg-yellow-500/60" />
              <span class="h-2 w-2 rounded-full bg-green-500/60" />
              <div class="ml-2 flex-1 h-2 rounded-full bg-white/10" />
            </div>
            <div class="p-4 flex flex-col gap-2">
              <div class="h-3 w-2/3 rounded-full" :style="`background: ${activeProject.accent}40;`" />
              <div class="h-2 w-full rounded-full bg-white/10" />
              <div class="h-2 w-4/5 rounded-full bg-white/10" />
              <div class="mt-2 flex gap-2">
                <div class="h-6 w-20 rounded-full" :style="`background: ${activeProject.accent}50;`" />
                <div class="h-6 w-16 rounded-full bg-white/10" />
              </div>
            </div>
          </div>

          <p class="text-xs font-semibold tracking-widest uppercase" :style="`color: ${activeProject.accent};`">
            {{ activeProject.name }}
          </p>
        </div>
      </Transition>
    </div>

    <!-- Header -->
    <div class="projects-heading mb-16 flex items-end justify-between opacity-0">
      <h2 class="text-5xl font-bold leading-none text-white md:text-7xl">
        What we've <em class="not-italic italic" style="color: #f59e0b;">built.</em>
      </h2>
      <p class="hidden text-xs font-semibold uppercase tracking-widest text-gray-600 md:block">
        {{ projects.length }} projects
      </p>
    </div>

    <!-- Project list -->
    <ul class="divide-y divide-white/[0.06]">
      <li
        v-for="project in projects"
        :key="project.num"
        class="project-row group opacity-0"
        @mouseenter="onRowEnter(project)"
        @mouseleave="onRowLeave(project)"
      >
        <div class="flex items-center justify-between py-6 cursor-pointer" @click="router.push(`/projects/${project.id}`)">

          <!-- Left: num + name -->
          <div class="flex items-center gap-6 md:gap-10">
            <span class="w-8 text-xs font-mono text-gray-600 transition-colors duration-200"
              :style="hoveredNum === project.num ? 'color: #6b7280' : ''">
              {{ project.num }}
            </span>
            <span
              class="text-2xl font-bold transition-colors duration-300 md:text-4xl"
              :style="hoveredNum === project.num ? `color: ${project.accent}` : 'color: white'"
            >
              {{ project.name }}
            </span>
          </div>

          <!-- Right: tags + year + arrow -->
          <div class="flex items-center gap-4 md:gap-10">
            <div class="hidden items-center gap-3 md:flex">
              <span
                v-for="tag in project.tags"
                :key="tag"
                class="text-xs font-medium uppercase tracking-widest transition-colors duration-200"
                :style="hoveredNum === project.num ? 'color: #9ca3af' : 'color: #4b5563'"
              >
                {{ tag }}
              </span>
            </div>
            <span
              class="text-xs transition-colors duration-200"
              :style="hoveredNum === project.num ? 'color: #9ca3af' : 'color: #4b5563'"
            >
              {{ project.year }}
            </span>
            <span
              class="transition-all duration-300"
              :style="hoveredNum === project.num
                ? `color: ${project.accent}; opacity: 1; transform: translate(2px, -2px)`
                : 'color: #4b5563; opacity: 0; transform: translate(0, 0)'"
            >
              ↗
            </span>
          </div>
        </div>

        <!-- Accent line on hover -->
        <div
          class="h-px transition-all duration-500 ease-out"
          :style="hoveredNum === project.num
            ? `width: 100%; background: ${project.accent}40`
            : 'width: 0%; background: transparent'"
        />
      </li>
    </ul>
  </section>
</template>

<style scoped>
/* El cursor follower — GSAP controla x, y, scale, opacity vía transform */
.project-preview-cursor {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  width: 24rem;
  height: 14rem;
  border-radius: 1rem;
  overflow: hidden;
  pointer-events: none;
  will-change: transform, opacity;
}

.preview-swap-enter-active,
.preview-swap-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.preview-swap-enter-from,
.preview-swap-leave-to {
  opacity: 0;
  transform: translateY(6px) scale(0.97);
}
</style>
