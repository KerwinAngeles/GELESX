<script setup lang="ts">
import { ref }        from 'vue'
import { RouterView } from 'vue-router'
import DefaultLayout  from '@/layouts/DefaultLayout.vue'
import { gsap }       from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const curtain = ref<HTMLElement | null>(null)

function onLeave(el: Element, done: () => void) {
  gsap.to(el, {
    opacity: 0,
    duration: 0.3,
    ease: 'power2.in',
    onComplete: done,
  })
}

function onEnter(el: Element, done: () => void) {
  gsap.fromTo(el,
    { opacity: 0 },
    { opacity: 1, duration: 0.45, ease: 'power3.out', delay: 0.08, onComplete: done },
  )
}

function onBeforeLeave() {
  if (!curtain.value) return
  gsap.fromTo(curtain.value,
    { scaleY: 0, transformOrigin: 'top' },
    { scaleY: 1, duration: 0.35, ease: 'power2.inOut' },
  )
}

function onAfterEnter() {
  if (!curtain.value) return
  gsap.to(curtain.value, {
    scaleY: 0,
    transformOrigin: 'bottom',
    duration: 0.4,
    ease: 'power2.inOut',
    delay: 0.05,
    onComplete: () => {
      // Recalcular posiciones de ScrollTrigger después de la navegación
      ScrollTrigger.refresh()
    },
  })
}
</script>

<template>
  <!-- Curtain de transición entre páginas -->
  <div
    ref="curtain"
    class="fixed inset-0 z-[200] bg-[#05050a] pointer-events-none"
    style="transform: scaleY(0); transform-origin: top;"
    aria-hidden="true"
  />

  <DefaultLayout>
    <RouterView v-slot="{ Component }">
      <Transition
        :css="false"
        @before-leave="onBeforeLeave"
        @leave="onLeave"
        @enter="onEnter"
        @after-enter="onAfterEnter"
      >
        <component :is="Component" />
      </Transition>
    </RouterView>
  </DefaultLayout>
</template>
