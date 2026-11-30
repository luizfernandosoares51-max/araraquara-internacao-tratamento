import assert from "node:assert/strict";
import { test } from "node:test";
import { scheduleWidgetLoad } from "./deferred-widget";

function harness(readyState: DocumentReadyState = "complete") {
  const events = new EventTarget();
  let timeout: (() => void) | undefined;
  let delay = 0;
  let starts = 0;
  const target = {
    addEventListener: events.addEventListener.bind(events),
    removeEventListener: events.removeEventListener.bind(events),
    setTimeout: (handler: TimerHandler, ms?: number) => {
      assert.equal(typeof handler, "function");
      timeout = () => { if (typeof handler === "function") handler(); };
      delay = ms ?? 0;
      return 1;
    },
    clearTimeout: () => { timeout = undefined; },
  };
  const cancel = scheduleWidgetLoad(() => { starts += 1; }, target, readyState);
  return { cancel, events, delay, fireTimer: () => timeout?.(), starts: () => starts };
}

test("VLibras waits 3000 ms when the page is already loaded", () => {
  const h = harness();
  assert.equal(h.starts(), 0);
  assert.equal(h.delay, 3000);
  h.fireTimer();
  assert.equal(h.starts(), 1);
});

test("VLibras starts on window load without waiting for its timer", () => {
  const h = harness("loading");
  h.events.dispatchEvent(new Event("load"));
  assert.equal(h.starts(), 1);
  h.fireTimer();
  assert.equal(h.starts(), 1);
});

for (const event of ["pointerdown", "keydown"]) {
  test(`VLibras starts once on first ${event} interaction`, () => {
    const h = harness();
    h.events.dispatchEvent(new Event(event));
    h.events.dispatchEvent(new Event(event));
    h.fireTimer();
    assert.equal(h.starts(), 1);
  });
}

test("unmount cancels pending VLibras loading", () => {
  const h = harness("loading");
  h.cancel();
  h.events.dispatchEvent(new Event("load"));
  h.events.dispatchEvent(new Event("keydown"));
  h.fireTimer();
  assert.equal(h.starts(), 0);
});