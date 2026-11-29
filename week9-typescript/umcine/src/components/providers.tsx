"use client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { queryClient } from "../config/query-client";
import { useAuthStore } from "../stores/auth-store";
const HydratedContext = createContext(false);
export const useHydrated = () => useContext(HydratedContext);
export function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(() => typeof window === "undefined" ? new QueryClient({ defaultOptions: queryClient.getDefaultOptions() }) : queryClient);
  const [ready, setReady] = useState(false);
  useEffect(() => { Promise.resolve(useAuthStore.persist.rehydrate()).then(() => setReady(true)); }, []);
  return <QueryClientProvider client={client}><HydratedContext value={ready}>{children}</HydratedContext></QueryClientProvider>;
}
