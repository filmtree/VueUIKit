import type { VNodeChild } from "vue";

/**
 * Toast의 상태 타입입니다.
 */
export type ToastType = "success" | "error" | "warning" | "info";

/**
 * Toast가 화면에 표시될 위치입니다.
 */
export type ToastPosition =
  | "top-right"
  | "top-left"
  | "top-center"
  | "bottom-right"
  | "bottom-left"
  | "bottom-center";

/**
 * 화면에 표시되는 Toast 데이터입니다.
 */
export type ToastData = {
  id: string;
  type: ToastType;
  message: VNodeChild;
  duration: number;
};

/**
 * Toast 호출 시 사용할 수 있는 옵션입니다.
 */
export type ToastOptions = {
  duration?: number;
};

/**
 * 외부 컴포넌트에서 사용할 Toast API입니다.
 */
export type ToastApi = {
  show: (type: ToastType, message: VNodeChild, options?: ToastOptions) => void;

  success: (message: VNodeChild, options?: ToastOptions) => void;
  error: (message: VNodeChild, options?: ToastOptions) => void;
  warning: (message: VNodeChild, options?: ToastOptions) => void;
  info: (message: VNodeChild, options?: ToastOptions) => void;
};

/**
 * provide/inject로 공유할 Toast Context 값입니다.
 */
export type ToastContextValue = {
  toast: ToastApi;
  removeToast: (id: string) => void;
};
