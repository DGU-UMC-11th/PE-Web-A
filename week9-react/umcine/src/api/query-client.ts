import { QueryClient } from '@tanstack/react-query';

/** 서버 요청 사이에 캐시를 공유하지 않도록 인스턴스를 생성한다. */
export function createQueryClient() {
  return new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 60_000, gcTime: 300_000 }, mutations: { retry: false } } });
}
