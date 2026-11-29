import { useSyncExternalStore } from "react";
import { useAuthStore } from "@/stores/auth-store";

// 서버에서는 저장소가 없어 persist API가 붙지 않으므로 optional chaining으로 읽는다.
const subscribe = (onStoreChange: () => void) =>
  useAuthStore.persist?.onFinishHydration(onStoreChange) ?? (() => {});
const getSnapshot = () => useAuthStore.persist?.hasHydrated() ?? false;
// 서버 렌더링과 hydration 중에는 항상 false라서 서버 HTML과 첫 클라이언트 렌더가 같다.
const getServerSnapshot = () => false;

/**
 * localStorage에 저장된 토큰을 store로 불러왔는지 여부.
 * false인 동안에는 accessToken이 null이어도 "로그아웃 상태"가 아니라 "아직 모름"이다.
 */
export function useAuthHydrated() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
