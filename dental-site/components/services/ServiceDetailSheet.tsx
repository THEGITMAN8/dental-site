"use client";

import { useSiteUi } from "@/components/providers/SiteUiProvider";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { getServiceById } from "@/lib/content";

export function ServiceDetailSheet() {
  const { serviceSheetId, closeServiceSheet, openBook } = useSiteUi();
  const open = Boolean(serviceSheetId);
  const service = serviceSheetId ? getServiceById(serviceSheetId) : undefined;

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (!next) closeServiceSheet();
      }}
    >
      <SheetContent side="right" className="w-full gap-0 p-0 sm:max-w-md">
        {service ? (
          <>
            <SheetHeader className="border-b border-border p-6 text-left">
              <SheetTitle className="font-heading text-2xl leading-tight">
                {service.title}
              </SheetTitle>
              <SheetDescription className="text-base">
                {service.short}
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-4 p-6 text-sm leading-relaxed text-muted-foreground">
              <p>{service.description}</p>
              <p>
                <span className="font-medium text-foreground">Typical visit: </span>
                {service.duration}
              </p>
            </div>
            <SheetFooter className="border-t border-border p-6 sm:flex-row sm:justify-end">
              <Button variant="outline" onClick={() => closeServiceSheet()}>
                Close
              </Button>
              <Button
                onClick={() => {
                  closeServiceSheet();
                  openBook(service.id);
                }}
              >
                Request this service
              </Button>
            </SheetFooter>
          </>
        ) : null}
      </SheetContent>
    </Sheet>
  );
}
