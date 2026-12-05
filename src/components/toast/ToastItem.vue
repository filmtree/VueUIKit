<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import type {
  ToastData,
  ToastType,
} from './toast.types'

type ToastItemProps = {
  /**
   * 화면에 표시할 Toast 데이터입니다.
   */
  toast: ToastData

  /**
   * Toast를 제거하는 함수입니다.
   */
  removeToast: (id: string) => void
}

const props = defineProps<ToastItemProps>()

/**
 * 닫힘 애니메이션 적용 여부입니다.
 */
const closing = ref(false)

/**
 * closeToast가 중복 실행되지 않도록 막습니다.
 */
const isClosing = ref(false)

/**
 * 자동 닫힘 타이머입니다.
 */
let autoCloseTimerId: number | null = null

/**
 * 닫힘 애니메이션 후 실제 제거하는 타이머입니다.
 */
let removeTimerId: number | null = null

/**
 * Toast 타입에 맞는 아이콘을 반환합니다.
 */
function getToastIcon(type: ToastType) {
  switch (type) {
    case 'success':
      return '✓'

    case 'error':
      return '!'

    case 'warning':
      return '!'

    case 'info':
      return 'i'

    default:
      return ''
  }
}

/**
 * Toast 타입에 맞는 아이콘입니다.
 */
const icon = computed(() => {
  return getToastIcon(props.toast.type)
})

/**
 * Toast role 값입니다.
 *
 * error는 즉시 전달이 필요한 성격이므로 alert,
 * 나머지는 일반 상태 알림으로 status를 사용합니다.
 */
const toastRole = computed(() => {
  return props.toast.type === 'error' ? 'alert' : 'status'
})

/**
 * Toast를 닫습니다.
 *
 * 바로 removeToast를 실행하지 않고,
 * closing 상태를 먼저 적용해서 닫힘 애니메이션을 보여줍니다.
 */
function closeToast() {
  if (isClosing.value) {
    return
  }

  isClosing.value = true
  closing.value = true

  removeTimerId = window.setTimeout(() => {
    props.removeToast(props.toast.id)
  }, 180)
}

/**
 * duration 시간이 지나면 Toast를 자동으로 닫습니다.
 */
onMounted(() => {
  autoCloseTimerId = window.setTimeout(() => {
    closeToast()
  }, props.toast.duration)
})

/**
 * 컴포넌트가 제거될 때 타이머를 정리합니다.
 */
onBeforeUnmount(() => {
  if (autoCloseTimerId !== null) {
    window.clearTimeout(autoCloseTimerId)
  }

  if (removeTimerId !== null) {
    window.clearTimeout(removeTimerId)
  }
})
</script>

<template>
  <div
    :class="[
      'toast',
      `toast--${toast.type}`,
      closing && 'toast--closing',
    ]"
    :role="toastRole"
  >
    <span
      class="toast__icon"
      aria-hidden="true"
    >
      {{ icon }}
    </span>

    <div class="toast__message">
      {{ toast.message }}
    </div>

    <button
      type="button"
      class="toast__close"
      aria-label="알림 닫기"
      @click="closeToast"
    >
      ×
    </button>
  </div>
</template>