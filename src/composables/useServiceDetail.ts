import { ref } from 'vue'

export interface ServiceItem {
  num: string
  label: string
  accent: string
  description: string
  tags: string[]
}

const isOpen        = ref(false)
const activeService = ref<ServiceItem | null>(null)
const origin        = ref({ x: 50, y: 50 }) // % coords of click origin

export function useServiceDetail() {
  function open(service: ServiceItem, cardEl: HTMLElement) {
    const rect = cardEl.getBoundingClientRect()
    origin.value = {
      x: ((rect.left + rect.width  / 2) / window.innerWidth)  * 100,
      y: ((rect.top  + rect.height / 2) / window.innerHeight) * 100,
    }
    activeService.value = service
    isOpen.value = true
  }

  function close() {
    isOpen.value = false
  }

  return { isOpen, activeService, origin, open, close }
}
