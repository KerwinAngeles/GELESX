import { ref } from 'vue'

const isOpen = ref(false)

export function useStartProject() {
  return {
    isOpen,
    open:  () => { isOpen.value = true },
    close: () => { isOpen.value = false },
  }
}
