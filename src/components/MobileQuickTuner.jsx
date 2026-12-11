import React from "react";
import { CHANNELS } from "../data/portfolio";

export function MobileQuickTuner({ currentChannel, onSelectChannel, onOpenCommandPalette }) {
  const canPrev = currentChannel > 0;
  const canNext = currentChannel < CHANNELS.length - 1;
  const current = CHANNELS[currentChannel] || CHANNELS[0];

  return (
    <nav className="mobile-quick-tuner" aria-label="Mobile broadcast channel tuner">
      <button
        className="mobile-tuner-btn"
        disabled={!canPrev}
        onClick={() => canPrev && onSelectChannel(currentChannel - 1)}
        aria-label="Tune to previous channel"
        type="button"
      >
        ◀ PREV
      </button>

      <button
        className="mobile-tuner-status"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={`Current channel ${current.code} ${current.name}. Tap to scroll to top.`}
        type="button"
      >
        <span className="mobile-tuner-ch-badge">CH {current.code}</span>
        <span className="mobile-tuner-ch-title">{current.name}</span>
        <span className="mobile-tuner-hint">‹ SWIPE TO TUNE ›</span>
      </button>

      <button
        className="mobile-tuner-btn"
        disabled={!canNext}
        onClick={() => canNext && onSelectChannel(currentChannel + 1)}
        aria-label="Tune to next channel"
        type="button"
      >
        NEXT ▶
      </button>

      <button
        className="mobile-tuner-cmd-btn"
        onClick={onOpenCommandPalette}
        aria-label="Open command palette"
        title="Open commands"
        type="button"
      >
        ／
      </button>
    </nav>
  );
}
