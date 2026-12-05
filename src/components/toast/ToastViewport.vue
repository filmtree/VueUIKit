<script setup lang="ts">
import ToastItem from './ToastItem.vue'

import type {
  ToastData,
  ToastPosition,
} from './toast.types'

type ToastViewportProps = {
  /**
   * 화면에 표시할 Toast 목록입니다.
   */
  toasts: ToastData[]

  /**
   * Toast가 표시될 위치입니다.
   */
  position: ToastPosition

  /**
   * Toast를 제거하는 함수입니다.
   */
  removeToast: (id: string) => void
}

defineProps<ToastViewportProps>()
</script>

<template>
  <div
    :class="[
      'toast-viewport',
      `toast-viewport--${position}`,
    ]"
    aria-live="polite"
    aria-relevant="additions removals"
  >
    <ToastItem
      v-for="toast in toasts"
      :key="toast.id"
      :toast="toast"
      :remove-toast="removeToast"
    />
  </div>
</template>