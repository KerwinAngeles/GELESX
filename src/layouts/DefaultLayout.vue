<script setup lang="ts">
import NavBar               from '@/components/NavBar.vue'
import StartProjectModal    from '@/components/StartProjectModal.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

useSmoothScroll()
</script>

<template>
  <div class="min-h-screen bg-[#05050a] text-white antialiased">
    <NavBar />
    <slot />
    <StartProjectModal />
  </div>
</template>
