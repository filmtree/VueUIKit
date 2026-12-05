<!-- src/views/TooltipView.vue -->
<script setup lang="ts">
import Tooltip from '/src/components/tooltip/Tooltip.vue'
import TooltipPortal from '/src/components/tooltip/TooltipPortal.vue'

/**
 * 위치별 Tooltip 예제를 반복 렌더링하기 위한 목록입니다.
 */
const placements = [
  {
    placement: 'top',
    label: 'Top',
    content: '위쪽에 표시되는 Tooltip입니다.',
  },
  {
    placement: 'right',
    label: 'Right',
    content: '오른쪽에 표시되는 Tooltip입니다.',
  },
  {
    placement: 'bottom',
    label: 'Bottom',
    content: '아래쪽에 표시되는 Tooltip입니다.',
  },
  {
    placement: 'left',
    label: 'Left',
    content: '왼쪽에 표시되는 Tooltip입니다.',
  },
] as const
</script>

<template>
  <main class="tooltip-page">
    <header class="tooltip-page__header">
      <p class="tooltip-page__eyebrow">
        Components
      </p>

      <h1 class="tooltip-page__title">
        Tooltip
      </h1>

      <p class="tooltip-page__description">
        짧은 도움말, 버튼 설명, 폼 안내, overflow 영역 대응 예제를 한 페이지에서 확인할 수 있습니다.
      </p>
    </header>

    <!-- 기본 Tooltip -->
    <section class="tooltip-section">
      <div class="tooltip-section__header">
        <h2 class="tooltip-section__title">
          기본 Tooltip
        </h2>

        <p class="tooltip-section__description">
          버튼이나 텍스트에 짧은 설명을 붙일 때 사용합니다.
        </p>
      </div>

      <div class="tooltip-example">
        <Tooltip content="삭제하면 복구할 수 없습니다.">
          <button
            type="button"
            class="tooltip-button tooltip-button--danger"
          >
            삭제
          </button>
        </Tooltip>

        <Tooltip content="저장하기">
          <button
            type="button"
            class="tooltip-button tooltip-button--primary"
          >
            저장
          </button>
        </Tooltip>

        <Tooltip content="상세 정보를 확인합니다.">
          <button
            type="button"
            class="tooltip-button"
          >
            상세
          </button>
        </Tooltip>
      </div>
    </section>

    <!-- 위치별 Tooltip -->
    <section class="tooltip-section">
      <div class="tooltip-section__header">
        <h2 class="tooltip-section__title">
          위치별 Tooltip
        </h2>

        <p class="tooltip-section__description">
          placement 값에 따라 top, right, bottom, left 위치로 표시할 수 있습니다.
        </p>
      </div>

      <div class="tooltip-example tooltip-example--placement">
        <Tooltip
          v-for="item in placements"
          :key="item.placement"
          :content="item.content"
          :placement="item.placement"
        >
          <button
            type="button"
            class="tooltip-button"
          >
            {{ item.label }}
          </button>
        </Tooltip>
      </div>
    </section>

    <!-- 아이콘 도움말 Tooltip -->
    <section class="tooltip-section">
      <div class="tooltip-section__header">
        <h2 class="tooltip-section__title">
          아이콘 도움말 Tooltip
        </h2>

        <p class="tooltip-section__description">
          폼 라벨 옆에 보조 설명을 제공할 때 자주 사용하는 형태입니다.
        </p>
      </div>

      <div class="tooltip-form-card">
        <label class="tooltip-label">
          <span>비밀번호</span>

          <Tooltip content="비밀번호는 영문, 숫자 조합으로 8자 이상 입력해주세요.">
            <button
              type="button"
              class="tooltip-help-button"
              aria-label="비밀번호 조건 안내"
            >
              ?
            </button>
          </Tooltip>
        </label>

        <input
          type="password"
          class="tooltip-input"
          placeholder="비밀번호를 입력하세요"
        />

        <p class="tooltip-help-text">
          영문, 숫자 조합으로 8자 이상 입력해주세요.
        </p>
      </div>
    </section>

    <!-- 클릭으로 여는 Tooltip -->
    <section class="tooltip-section">
      <div class="tooltip-section__header">
        <h2 class="tooltip-section__title">
          클릭 Tooltip
        </h2>

        <p class="tooltip-section__description">
          모바일 환경이나 도움말 버튼처럼 클릭으로 열고 닫아야 하는 경우에 사용합니다.
        </p>
      </div>

      <div class="tooltip-example">
        <Tooltip
          content="클릭하면 열리고 다시 클릭하면 닫힙니다. ESC 키로도 닫을 수 있습니다."
          placement="bottom"
          trigger="click"
          :max-width="280"
        >
          <button
            type="button"
            class="tooltip-button tooltip-button--primary"
          >
            도움말 보기
          </button>
        </Tooltip>
      </div>
    </section>

    <!-- 비활성 버튼 Tooltip -->
    <section class="tooltip-section">
      <div class="tooltip-section__header">
        <h2 class="tooltip-section__title">
          비활성 버튼 Tooltip
        </h2>

        <p class="tooltip-section__description">
          disabled 버튼은 이벤트가 제한될 수 있으므로 span으로 감싸서 Tooltip 대상이 되도록 처리합니다.
        </p>
      </div>

      <div class="tooltip-example">
        <Tooltip content="필수 항목을 입력해야 저장할 수 있습니다.">
          <span class="tooltip-disabled-wrapper">
            <button
              type="button"
              class="tooltip-button"
              disabled
            >
              저장
            </button>
          </span>
        </Tooltip>

        <Tooltip content="관리자 권한이 필요합니다.">
          <span class="tooltip-disabled-wrapper">
            <button
              type="button"
              class="tooltip-button tooltip-button--danger"
              disabled
            >
              삭제
            </button>
          </span>
        </Tooltip>
      </div>
    </section>

    <!-- 긴 문장 Tooltip -->
    <section class="tooltip-section">
      <div class="tooltip-section__header">
        <h2 class="tooltip-section__title">
          긴 문장 Tooltip
        </h2>

        <p class="tooltip-section__description">
          maxWidth를 사용하면 긴 문장의 Tooltip 너비를 조절할 수 있습니다.
        </p>
      </div>

      <div class="tooltip-example">
        <Tooltip
          content="이 옵션을 선택하면 주문 완료 후에는 배송지를 변경할 수 없습니다. 신중하게 확인한 뒤 선택해주세요."
          placement="top"
          :max-width="320"
        >
          <button
            type="button"
            class="tooltip-button"
          >
            배송 옵션 안내
          </button>
        </Tooltip>

        <Tooltip
          content="자동 결제를 설정하면 다음 결제일부터 등록된 결제수단으로 자동 청구됩니다."
          placement="bottom"
          :max-width="260"
        >
          <button
            type="button"
            class="tooltip-button"
          >
            자동 결제 안내
          </button>
        </Tooltip>
      </div>
    </section>

    <!-- Portal Tooltip -->
    <section class="tooltip-section">
      <div class="tooltip-section__header">
        <h2 class="tooltip-section__title">
          Portal Tooltip
        </h2>

        <p class="tooltip-section__description">
          부모 요소의 overflow 영향을 받지 않도록 body에 Tooltip을 렌더링합니다.
        </p>
      </div>

      <div class="tooltip-example">
        <TooltipPortal content="body에 렌더링되기 때문에 부모 영역에 잘리지 않습니다.">
          <button
            type="button"
            class="tooltip-button tooltip-button--primary"
          >
            Portal Tooltip
          </button>
        </TooltipPortal>

        <TooltipPortal
          content="스크롤이나 리사이즈가 발생해도 위치를 다시 계산합니다."
          placement="bottom"
        >
          <button
            type="button"
            class="tooltip-button"
          >
            위치 재계산
          </button>
        </TooltipPortal>
      </div>
    </section>

    <!-- overflow hidden 영역에서 Portal Tooltip -->
    <section class="tooltip-section">
      <div class="tooltip-section__header">
        <h2 class="tooltip-section__title">
          overflow 영역 예제
        </h2>

        <p class="tooltip-section__description">
          카드, 테이블, 모달처럼 overflow hidden이 적용된 영역에서는 TooltipPortal을 사용하면 안정적입니다.
        </p>
      </div>

      <div class="tooltip-overflow-card">
        <div class="tooltip-overflow-card__content">
          <p class="tooltip-overflow-card__title">
            제한된 카드 영역
          </p>

          <p class="tooltip-overflow-card__text">
            이 박스는 overflow hidden이 적용되어 있습니다.
          </p>

          <TooltipPortal
            content="부모가 overflow hidden이어도 body에 렌더링되기 때문에 잘리지 않습니다."
            placement="top"
          >
            <button
              type="button"
              class="tooltip-button tooltip-button--primary"
            >
              상세보기
            </button>
          </TooltipPortal>
        </div>
      </div>
    </section>

    <!-- 테이블 안 TooltipPortal -->
    <section class="tooltip-section">
      <div class="tooltip-section__header">
        <h2 class="tooltip-section__title">
          테이블 안 TooltipPortal
        </h2>

        <p class="tooltip-section__description">
          테이블 셀 안에서 설명이 잘리는 문제를 피할 수 있습니다.
        </p>
      </div>

      <div class="tooltip-table-wrap">
        <table class="tooltip-table">
          <thead>
            <tr>
              <th>항목</th>
              <th>상태</th>
              <th>도움말</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>주문 상태</td>
              <td>
                <span class="tooltip-badge">
                  배송 준비
                </span>
              </td>
              <td>
                <TooltipPortal
                  content="결제가 완료되었고 상품을 포장하는 단계입니다."
                  placement="top"
                >
                  <button
                    type="button"
                    class="tooltip-small-button"
                  >
                    보기
                  </button>
                </TooltipPortal>
              </td>
            </tr>

            <tr>
              <td>환불 상태</td>
              <td>
                <span class="tooltip-badge tooltip-badge--gray">
                  검토 중
                </span>
              </td>
              <td>
                <TooltipPortal
                  content="담당자가 환불 가능 여부를 확인하고 있습니다."
                  placement="left"
                >
                  <button
                    type="button"
                    class="tooltip-small-button"
                  >
                    보기
                  </button>
                </TooltipPortal>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</template>

<style scoped>
.tooltip-page {
  width: 100%;
  max-width: 1080px;
  margin: 0 auto;
  padding: 48px 24px 80px;
  color: #111827;
}

.tooltip-page__header {
  margin-bottom: 32px;
}

.tooltip-page__eyebrow {
  margin: 0 0 8px;
  color: #2563eb;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.tooltip-page__title {
  margin: 0;
  font-size: 34px;
  font-weight: 800;
  line-height: 1.2;
}

.tooltip-page__description {
  max-width: 720px;
  margin: 12px 0 0;
  color: #6b7280;
  font-size: 15px;
  line-height: 1.7;
}

.tooltip-section {
  padding: 28px;
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 12px 30px rgba(15, 23, 42, 0.05);
}

.tooltip-section + .tooltip-section {
  margin-top: 24px;
}

.tooltip-section__header {
  margin-bottom: 28px;
}

.tooltip-section__title {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  line-height: 1.35;
}

.tooltip-section__description {
  margin: 8px 0 0;
  color: #6b7280;
  font-size: 14px;
  line-height: 1.7;
}

.tooltip-example {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  min-height: 80px;
}

.tooltip-example--placement {
  justify-content: center;
  padding: 48px 24px;
}

.tooltip-button {
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background: #ffffff;
  color: #111827;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    box-shadow 0.15s ease;
}

.tooltip-button:hover:not(:disabled) {
  border-color: #9ca3af;
  background: #f9fafb;
}

.tooltip-button:focus-visible {
  outline: 3px solid rgba(37, 99, 235, 0.25);
  outline-offset: 2px;
}

.tooltip-button:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}

.tooltip-button--primary {
  border-color: #2563eb;
  background: #2563eb;
  color: #ffffff;
}

.tooltip-button--primary:hover:not(:disabled) {
  border-color: #1d4ed8;
  background: #1d4ed8;
}

.tooltip-button--danger {
  border-color: #dc2626;
  background: #dc2626;
  color: #ffffff;
}

.tooltip-button--danger:hover:not(:disabled) {
  border-color: #b91c1c;
  background: #b91c1c;
}

.tooltip-form-card {
  max-width: 420px;
  padding: 24px;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  background: #f9fafb;
}

.tooltip-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  color: #111827;
  font-size: 14px;
  font-weight: 700;
}

.tooltip-help-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 1px solid #d1d5db;
  border-radius: 999px;
  background: #ffffff;
  color: #4b5563;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
}

.tooltip-help-button:focus-visible {
  outline: 3px solid rgba(37, 99, 235, 0.25);
  outline-offset: 2px;
}

.tooltip-input {
  width: 100%;
  min-height: 42px;
  box-sizing: border-box;
  padding: 0 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background: #ffffff;
  color: #111827;
  font-size: 14px;
}

.tooltip-input:focus {
  border-color: #2563eb;
  outline: none;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

.tooltip-help-text {
  margin: 8px 0 0;
  color: #6b7280;
  font-size: 13px;
  line-height: 1.5;
}

.tooltip-disabled-wrapper {
  display: inline-flex;
}

.tooltip-overflow-card {
  width: 100%;
  overflow: hidden;
  border: 1px solid #d1d5db;
  border-radius: 16px;
  background: #f9fafb;
}

.tooltip-overflow-card__content {
  width: 420px;
  padding: 24px;
}

.tooltip-overflow-card__title {
  margin: 0;
  color: #111827;
  font-size: 16px;
  font-weight: 800;
}

.tooltip-overflow-card__text {
  margin: 8px 0 20px;
  color: #6b7280;
  font-size: 14px;
  line-height: 1.6;
}

.tooltip-table-wrap {
  max-width: 100%;
  overflow: auto;
  border: 1px solid #e5e7eb;
  border-radius: 14px;
}

.tooltip-table {
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
  background: #ffffff;
}

.tooltip-table th,
.tooltip-table td {
  padding: 14px 16px;
  border-bottom: 1px solid #e5e7eb;
  text-align: left;
  font-size: 14px;
}

.tooltip-table th {
  background: #f9fafb;
  color: #374151;
  font-weight: 800;
}

.tooltip-table tbody tr:last-child td {
  border-bottom: 0;
}

.tooltip-badge {
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: #dbeafe;
  color: #1d4ed8;
  font-size: 12px;
  font-weight: 800;
}

.tooltip-badge--gray {
  background: #f3f4f6;
  color: #4b5563;
}

.tooltip-small-button {
  min-height: 32px;
  padding: 0 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: #ffffff;
  color: #111827;
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
}

.tooltip-small-button:hover {
  background: #f9fafb;
}

.tooltip-small-button:focus-visible {
  outline: 3px solid rgba(37, 99, 235, 0.25);
  outline-offset: 2px;
}

@media (max-width: 640px) {
  .tooltip-page {
    padding: 32px 16px 64px;
  }

  .tooltip-page__title {
    font-size: 28px;
  }

  .tooltip-section {
    padding: 22px 18px;
  }

  .tooltip-example--placement {
    justify-content: flex-start;
    padding: 32px 0;
  }
}
</style>