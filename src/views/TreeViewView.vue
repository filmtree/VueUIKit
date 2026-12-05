<script setup lang="ts">
import { computed, ref } from 'vue'
import TreeView, {
  type TreeNode,
} from '/src/components/treeview/TreeView.vue'

/**
 * 기본 TreeView 예제 데이터입니다.
 * 2depth, 3depth 이상 구조를 확인할 수 있도록 구성했습니다.
 */
const basicTreeData: TreeNode[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: '🧩',
    children: [
      {
        id: 'html',
        label: 'HTML',
        icon: '📄',
      },
      {
        id: 'css',
        label: 'CSS',
        icon: '🎨',
      },
      {
        id: 'javascript',
        label: 'JavaScript',
        icon: '📘',
        children: [
          {
            id: 'dom',
            label: 'DOM',
            icon: '📄',
          },
          {
            id: 'event',
            label: 'Event',
            icon: '📄',
          },
        ],
      },
      {
        id: 'vue',
        label: 'Vue',
        icon: '🟢',
        children: [
          {
            id: 'vue-components',
            label: 'Components',
            icon: '📄',
          },
          {
            id: 'vue-composition-api',
            label: 'Composition API',
            icon: '📄',
          },
          {
            id: 'vue-router',
            label: 'Vue Router',
            icon: '📄',
          },
        ],
      },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    icon: '🗄️',
    children: [
      {
        id: 'node',
        label: 'Node.js',
        icon: '📄',
      },
      {
        id: 'spring',
        label: 'Spring',
        icon: '📄',
      },
    ],
  },
  {
    id: 'disabled-node',
    label: '비활성 메뉴',
    icon: '🚫',
    disabled: true,
  },
]

/**
 * v-model 제어형 예제 데이터입니다.
 */
const controlledTreeData: TreeNode[] = [
  {
    id: 'design-system',
    label: 'Design System',
    icon: '🎛️',
    children: [
      {
        id: 'foundation',
        label: 'Foundation',
        icon: '📁',
        children: [
          {
            id: 'color',
            label: 'Color',
            icon: '🎨',
          },
          {
            id: 'typography',
            label: 'Typography',
            icon: '🔤',
          },
          {
            id: 'spacing',
            label: 'Spacing',
            icon: '📐',
          },
        ],
      },
      {
        id: 'components',
        label: 'Components',
        icon: '🧱',
        children: [
          {
            id: 'button',
            label: 'Button',
            icon: '🔘',
          },
          {
            id: 'input',
            label: 'Input',
            icon: '⌨️',
          },
          {
            id: 'modal',
            label: 'Modal',
            icon: '🪟',
          },
        ],
      },
    ],
  },
]

/**
 * 메뉴 TreeView 예제 데이터입니다.
 * meta.url 값을 넣어 라우팅 메뉴처럼 사용할 수 있게 구성했습니다.
 */
const menuTreeData: TreeNode[] = [
  {
    id: 'dashboard',
    label: '대시보드',
    icon: '📊',
    meta: {
      url: '/dashboard',
    },
  },
  {
    id: 'products',
    label: '상품 관리',
    icon: '📦',
    children: [
      {
        id: 'product-list',
        label: '상품 목록',
        icon: '📄',
        meta: {
          url: '/products',
        },
      },
      {
        id: 'product-create',
        label: '상품 등록',
        icon: '➕',
        meta: {
          url: '/products/create',
        },
      },
      {
        id: 'product-category',
        label: '카테고리 관리',
        icon: '🗂️',
        meta: {
          url: '/products/categories',
        },
      },
    ],
  },
  {
    id: 'orders',
    label: '주문 관리',
    icon: '🧾',
    children: [
      {
        id: 'order-list',
        label: '주문 목록',
        icon: '📄',
        meta: {
          url: '/orders',
        },
      },
      {
        id: 'refund-list',
        label: '환불 관리',
        icon: '↩️',
        meta: {
          url: '/refunds',
        },
      },
    ],
  },
  {
    id: 'settings',
    label: '설정',
    icon: '⚙️',
    children: [
      {
        id: 'account',
        label: '계정 설정',
        icon: '👤',
        meta: {
          url: '/settings/account',
        },
      },
      {
        id: 'permission',
        label: '권한 설정',
        icon: '🔐',
        meta: {
          url: '/settings/permission',
        },
      },
    ],
  },
]

/**
 * 커스텀 렌더링 예제 데이터입니다.
 * meta.count, meta.status 같은 추가 정보를 slot에서 표시합니다.
 */
const categoryTreeData: TreeNode[] = [
  {
    id: 'clothes',
    label: '의류',
    icon: '👕',
    meta: {
      count: 120,
      status: 'active',
    },
    children: [
      {
        id: 'shirts',
        label: '셔츠',
        icon: '👔',
        meta: {
          count: 30,
          status: 'active',
        },
      },
      {
        id: 'pants',
        label: '팬츠',
        icon: '👖',
        meta: {
          count: 45,
          status: 'active',
        },
      },
      {
        id: 'outer',
        label: '아우터',
        icon: '🧥',
        meta: {
          count: 12,
          status: 'hidden',
        },
      },
    ],
  },
  {
    id: 'shoes',
    label: '신발',
    icon: '👟',
    meta: {
      count: 80,
      status: 'active',
    },
    children: [
      {
        id: 'sneakers',
        label: '스니커즈',
        icon: '👟',
        meta: {
          count: 52,
          status: 'active',
        },
      },
      {
        id: 'boots',
        label: '부츠',
        icon: '🥾',
        meta: {
          count: 8,
          status: 'hidden',
        },
      },
    ],
  },
  {
    id: 'accessory',
    label: '액세서리',
    icon: '👜',
    meta: {
      count: 34,
      status: 'active',
    },
  },
]

/**
 * 깊은 depth 확인용 예제 데이터입니다.
 */
const deepTreeData: TreeNode[] = [
  {
    id: 'root',
    label: '프로젝트',
    icon: '📁',
    children: [
      {
        id: 'src',
        label: 'src',
        icon: '📁',
        children: [
          {
            id: 'components-folder',
            label: 'components',
            icon: '📁',
            children: [
              {
                id: 'ui-folder',
                label: 'ui',
                icon: '📁',
                children: [
                  {
                    id: 'button-folder',
                    label: 'Button',
                    icon: '📁',
                    children: [
                      {
                        id: 'button-vue',
                        label: 'Button.vue',
                        icon: '📄',
                      },
                      {
                        id: 'button-css',
                        label: 'Button.css',
                        icon: '🎨',
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 'views-folder',
            label: 'views',
            icon: '📁',
            children: [
              {
                id: 'home-view',
                label: 'HomeView.vue',
                icon: '📄',
              },
              {
                id: 'tree-view',
                label: 'TreeViewView.vue',
                icon: '📄',
              },
            ],
          },
        ],
      },
      {
        id: 'package-json',
        label: 'package.json',
        icon: '📦',
      },
    ],
  },
]

/**
 * 기본 예제 선택 상태입니다.
 */
const basicSelectedId = ref<string | null>('vue-components')

/**
 * 제어형 예제 펼침 상태입니다.
 */
const controlledExpandedIds = ref<string[]>([
  'design-system',
  'foundation',
])

/**
 * 제어형 예제 선택 상태입니다.
 */
const controlledSelectedId = ref<string | null>('color')

/**
 * 메뉴 예제 선택 상태입니다.
 */
const menuSelectedId = ref<string | null>('dashboard')

/**
 * Accordion 예제 선택 상태입니다.
 */
const accordionSelectedId = ref<string | null>(null)

/**
 * expandOnClick false 예제 선택 상태입니다.
 */
const separatedSelectedId = ref<string | null>(null)

/**
 * 최근 선택된 노드 정보를 화면에 표시하기 위한 상태입니다.
 */
const selectedNode = ref<TreeNode | null>(null)

/**
 * 메뉴 선택 시 이동할 URL을 표시하기 위한 상태입니다.
 */
const selectedMenuUrl = ref<string>('/dashboard')

/**
 * 기본 TreeView 선택 처리입니다.
 */
const handleBasicSelect = (node: TreeNode) => {
  basicSelectedId.value = node.id
  selectedNode.value = node
}

/**
 * 메뉴 TreeView 선택 처리입니다.
 */
const handleMenuSelect = (node: TreeNode) => {
  menuSelectedId.value = node.id

  const url = node.meta?.url

  if (typeof url === 'string') {
    selectedMenuUrl.value = url
  }
}

/**
 * 제어형 TreeView 상태 요약입니다.
 */
const controlledStateText = computed(() => {
  return {
    expandedIds: controlledExpandedIds.value.join(', ') || '없음',
    selectedId: controlledSelectedId.value || '없음',
  }
})

/**
 * 상태 배지 텍스트를 반환합니다.
 */
const getStatusLabel = (status: unknown) => {
  if (status === 'active') return '노출'
  if (status === 'hidden') return '숨김'

  return ''
}

/**
 * 상태 배지 class를 반환합니다.
 */
const getStatusClassName = (status: unknown) => {
  return [
    'tree-page-badge',
    status === 'hidden' && 'tree-page-badge--gray',
  ]
    .filter(Boolean)
    .join(' ')
}
</script>

<template>
  <main class="tree-page">
    <header class="tree-page__header">
      <p class="tree-page__eyebrow">
        Components
      </p>

      <h1 class="tree-page__title">
        TreeView
      </h1>

      <p class="tree-page__description">
        메뉴, 카테고리, 파일 구조처럼 계층형 데이터를 표시하는 TreeView 예제를 한 페이지에 모았습니다.
      </p>
    </header>

    <!-- 기본 TreeView -->
    <section class="tree-page-section">
      <div class="tree-page-section__header">
        <h2 class="tree-page-section__title">
          기본 TreeView
        </h2>

        <p class="tree-page-section__description">
          defaultExpandedIds로 처음 펼쳐질 노드를 지정하고 selectedId로 선택 상태를 관리합니다.
        </p>
      </div>

      <div class="tree-page-grid">
        <div class="tree-page-card">
          <TreeView
            :data="basicTreeData"
            :default-expanded-ids="['frontend', 'javascript', 'vue']"
            :selected-id="basicSelectedId"
            @select="handleBasicSelect"
          />
        </div>

        <div class="tree-page-info">
          <h3 class="tree-page-info__title">
            선택된 노드
          </h3>

          <dl class="tree-page-description-list">
            <div>
              <dt>ID</dt>
              <dd>{{ selectedNode?.id ?? basicSelectedId ?? '없음' }}</dd>
            </div>

            <div>
              <dt>Label</dt>
              <dd>{{ selectedNode?.label ?? 'Vue Components' }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <!-- v-model 제어형 TreeView -->
    <section class="tree-page-section">
      <div class="tree-page-section__header">
        <h2 class="tree-page-section__title">
          v-model 제어형 TreeView
        </h2>

        <p class="tree-page-section__description">
          expandedIds와 selectedId를 외부 상태로 직접 제어하는 예제입니다.
        </p>
      </div>

      <div class="tree-page-grid">
        <div class="tree-page-card">
          <TreeView
            v-model:expanded-ids="controlledExpandedIds"
            v-model:selected-id="controlledSelectedId"
            :data="controlledTreeData"
          />
        </div>

        <div class="tree-page-info">
          <h3 class="tree-page-info__title">
            현재 상태
          </h3>

          <dl class="tree-page-description-list">
            <div>
              <dt>expandedIds</dt>
              <dd>{{ controlledStateText.expandedIds }}</dd>
            </div>

            <div>
              <dt>selectedId</dt>
              <dd>{{ controlledStateText.selectedId }}</dd>
            </div>
          </dl>

          <div class="tree-page-actions">
            <button
              type="button"
              class="tree-page-button"
              @click="controlledExpandedIds = ['design-system', 'components']"
            >
              Components 열기
            </button>

            <button
              type="button"
              class="tree-page-button"
              @click="controlledExpandedIds = []"
            >
              모두 닫기
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 메뉴 TreeView -->
    <section class="tree-page-section">
      <div class="tree-page-section__header">
        <h2 class="tree-page-section__title">
          메뉴 TreeView
        </h2>

        <p class="tree-page-section__description">
          사이드 메뉴처럼 사용할 수 있는 구조입니다. meta.url을 이용해 라우팅 경로를 연결할 수 있습니다.
        </p>
      </div>

      <div class="tree-page-layout">
        <aside class="tree-page-sidebar">
          <div class="tree-page-sidebar__title">
            관리자 메뉴
          </div>

          <TreeView
            :data="menuTreeData"
            :selected-id="menuSelectedId"
            :default-expanded-ids="['products', 'orders']"
            @select="handleMenuSelect"
          />
        </aside>

        <div class="tree-page-panel">
          <p class="tree-page-panel__label">
            선택한 메뉴 URL
          </p>

          <p class="tree-page-panel__value">
            {{ selectedMenuUrl }}
          </p>
        </div>
      </div>
    </section>

    <!-- slot 커스텀 렌더링 -->
    <section class="tree-page-section">
      <div class="tree-page-section__header">
        <h2 class="tree-page-section__title">
          slot 커스텀 렌더링
        </h2>

        <p class="tree-page-section__description">
          노드 오른쪽에 개수, 상태 배지 같은 추가 정보를 표시하는 예제입니다.
        </p>
      </div>

      <div class="tree-page-card tree-page-card--wide">
        <TreeView
          :data="categoryTreeData"
          :default-expanded-ids="['clothes', 'shoes']"
        >
          <template #node="{ node, state }">
            <span class="tree-page-node">
              <span class="tree-page-node__left">
                <span class="tree-page-node__label">
                  {{ node.label }}
                </span>

                <span
                  v-if="state.hasChildren"
                  class="tree-page-node__depth"
                >
                  {{ state.depth + 1 }}depth
                </span>
              </span>

              <span class="tree-page-node__right">
                <span
                  v-if="typeof node.meta?.count === 'number'"
                  class="tree-page-count"
                >
                  {{ node.meta.count }}
                </span>

                <span
                  v-if="getStatusLabel(node.meta?.status)"
                  :class="getStatusClassName(node.meta?.status)"
                >
                  {{ getStatusLabel(node.meta?.status) }}
                </span>
              </span>
            </span>
          </template>
        </TreeView>
      </div>
    </section>

    <!-- Accordion처럼 하나만 펼치기 -->
    <section class="tree-page-section">
      <div class="tree-page-section__header">
        <h2 class="tree-page-section__title">
          하나만 펼치는 TreeView
        </h2>

        <p class="tree-page-section__description">
          singleExpand를 사용하면 Accordion처럼 한 번에 하나의 노드만 펼쳐집니다.
        </p>
      </div>

      <div class="tree-page-card">
        <TreeView
          :data="basicTreeData"
          :selected-id="accordionSelectedId"
          :default-expanded-ids="['frontend']"
          single-expand
          @select="accordionSelectedId = $event.id"
        />
      </div>
    </section>

    <!-- expandOnClick false -->
    <section class="tree-page-section">
      <div class="tree-page-section__header">
        <h2 class="tree-page-section__title">
          선택과 펼침 분리
        </h2>

        <p class="tree-page-section__description">
          expandOnClick을 false로 설정하면 행 클릭은 선택만 하고, 토글 버튼으로만 열고 닫습니다.
        </p>
      </div>

      <div class="tree-page-card">
        <TreeView
          :data="basicTreeData"
          :selected-id="separatedSelectedId"
          :default-expanded-ids="['frontend']"
          :expand-on-click="false"
          @select="separatedSelectedId = $event.id"
        />
      </div>
    </section>

    <!-- 깊은 depth -->
    <section class="tree-page-section">
      <div class="tree-page-section__header">
        <h2 class="tree-page-section__title">
          여러 depth 구조
        </h2>

        <p class="tree-page-section__description">
          재귀 구조이기 때문에 3depth, 4depth 이상의 데이터도 같은 방식으로 표시할 수 있습니다.
        </p>
      </div>

      <div class="tree-page-card tree-page-card--wide">
        <TreeView
          :data="deepTreeData"
          :default-expanded-ids="[
            'root',
            'src',
            'components-folder',
            'ui-folder',
            'button-folder',
          ]"
        />
      </div>
    </section>
  </main>
</template>

