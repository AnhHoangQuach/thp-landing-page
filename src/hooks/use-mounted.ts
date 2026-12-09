"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** True after hydration; false during SSR. */
export function useMounted() {
  return useSyncExternalStore(noop, () => true, () => false);
}
