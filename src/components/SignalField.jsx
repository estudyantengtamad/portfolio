import React, { useEffect, useRef, useCallback } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { subscribeParallax } from "../utils/parallax";

function CandlestickCanvas({ prefersReduced }) {
  const canvasRef = useRef(null);
  const candlesRef = useRef([]);

  useEffect(() => {
    const initial = [];
    let price = 50;
    const count = 46;
    for (let i = 0; i < count; i++) {
      const delta = (Math.random() - 0.49) * 4.6;
      const open = price;
      const close = Math.max(16, Math.min(84, open + delta));
      const high = Math.max(open, close) + Math.random() * 3.2;
      const low = Math.min(open, close) - Math.random() * 3.2;
      initial.push({ open, high, low, close });
      price = close;
    }
    candlesRef.current = initial;
  }, []);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w <= 0 || h <= 0) return;

    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const candles = candlesRef.current;
    if (!candles || candles.length === 0) {
      ctx.restore();
      return;
    }

    let minPrice = Infinity;
    let maxPrice = -Infinity;
    for (let i = 0; i < candles.length; i++) {
      if (candles[i].low < minPrice) minPrice = candles[i].low;
      if (candles[i].high > maxPrice) maxPrice = candles[i].high;
    }
    const range = maxPrice - minPrice || 1;
    const padding = range * 0.14;
    const effectiveMin = minPrice - padding;
    const effectiveRange = range + padding * 2;

    const getY = (val) => h - ((val - effectiveMin) / effectiveRange) * h;

    ctx.strokeStyle = "rgba(238, 232, 221, 0.07)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 6]);
    [0.25, 0.5, 0.75].forEach((frac) => {
      const y = Math.round(h * frac) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    const count = candles.length;
    const colWidth = w / count;
    const candleWidth = Math.max(3, colWidth * 0.62);

    for (let i = 0; i < count; i++) {
      const c = candles[i];
      const isUp = c.close >= c.open;
      const x = i * colWidth + colWidth / 2;

      const yHigh = getY(c.high);
      const yLow = getY(c.low);
      const yOpen = getY(c.open);
      const yClose = getY(c.close);

      ctx.strokeStyle = isUp ? "rgba(111, 227, 196, 0.85)" : "rgba(255, 107, 107, 0.85)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(Math.round(x) + 0.5, yHigh);
      ctx.lineTo(Math.round(x) + 0.5, yLow);
      ctx.stroke();

      const topY = Math.min(yOpen, yClose);
      const bodyH = Math.max(3, Math.abs(yClose - yOpen));
      const leftX = x - candleWidth / 2;

      ctx.fillStyle = isUp ? "rgba(111, 227, 196, 0.58)" : "rgba(255, 107, 107, 0.58)";
      ctx.fillRect(leftX, topY, candleWidth, bodyH);

      ctx.strokeStyle = isUp ? "rgba(111, 227, 196, 0.95)" : "rgba(255, 107, 107, 0.95)";
      ctx.strokeRect(leftX, topY, candleWidth, bodyH);
    }

    ctx.restore();
  }, []);

  useEffect(() => {
    renderCanvas();
    const handleResize = () => renderCanvas();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [renderCanvas]);

  useEffect(() => {
    renderCanvas();
    if (prefersReduced) return;

    const interval = setInterval(() => {
      const current = candlesRef.current;
      if (!current || current.length === 0) return;
      const last = current[current.length - 1];
      const delta = (Math.random() - 0.49) * 4.8;
      const open = last.close;
      const close = Math.max(15, Math.min(85, open + delta));
      const high = Math.max(open, close) + Math.random() * 3.2;
      const low = Math.min(open, close) - Math.random() * 3.2;

      current.push({ open, high, low, close });
      if (current.length > 48) current.shift();

      renderCanvas();
    }, 1500);

    return () => clearInterval(interval);
  }, [prefersReduced, renderCanvas]);

  return (
    <div className="signal-chart-layer">
      <canvas ref={canvasRef} className="signal-chart-canvas" />
    </div>
  );
}

function CircuitLayer() {
  const layerRef = useRef(null);

  useEffect(() => {
    return subscribeParallax(layerRef.current, (x, y) => `translate(${-x * 24}px, ${-y * 24}px)`);
  }, []);

  return (
    <div className="signal-circuit-layer" ref={layerRef}>
      <svg className="circuit-svg" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" fill="none">
        <path d="M 20,40 H 120 V 90 H 180 V 140" className="circuit-path-base color-mint" />
        <path d="M 20,40 H 120 V 90 H 180 V 140" className="circuit-path-pulse color-mint pulse-anim-1" />
        <circle cx="180" cy="140" r="3.5" className="circuit-node color-mint" />

        <path d="M 1180,40 H 1080 V 90 H 1020 V 140" className="circuit-path-base color-amber" />
        <path d="M 1180,40 H 1080 V 90 H 1020 V 140" className="circuit-path-pulse color-amber pulse-anim-2" />
        <circle cx="1020" cy="140" r="3.5" className="circuit-node color-amber" />

        <path d="M 20,560 H 110 V 480 H 170" className="circuit-path-base color-amber" />
        <path d="M 20,560 H 110 V 480 H 170" className="circuit-path-pulse color-amber pulse-anim-3" />
        <circle cx="170" cy="480" r="3.5" className="circuit-node color-amber" />

        <path d="M 1180,560 H 1090 V 480 H 1030" className="circuit-path-base color-mint" />
        <path d="M 1180,560 H 1090 V 480 H 1030" className="circuit-path-pulse color-mint pulse-anim-4" />
        <circle cx="1030" cy="480" r="3.5" className="circuit-node color-mint" />

        <path d="M 30,220 H 90 V 310 H 140" className="circuit-path-base color-amber" />
        <path d="M 30,220 H 90 V 310 H 140" className="circuit-path-pulse color-amber pulse-anim-5" />
        <circle cx="140" cy="310" r="3.5" className="circuit-node color-amber" />

        <path d="M 1170,220 H 1110 V 310 H 1060" className="circuit-path-base color-mint" />
        <path d="M 1170,220 H 1110 V 310 H 1060" className="circuit-path-pulse color-mint pulse-anim-6" />
        <circle cx="1060" cy="310" r="3.5" className="circuit-node color-mint" />
      </svg>
    </div>
  );
}

const CODE_FRAGMENTS = [
  {
    id: "frag1",
    depth: 1.1,
    style: { top: "24px", left: "24px" },
    hideMobile: true,
    content: (
      <>
        <span className="syn-fn">guardConflict</span>(<span className="syn-var">slotId</span>, <span className="syn-var">ref</span>): <span className="syn-type">boolean</span>
      </>
    )
  },
  {
    id: "frag2",
    depth: 0.8,
    style: { top: "24px", right: "24px" },
    hideMobile: true,
    content: (
      <>
        <span className="syn-var">signal</span>.<span className="syn-fn">telemetry</span>({"{ "}
        <span className="syn-prop">freq</span>: <span className="syn-str">"104.2MHz"</span>,{" "}
        <span className="syn-prop">lock</span>: <span className="syn-bool">true</span>
        {" }"})
      </>
    )
  },
  {
    id: "frag3",
    depth: 1.3,
    style: { bottom: "72px", left: "24px" },
    hideMobile: true,
    content: (
      <>
        <span className="syn-var">queue</span>.<span className="syn-fn">resolveSlot</span>({"{ "}
        <span className="syn-prop">officeId</span>: <span className="syn-num">4</span>,{" "}
        <span className="syn-prop">wait</span>: <span className="syn-num">0</span>
        {" }"})
      </>
    )
  },
  {
    id: "frag4",
    depth: 0.9,
    style: { bottom: "72px", right: "24px" },
    hideMobile: true,
    content: (
      <>
        <span className="syn-verb">GET</span> <span className="syn-path">/ch/01/thesis</span>{" "}
        <span className="syn-num">200 OK</span> <span className="syn-tag">[NO_AI]</span>
      </>
    )
  },
  {
    id: "frag5",
    depth: 0.7,
    style: { bottom: "28px", left: "24px" },
    hideMobile: true,
    content: (
      <>
        <span className="syn-var">model</span>.<span className="syn-fn">bind</span>({"{ "}
        <span className="syn-prop">temp</span>: <span className="syn-num">0.2</span>,{" "}
        <span className="syn-prop">schema</span>: <span className="syn-type">StrictJSON</span>
        {" }"})
      </>
    )
  },
  {
    id: "frag6",
    depth: 1.2,
    style: { bottom: "28px", right: "24px" },
    hideMobile: true,
    content: (
      <>
        <span className="syn-var">loss</span> &lt;= <span className="syn-num">0.001</span> ?{" "}
        <span className="syn-str">"RESOLVED"</span> : <span className="syn-bad">"INSPECT"</span>
      </>
    )
  }
];

function CodeFragmentCard({ frag }) {
  const cardRef = useRef(null);

  useEffect(() => {
    return subscribeParallax(
      cardRef.current,
      (x, y) => `translate(${x * 18 * frag.depth}px, ${y * 18 * frag.depth}px)`
    );
  }, [frag.depth]);

  return (
    <div
      ref={cardRef}
      className={`code-frag-card ${frag.hideMobile ? "hide-mobile" : ""}`}
      style={frag.style}
    >
      {frag.content}
    </div>
  );
}

function CodeFragmentsLayer() {
  return (
    <div className="signal-code-layer">
      {CODE_FRAGMENTS.map((frag) => (
        <CodeFragmentCard key={frag.id} frag={frag} />
      ))}
    </div>
  );
}

export function SignalField({ mode = "full", layers }) {
  const prefersReduced = usePrefersReducedMotion();
  const gridRef = useRef(null);

  const showGrid = layers && layers.grid;
  const showChart = mode === "full" && layers && layers.chart;
  const showCircuit = layers && layers.circuit;
  const showCode = mode === "full" && layers && layers.codeFragments;

  useEffect(() => {
    if (!showGrid || !gridRef.current) return;
    return subscribeParallax(gridRef.current, (x, y) => `translate(${x * 9}px, ${y * 9}px)`);
  }, [showGrid]);

  return (
    <div className={`signal-field-wrap mode-${mode}`} aria-hidden="true">
      {showGrid && <div className="signal-grid-layer" ref={gridRef} />}
      {showChart && <CandlestickCanvas prefersReduced={prefersReduced} />}
      {showCircuit && <CircuitLayer />}
      {showCode && <CodeFragmentsLayer />}
    </div>
  );
}
