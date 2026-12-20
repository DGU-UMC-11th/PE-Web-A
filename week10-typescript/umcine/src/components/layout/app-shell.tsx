"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "./header";
export function AppShell({ children, footer }: { children: ReactNode; footer: ReactNode }) {
 const path = usePathname();
 return <div className="flex min-h-screen flex-col bg-gray-50"><Header />{children}{!["/login", "/signup", "/me/edit"].includes(path) && footer}</div>;
}
