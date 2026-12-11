import React, { useState, useEffect, useRef, useCallback } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function BootOverlay({ onComplete }) {
  const prefersReduced = usePrefersReducedMotion();
  const [linesVisible, setLinesVisible] = useState([false, false, false, false]);
  const [barFull, setBarFull] = useState(false);
  const [isFading, setIsFading] = useState(false);
  const hasCompletedRef = useRef(false);

  const triggerFinish = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    try {
      sessionStorage.setItem("portfolio_boot_seen", "1");
    } catch (err) {}
    setIsFading(true);
    setTimeout(() => {
      onComplete();
    }, 380);
  }, [onComplete]);

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }

    const handleKey = (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Escape") {
        e.preventDefault();
        triggerFinish();
      }
    };
    window.addEventListener("keydown", handleKey);

    const tBar = setTimeout(() => setBarFull(true), 50);
    const t0 = setTimeout(() => setLinesVisible((prev) => [true, prev[1], prev[2], prev[3]]), 180);
    const t1 = setTimeout(() => setLinesVisible((prev) => [true, true, prev[2], prev[3]]), 360);
    const t2 = setTimeout(() => setLinesVisible((prev) => [true, true, true, prev[3]]), 540);
    const t3 = setTimeout(() => setLinesVisible([true, true, true, true]), 720);

    const tFade = setTimeout(() => {
      setIsFading(true);
    }, 1250);

    const tUnmount = setTimeout(() => {
      triggerFinish();
    }, 1700);

    return () => {
      window.removeEventListener("keydown", handleKey);
      clearTimeout(tBar);
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(tFade);
      clearTimeout(tUnmount);
    };
  }, [prefersReduced, triggerFinish, onComplete]);

  if (prefersReduced) return null;

  return (
    <aside
      className={`boot-overlay ${isFading ? "faded" : ""}`}
      onClick={triggerFinish}
      tabIndex={0}
      role="dialog"
      aria-modal="true"
      aria-label="System Boot Sequence"
    >
      <div className="boot-container">
        <div className="boot-text-log">
          <div className={`boot-line ${linesVisible[0] ? "visible" : ""}`}>
            &gt; INITIALIZING PORTFOLIO SIGNAL…
          </div>
          <div className={`boot-line ${linesVisible[1] ? "visible" : ""}`}>
            &gt; STACK: FRONT / BACK / DATABASE … OK
          </div>
          <div className={`boot-line ${linesVisible[2] ? "visible" : ""}`}>
            &gt; ARCHIVE: THESIS_2019 … CHAMPION — APPLICATION
          </div>
          <div className={`boot-line ${linesVisible[3] ? "visible" : ""}`}>
            &gt; CHANNELS 00–05 … READY
          </div>
        </div>
        <div className="boot-bar-track">
          <div className="boot-bar-fill" style={{ width: barFull ? "100%" : "0%" }} />
        </div>
        <div className="boot-hint">[ CLICK OR PRESS ENTER / ESC TO SKIP BOOT ]</div>
      </div>
    </aside>
  );
}
