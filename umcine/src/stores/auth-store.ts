import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AuthStore {
  accessToken: string | null;
  setAccessToken: (accessToken: string | null) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      accessToken: null,
      setAccessToken: (accessToken) => set({ accessToken }),
    }),
    {
      name: "umcine-auth-store",
      // 서버에는 window가 없어 getStorage가 throw하고, persist는 저장소 없이 동작한다.
      storage: createJSONStorage(() => window.localStorage),
      partialize: (state) => ({
        accessToken: state.accessToken,
      }),
      // 서버 HTML은 항상 토큰이 없는 상태로 그려진다. store를 만들 때 바로 localStorage를 읽으면
      // 클라이언트 첫 렌더만 토큰이 있는 상태가 되어 hydration 오류가 난다.
      // 그래서 hydration이 끝난 뒤 Providers에서 rehydrate()를 직접 부른다.
      skipHydration: true,
    },
  ),
);
