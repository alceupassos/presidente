"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import Ticker from "./Ticker";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isTerminalHome = pathname === "/";

  if (isTerminalHome) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <Ticker />
      {children}
    </>
  );
}
