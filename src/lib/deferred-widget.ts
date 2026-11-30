type WidgetWindow = Pick<Window, "setTimeout" | "clearTimeout" | "addEventListener" | "removeEventListener">;

// Start once on page load, first interaction, or the bounded idle delay.
export function scheduleWidgetLoad(start: () => void, target: WidgetWindow, readyState: DocumentReadyState) {
  let started = false;
  const detach = () => {
    target.clearTimeout(timer);
    target.removeEventListener("load", run);
    target.removeEventListener("pointerdown", run);
    target.removeEventListener("keydown", run);
  };
  const run = () => {
    if (started) return;
    started = true;
    detach();
    start();
  };
  const timer = target.setTimeout(run, 3000);
  if (readyState !== "complete") target.addEventListener("load", run, { once: true });
  target.addEventListener("pointerdown", run, { once: true, passive: true });
  target.addEventListener("keydown", run, { once: true });
  return () => { started = true; detach(); };
}