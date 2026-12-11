// Shared singleton cursor/touch parallax controller.
// Writes transforms directly to subscribed DOM nodes (zero React re-renders).

const listeners = new Set(); // Set<{ el, fn }>
let target = { x: 0, y: 0 };
let current = { x: 0, y: 0 };
let rafId = null;
let initialized = false;
let isDisabled = false;

function checkDisabled() {
  if (typeof window === "undefined") return true;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touchOnly = window.matchMedia && window.matchMedia("(hover: none)").matches;
  return Boolean(reduced || touchOnly);
}

function applyTransforms() {
  for (const sub of listeners) {
    if (sub.el) {
      sub.el.style.transform = sub.fn(current.x, current.y);
    }
  }
}

function tick() {
  rafId = null;
  if (isDisabled || document.hidden || listeners.size === 0) return;

  current.x += (target.x - current.x) * 0.06;
  current.y += (target.y - current.y) * 0.06;

  applyTransforms();

  const dx = Math.abs(target.x - current.x);
  const dy = Math.abs(target.y - current.y);
  if (dx > 0.001 || dy > 0.001) {
    rafId = window.requestAnimationFrame(tick);
  }
}

function startLoop() {
  if (rafId !== null || isDisabled || document.hidden || listeners.size === 0) return;
  rafId = window.requestAnimationFrame(tick);
}

function handleMouseMove(e) {
  if (isDisabled) return;
  const halfW = window.innerWidth / 2 || 1;
  const halfH = window.innerHeight / 2 || 1;
  target.x = (e.clientX - halfW) / halfW;
  target.y = (e.clientY - halfH) / halfH;
  startLoop();
}

function handleTouchMove(e) {
  if (isDisabled) return;
  if (e.touches && e.touches[0]) {
    const halfW = window.innerWidth / 2 || 1;
    const halfH = window.innerHeight / 2 || 1;
    target.x = (e.touches[0].clientX - halfW) / halfW;
    target.y = (e.touches[0].clientY - halfH) / halfH;
    startLoop();
  }
}

function handleVisibilityChange() {
  if (document.hidden) {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  } else {
    const dx = Math.abs(target.x - current.x);
    const dy = Math.abs(target.y - current.y);
    if (dx > 0.001 || dy > 0.001) {
      startLoop();
    }
  }
}

function ensureInit() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  isDisabled = checkDisabled();

  window.addEventListener("mousemove", handleMouseMove, { passive: true });
  window.addEventListener("touchmove", handleTouchMove, { passive: true });
  document.addEventListener("visibilitychange", handleVisibilityChange);

  if (window.matchMedia) {
    const mqlReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqlTouch = window.matchMedia("(hover: none)");
    const onChange = () => {
      isDisabled = checkDisabled();
      if (isDisabled) {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        for (const sub of listeners) {
          if (sub.el) sub.el.style.transform = "none";
        }
      }
    };
    if (mqlReduced.addEventListener) {
      mqlReduced.addEventListener("change", onChange);
      mqlTouch.addEventListener("change", onChange);
    }
  }
}

export function subscribeParallax(el, transformFn) {
  ensureInit();
  if (!el) return () => {};
  const entry = { el, fn: transformFn };
  listeners.add(entry);

  if (isDisabled) {
    el.style.transform = "none";
  } else {
    el.style.transform = transformFn(current.x, current.y);
  }

  return () => {
    listeners.delete(entry);
    if (listeners.size === 0 && rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  };
}
