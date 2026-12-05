<script setup lang="ts">
import { computed, ref } from 'vue'
import TreeNodeItem from './TreeNodeItem.vue'
import './TreeView.css'

/**
 * TreeView에서 사용할 노드 데이터 타입입니다.
 *
 * 실무에서는 메뉴, 카테고리, 파일 구조, 권한 구조 등에서
 * 대부분 id, label, children 형태를 기본으로 사용합니다.
 */
export type TreeNode = {
  /**
   * 노드의 고유 id입니다.
   * key, 선택 상태, 펼침 상태를 관리할 때 사용합니다.
   */
  id: string

  /**
   * 화면에 표시할 텍스트입니다.
   */
  label: string

  /**
   * 하위 노드 목록입니다.
   */
  children?: TreeNode[]

  /**
   * 노드 비활성화 여부입니다.
   */
  disabled?: boolean

  /**
   * 노드 앞에 표시할 아이콘입니다.
   */
  icon?: string

  /**
   * 실무에서 추가 데이터가 필요할 때 사용할 수 있는 필드입니다.
   * 예: url, type, depth, permissionCode, count 등
   */
  meta?: Record<string, unknown>
}

/**
 * 노드 렌더링 상태 타입입니다.
 */
export type TreeNodeRenderState = {
  /**
   * 현재 노드의 depth입니다.
   */
  depth: number

  /**
   * 선택된 노드인지 여부입니다.
   */
  selected: boolean

  /**
   * 펼쳐진 노드인지 여부입니다.
   */
  expanded: boolean

  /**
   * children이 있는 노드인지 여부입니다.
   */
  hasChildren: boolean
}

/**
 * TreeView Props입니다.
 */
interface TreeViewProps {
  /**
   * 트리 데이터입니다.
   */
  data: TreeNode[]

  /**
   * 기본으로 펼쳐둘 노드 id 목록입니다.
   * 비제어 방식에서 사용합니다.
   */
  defaultExpandedIds?: string[]

  /**
   * 외부에서 펼침 상태를 직접 제어할 때 사용합니다.
   */
  expandedIds?: string[]

  /**
   * 현재 선택된 노드 id입니다.
   * 외부에서 선택 상태를 제어할 때 사용합니다.
   */
  selectedId?: string | null

  /**
   * 기본 선택 노드 id입니다.
   * 비제어 방식에서 사용합니다.
   */
  defaultSelectedId?: string | null

  /**
   * 노드를 클릭했을 때 children이 있으면 자동으로 펼치거나 닫을지 여부입니다.
   */
  expandOnClick?: boolean

  /**
   * 하나의 노드만 펼칠지 여부입니다.
   * true이면 Accordion처럼 하나만 열리게 됩니다.
   */
  singleExpand?: boolean

  /**
   * 추가 className입니다.
   */
  class?: string
}

const props = withDefaults(defineProps<TreeViewProps>(), {
  defaultExpandedIds: () => [],
  expandedIds: undefined,
  selectedId: undefined,
  defaultSelectedId: null,
  expandOnClick: true,
  singleExpand: false,
  class: '',
})

/**
 * TreeView 이벤트입니다.
 */
const emit = defineEmits<{
  /**
   * 펼침 상태가 변경될 때 실행됩니다.
   */
  expandedChange: [expandedIds: string[]]

  /**
   * v-model:expandedIds 사용을 위한 이벤트입니다.
   */
  'update:expandedIds': [expandedIds: string[]]

  /**
   * 선택 상태가 변경될 때 실행됩니다.
   */
  select: [node: TreeNode]

  /**
   * v-model:selectedId 사용을 위한 이벤트입니다.
   */
  'update:selectedId': [selectedId: string | null]
}>()

/**
 * 내부 펼침 상태입니다.
 * expandedIds prop이 없을 때 사용합니다.
 */
const internalExpandedIds = ref<string[]>([
  ...props.defaultExpandedIds,
])

/**
 * 내부 선택 상태입니다.
 * selectedId prop이 없을 때 사용합니다.
 */
const internalSelectedId = ref<string | null>(
  props.defaultSelectedId,
)

/**
 * expandedIds prop이 있으면 제어형으로 판단합니다.
 */
const isExpandedControlled = computed(() => {
  return props.expandedIds !== undefined
})

/**
 * selectedId prop이 있으면 제어형으로 판단합니다.
 */
const isSelectedControlled = computed(() => {
  return props.selectedId !== undefined
})

/**
 * 실제 사용할 펼침 id 목록입니다.
 */
const currentExpandedIds = computed(() => {
  return isExpandedControlled.value
    ? props.expandedIds ?? []
    : internalExpandedIds.value
})

/**
 * 실제 사용할 선택 id입니다.
 */
const currentSelectedId = computed(() => {
  return isSelectedControlled.value
    ? props.selectedId ?? null
    : internalSelectedId.value
})

/**
 * 배열에서 특정 값을 토글하는 유틸 함수입니다.
 */
const toggleArrayValue = (
  list: string[],
  value: string,
) => {
  if (list.includes(value)) {
    return list.filter((item) => {
      return item !== value
    })
  }

  return [
    ...list,
    value,
  ]
}

/**
 * 펼침 상태를 변경합니다.
 */
const setCurrentExpandedIds = (nextExpandedIds: string[]) => {
  if (!isExpandedControlled.value) {
    internalExpandedIds.value = nextExpandedIds
  }

  emit('update:expandedIds', nextExpandedIds)
  emit('expandedChange', nextExpandedIds)
}

/**
 * 선택 상태를 변경합니다.
 */
const setCurrentSelectedId = (nextSelectedId: string | null) => {
  if (!isSelectedControlled.value) {
    internalSelectedId.value = nextSelectedId
  }

  emit('update:selectedId', nextSelectedId)
}

/**
 * 노드 펼침/닫힘 처리 함수입니다.
 */
const handleToggle = (node: TreeNode) => {
  if (node.disabled) return

  const hasChildren = Boolean(node.children?.length)

  /**
   * children이 없는 노드는 펼침 처리하지 않습니다.
   */
  if (!hasChildren) return

  /**
   * singleExpand가 true이면 현재 노드만 열고,
   * 이미 열려 있으면 닫습니다.
   */
  if (props.singleExpand) {
    const nextExpandedIds = currentExpandedIds.value.includes(node.id)
      ? []
      : [node.id]

    setCurrentExpandedIds(nextExpandedIds)
    return
  }

  /**
   * 일반 TreeView는 노드별로 독립적으로 열고 닫습니다.
   */
  setCurrentExpandedIds(
    toggleArrayValue(currentExpandedIds.value, node.id),
  )
}

/**
 * 노드 선택 처리 함수입니다.
 */
const handleSelectNode = (node: TreeNode) => {
  if (node.disabled) return

  setCurrentSelectedId(node.id)
  emit('select', node)
}

/**
 * TreeView className입니다.
 */
const treeViewClassName = computed(() => {
  return [
    'tree-view',
    props.class,
  ]
    .filter(Boolean)
    .join(' ')
})
</script>

<template>
  <div
    :class="treeViewClassName"
    role="tree"
  >
    <TreeNodeItem
      v-for="node in data"
      :key="node.id"
      :node="node"
      :depth="0"
      :expanded-ids="currentExpandedIds"
      :selected-id="currentSelectedId"
      :expand-on-click="expandOnClick"
      @toggle="handleToggle"
      @select-node="handleSelectNode"
    >
      <!--
        노드 커스텀 렌더링이 필요할 때 사용합니다.

        사용 예:
        <template #node="{ node, state }">
          ...
        </template>
      -->
      <template #node="slotProps">
        <slot
          name="node"
          v-bind="slotProps"
        />
      </template>
    </TreeNodeItem>
  </div>
</template>