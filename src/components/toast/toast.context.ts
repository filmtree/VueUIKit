import type { InjectionKey } from "vue";
import type { ToastContextValue } from "./toast.types";

/**
 * Vue provide/inject에서 사용할 Toast Context Key입니다.
 *
 * React의 createContext 역할을 Vue에서는 InjectionKey로 처리합니다.
 */
export const ToastContextKey: InjectionKey<ToastContextValue> =
  Symbol("ToastContext");
