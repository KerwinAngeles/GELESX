<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { gsap } from 'gsap'

const dotRef  = ref<HTMLElement | null>(null)
const ringRef = ref<HTMLElement | null>(null)
const isTouch = ref(false)

const mouse  = { x: 0, y: 0 }   // exact cursor position
const ring   = { x: 0, y: 0 }   // lagged ring position
let hovering = false
let tickerId = 0

function onMouseMove(e: MouseEvent) {
  mouse.x = e.clientX
  mouse.y = e.clientY

  const el = e.target as HTMLElement
  const interactive = !!el.closest(
    'a, button, [role="button"], .cursor-pointer, input, select, textarea, label, .s-card',
  )

  if (interactive !== hovering) {
    hovering = interactive
    if (interactive) {
      gsap.to(ringRef.value, { scale: 2.2, borderColor: 'rgba(245,158,11,0.75)', duration: 0.35, ease: 'power2.out' })
      gsap.to(dotRef.value,  { scale: 0,   opacity: 0,   duration: 0.2 })
    } else {
      gsap.to(ringRef.value, { scale: 1,   borderColor: 'rgba(255,255,255,0.35)', duration: 0.35, ease: 'power2.out' })
      gsap.to(dotRef.value,  { scale: 1,   opacity: 1,   duration: 0.2 })
    }
  }
}

function onMouseEnter() {
  gsap.to([dotRef.value, ringRef.value], { opacity: 1, duration: 0.25 })
}

function onMouseLeave() {
  gsap.to([dotRef.value, ringRef.value], { opacity: 0, duration: 0.25 })
}

onMounted(() => {
  // Don't show on touch devices
  isTouch.value = window.matchMedia('(hover: none)').matches
  if (isTouch.value) return

  // Hide default cursor
  document.documentElement.style.cursor = 'none'

  // Init positions off-screen
  gsap.set([dotRef.value, ringRef.value], { x: -100, y: -100, opacity: 0 })

  window.addEventListener('mousemove',  onMouseMove)
  document.addEventListener('mouseenter', onMouseEnter)
  document.addEventListener('mouseleave', onMouseLeave)

  // GSAP ticker for smooth lerp
  tickerId = gsap.ticker.add(() => {
    ring.x += (mouse.x - ring.x) * 0.1
    ring.y += (mouse.y - ring.y) * 0.1

    gsap.set(dotRef.value,  { x: mouse.x, y: mouse.y, xPercent: -50, yPercent: -50 })
    gsap.set(ringRef.value, { x: ring.x,  y: ring.y,  xPercent: -50, yPercent: -50 })
  })
})

onUnmounted(() => {
  if (isTouch.value) return
  document.documentElement.style.cursor = ''
  window.removeEventListener('mousemove',  onMouseMove)
  document.removeEventListener('mouseenter', onMouseEnter)
  document.removeEventListener('mouseleave', onMouseLeave)
  gsap.ticker.remove(tickerId)
})
</script>

<template>
  <template v-if="!isTouch">
    <!-- Dot — exact position -->
    <div
      ref="dotRef"
      class="cursor-dot"
      aria-hidden="true"
    />
    <!-- Ring — lagged -->
    <div
      ref="ringRef"
      class="cursor-ring"
      aria-hidden="true"
    />
  </template>
</template>

<style scoped>
.cursor-dot {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #f59e0b;
  pointer-events: none;
  will-change: transform;
}

.cursor-ring {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9998;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 1.5px solid rgba(255, 255, 255, 0.35);
  pointer-events: none;
  will-change: transform;
}
</style>
