import { useEffect, useState, useSyncExternalStore } from "react";

// ---- reduced motion ----

const reducedQuery =
  typeof window !== "undefined" && window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : null;

export const prefersReducedMotion = () => !!reducedQuery && reducedQuery.matches;

const subscribeReduced = (callback) => {
  if (!reducedQuery) return () => {};
  reducedQuery.addEventListener("change", callback);
  return () => reducedQuery.removeEventListener("change", callback);
};

export function useReducedMotion() {
  return useSyncExternalStore(subscribeReduced, prefersReducedMotion, () => false);
}

// ---- one IntersectionObserver for the whole site ----

const watchers = new Map();
let observer = null;

function getObserver() {
  if (observer || typeof IntersectionObserver === "undefined") return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const callback = watchers.get(entry.target);
        if (callback) callback(entry.isIntersecting);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.01 }
  );
  return observer;
}

// calls back with true/false as the element enters and leaves the viewport
export function watchInView(element, callback) {
  const io = getObserver();
  if (!io) {
    callback(true);
    return () => {};
  }
  watchers.set(element, callback);
  io.observe(element);
  return () => {
    watchers.delete(element);
    io.unobserve(element);
  };
}

export function useInView(ref, { once = true } = {}) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let stop = watchInView(element, (visible) => {
      setInView(visible);
      if (visible && once) stop();
    });
    return () => stop();
  }, [ref, once]);

  return inView;
}

// ---- one scroll/resize loop for the whole site ----

const frameListeners = new Set();
let ticking = false;

function flush() {
  ticking = false;
  const y = window.scrollY;
  frameListeners.forEach((listener) => listener(y));
}

function requestFlush() {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(flush);
}

// runs the listener once per frame while the page scrolls or resizes
export function onScrollFrame(listener) {
  if (frameListeners.size === 0) {
    window.addEventListener("scroll", requestFlush, { passive: true });
    window.addEventListener("resize", requestFlush);
  }
  frameListeners.add(listener);
  listener(window.scrollY);
  return () => {
    frameListeners.delete(listener);
    if (frameListeners.size === 0) {
      window.removeEventListener("scroll", requestFlush);
      window.removeEventListener("resize", requestFlush);
    }
  };
}

// ---- pause every looping animation while the tab is hidden ----

export function watchTabVisibility() {
  const update = () => {
    document.documentElement.toggleAttribute("data-tab-hidden", document.hidden);
  };
  update();
  document.addEventListener("visibilitychange", update);
  return () => document.removeEventListener("visibilitychange", update);
}

export const clamp = (value, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));
