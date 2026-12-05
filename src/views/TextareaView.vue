<script setup lang="ts">
import { computed, ref } from 'vue'

import Textarea from '/src/components/textarea/Textarea.vue'


/* =====================================================
 * 기본 입력값
===================================================== */

/**
 * 기본 상품 설명 입력값입니다.
 */
const description = ref('')

/**
 * 문의 내용 입력값입니다.
 */
const content = ref('')

/* =====================================================
 * 에러 메시지 예제
===================================================== */

/**
 * 소개글 입력값입니다.
 */
const intro = ref('')

/**
 * 소개글 유효성 메시지입니다.
 */
const introErrorMessage = computed(() => {
  if (!intro.value) {
    return '소개글을 입력해주세요.'
  }

  if (intro.value.length < 10) {
    return '소개글은 최소 10자 이상 입력해주세요.'
  }

  return ''
})

/* =====================================================
 * 성공 메시지 예제
===================================================== */

/**
 * 관리자 메모 입력값입니다.
 */
const memo = ref('')

/**
 * 관리자 메모 성공 메시지입니다.
 */
const memoSuccessMessage = computed(() => {
  if (memo.value.length >= 10) {
    return '입력 내용이 충분합니다.'
  }

  return ''
})

/* =====================================================
 * 높이값 직접 설정 예제
===================================================== */

/**
 * 높이 고정 textarea 값입니다.
 */
const fixedHeightContent = ref('')

/**
 * 최소/최대 높이 textarea 값입니다.
 */
const flexibleHeightContent = ref('')

/* =====================================================
 * 글자 수 제한 예제
===================================================== */

/**
 * 짧은 자기소개 입력값입니다.
 */
const profile = ref('')

/**
 * 남은 글자 수입니다.
 */
const remainingProfileCount = computed(() => {
  return 120 - profile.value.length
})

/* =====================================================
 * input / change 이벤트 예제
===================================================== */

/**
 * 이벤트 확인용 입력값입니다.
 */
const eventContent = ref('')

/**
 * input 이벤트 로그입니다.
 */
const inputLog = ref('아직 input 이벤트가 없습니다.')

/**
 * change 이벤트 로그입니다.
 */
const changeLog = ref('아직 change 이벤트가 없습니다.')

/**
 * 입력할 때마다 실행됩니다.
 */
const handleInput = (value: string) => {
  inputLog.value = `입력 중: ${value || '빈 값'}`
}

/**
 * 값 변경 후 change 이벤트가 발생할 때 실행됩니다.
 */
const handleChange = (value: string) => {
  changeLog.value = `변경 완료: ${value || '빈 값'}`
}

/* =====================================================
 * 폼 예제
===================================================== */

/**
 * 고객 문의 폼 데이터입니다.
 */
const form = ref({
  title: '',
  message: '',
  note: '',
})

/**
 * 문의 내용 에러 메시지입니다.
 */
const messageErrorMessage = computed(() => {
  if (!form.value.message) {
    return ''
  }

  if (form.value.message.length < 20) {
    return '문의 내용은 최소 20자 이상 입력해주세요.'
  }

  return ''
})

/**
 * 문의 내용을 제출합니다.
 */
const handleSubmit = () => {
  console.log('문의 폼 데이터:', form.value)
}
</script>

<template>
  <main class="app">
    <header class="app__header">
      <p class="app__eyebrow">
        UI Components
      </p>

      <h1 class="app__title">
        Textarea 예제 모음
      </h1>

      <p class="app__description">
        기본 사용, v-model, 에러 메시지, 성공 메시지, 글자 수 표시,
        높이 설정, readonly, disabled, 이벤트 처리까지 한 페이지에서 확인하는 예제입니다.
      </p>
    </header>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          기본 Textarea
        </h2>

        <p class="example-section__description">
          label, required, placeholder, helperText를 사용하는 기본 형태입니다.
        </p>
      </div>

      <Textarea
        id="description"
        v-model="description"
        label="상품 설명"
        required
        placeholder="상품 설명을 입력하세요."
        helper-text="고객에게 보여지는 설명입니다."
        full-width
      />

      <p class="example-result">
        입력값:
        <strong>{{ description || '아직 입력된 내용이 없습니다.' }}</strong>
      </p>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          v-model + 글자 수 표시
        </h2>

        <p class="example-section__description">
          maxLength와 showCount를 사용해 글자 수를 표시합니다.
        </p>
      </div>

      <Textarea
        id="content"
        v-model="content"
        label="문의 내용"
        :max-length="500"
        show-count
        resize="vertical"
        placeholder="문의 내용을 입력하세요."
        helper-text="가능한 자세히 작성해주세요."
        full-width
      />
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          에러 메시지
        </h2>

        <p class="example-section__description">
          입력값에 따라 errorMessage를 계산해서 보여주는 예제입니다.
        </p>
      </div>

      <Textarea
        id="intro"
        v-model="intro"
        label="소개글"
        :error="Boolean(introErrorMessage)"
        :error-message="introErrorMessage"
        :max-length="200"
        show-count
        placeholder="소개글을 입력하세요."
        full-width
      />
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          성공 메시지
        </h2>

        <p class="example-section__description">
          에러가 없고 조건을 만족하면 성공 메시지를 표시합니다.
        </p>
      </div>

      <Textarea
        id="memo"
        v-model="memo"
        label="관리자 메모"
        :success="Boolean(memoSuccessMessage)"
        :success-message="memoSuccessMessage"
        helper-text="최소 10자 이상 입력하면 저장할 수 있습니다."
        placeholder="관리자 메모를 입력하세요."
        full-width
      />
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          size와 resize 조합
        </h2>

        <p class="example-section__description">
          sm, md, lg 크기와 resize 옵션을 조합한 예제입니다.
        </p>
      </div>

      <div class="example-grid">
        <Textarea
          label="작은 Textarea"
          size="sm"
          resize="none"
          placeholder="resize 불가"
          helper-text="size='sm', resize='none'"
          full-width
        />

        <Textarea
          label="기본 Textarea"
          size="md"
          resize="vertical"
          placeholder="세로 resize 가능"
          helper-text="size='md', resize='vertical'"
          full-width
        />

        <Textarea
          label="큰 Textarea"
          size="lg"
          resize="both"
          placeholder="양방향 resize 가능"
          helper-text="size='lg', resize='both'"
          full-width
        />
      </div>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          높이값 직접 설정
        </h2>

        <p class="example-section__description">
          height, minHeight, maxHeight를 사용해 디자인 기준에 맞게 높이를 조정합니다.
        </p>
      </div>

      <div class="example-grid">
        <Textarea
          id="fixedHeightContent"
          v-model="fixedHeightContent"
          label="고정 높이"
          :height="160"
          resize="none"
          placeholder="높이 160px"
          helper-text="height={160}, resize='none'"
          full-width
        />

        <Textarea
          id="flexibleHeightContent"
          v-model="flexibleHeightContent"
          label="최소/최대 높이"
          :min-height="120"
          :max-height="260"
          resize="vertical"
          placeholder="최소 120px, 최대 260px"
          helper-text="minHeight={120}, maxHeight={260}"
          full-width
        />
      </div>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          글자 수 제한
        </h2>

        <p class="example-section__description">
          showCount와 maxLength를 사용해 작성 가능한 글자 수를 관리합니다.
        </p>
      </div>

      <Textarea
        id="profile"
        v-model="profile"
        label="짧은 자기소개"
        :max-length="120"
        show-count
        placeholder="자기소개를 입력하세요."
        helper-text="목록 카드에 노출되는 짧은 소개글입니다."
        full-width
      />

      <p class="example-result">
        남은 글자 수:
        <strong>{{ remainingProfileCount }}</strong>
      </p>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          readonly / disabled
        </h2>

        <p class="example-section__description">
          읽기 전용 상태와 비활성화 상태를 확인하는 예제입니다.
        </p>
      </div>

      <div class="example-grid">
        <Textarea
          label="읽기 전용"
          model-value="수정할 수 없는 내용입니다."
          readonly
          helper-text="readonly 상태입니다."
          full-width
        />

        <Textarea
          label="비활성화"
          model-value="입력할 수 없는 내용입니다."
          disabled
          helper-text="disabled 상태입니다."
          full-width
        />
      </div>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          input / change 이벤트
        </h2>

        <p class="example-section__description">
          실시간 입력 처리와 변경 완료 처리를 나눠야 할 때 사용할 수 있습니다.
        </p>
      </div>

      <Textarea
        id="eventContent"
        v-model="eventContent"
        label="이벤트 확인"
        placeholder="입력 후 포커스를 벗어나보세요."
        helper-text="input은 입력 중, change는 변경 완료 시점에 실행됩니다."
        full-width
        @input="handleInput"
        @change="handleChange"
      />

      <div class="event-log">
        <p>{{ inputLog }}</p>
        <p>{{ changeLog }}</p>
      </div>
    </section>

    <section class="example-section">
      <div class="example-section__header">
        <h2 class="example-section__title">
          폼 안에서 사용
        </h2>

        <p class="example-section__description">
          제목, 문의 내용, 내부 메모를 하나의 폼으로 구성한 예제입니다.
        </p>
      </div>

      <form
        class="example-form"
        @submit.prevent="handleSubmit"
      >
        <Textarea
          id="formTitle"
          v-model="form.title"
          label="문의 제목"
          required
          :height="80"
          resize="none"
          placeholder="문의 제목을 입력하세요."
          helper-text="간단한 제목을 입력하세요."
          full-width
        />

        <Textarea
          id="formMessage"
          v-model="form.message"
          label="문의 내용"
          required
          :error="Boolean(messageErrorMessage)"
          :error-message="messageErrorMessage"
          :max-length="1000"
          show-count
          placeholder="문의 내용을 입력하세요."
          helper-text="20자 이상 작성해주세요."
          full-width
        />

        <Textarea
          id="formNote"
          v-model="form.note"
          label="내부 메모"
          :height="120"
          resize="vertical"
          placeholder="관리자만 확인하는 메모를 입력하세요."
          full-width
        />

        <div class="example-form__actions">
          <button
            class="example-button"
            type="submit"
          >
            저장
          </button>
        </div>
      </form>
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
input,
textarea {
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
  max-width: 760px;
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

.example-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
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

.event-log {
  display: grid;
  gap: 6px;
  margin-top: 14px;
  padding: 14px;
  border-radius: 12px;
  background: #f9fafb;
  color: #4b5563;
  font-size: 13px;
  line-height: 1.6;
}

.event-log p {
  margin: 0;
}

.example-form {
  display: grid;
  gap: 18px;
}

.example-form__actions {
  display: flex;
  justify-content: flex-end;
}

.example-button {
  min-height: 40px;
  padding: 0 16px;
  border: 0;
  border-radius: 10px;
  background: #2563eb;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.example-button:hover {
  background: #1d4ed8;
}

@media (max-width: 860px) {
  .example-grid {
    grid-template-columns: 1fr;
  }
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
}
</style>