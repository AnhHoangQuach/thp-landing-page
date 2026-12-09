"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { BookingProvider } from "@/features/booking/booking-provider";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <BookingProvider>{children}</BookingProvider>
      </SmoothScroll>
    </MotionConfig>
  );
}
