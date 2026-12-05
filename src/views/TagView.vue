<script setup lang="ts">
import { computed, ref } from 'vue'

import Tag from '/src/components/tag/Tag.vue'
import TagList from '/src/components/tag/TagList.vue'


/* =====================================================
 * 삭제 가능한 태그 예제
===================================================== */

/**
 * 삭제 가능한 태그 목록입니다.
 */
const removableTags = ref([
  'Vue',
  'TypeScript',
  'UI Component',
  'Frontend',
])

/**
 * 태그를 삭제합니다.
 */
const handleRemoveTag = (targetTag: string) => {
  removableTags.value = removableTags.value.filter((tag) => {
    return tag !== targetTag
  })
}

/* =====================================================
 * 단일 선택 태그 예제
===================================================== */

/**
 * 카테고리 목록입니다.
 */
const categories = [
  '전체',
  '공지',
  '이벤트',
  '업데이트',
  'FAQ',
]

/**
 * 현재 선택된 카테고리입니다.
 */
const selectedCategory = ref('전체')

/* =====================================================
 * 다중 선택 태그 예제
===================================================== */

/**
 * 기술 스택 목록입니다.
 */
const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'Vue',
  'TypeScript',
  'Vite',
]

/**
 * 선택된 기술 스택 목록입니다.
 */
const selectedSkills = ref<string[]>([])

/**
 * 기술 스택 태그를 선택하거나 해제합니다.
 */
const handleToggleSkill = (skill: string) => {
  const alreadySelected = selectedSkills.value.includes(skill)

  if (alreadySelected) {
    selectedSkills.value = selectedSkills.value.filter((item) => {
      return item !== skill
    })

    return
  }

  selectedSkills.value = [
    ...selectedSkills.value,
    skill,
  ]
}

/**
 * 선택된 기술 스택을 화면에 표시하기 위한 문구입니다.
 */
const selectedSkillText = computed(() => {
  if (selectedSkills.value.length === 0) {
    return '선택된 기술이 없습니다.'
  }

  return selectedSkills.value.join(', ')
})

/* =====================================================
 * 검색 필터 태그 예제
===================================================== */

type Filter = {
  id: string
  label: string
}

/**
 * 검색 필터 목록입니다.
 */
const filters: Filter[] = [
  {
    id: 'all',
    label: '전체',
  },
  {
    id: 'active',
    label: '진행중',
  },
  {
    id: 'done',
    label: '완료',
  },
  {
    id: 'pending',
    label: '대기',
  },
]

/**
 * 현재 선택된 검색 필터입니다.
 */
const selectedFilter = ref('all')

/* =====================================================
 * 선택 후 삭제 가능한 필터 태그 예제
===================================================== */

type SelectedFilter = {
  id: string
  label: string
}

/**
 * 기본으로 적용되어 있는 필터 목록입니다.
 */
const initialSelectedFilters: SelectedFilter[] = [
  {
    id: 'category-vue',
    label: 'Vue',
  },
  {
    id: 'level-intermediate',
    label: '중급',
  },
  {
    id: 'sort-latest',
    label: '최신순',
  },
]

/**
 * 현재 적용된 필터 목록입니다.
 */
const selectedFilters = ref<SelectedFilter[]>([
  ...initialSelectedFilters,
])

/**
 * 적용된 필터를 삭제합니다.
 */
const handleRemoveFilter = (targetId: string) => {
  selectedFilters.value = selectedFilters.value.filter((filter) => {
    return filter.id !== targetId
  })
}

/**
 * 모든 필터를 초기화합니다.
 */
const handleClearFilters = () => {
  selectedFilters.value = []
}

/**
 * 필터를 다시 기본값으로 복구합니다.
 */
const handleResetFilters = () => {
  selectedFilters.value = [
    ...initialSelectedFilters,
  ]
}

/* =====================================================
 * 입력 가능한 태그 예제
===================================================== */

/**
 * 사용자가 직접 입력해서 추가한 태그 목록입니다.
 */
const inputTags = ref<string[]>([
  'Vue',
  'UI',
])

/**
 * 현재 입력 중인 태그 값입니다.
 */
const inputValue = ref('')

/**
 * 태그를 추가합니다.
 */
const handleAddInputTag = () => {
  const nextTag = inputValue.value.trim()

  /**
   * 빈 값이면 추가하지 않습니다.
   */
  if (!nextTag) return

  /**
   * 이미 등록된 태그이면 추가하지 않습니다.
   */
  if (inputTags.value.includes(nextTag)) {
    inputValue.value = ''
    return
  }

  inputTags.value = [
    ...inputTags.value,
    nextTag,
  ]

  inputValue.value = ''
}

/**
 * 입력 태그를 삭제합니다.
 */
const handleRemoveInputTag = (targetTag: string) => {
  inputTags.value = inputTags.value.filter((tag) => {
    return tag !== targetTag
  })
}

/**
 * Enter 키를 누르면 태그를 추가합니다.
 */
const handleInputKeyDown = (event: KeyboardEvent) => {
  if (event.key !== 'Enter') return

  event.preventDefault()
  handleAddInputTag()
}
</script>

<template>
  <main class="app">
    <header class="app__header">
      <p class="app__eyebrow">
        UI Components
      </p>

      <h1 class="app__title">
        Tag 예제 모음
      </h1>

      <p class="app__description">
        기본 태그, 삭제 가능한 태그, 선택 가능한 태그, 필터 태그, 입력형 태그까지
        한 페이지에서 확인할 수 있는 예제입니다.
      </p>
    </header>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          기본 Tag
        </h2>

        <p class="example-section__description">
          색상별 기본 태그입니다.
        </p>
      </div>

      <TagList gap="md">
        <Tag>
          기본
        </Tag>

        <Tag color="blue">
          Vue
        </Tag>

        <Tag color="green">
          완료
        </Tag>

        <Tag color="red">
          삭제됨
        </Tag>

        <Tag color="yellow">
          대기중
        </Tag>

        <Tag color="purple">
          디자인
        </Tag>
      </TagList>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          크기와 모양
        </h2>

        <p class="example-section__description">
          size, shape props를 조합한 예제입니다.
        </p>
      </div>

      <TagList gap="md">
        <Tag
          color="blue"
          size="sm"
        >
          small
        </Tag>

        <Tag
          color="green"
          size="md"
        >
          medium
        </Tag>

        <Tag
          color="purple"
          size="lg"
        >
          large
        </Tag>

        <Tag
          color="blue"
          shape="rounded"
        >
          rounded
        </Tag>

        <Tag
          color="green"
          shape="pill"
        >
          pill
        </Tag>

        <Tag
          color="red"
          shape="square"
        >
          square
        </Tag>
      </TagList>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          삭제 가능한 Tag
        </h2>

        <p class="example-section__description">
          선택된 키워드나 필터를 제거할 때 사용하는 형태입니다.
        </p>
      </div>

      <TagList gap="md">
        <Tag
          v-for="tag in removableTags"
          :key="tag"
          color="blue"
          shape="pill"
          removable
          @remove="handleRemoveTag(tag)"
        >
          {{ tag }}
        </Tag>

        <Tag
          v-if="removableTags.length === 0"
          color="gray"
        >
          남은 태그가 없습니다
        </Tag>
      </TagList>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          단일 선택 Tag
        </h2>

        <p class="example-section__description">
          카테고리나 탭 형태의 필터에서 사용할 수 있습니다.
        </p>
      </div>

      <TagList gap="md">
        <Tag
          v-for="category in categories"
          :key="category"
          color="blue"
          shape="pill"
          clickable
          :selected="selectedCategory === category"
          @click="selectedCategory = category"
        >
          {{ category }}
        </Tag>
      </TagList>

      <p class="example-result">
        현재 선택:
        <strong>{{ selectedCategory }}</strong>
      </p>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          다중 선택 Tag
        </h2>

        <p class="example-section__description">
          관심사 선택, 기술 스택 선택 같은 UI에 사용할 수 있습니다.
        </p>
      </div>

      <TagList gap="md">
        <Tag
          v-for="skill in skills"
          :key="skill"
          color="purple"
          shape="pill"
          clickable
          :selected="selectedSkills.includes(skill)"
          @click="handleToggleSkill(skill)"
        >
          {{ skill }}
        </Tag>
      </TagList>

      <p class="example-result">
        {{ selectedSkillText }}
      </p>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          아이콘 Slot Tag
        </h2>

        <p class="example-section__description">
          prefix, suffix slot을 사용해 앞뒤에 아이콘이나 문자를 넣을 수 있습니다.
        </p>
      </div>

      <TagList gap="md">
        <Tag
          color="green"
          shape="pill"
        >
          <template #prefix>
            ✓
          </template>

          적용됨
        </Tag>

        <Tag
          color="yellow"
          shape="pill"
        >
          <template #prefix>
            !
          </template>

          확인 필요
        </Tag>

        <Tag
          color="blue"
          shape="pill"
        >
          자세히 보기

          <template #suffix>
            →
          </template>
        </Tag>
      </TagList>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          검색 필터 Tag
        </h2>

        <p class="example-section__description">
          검색 결과나 목록 화면 상단에서 자주 사용하는 필터 형태입니다.
        </p>
      </div>

      <TagList gap="md">
        <Tag
          v-for="filter in filters"
          :key="filter.id"
          color="blue"
          shape="pill"
          clickable
          :selected="selectedFilter === filter.id"
          @click="selectedFilter = filter.id"
        >
          {{ filter.label }}
        </Tag>
      </TagList>

      <p class="example-result">
        현재 필터:
        <strong>
          {{
            filters.find((filter) => filter.id === selectedFilter)?.label
          }}
        </strong>
      </p>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          선택 후 삭제 가능한 필터 Tag
        </h2>

        <p class="example-section__description">
          검색 결과 화면에서 적용된 조건을 제거하는 형태입니다.
        </p>
      </div>

      <TagList gap="md">
        <Tag
          v-for="filter in selectedFilters"
          :key="filter.id"
          color="blue"
          shape="pill"
          removable
          @remove="handleRemoveFilter(filter.id)"
        >
          {{ filter.label }}
        </Tag>

        <Tag
          v-if="selectedFilters.length > 0"
          color="gray"
          shape="pill"
          clickable
          @click="handleClearFilters"
        >
          전체 해제
        </Tag>

        <Tag
          v-else
          color="green"
          shape="pill"
          clickable
          @click="handleResetFilters"
        >
          필터 다시 적용
        </Tag>
      </TagList>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          입력 가능한 Tag
        </h2>

        <p class="example-section__description">
          사용자가 직접 태그를 입력하고 추가할 수 있는 예제입니다.
        </p>
      </div>

      <div class="tag-input-example">
        <TagList gap="md">
          <Tag
            v-for="tag in inputTags"
            :key="tag"
            color="blue"
            shape="pill"
            removable
            @remove="handleRemoveInputTag(tag)"
          >
            {{ tag }}
          </Tag>

          <Tag
            v-if="inputTags.length === 0"
            color="gray"
          >
            등록된 태그가 없습니다
          </Tag>
        </TagList>

        <div class="tag-input-example__control">
          <input
            v-model="inputValue"
            class="tag-input-example__input"
            type="text"
            placeholder="태그 입력 후 Enter"
            @keydown="handleInputKeyDown"
          />

          <button
            class="tag-input-example__button"
            type="button"
            @click="handleAddInputTag"
          >
            추가
          </button>
        </div>
      </div>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          Disabled Tag
        </h2>

        <p class="example-section__description">
          비활성 상태에서는 클릭과 삭제 동작이 실행되지 않습니다.
        </p>
      </div>

      <TagList gap="md">
        <Tag disabled>
          비활성 태그
        </Tag>

        <Tag
          color="blue"
          shape="pill"
          clickable
          disabled
        >
          클릭 불가
        </Tag>

        <Tag
          color="red"
          shape="pill"
          removable
          disabled
        >
          삭제 불가
        </Tag>
      </TagList>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          nowrap TagList
        </h2>

        <p class="example-section__description">
          줄바꿈하지 않고 가로 스크롤로 보여주는 형태입니다.
        </p>
      </div>

      <TagList
        gap="md"
        :wrap="false"
      >
        <Tag color="blue">
          Vue
        </Tag>

        <Tag color="purple">
          TypeScript
        </Tag>

        <Tag color="green">
          Frontend
        </Tag>

        <Tag color="yellow">
          UI
        </Tag>

        <Tag color="red">
          Design System
        </Tag>

        <Tag color="blue">
          Component
        </Tag>

        <Tag color="purple">
          Accessibility
        </Tag>

        <Tag color="green">
          Vite
        </Tag>
      </TagList>
    </section>
  </main>
</template>

<style scoped>
    /* App.css */

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #f3f4f6;
  color: #111827;
  font-family:
    Inter,
    Pretendard,
    -apple-system,
    BlinkMacSystemFont,
    system-ui,
    sans-serif;
}

button,
input {
  font: inherit;
}

.app {
  width: min(100%, 1080px);
  margin: 0 auto;
  padding: 48px 20px 80px;
}

.app__header {
  margin-bottom: 32px;
}

.app__eyebrow {
  margin: 0 0 8px;
  color: #2563eb;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.app__title {
  margin: 0;
  font-size: 36px;
  line-height: 1.2;
  letter-spacing: -0.04em;
}

.app__description {
  max-width: 720px;
  margin: 14px 0 0;
  color: #6b7280;
  font-size: 15px;
  line-height: 1.7;
}

.example-section {
  padding: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.04);
}

.example-section + .example-section {
  margin-top: 20px;
}

.example-section__header {
  margin-bottom: 18px;
}

.example-section__title {
  margin: 0;
  font-size: 20px;
  line-height: 1.4;
  letter-spacing: -0.02em;
}

.example-section__description {
  margin: 6px 0 0;
  color: #6b7280;
  font-size: 14px;
  line-height: 1.6;
}

.example-result {
  margin: 14px 0 0;
  color: #4b5563;
  font-size: 14px;
  line-height: 1.6;
}

.example-result strong {
  color: #111827;
}

.tag-input-example {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.tag-input-example__control {
  display: flex;
  gap: 8px;
  width: 100%;
  max-width: 420px;
}

.tag-input-example__input {
  width: 100%;
  min-width: 0;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background: #ffffff;
  color: #111827;
  outline: none;
}

.tag-input-example__input:focus {
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
}

.tag-input-example__button {
  flex: 0 0 auto;
  height: 40px;
  padding: 0 14px;
  border: 0;
  border-radius: 10px;
  background: #2563eb;
  color: #ffffff;
  font-weight: 700;
  cursor: pointer;
}

.tag-input-example__button:hover {
  background: #1d4ed8;
}

@media (max-width: 640px) {
  .app {
    padding: 32px 14px 56px;
  }

  .app__title {
    font-size: 28px;
  }

  .example-section {
    padding: 18px;
    border-radius: 14px;
  }

  .tag-input-example__control {
    max-width: none;
  }
}
    </style>