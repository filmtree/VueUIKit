<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  ref,
  useId,
  watch,
  type CSSProperties,
} from 'vue'

import './TooltipPortal.css'

/**
 * Tooltip 위치 타입입니다.
 */
type TooltipPortalPlacement =
  | 'top'
  | 'right'
  | 'bottom'
  | 'left'

/**
 * Tooltip 위치 좌표 타입입니다.
 */
type TooltipPosition = {
  top: number
  left: number
}

/**
 * Tooltip Props입니다.
 */
interface TooltipPortalProps {
  /**
   * Tooltip 내용입니다.
   */
  content?: string

  /**
   * Tooltip 위치입니다.
   *
   * 값을 넘기지 않으면 기본 방향은 top으로 계산하되,
   * 브라우저 벽에 가까우면 자동으로 반대 방향으로 변경됩니다.
   *
   * 값을 직접 넘기면 자동 반전이 적용되지 않고
   * 사용자가 지정한 위치 그대로 표시됩니다.
   */
  placement?: TooltipPortalPlacement

  /**
   * Tooltip 비활성화 여부입니다.
   */
  disabled?: boolean

  /**
   * Tooltip과 대상 요소 사이 간격입니다.
   */
  offset?: number

  /**
   * Tooltip 최대 너비입니다.
   */
  maxWidth?: number | string
}

const props = withDefaults(defineProps<TooltipPortalProps>(), {
  content: '',
  disabled: false,
  offset: 8,
  maxWidth: 240,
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
 * 대상 요소 ref입니다.
 */
const triggerRef = ref<HTMLElement | null>(null)

/**
 * Tooltip 요소 ref입니다.
 */
const tooltipRef = ref<HTMLDivElement | null>(null)

/**
 * Tooltip 위치 좌표입니다.
 */
const position = ref<TooltipPosition>({
  top: 0,
  left: 0,
})

/**
 * 실제로 적용될 Tooltip 방향입니다.
 *
 * 사용자가 placement를 직접 넘기지 않은 경우,
 * 화면 밖 여부에 따라 이 값이 자동으로 변경됩니다.
 */
const currentPlacement = ref<TooltipPortalPlacement>('top')

/**
 * Tooltip을 열 수 있는지 확인합니다.
 */
const canShow = computed(() => {
  return !props.disabled && Boolean(props.content)
})

/**
 * 사용자가 placement를 직접 지정했는지 확인합니다.
 *
 * placement가 있으면 고정 위치 모드입니다.
 * placement가 없으면 자동 반전 모드입니다.
 */
const isFixedPlacement = computed(() => {
  return Boolean(props.placement)
})

/**
 * Tooltip 기본 방향입니다.
 *
 * 사용자가 placement를 넘기면 그 값을 사용하고,
 * 넘기지 않으면 top을 기본 방향으로 사용합니다.
 */
const basePlacement = computed<TooltipPortalPlacement>(() => {
  return props.placement ?? 'top'
})

/**
 * Tooltip을 엽니다.
 */
const showTooltip = async () => {
  if (!canShow.value) return

  open.value = true

  await nextTick()

  updatePosition()
}

/**
 * Tooltip을 닫습니다.
 */
const hideTooltip = () => {
  open.value = false
}

/**
 * 특정 placement 기준으로 Tooltip 좌표를 계산합니다.
 */
const getPositionByPlacement = (
  placement: TooltipPortalPlacement,
  triggerRect: DOMRect,
  tooltipRect: DOMRect,
): TooltipPosition => {
  if (placement === 'top') {
    return {
      top: triggerRect.top - tooltipRect.height - props.offset,
      left:
        triggerRect.left +
        triggerRect.width / 2 -
        tooltipRect.width / 2,
    }
  }

  if (placement === 'bottom') {
    return {
      top: triggerRect.bottom + props.offset,
      left:
        triggerRect.left +
        triggerRect.width / 2 -
        tooltipRect.width / 2,
    }
  }

  if (placement === 'left') {
    return {
      top:
        triggerRect.top +
        triggerRect.height / 2 -
        tooltipRect.height / 2,
      left: triggerRect.left - tooltipRect.width - props.offset,
    }
  }

  return {
    top:
      triggerRect.top +
      triggerRect.height / 2 -
      tooltipRect.height / 2,
    left: triggerRect.right + props.offset,
  }
}

/**
 * placement의 반대 방향을 반환합니다.
 */
const getOppositePlacement = (
  placement: TooltipPortalPlacement,
): TooltipPortalPlacement => {
  if (placement === 'top') return 'bottom'
  if (placement === 'bottom') return 'top'
  if (placement === 'left') return 'right'

  return 'left'
}

/**
 * 현재 placement가 브라우저 영역을 벗어나는지 확인합니다.
 */
const isOutOfViewport = (
  placement: TooltipPortalPlacement,
  triggerRect: DOMRect,
  tooltipRect: DOMRect,
) => {
  const viewportPadding = 8

  if (placement === 'top') {
    return triggerRect.top - tooltipRect.height - props.offset < viewportPadding
  }

  if (placement === 'bottom') {
    return (
      triggerRect.bottom +
      tooltipRect.height +
      props.offset >
      window.innerHeight - viewportPadding
    )
  }

  if (placement === 'left') {
    return triggerRect.left - tooltipRect.width - props.offset < viewportPadding
  }

  return (
    triggerRect.right +
    tooltipRect.width +
    props.offset >
    window.innerWidth - viewportPadding
  )
}

/**
 * Tooltip이 좌우 화면 밖으로 너무 벗어나지 않도록 보정합니다.
 *
 * top / bottom Tooltip에서 좌우 끝으로 빠지는 것을 막습니다.
 * left / right Tooltip에서 상하 끝으로 빠지는 것도 막습니다.
 */
const clampPosition = (
  nextPosition: TooltipPosition,
  tooltipRect: DOMRect,
): TooltipPosition => {
  const viewportPadding = 8

  return {
    top: Math.max(
      viewportPadding,
      Math.min(
        nextPosition.top,
        window.innerHeight - tooltipRect.height - viewportPadding,
      ),
    ),
    left: Math.max(
      viewportPadding,
      Math.min(
        nextPosition.left,
        window.innerWidth - tooltipRect.width - viewportPadding,
      ),
    ),
  }
}

/**
 * Tooltip 위치를 계산합니다.
 *
 * 기본 모드:
 * - placement를 넘기지 않으면 top 기준으로 시작합니다.
 * - 브라우저 위쪽 벽에 가까우면 bottom으로 자동 변경됩니다.
 *
 * 고정 모드:
 * - placement를 직접 넘기면 자동 반전을 하지 않습니다.
 * - 지정한 위치 그대로 계산합니다.
 */
const updatePosition = () => {
  const triggerEl = triggerRef.value
  const tooltipEl = tooltipRef.value

  if (!triggerEl || !tooltipEl) return

  const triggerRect = triggerEl.getBoundingClientRect()
  const tooltipRect = tooltipEl.getBoundingClientRect()

  let nextPlacement = basePlacement.value

  /**
   * 사용자가 placement를 직접 지정하지 않은 경우에만
   * 브라우저 벽 감지 후 반대 방향으로 변경합니다.
   */
  if (!isFixedPlacement.value) {
    const shouldFlip = isOutOfViewport(
      nextPlacement,
      triggerRect,
      tooltipRect,
    )

    if (shouldFlip) {
      nextPlacement = getOppositePlacement(nextPlacement)
    }
  }

  currentPlacement.value = nextPlacement

  const nextPosition = getPositionByPlacement(
    nextPlacement,
    triggerRect,
    tooltipRect,
  )

  /**
   * 사용자가 placement를 직접 지정한 경우에도
   * 완전히 화면 밖으로 사라지는 것은 막기 위해 좌표만 최소 보정합니다.
   *
   * 단, 방향 자체는 바꾸지 않습니다.
   */
  position.value = clampPosition(nextPosition, tooltipRect)
}

/**
 * Tooltip style입니다.
 */
const tooltipStyle = computed<CSSProperties>(() => {
  return {
    top: `${position.value.top}px`,
    left: `${position.value.left}px`,
    maxWidth:
      typeof props.maxWidth === 'number'
        ? `${props.maxWidth}px`
        : props.maxWidth,
  }
})

/**
 * ESC 키로 Tooltip을 닫습니다.
 */
const handleKeyDown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    hideTooltip()
  }
}

/**
 * Tooltip이 열려 있는 동안 스크롤 / 리사이즈 시 위치를 다시 계산합니다.
 *
 * position: fixed 기준이기 때문에
 * window scroll 값은 직접 더하지 않습니다.
 *
 * getBoundingClientRect() 기준으로 다시 계산해야
 * Tooltip이 브라우저 화면에 고정되어 따라다니지 않고
 * 버튼 위치 기준으로 붙어 있게 됩니다.
 */
watch(
  open,
  (isOpen) => {
    if (!isOpen) {
      window.removeEventListener('scroll', updatePosition, true)
      window.removeEventListener('resize', updatePosition)
      return
    }

    window.addEventListener('scroll', updatePosition, true)
    window.addEventListener('resize', updatePosition)
  },
)

/**
 * 컴포넌트가 제거될 때 이벤트를 정리합니다.
 */
onBeforeUnmount(() => {
  window.removeEventListener('scroll', updatePosition, true)
  window.removeEventListener('resize', updatePosition)
})
</script>

<template>
  <span
    ref="triggerRef"
    class="tooltip-portal-trigger"
    :aria-describedby="open ? tooltipId : undefined"
    @mouseenter="showTooltip"
    @mouseleave="hideTooltip"
    @focusin="showTooltip"
    @focusout="hideTooltip"
    @keydown="handleKeyDown"
  >
    <slot />
  </span>

  <Teleport to="body">
    <div
      v-if="open && canShow"
      :id="tooltipId"
      ref="tooltipRef"
      role="tooltip"
      class="tooltip-portal"
      :class="`tooltip-portal--${currentPlacement}`"
      :style="tooltipStyle"
    >
      {{ content }}

      <span
        class="tooltip-portal__arrow"
        aria-hidden="true"
      />
    </div>
  </Teleport>
</template>