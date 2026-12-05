import { inject } from "vue";

import { ToastContextKey } from "./toast.context";

/**
 * Toast를 사용하기 위한 composable입니다.
 *
 * ToastProvider 내부에서만 사용할 수 있습니다.
 */
export function useToast() {
  const context = inject(ToastContextKey);

  if (!context) {
    throw new Error("useToast는 ToastProvider 내부에서만 사용할 수 있습니다.");
  }

  return context;
}
