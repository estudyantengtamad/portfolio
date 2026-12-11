import React from "react";
import { CHANNELS } from "../data/portfolio";

export function Footer({ currentChannel }) {
  const activeInfo = CHANNELS[currentChannel] || CHANNELS[0];
  return (
    <footer className="console-footer">
      <div className="footer-left">KARL VINCENT ALEGRADO / PORTFOLIO 2026</div>
      <div className="footer-center">SIGNAL 01 · CHANNELS 00–05</div>
      <div className="footer-right">
        NOW SHOWING: {activeInfo.code} {activeInfo.name}
      </div>
    </footer>
  );
}
