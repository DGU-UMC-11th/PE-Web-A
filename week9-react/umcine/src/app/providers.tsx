'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { createQueryClient } from '../api/query-client';
import { useAuthStore } from '../stores/auth-store';
const AuthReady = createContext(false);
export const useAuthReady = () => useContext(AuthReady);
/** 클라이언트 마운트 후에만 저장된 인증 정보를 복구한다. */
export function Providers({ children }: { children: React.ReactNode }) {
 const [client] = useState(createQueryClient);
 const [ready, setReady] = useState(false);
 useEffect(() => {
  const unsubscribe = useAuthStore.subscribe((state, previous) => {
   if (state.accessToken === previous.accessToken) return;
   const filters = { predicate: (query: { queryKey: readonly unknown[] }) => ['members', 'favorites', 'ratings'].includes(String(query.queryKey[0])) };
   void client.cancelQueries(filters);
   client.removeQueries(filters);
  });
  void Promise.resolve(useAuthStore.persist?.rehydrate()).then(() => setReady(true));
  return unsubscribe;
 }, [client]);
 return <QueryClientProvider client={client}><AuthReady.Provider value={ready}>{children}</AuthReady.Provider></QueryClientProvider>;
}
