"use client";

import { BookDialog } from "@/components/book/BookDialog";
import { SiteFooter } from "@/components/nav/SiteFooter";
import { SiteHeader } from "@/components/nav/SiteHeader";
import { ServiceDetailSheet } from "@/components/services/ServiceDetailSheet";

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <SiteFooter />
      <BookDialog />
      <ServiceDetailSheet />
    </>
  );
}
