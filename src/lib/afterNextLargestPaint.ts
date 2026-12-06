/**
 * Run `fn` once the content just committed has reached the screen: when the
 * browser reports the next largest-contentful-paint entry (the panel's
 * description or title), or after a short timer where LCP is not reported
 * (Safari) or nothing new is larger. requestAnimationFrame alone fires before
 * the frame is shown, which would start the catalogue download ahead of the
 * paint it should follow.
 */
export function afterNextLargestPaint(fn: () => void): () => void {
  let done = false;
  let observer: PerformanceObserver | undefined;
  const timers: ReturnType<typeof setTimeout>[] = [];
  const run = () => {
    if (done) return;
    done = true;
    observer?.disconnect();
    timers.forEach(clearTimeout);
    fn();
  };
  if (typeof PerformanceObserver !== "undefined" && PerformanceObserver.supportedEntryTypes?.includes("largest-contentful-paint")) {
    // A short margin: Chrome can deliver the entry a few milliseconds before
    // the paint time it reports.
    observer = new PerformanceObserver(() => timers.push(setTimeout(run, 100)));
    observer.observe({ type: "largest-contentful-paint" });
    timers.push(setTimeout(run, 1500));
  } else {
    timers.push(setTimeout(run, 100));
  }
  return () => {
    done = true;
    observer?.disconnect();
    timers.forEach(clearTimeout);
  };
}
