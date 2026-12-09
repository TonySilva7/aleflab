"use client";

import type { ReactNode } from "react";
import { useIsClient } from "@/shared/hooks/useIsClient";

interface ClientOnlyProps {
  children: ReactNode;
  /** Shown on the server and while hydrating. */
  fallback: ReactNode;
}

export function ClientOnly({ children, fallback }: ClientOnlyProps) {
  return useIsClient() ? children : fallback;
}
