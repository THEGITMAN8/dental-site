"use client";

import { SiteUiProvider } from "@/components/providers/SiteUiProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <SiteUiProvider>
      <SmoothScroll>{children}</SmoothScroll>
    </SiteUiProvider>
  );
}
