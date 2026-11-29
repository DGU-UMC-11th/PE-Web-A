import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface AuthStore {
  accessToken: string | null;
  loginAttempt: number;
  beginLogin: () => number;
  cancelLogin: (attempt: number) => void;
  setAccessToken: (token: string | null) => void;
}

export const useAuthStore = create<AuthStore>()(persist(
  (set, get) => ({
    accessToken: null,
    loginAttempt: 0,
    beginLogin: () => {
      const attempt = get().loginAttempt + 1;
      set({ loginAttempt: attempt });
      return attempt;
    },
    cancelLogin: attempt => {
      if (get().loginAttempt === attempt) set({ loginAttempt: attempt + 1 });
    },
    // 토큰 변경과 로그아웃은 진행 중인 로그인 시도도 무효화한다.
    setAccessToken: accessToken => set(state => ({ accessToken, loginAttempt: state.loginAttempt + 1 })),
  }),
  {
    name: 'umcine-auth-store',
    skipHydration: true,
    storage: createJSONStorage(() => localStorage),
    partialize: state => ({ accessToken: state.accessToken }),
    merge: (saved, current) => {
      const token = (saved as Partial<AuthStore> | null)?.accessToken;
      return { ...current, accessToken: typeof token === 'string' && token.trim() ? token : null };
    },
  },
));
