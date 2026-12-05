<script setup lang="ts">
import { computed, type CSSProperties } from 'vue'
import type {
  TreeNode,
  TreeNodeRenderState,
} from './TreeView.vue'

/**
 * TreeNodeItem Props입니다.
 */
interface TreeNodeItemProps {
  /**
   * 현재 노드입니다.
   */
  node: TreeNode

  /**
   * 현재 노드의 depth입니다.
   */
  depth: number

  /**
   * 펼쳐진 노드 id 목록입니다.
   */
  expandedIds: string[]

  /**
   * 현재 선택된 노드 id입니다.
   */
  selectedId: string | null

  /**
   * 노드를 클릭했을 때 children이 있으면 자동으로 펼치거나 닫을지 여부입니다.
   */
  expandOnClick: boolean
}

const props = defineProps<TreeNodeItemProps>()

/**
 * 부모 컴포넌트로 이벤트를 전달합니다.
 */
const emit = defineEmits<{
  toggle: [node: TreeNode]
  selectNode: [node: TreeNode]
}>()

/**
 * children이 있는 노드인지 확인합니다.
 */
const hasChildren = computed(() => {
  return Boolean(props.node.children?.length)
})

/**
 * 현재 노드가 펼쳐져 있는지 확인합니다.
 */
const expanded = computed(() => {
  return props.expandedIds.includes(props.node.id)
})

/**
 * 현재 노드가 선택되어 있는지 확인합니다.
 */
const selected = computed(() => {
  return props.selectedId === props.node.id
})

/**
 * 노드 렌더링 상태입니다.
 * slot 커스터마이징에 사용합니다.
 */
const renderState = computed<TreeNodeRenderState>(() => {
  return {
    depth: props.depth,
    selected: selected.value,
    expanded: expanded.value,
    hasChildren: hasChildren.value,
  }
})

/**
 * item className입니다.
 */
const itemClassName = computed(() => {
  return [
    'tree-view__item',
    selected.value && 'tree-view__item--selected',
    expanded.value && 'tree-view__item--expanded',
    props.node.disabled && 'tree-view__item--disabled',
  ]
    .filter(Boolean)
    .join(' ')
})

/**
 * row style입니다.
 *
 * depth에 따라 들여쓰기를 주기 위해 CSS 변수로 전달합니다.
 */
const rowStyle = computed<CSSProperties>(() => {
  return {
    '--tree-depth': props.depth,
  } as CSSProperties
})

/**
 * 노드 클릭 처리입니다.
 */
const handleNodeClick = () => {
  if (props.node.disabled) return

  /**
   * 먼저 노드를 선택합니다.
   */
  emit('selectNode', props.node)

  /**
   * expandOnClick이 true이면 children이 있는 노드는
   * 클릭 시 펼침/닫힘도 같이 처리합니다.
   */
  if (props.expandOnClick && hasChildren.value) {
    emit('toggle', props.node)
  }
}

/**
 * 토글 버튼 클릭 처리입니다.
 *
 * 부모 row 클릭 이벤트까지 같이 실행되지 않도록 stopPropagation을 사용합니다.
 */
const handleToggleClick = (event: MouseEvent) => {
  event.stopPropagation()

  emit('toggle', props.node)
}

/**
 * 키보드 조작 처리입니다.
 *
 * Enter / Space:
 * - 노드 선택
 * - expandOnClick이 true이면 펼침/닫힘
 *
 * ArrowRight:
 * - children이 있고 닫혀 있으면 펼침
 *
 * ArrowLeft:
 * - children이 있고 열려 있으면 닫힘
 */
const handleKeyDown = (event: KeyboardEvent) => {
  if (props.node.disabled) return

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    handleNodeClick()
  }

  if (event.key === 'ArrowRight') {
    if (hasChildren.value && !expanded.value) {
      event.preventDefault()
      emit('toggle', props.node)
    }
  }

  if (event.key === 'ArrowLeft') {
    if (hasChildren.value && expanded.value) {
      event.preventDefault()
      emit('toggle', props.node)
    }
  }
}
</script>

<template>
  <div
    :class="itemClassName"
    role="treeitem"
    :aria-expanded="hasChildren ? expanded : undefined"
    :aria-selected="selected"
    :aria-disabled="node.disabled || undefined"
  >
    <div
      class="tree-view__row"
      :tabindex="node.disabled ? -1 : 0"
      :style="rowStyle"
      @click="handleNodeClick"
      @keydown="handleKeyDown"
    >
      <button
        type="button"
        :class="[
          'tree-view__toggle',
          !hasChildren && 'tree-view__toggle--empty',
        ]"
        :aria-label="expanded ? '하위 항목 닫기' : '하위 항목 열기'"
        :aria-hidden="!hasChildren"
        :tabindex="hasChildren ? 0 : -1"
        @click="handleToggleClick"
      >
        <span
          v-if="hasChildren"
          class="tree-view__toggle-icon"
        >
          {{ expanded ? '−' : '+' }}
        </span>
      </button>

      <span
        class="tree-view__icon"
        aria-hidden="true"
      >
        {{ node.icon ?? (hasChildren ? '📁' : '📄') }}
      </span>

      <span class="tree-view__label">
        <slot
          name="node"
          :node="node"
          :state="renderState"
        >
          {{ node.label }}
        </slot>
      </span>
    </div>

    <div
      v-if="hasChildren && expanded"
      class="tree-view__children"
      role="group"
    >
      <TreeNodeItem
        v-for="childNode in node.children"
        :key="childNode.id"
        :node="childNode"
        :depth="depth + 1"
        :expanded-ids="expandedIds"
        :selected-id="selectedId"
        :expand-on-click="expandOnClick"
        @toggle="emit('toggle', $event)"
        @select-node="emit('selectNode', $event)"
      >
        <template #node="slotProps">
          <slot
            name="node"
            v-bind="slotProps"
          />
        </template>
      </TreeNodeItem>
    </div>
  </div>
</template>