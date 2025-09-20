/* eslint-disable @unicorn/filename-case */
import { ref, watch } from 'vue'
import { router, usePage } from '@inertiajs/vue3'
import { createSharedComposable } from '@vueuse/core'

// eslint-disable-next-line @typescript-eslint/naming-convention
const _useDashboard = () => {
  const page = usePage()
  const isNotificationsSlideoverOpen = ref(false)

  defineShortcuts({
    'g-h': () => router.get('/'),
    'g-i': () => router.get('/inbox'),
    'g-c': () => router.get('/customers'),
    'g-s': () => router.get('/settings'),
    'n': () => (isNotificationsSlideoverOpen.value = !isNotificationsSlideoverOpen.value),
  })

  watch(
    () => page.url,
    () => {
      isNotificationsSlideoverOpen.value = false
    }
  )

  return {
    isNotificationsSlideoverOpen,
  }
}

export const useDashboard = createSharedComposable(_useDashboard)
