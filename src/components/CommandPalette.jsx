import React, { useState, useEffect, useRef, useMemo } from "react";
import { EMAIL, GITHUB_URL, LINKEDIN_URL, copyEmailToClipboard, downloadVCard } from "../data/portfolio";

export function CommandPalette({
  isOpen,
  onClose,
  onSelectChannel,
  onShowToast,
  signalLayers,
  onToggleLayer,
  onToggleAllLayers,
  scanlinesEnabled,
  onToggleScanlines
}) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const panelRef = useRef(null);
  const prevFocusRef = useRef(null);

  const commands = useMemo(() => [
    { id: "ch0", title: "Jump to Channel 00 (Index)", hint: "CH 00", action: () => onSelectChannel(0) },
    { id: "ch1", title: "Jump to Channel 01 (Champion thesis)", hint: "CH 01", action: () => onSelectChannel(1) },
    { id: "ch2", title: "Jump to Channel 02 (Skillset)", hint: "CH 02", action: () => onSelectChannel(2) },
    { id: "ch3", title: "Jump to Channel 03 (Work)", hint: "CH 03", action: () => onSelectChannel(3) },
    { id: "ch4", title: "Jump to Channel 04 (Profile)", hint: "CH 04", action: () => onSelectChannel(4) },
    { id: "ch5", title: "Jump to Channel 05 (Contact)", hint: "CH 05", action: () => onSelectChannel(5) },
    {
      id: "sf-grid",
      title: "Toggle Signal Field: Base Grid",
      hint: signalLayers && signalLayers.grid ? "GRID: ON" : "GRID: OFF",
      action: () => onToggleLayer && onToggleLayer("grid")
    },
    {
      id: "sf-chart",
      title: "Toggle Signal Field: Candlestick Chart",
      hint: signalLayers && signalLayers.chart ? "CANDLES: ON" : "CANDLES: OFF",
      action: () => onToggleLayer && onToggleLayer("chart")
    },
    {
      id: "sf-circuit",
      title: "Toggle Signal Field: Circuit Traces",
      hint: signalLayers && signalLayers.circuit ? "PCB: ON" : "PCB: OFF",
      action: () => onToggleLayer && onToggleLayer("circuit")
    },
    {
      id: "sf-code",
      title: "Toggle Signal Field: Code Fragments",
      hint: signalLayers && signalLayers.codeFragments ? "CODE: ON" : "CODE: OFF",
      action: () => onToggleLayer && onToggleLayer("codeFragments")
    },
    {
      id: "sf-all",
      title: "Toggle Signal Field: All Layers On/Off",
      hint: "ALL LAYERS",
      action: () => onToggleAllLayers && onToggleAllLayers()
    },
    {
      id: "sf-scanlines",
      title: "Toggle Screen Furniture: Scanlines & Grain",
      hint: scanlinesEnabled ? "SCANLINES: ON" : "SCANLINES: OFF",
      action: () => onToggleScanlines && onToggleScanlines()
    },
    {
      id: "email",
      title: "Copy email address",
      hint: EMAIL,
      action: () => copyEmailToClipboard(onShowToast)
    },
    {
      id: "github",
      title: "Open GitHub",
      hint: "EXTERNAL ↗",
      action: () => window.open(GITHUB_URL, "_blank", "noopener,noreferrer")
    },
    {
      id: "linkedin",
      title: "Open LinkedIn",
      hint: "EXTERNAL ↗",
      action: () => window.open(LINKEDIN_URL, "_blank", "noopener,noreferrer")
    },
    {
      id: "vcf",
      title: "Save contact card (.vcf)",
      hint: ".vcf",
      action: () => downloadVCard(onShowToast)
    }
  ], [onSelectChannel, onShowToast, signalLayers, onToggleLayer, onToggleAllLayers, scanlinesEnabled, onToggleScanlines]);

  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter((c) => c.title.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      prevFocusRef.current = document.activeElement;
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      setQuery("");
      setSelectedIndex(0);
      const focusTimer = setTimeout(() => {
        if (inputRef.current) inputRef.current.focus();
      }, 30);

      const handleGlobalKeyDown = (e) => {
        if (e.key === "Escape") {
          e.preventDefault();
          onClose();
          return;
        }
        if (e.key === "Tab" && panelRef.current) {
          const focusable = panelRef.current.querySelectorAll(
            'input, button, [href], select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (focusable.length === 0) {
            e.preventDefault();
            return;
          }
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey) {
            if (document.activeElement === first || !panelRef.current.contains(document.activeElement)) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last || !panelRef.current.contains(document.activeElement)) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      };

      document.addEventListener("keydown", handleGlobalKeyDown);
      return () => {
        clearTimeout(focusTimer);
        document.removeEventListener("keydown", handleGlobalKeyDown);
        document.body.style.overflow = prevOverflow;
        if (prevFocusRef.current && typeof prevFocusRef.current.focus === "function") {
          prevFocusRef.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeOptionId = filtered[selectedIndex] ? `cmd-opt-${filtered[selectedIndex].id}` : undefined;

  const runCommand = (cmd) => {
    onClose();
    if (cmd && cmd.action) {
      cmd.action();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (filtered[selectedIndex]) {
        runCommand(filtered[selectedIndex]);
      }
    }
  };

  return (
    <div
      className="cmd-palette-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div className="cmd-palette-panel" ref={panelRef}>
        <div className="cmd-search-wrap">
          <span className="cmd-prompt-char">／</span>
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command or channel..."
            aria-label="Search commands"
            aria-controls="cmd-palette-listbox"
            aria-activedescendant={activeOptionId}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <ul id="cmd-palette-listbox" className="cmd-list" ref={listRef} role="listbox">
          {filtered.length === 0 ? (
            <li className="cmd-item" style={{ color: "var(--dim)" }}>
              No matching commands found.
            </li>
          ) : (
            filtered.map((cmd, idx) => (
              <li
                key={cmd.id}
                id={`cmd-opt-${cmd.id}`}
                className={`cmd-item ${idx === selectedIndex ? "selected" : ""}`}
                role="option"
                aria-selected={idx === selectedIndex}
                onClick={() => runCommand(cmd)}
              >
                <span className="cmd-title">{cmd.title}</span>
                <span className="cmd-badge">{cmd.hint}</span>
              </li>
            ))
          )}
        </ul>

        <div className="cmd-footer-hints">
          <span>↑↓ navigate</span>
          <span>↵ run</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
