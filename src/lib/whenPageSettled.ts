/**
 * Run `fn` once the page has settled after its first paint: after the window
 * load event, a further `delayMs`, and then an idle moment.
 *
 * For prefetches and checks that should never share the network with what the
 * visitor is waiting to see. "Idle" alone is not enough: a prerendered page
 * fires load before React has drawn it, and the browser is idle within
 * milliseconds on a fast machine, so idle-time downloads used to start while a
 * phone was still fetching the page's own code. Returns a cancel function.
 */
export function whenPageSettled(fn: () => void, delayMs = 2000): () => void {
  let cancelled = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let idleId: number | undefined;
  const idle = () => {
    if (cancelled) return;
    if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(() => !cancelled && fn(), { timeout: 2000 });
    else fn();
  };
  const afterLoad = () => {
    timer = setTimeout(idle, delayMs);
  };
  if (document.readyState === "complete") afterLoad();
  else window.addEventListener("load", afterLoad, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", afterLoad);
    if (timer) clearTimeout(timer);
    if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
  };
}
