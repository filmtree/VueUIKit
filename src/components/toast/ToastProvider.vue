<script setup lang="ts">
import { computed, provide, ref } from 'vue'

import ToastViewport from './ToastViewport.vue'

import { ToastContextKey } from './toast.context'

import type {
  ToastApi,
  ToastData,
  ToastOptions,
  ToastPosition,
  ToastType,
} from './toast.types'

import './Toast.css'

type ToastProviderProps = {
  /**
   * Toast가 표시될 위치입니다.
   */
  position?: ToastPosition

  /**
   * Toast가 자동으로 사라지는 기본 시간입니다.
   */
  defaultDuration?: number

  /**
   * 화면에 동시에 표시할 최대 Toast 개수입니다.
   */
  maxCount?: number
}

const props = withDefaults(defineProps<ToastProviderProps>(), {
  position: 'top-right',
  defaultDuration: 3000,
  maxCount: 5,
})

/**
 * 현재 화면에 표시 중인 Toast 목록입니다.
 */
const toasts = ref<ToastData[]>([])

/**
 * Toast 고유 id를 생성합니다.
 *
 * crypto.randomUUID가 있는 환경에서는 그것을 사용하고,
 * 없는 환경에서는 Date와 Math.random을 조합해서 대체합니다.
 */
function createToastId() {
  if (
    typeof globalThis !== 'undefined' &&
    globalThis.crypto &&
    typeof globalThis.crypto.randomUUID === 'function'
  ) {
    return globalThis.crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

/**
 * 특정 Toast를 제거합니다.
 */
function removeToast(id: string) {
  toasts.value = toasts.value.filter((toast) => {
    return toast.id !== id
  })
}

/**
 * Toast를 추가하는 기본 함수입니다.
 */
function show(
  type: ToastType,
  message: ToastData['message'],
  options?: ToastOptions
) {
  const nextToast: ToastData = {
    id: createToastId(),
    type,
    message,
    duration: options?.duration ?? props.defaultDuration,
  }

  const nextToasts = [...toasts.value, nextToast]

  /**
   * 최대 개수를 넘으면 오래된 Toast부터 제거합니다.
   */
  if (nextToasts.length > props.maxCount) {
    toasts.value = nextToasts.slice(nextToasts.length - props.maxCount)
    return
  }

  toasts.value = nextToasts
}

/**
 * 외부 컴포넌트에서 사용할 Toast API입니다.
 */
const toast = computed<ToastApi>(() => {
  return {
    show,

    success(message, options) {
      show('success', message, options)
    },

    error(message, options) {
      show('error', message, options)
    },

    warning(message, options) {
      show('warning', message, options)
    },

    info(message, options) {
      show('info', message, options)
    },
  }
})

/**
 * 하위 컴포넌트에서 useToast로 접근할 수 있도록 제공합니다.
 */
provide(ToastContextKey, {
  toast: toast.value,
  removeToast,
})
</script>

<template>
  <slot />

  <ToastViewport
    :toasts="toasts"
    :position="position"
    :remove-toast="removeToast"
  />
</template>