<script setup lang="ts">
    import { ref } from 'vue'
    
    import { useToast } from '/src/components/toast'
    
    /* =====================================================
     * Toast API
    ===================================================== */
    
    /**
     * Toast를 표시하기 위한 API입니다.
     *
     * ToastProvider가 App.vue에서 RouterView를 감싸고 있어야
     * 여기서 useToast를 사용할 수 있습니다.
     */
    const { toast } = useToast()
    
    /* =====================================================
     * 직접 입력 메시지 예제
    ===================================================== */
    
    /**
     * 사용자가 직접 입력할 Toast 메시지입니다.
     */
    const customMessage = ref('직접 입력한 Toast 메시지입니다.')
    
    /* =====================================================
     * 기본 Toast 예제
    ===================================================== */
    
    /**
     * 성공 Toast를 표시합니다.
     */
    const showSuccessToast = () => {
      toast.success('저장이 완료되었습니다.')
    }
    
    /**
     * 오류 Toast를 표시합니다.
     */
    const showErrorToast = () => {
      toast.error('오류가 발생했습니다.')
    }
    
    /**
     * 경고 Toast를 표시합니다.
     */
    const showWarningToast = () => {
      toast.warning('입력값을 확인해주세요.')
    }
    
    /**
     * 정보 Toast를 표시합니다.
     */
    const showInfoToast = () => {
      toast.info('새로운 알림이 있습니다.')
    }
    
    /* =====================================================
     * 옵션 Toast 예제
    ===================================================== */
    
    /**
     * 5초 뒤에 사라지는 Toast를 표시합니다.
     */
    const showCustomDurationToast = () => {
      toast.success('5초 뒤에 사라지는 Toast입니다.', {
        duration: 5000,
      })
    }
    
    /**
     * 직접 입력한 메시지를 Toast로 표시합니다.
     */
    const showCustomMessageToast = () => {
      toast.info(customMessage.value || '메시지를 입력해주세요.')
    }
    
    /**
     * 여러 Toast를 연속으로 표시합니다.
     */
    const showMultipleToasts = () => {
      toast.success('첫 번째 알림입니다.')
      toast.info('두 번째 알림입니다.')
      toast.warning('세 번째 알림입니다.')
    }
    </script>
    
    <template>
      <main class="app">
        <header class="app__header">
          <p class="app__eyebrow">
            UI Components
          </p>
    
          <h1 class="app__title">
            Toast 예제 모음
          </h1>
    
          <p class="app__description">
            성공, 오류, 경고, 정보 메시지와 자동 닫힘 시간 설정,
            입력값 Toast, 여러 개의 Toast 표시까지 한 페이지에서 확인하는 예제입니다.
          </p>
        </header>
    
        <section class="example-section">
          <div class="example-section__header">
            <h2 class="example-section__title">
              기본 Toast
            </h2>
    
            <p class="example-section__description">
              버튼을 클릭하면 화면 오른쪽 위에 Toast 메시지가 표시됩니다.
            </p>
          </div>
    
          <div class="example-buttons">
            <button
              type="button"
              class="example-button"
              @click="showSuccessToast"
            >
              Success
            </button>
    
            <button
              type="button"
              class="example-button example-button--danger"
              @click="showErrorToast"
            >
              Error
            </button>
    
            <button
              type="button"
              class="example-button example-button--warning"
              @click="showWarningToast"
            >
              Warning
            </button>
    
            <button
              type="button"
              class="example-button example-button--info"
              @click="showInfoToast"
            >
              Info
            </button>
          </div>
        </section>
    
        <section class="example-section">
          <div class="example-section__header">
            <h2 class="example-section__title">
              자동 닫힘 시간 설정
            </h2>
    
            <p class="example-section__description">
              duration 옵션을 사용하면 Toast마다 사라지는 시간을 다르게 설정할 수 있습니다.
            </p>
          </div>
    
          <button
            type="button"
            class="example-button"
            @click="showCustomDurationToast"
          >
            5초 Toast 열기
          </button>
        </section>
    
        <section class="example-section">
          <div class="example-section__header">
            <h2 class="example-section__title">
              입력값으로 Toast 표시
            </h2>
    
            <p class="example-section__description">
              사용자가 입력한 값을 Toast 메시지로 표시하는 예제입니다.
            </p>
          </div>
    
          <div class="example-form-row">
            <input
              v-model="customMessage"
              class="example-input"
              type="text"
              placeholder="Toast 메시지를 입력하세요."
            />
    
            <button
              type="button"
              class="example-button"
              @click="showCustomMessageToast"
            >
              Toast 표시
            </button>
          </div>
        </section>
    
        <section class="example-section">
          <div class="example-section__header">
            <h2 class="example-section__title">
              여러 Toast 표시
            </h2>
    
            <p class="example-section__description">
              여러 개의 Toast가 동시에 표시될 때의 동작을 확인합니다.
            </p>
          </div>
    
          <button
            type="button"
            class="example-button"
            @click="showMultipleToasts"
          >
            Toast 여러 개 열기
          </button>
        </section>
      </main>
    </template>
    
    <style scoped>
    * {
      box-sizing: border-box;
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
    
    .example-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    
    .example-form-row {
      display: flex;
      gap: 8px;
    }
    
    .example-input {
      flex: 1;
      min-width: 0;
      height: 40px;
      padding: 0 12px;
      border: 1px solid #d1d5db;
      border-radius: 10px;
      background: #ffffff;
      color: #111827;
      font-size: 14px;
    }
    
    .example-input:focus {
      outline: 2px solid #2563eb;
      outline-offset: 2px;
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
    
    .example-button--danger {
      background: #dc2626;
    }
    
    .example-button--danger:hover {
      background: #b91c1c;
    }
    
    .example-button--warning {
      background: #d97706;
    }
    
    .example-button--warning:hover {
      background: #b45309;
    }
    
    .example-button--info {
      background: #0891b2;
    }
    
    .example-button--info:hover {
      background: #0e7490;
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
    
      .example-form-row {
        flex-direction: column;
      }
    }
    </style>