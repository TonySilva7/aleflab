"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isActiveRoute } from "@/shared/lib/isActiveRoute";

/** A link of the menu of the header: the page that is open is marked with a line and aria-current. */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const isActive = isActiveRoute(href, usePathname());
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`rounded-sm text-sm whitespace-nowrap underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
        isActive
          ? "underline decoration-foreground decoration-2"
          : "hover:underline hover:decoration-border hover:decoration-2"
      }`}
    >
      {children}
    </Link>
  );
}
