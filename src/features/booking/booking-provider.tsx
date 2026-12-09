"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { BookingPrefill } from "./defaults";

interface BookingContextValue {
  open: boolean;
  prefill: BookingPrefill;
  /** Bumps on every open so the form remounts with fresh defaults. */
  session: number;
  openBooking: (prefill: BookingPrefill) => void;
  setOpen: (open: boolean) => void;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({ type: "HOTEL" });
  const [session, setSession] = useState(0);

  const openBooking = useCallback((next: BookingPrefill) => {
    setPrefill(next);
    setSession((s) => s + 1);
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ open, prefill, session, openBooking, setOpen }), [open, prefill, session, openBooking]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside <BookingProvider>");
  return ctx;
}
