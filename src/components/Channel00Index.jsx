import React from "react";
import { CURRENTLY_BUILDING } from "../data/portfolio";
import { SignalField } from "./SignalField";

export function Channel00Index({
  onTuneChannel,
  signalLayers,
  onToggleLayer,
  scanlinesEnabled,
  onToggleScanlines
}) {
  return (
    <section className="channel-panel index-view" id="panel-00" role="tabpanel" aria-labelledby="tab-0">
      <SignalField mode="full" layers={signalLayers} />

      <div className="index-top-section">
        <div className="index-kicker">
          <span className="kicker-name-large">KARL VINCENT ALEGRADO</span>
          <span className="kicker-sub-tag">/ PORTFOLIO </span>
        </div>

        <div className="index-headline-wrap">
          <h1 className="display-headline">
            I build the boring machinery that <em>actually works.</em>
          </h1>
        </div>

        <div className="index-two-col">
          <div className="index-left">
            <p className="index-lede">
              Full-stack programmer, prompt engineer and tech support. I write the logic myself, keep it readable, and make sure the person on the other end of the screen can use it without a manual.
            </p>
            <div>
              <button
                className="btn-primary-amber"
                onClick={() => onTuneChannel(1)}
                type="button"
              >
                Open the champion channel
              </button>
            </div>
          </div>

          <div className="index-right">
            <div className="kv-strip">
              <div className="kv-row">
                <span className="kv-key">Skill</span>
                <span className="kv-val">Full-stack</span>
              </div>
              <div className="kv-row">
                <span className="kv-key">Skill</span>
                <span className="kv-val">Prompt engineering</span>
              </div>
              <div className="kv-row">
                <span className="kv-key">Skill</span>
                <span className="kv-val">Tech support</span>
              </div>
              <div className="kv-row">
                <span className="kv-key">Award</span>
                <span className="kv-val kv-highlight">Champion — Application (2019)</span>
              </div>
            </div>

            <div className="currently-building-line">
              <span className="currently-building-label">Currently building:</span>
              <span className="currently-building-val">{CURRENTLY_BUILDING}</span>
            </div>
          </div>
        </div>

        <div className="signal-hud-strip" role="group" aria-label="Signal Field Layers Control">
          <span>SIGNAL FIELD //</span>
          <button
            type="button"
            className={`signal-hud-pill ${signalLayers && signalLayers.grid ? "active" : ""}`}
            onClick={() => onToggleLayer("grid")}
            title="Toggle Base Grid layer"
          >
            GRID: {signalLayers && signalLayers.grid ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            className={`signal-hud-pill ${signalLayers && signalLayers.chart ? "active" : ""}`}
            onClick={() => onToggleLayer("chart")}
            title="Toggle Live Candlestick Canvas layer"
          >
            CANDLES: {signalLayers && signalLayers.chart ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            className={`signal-hud-pill ${signalLayers && signalLayers.circuit ? "active" : ""}`}
            onClick={() => onToggleLayer("circuit")}
            title="Toggle Circuit Traces layer"
          >
            PCB: {signalLayers && signalLayers.circuit ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            className={`signal-hud-pill ${signalLayers && signalLayers.codeFragments ? "active" : ""}`}
            onClick={() => onToggleLayer("codeFragments")}
            title="Toggle Floating Code Fragments layer"
          >
            CODE: {signalLayers && signalLayers.codeFragments ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            className={`signal-hud-pill ${scanlinesEnabled ? "active" : ""}`}
            onClick={onToggleScanlines}
            title="Toggle Scanlines & Grain overlay"
          >
            SCANLINES: {scanlinesEnabled ? "ON" : "OFF"}
          </button>
        </div>
      </div>

      <div className="marquee-container" aria-label="Ticker feed">
        <div className="marquee-track">
          <div className="marquee-segment">
            <span className="hl">Champion — Application · TechFest 2019</span> &nbsp;·&nbsp;
            <span>Senior high thesis — school appointment booking system</span> &nbsp;·&nbsp;
            <span>Front end to database</span> &nbsp;·&nbsp;
            <span className="hl">Prompt engineering</span> &nbsp;·&nbsp;
            <span>Tech support and triage</span> &nbsp;·&nbsp;
            <span className="hl">Press / for commands, 0–5 for channels</span>
          </div>
          <div className="marquee-segment" aria-hidden="true">
            <span className="hl">Champion — Application · TechFest 2019</span> &nbsp;·&nbsp;
            <span>Senior high thesis — school appointment booking system</span> &nbsp;·&nbsp;
            <span>Front end to database</span> &nbsp;·&nbsp;
            <span className="hl">Prompt engineering</span> &nbsp;·&nbsp;
            <span>Tech support and triage</span> &nbsp;·&nbsp;
            <span className="hl">Press / for commands, 0–5 for channels</span>
          </div>
        </div>
      </div>
    </section>
  );
}
