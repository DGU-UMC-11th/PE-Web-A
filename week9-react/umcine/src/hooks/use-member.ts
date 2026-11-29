import { useEffect, useRef } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { getMe, login, signup, updateMe } from '../api/members';
import { useAuthStore } from '../stores/auth-store';

/** 헤더와 내 정보 화면이 동일한 회원 캐시를 구독한다. */
export function useMe() {
  const token = useAuthStore(state => state.accessToken);
  return useQuery({ queryKey: ['members', 'me'], queryFn: ({ signal }) => getMe(signal), enabled: Boolean(token), staleTime: 5 * 60_000, retry: false });
}

/** 회원가입 성공 후 로그인 화면에서 완료 안내를 보여준다. */
export function useSignupMutation() {
  const router = useRouter();
  return useMutation({ mutationFn: signup, onSuccess: () => { router.push('/login?registered=true'); } });
}

/** 로그인 토큰을 저장하고 회원 정보를 새로 조회한다. */
export function useLoginMutation() {
  const router = useRouter();
  const client = useQueryClient();
  const ownedAttempt = useRef<number | null>(null);
  useEffect(() => () => {
    if (ownedAttempt.current !== null) useAuthStore.getState().cancelLogin(ownedAttempt.current);
  }, []);
  return useMutation({ mutationFn: login,
    onMutate: () => {
      const attempt = useAuthStore.getState().beginLogin();
      ownedAttempt.current = attempt;
      return attempt;
    },
    onSuccess: (response, _, attempt) => {
    if (attempt === undefined || attempt !== useAuthStore.getState().loginAttempt) return;
    if (!response.accessToken) throw new Error('로그인 응답에 토큰이 없어요.');
    useAuthStore.getState().setAccessToken(response.accessToken);
    void client.invalidateQueries({ queryKey: ['members', 'me'] });
    router.push('/');
  } });
}

/** PATCH가 반환한 최신 회원 정보로 캐시를 교체하며 추가 GET을 보내지 않는다. */
export function useUpdateMeMutation() {
  const client = useQueryClient();
  const token = useAuthStore(state => state.accessToken);
  return useMutation({ mutationFn: updateMe, onSuccess: async member => {
    if (useAuthStore.getState().accessToken !== token) return;
    await client.cancelQueries({ queryKey: ['members', 'me'], exact: true });
    if (useAuthStore.getState().accessToken === token) client.setQueryData(['members', 'me'], member);
  } });
}
