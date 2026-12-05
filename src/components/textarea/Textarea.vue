<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import './Textarea.css'

/**
 * Textarea 크기 타입입니다.
 */
type TextareaSize =
  | 'sm'
  | 'md'
  | 'lg'

/**
 * Textarea resize 타입입니다.
 */
type TextareaResize =
  | 'none'
  | 'vertical'
  | 'horizontal'
  | 'both'

/**
 * Textarea Props입니다.
 */
interface TextareaProps {
  /**
   * v-model로 전달받는 현재 입력 값입니다.
   */
  modelValue?: string | number

  /**
   * 상단 라벨입니다.
   */
  label?: string

  /**
   * 필수 입력 표시 여부입니다.
   */
  required?: boolean

  /**
   * 기본 안내 문구입니다.
   */
  helperText?: string

  /**
   * 에러 상태 여부입니다.
   */
  error?: boolean

  /**
   * 에러 메시지입니다.
   */
  errorMessage?: string

  /**
   * 성공 상태 여부입니다.
   */
  success?: boolean

  /**
   * 성공 메시지입니다.
   */
  successMessage?: string

  /**
   * textarea 크기입니다.
   */
  size?: TextareaSize

  /**
   * 100% 너비 사용 여부입니다.
   */
  fullWidth?: boolean

  /**
   * resize 제어입니다.
   */
  resize?: TextareaResize

  /**
   * 글자 수 표시 여부입니다.
   */
  showCount?: boolean

  /**
   * 최대 글자 수입니다.
   */
  maxLength?: number

  /**
   * textarea id입니다.
   */
  id?: string

  /**
   * placeholder 문구입니다.
   */
  placeholder?: string

  /**
   * 비활성화 여부입니다.
   */
  disabled?: boolean

  /**
   * 읽기 전용 여부입니다.
   */
  readonly?: boolean

  /**
   * 기본 HTML rows 속성입니다.
   */
  rows?: number

  /**
   * 직접 높이 지정입니다.
   * number는 px로 변환하고, string은 CSS 값 그대로 사용합니다.
   */
  height?: number | string

  /**
   * 최소 높이 지정입니다.
   */
  minHeight?: number | string

  /**
   * 최대 높이 지정입니다.
   */
  maxHeight?: number | string

  /**
   * 추가 className입니다.
   */
  class?: string
}

const props = withDefaults(defineProps<TextareaProps>(), {
  modelValue: '',
  label: '',
  required: false,
  helperText: '',
  error: false,
  errorMessage: '',
  success: false,
  successMessage: '',
  size: 'md',
  fullWidth: false,
  resize: 'vertical',
  showCount: false,
  maxLength: undefined,
  id: undefined,
  placeholder: '',
  disabled: false,
  readonly: false,
  rows: undefined,
  height: undefined,
  minHeight: undefined,
  maxHeight: undefined,
  class: '',
})

/**
 * 부모 컴포넌트로 입력 값을 전달합니다.
 */
const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: [value: string, event: Event]
  change: [value: string, event: Event]
}>()

/**
 * number로 들어오면 px로 변환하고,
 * string이면 100%, 10rem, var(...) 등을 그대로 사용합니다.
 */
const toCssSize = (value?: number | string) => {
  if (typeof value === 'number') {
    return `${value}px`
  }

  return value
}

/**
 * error prop 또는 errorMessage가 있으면 에러 상태로 판단합니다.
 */
const hasError = computed(() => {
  return props.error || Boolean(props.errorMessage)
})

/**
 * success prop 또는 successMessage가 있으면 성공 상태로 판단합니다.
 */
const hasSuccess = computed(() => {
  return props.success || Boolean(props.successMessage)
})

/**
 * 현재 입력된 글자 수입니다.
 */
const currentLength = computed(() => {
  return props.modelValue
    ? String(props.modelValue).length
    : 0
})

/**
 * textarea와 하단 메시지를 연결하기 위한 접근성 id입니다.
 */
const messageId = computed(() => {
  return props.id ? `${props.id}-message` : undefined
})

/**
 * 상태에 따라 textarea className을 조합합니다.
 */
const textareaClassName = computed(() => {
  return [
    'textarea',
    `textarea--${props.size}`,
    `textarea--resize-${props.resize}`,
    props.fullWidth && 'textarea--full',
    hasError.value && 'textarea--error',

    /**
     * 에러가 없을 때만 성공 스타일을 적용합니다.
     */
    !hasError.value && hasSuccess.value && 'textarea--success',

    props.class,
  ]
    .filter(Boolean)
    .join(' ')
})

/**
 * field className입니다.
 */
const fieldClassName = computed(() => {
  return props.fullWidth
    ? 'textarea-field textarea-field--full'
    : 'textarea-field'
})

/**
 * textarea style입니다.
 *
 * height, minHeight, maxHeight를 직접 지정할 수 있게 합니다.
 */
const textareaStyle = computed<CSSProperties>(() => {
  return {
    height: toCssSize(props.height),
    minHeight: toCssSize(props.minHeight),
    maxHeight: toCssSize(props.maxHeight),
  }
})

/**
 * 입력 이벤트 처리입니다.
 */
const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  const nextValue = target.value

  emit('update:modelValue', nextValue)
  emit('input', nextValue, event)
}

/**
 * change 이벤트 처리입니다.
 *
 * 실시간 입력은 input,
 * 입력 후 포커스 아웃 시점 등의 변경 감지는 change에서 처리할 수 있습니다.
 */
const handleChange = (event: Event) => {
  const target = event.target as HTMLTextAreaElement
  const nextValue = target.value

  emit('change', nextValue, event)
}
</script>

<template>
  <div :class="fieldClassName">
    <!-- label이 있을 때만 렌더링합니다. -->
    <label
      v-if="label"
      class="textarea-field__label"
      :for="id"
    >
      {{ label }}

      <!-- 필수 입력 표시입니다. -->
      <span
        v-if="required"
        class="textarea-field__required"
      >
        *
      </span>
    </label>

    <!-- 실제 textarea입니다. -->
    <textarea
      :id="id"
      :value="modelValue"
      :maxlength="maxLength"
      :class="textareaClassName"
      :style="textareaStyle"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :rows="rows"
      :aria-invalid="hasError"
      :aria-describedby="messageId"
      @input="handleInput"
      @change="handleChange"
    />

    <div class="textarea-field__bottom">
      <div>
        <!-- 에러 메시지를 가장 우선으로 노출합니다. -->
        <p
          v-if="hasError && errorMessage"
          :id="messageId"
          class="textarea-field__message textarea-field__message--error"
        >
          {{ errorMessage }}
        </p>

        <!-- 에러가 없고 성공 상태일 때 노출합니다. -->
        <p
          v-else-if="!hasError && hasSuccess && successMessage"
          :id="messageId"
          class="textarea-field__message textarea-field__message--success"
        >
          {{ successMessage }}
        </p>

        <!-- 에러/성공이 없을 때 안내 문구를 노출합니다. -->
        <p
          v-else-if="!hasError && !hasSuccess && helperText"
          :id="messageId"
          class="textarea-field__message textarea-field__message--helper"
        >
          {{ helperText }}
        </p>
      </div>

      <!-- 글자 수 표시입니다. -->
      <span
        v-if="showCount && maxLength"
        class="textarea-field__count"
      >
        {{ currentLength }} / {{ maxLength }}
      </span>
    </div>
  </div>
</template>