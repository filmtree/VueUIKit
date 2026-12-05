<script setup lang="ts">
import {
  computed,
  ref,
  useId,
  type CSSProperties,
} from 'vue'

import './Tooltip.css'

/**
 * Tooltip 위치 타입입니다.
 */
type TooltipPlacement =
  | 'top'
  | 'right'
  | 'bottom'
  | 'left'

/**
 * Tooltip이 열리는 방식입니다.
 *
 * hover : 마우스 오버, 포커스 시 열림
 * click : 클릭 시 열림
 */
type TooltipTrigger =
  | 'hover'
  | 'click'

/**
 * Tooltip Props입니다.
 */
interface TooltipProps {
  /**
   * Tooltip 내용입니다.
   */
  content?: string

  /**
   * Tooltip 위치입니다.
   */
  placement?: TooltipPlacement

  /**
   * Tooltip 노출 방식입니다.
   */
  trigger?: TooltipTrigger

  /**
   * Tooltip 비활성화 여부입니다.
   */
  disabled?: boolean

  /**
   * Tooltip 최대 너비입니다.
   */
  maxWidth?: number | string

  /**
   * Tooltip과 대상 요소 사이 간격입니다.
   */
  offset?: number

  /**
   * 추가 className입니다.
   */
  class?: string
}

const props = withDefaults(defineProps<TooltipProps>(), {
  content: '',
  placement: 'top',
  trigger: 'hover',
  disabled: false,
  maxWidth: 240,
  offset: 8,
  class: '',
})

/**
 * Tooltip 접근성 연결을 위한 고유 id입니다.
 */
const tooltipId = useId()

/**
 * Tooltip 열림 상태입니다.
 */
const open = ref(false)

/**
 * Tooltip을 열 수 있는지 확인합니다.
 */
const canShow = computed(() => {
  return !props.disabled && Boolean(props.content)
})

/**
 * Tooltip className입니다.
 */
const tooltipClassName = computed(() => {
  return [
    'tooltip',
    `tooltip--${props.placement}`,
    open.value && 'tooltip--open',
    props.class,
  ]
    .filter(Boolean)
    .join(' ')
})

/**
 * Tooltip 위치별 CSS 변수입니다.
 */
const tooltipStyle = computed<CSSProperties>(() => {
  return {
    '--tooltip-offset': `${props.offset}px`,
    '--tooltip-max-width':
      typeof props.maxWidth === 'number'
        ? `${props.maxWidth}px`
        : props.maxWidth,
  } as CSSProperties
})

/**
 * Tooltip을 엽니다.
 */
const showTooltip = () => {
  if (!canShow.value) return

  open.value = true
}

/**
 * Tooltip을 닫습니다.
 */
const hideTooltip = () => {
  open.value = false
}

/**
 * 클릭 방식 Tooltip 토글입니다.
 */
const toggleTooltip = (event: MouseEvent) => {
  if (!canShow.value) return

  event.stopPropagation()
  open.value = !open.value
}

/**
 * 마우스 진입 처리입니다.
 */
const handleMouseEnter = () => {
  if (props.trigger !== 'hover') return

  showTooltip()
}

/**
 * 마우스 이탈 처리입니다.
 */
const handleMouseLeave = () => {
  if (props.trigger !== 'hover') return

  hideTooltip()
}

/**
 * 포커스 처리입니다.
 */
const handleFocus = () => {
  if (props.trigger !== 'hover') return

  showTooltip()
}

/**
 * 블러 처리입니다.
 */
const handleBlur = () => {
  if (props.trigger !== 'hover') return

  hideTooltip()
}

/**
 * 클릭 처리입니다.
 */
const handleClick = (event: MouseEvent) => {
  if (props.trigger !== 'click') return

  toggleTooltip(event)
}

/**
 * 키보드 조작 처리입니다.
 *
 * Escape를 누르면 Tooltip을 닫습니다.
 */
const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    hideTooltip()
  }
}
</script>

<template>
  <span
    :class="tooltipClassName"
    :style="tooltipStyle"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @focusin="handleFocus"
    @focusout="handleBlur"
    @click="handleClick"
    @keydown="handleKeyDown"
  >
    <!--
      Tooltip 대상 요소입니다.

      slot으로 버튼, 아이콘, 텍스트 등을 전달합니다.
    -->
    <slot
      :aria-describedby="open ? tooltipId : undefined"
    />

    <span
      v-if="open && canShow"
      :id="tooltipId"
      role="tooltip"
      class="tooltip__content"
    >
      {{ content }}

      <span
        class="tooltip__arrow"
        aria-hidden="true"
      />
    </span>
  </span>
</template>