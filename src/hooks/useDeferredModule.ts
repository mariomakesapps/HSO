import { startTransition, useEffect, useState } from "react";
import { afterNextLargestPaint } from "@/lib/afterNextLargestPaint";
import { hasAppNavigated } from "@/hooks/useProgressiveList";

/**
 * A page's catalogue-dependent part, loaded after its top section paints.
 *
 * Listing, category, subject and state pages draw their top section (title,
 * intro, at-a-glance text) from data embedded in their prerendered HTML, so it
 * needs only the main bundle. The rest of the page lives in a separate module
 * that brings in the catalogue (about 400 KB); this loads it:
 *
 * - right after the top section's largest paint when that section was drawn
 *   without it (`afterPaint`) on the page the visitor landed on, so the
 *   download does not compete with that paint;
 * - at once otherwise (after an in-app navigation, or with nothing to draw yet).
 *
 * The switch to the loaded module is a transition, so React renders the lower
 * page in short slices. Returns undefined until the module is loaded.
 */
export function deferredModule<T>(load: () => Promise<T>) {
  let loaded: T | undefined;
  let loading: Promise<T> | undefined;
  const get = () => (loading ??= load().then((m) => (loaded = m)));

  return function useDeferredModule(afterPaint: boolean): T | undefined {
    const [mod, setMod] = useState<T | undefined>(loaded);
    useEffect(() => {
      if (mod) return;
      let active = true;
      const start = () => void get().then((m) => active && startTransition(() => setMod(m)));
      // Only the page the visitor landed on waits for its paint: after an in-app
      // navigation Chrome no longer reports largest paints (they stop at the
      // first input), and the visitor is waiting for the page they asked for.
      if (!afterPaint || hasAppNavigated()) {
        start();
        return () => {
          active = false;
        };
      }
      const cancel = afterNextLargestPaint(start);
      return () => {
        active = false;
        cancel();
      };
    }, [mod, afterPaint]);
    return mod;
  };
}
