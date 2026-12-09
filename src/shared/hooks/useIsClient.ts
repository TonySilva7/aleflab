import { useSyncExternalStore } from "react";

const subscribeToNothing = () => () => {};

/**
 * False during server rendering and hydration, true afterwards. Lets a screen that
 * reads browser storage render the same markup on the server and on the first
 * client render, without an effect.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );
}
