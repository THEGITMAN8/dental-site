"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";

import type { ServiceId } from "@/lib/content";

type SiteUiContextValue = {
  bookOpen: boolean;
  bookNonce: number;
  openBook: (prefillServiceId?: ServiceId) => void;
  closeBook: () => void;
  bookPrefillServiceId: ServiceId | undefined;
  serviceSheetId: ServiceId | null;
  openServiceSheet: (id: ServiceId) => void;
  closeServiceSheet: () => void;
};

const SiteUiContext = createContext<SiteUiContextValue | null>(null);

export function SiteUiProvider({ children }: { children: React.ReactNode }) {
  const [bookOpen, setBookOpen] = useState(false);
  const [bookNonce, setBookNonce] = useState(0);
  const [bookPrefillServiceId, setBookPrefillServiceId] = useState<
    ServiceId | undefined
  >(undefined);
  const [serviceSheetId, setServiceSheetId] = useState<ServiceId | null>(null);

  const openBook = useCallback((prefillServiceId?: ServiceId) => {
    setBookPrefillServiceId(prefillServiceId);
    setBookNonce((n) => n + 1);
    setBookOpen(true);
  }, []);

  const closeBook = useCallback(() => {
    setBookOpen(false);
    setBookPrefillServiceId(undefined);
  }, []);

  const openServiceSheet = useCallback((id: ServiceId) => {
    setServiceSheetId(id);
  }, []);

  const closeServiceSheet = useCallback(() => {
    setServiceSheetId(null);
  }, []);

  const value = useMemo(
    () => ({
      bookOpen,
      bookNonce,
      openBook,
      closeBook,
      bookPrefillServiceId,
      serviceSheetId,
      openServiceSheet,
      closeServiceSheet,
    }),
    [
      bookOpen,
      bookNonce,
      openBook,
      closeBook,
      bookPrefillServiceId,
      serviceSheetId,
      openServiceSheet,
      closeServiceSheet,
    ],
  );

  return (
    <SiteUiContext.Provider value={value}>{children}</SiteUiContext.Provider>
  );
}

export function useSiteUi() {
  const ctx = useContext(SiteUiContext);
  if (!ctx) {
    throw new Error("useSiteUi must be used within SiteUiProvider");
  }
  return ctx;
}
