import React, { useState, useEffect, useRef, useCallback } from "react";
import { CHANNELS, getChannelFromHash } from "./data/portfolio";
import { BootOverlay } from "./components/BootOverlay";
import { Header } from "./components/Header";
import { Channel00Index } from "./components/Channel00Index";
import { Channel01Champion } from "./components/Channel01Champion";
import { Channel02Skillset } from "./components/Channel02Skillset";
import { Channel03Work } from "./components/Channel03Work";
import { Channel04Profile } from "./components/Channel04Profile";
import { Channel05Contact } from "./components/Channel05Contact";
import { Footer } from "./components/Footer";
import { MobileQuickTuner } from "./components/MobileQuickTuner";
import { CommandPalette } from "./components/CommandPalette";
import { Toast } from "./components/Toast";

export default function App() {
  const [bootCompleted, setBootCompleted] = useState(() => {
    try {
      return sessionStorage.getItem("portfolio_boot_seen") === "1";
    } catch (err) {
      return false;
    }
  });
  const [currentChannel, setCurrentChannel] = useState(() => getChannelFromHash());
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [signalLayers, setSignalLayers] = useState({
    grid: true,
    chart: true,
    circuit: true,
    codeFragments: true
  });
  const [scanlinesEnabled, setScanlinesEnabled] = useState(() => {
    try {
      return localStorage.getItem("portfolio_scanlines") !== "off";
    } catch (err) {
      return true;
    }
  });
  const [contactFormData, setContactFormData] = useState({
    name: "",
    email: "",
    projectType: "Web app",
    budget: "Let's discuss",
    message: ""
  });
  const [contactSubmitStatus, setContactSubmitStatus] = useState({ state: "idle", message: "" });
  const touchStartRef = useRef({ x: 0, y: 0, time: 0, ignore: false });

  const showToast = useCallback((message) => {
    setToast({ id: Date.now(), message });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const handleToggleLayer = useCallback((layerKey) => {
    const nextVal = !signalLayers[layerKey];
    setSignalLayers((prev) => ({ ...prev, [layerKey]: !prev[layerKey] }));
    showToast(`SIGNAL FIELD // ${layerKey.toUpperCase()}: ${nextVal ? "ENABLED" : "MUTED"}`);
  }, [signalLayers, showToast]);

  const handleToggleAllLayers = useCallback(() => {
    const anyOn = Object.values(signalLayers).some((v) => v);
    const nextVal = !anyOn;
    setSignalLayers({ grid: nextVal, chart: nextVal, circuit: nextVal, codeFragments: nextVal });
    showToast(`SIGNAL FIELD // ALL LAYERS: ${nextVal ? "ACTIVE" : "MUTED"}`);
  }, [signalLayers, showToast]);

  const handleToggleScanlines = useCallback(() => {
    const nextVal = !scanlinesEnabled;
    setScanlinesEnabled(nextVal);
    try {
      localStorage.setItem("portfolio_scanlines", nextVal ? "on" : "off");
    } catch (err) {}
    showToast(`SCREEN FURNITURE // SCANLINES: ${nextVal ? "ON" : "OFF"}`);
  }, [scanlinesEnabled, showToast]);

  const handleTuneChannel = useCallback((index, options = {}) => {
    if (index >= 0 && index < CHANNELS.length) {
      setCurrentChannel(index);
      const targetHash = `#${CHANNELS[index].hash}`;
      if (!options.skipPush && window.location.hash.toLowerCase() !== targetHash) {
        try {
          window.history.pushState(null, "", targetHash);
        } catch (err) {
          window.location.hash = targetHash;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      setCurrentChannel(getChannelFromHash());
    };
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  const handleTouchStart = (e) => {
    if (!e.touches || e.touches.length !== 1) return;
    let ignore = false;
    let el = e.target;
    while (el && el !== e.currentTarget) {
      if (el.nodeType === 1) {
        const tag = el.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable) {
          ignore = true;
          break;
        }
        const style = window.getComputedStyle(el);
        if ((style.overflowX === "auto" || style.overflowX === "scroll") && el.scrollWidth > el.clientWidth) {
          ignore = true;
          break;
        }
      }
      el = el.parentElement;
    }
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      time: Date.now(),
      ignore
    };
  };

  const handleTouchEnd = (e) => {
    if (touchStartRef.current.ignore) return;
    if (!e.changedTouches || e.changedTouches.length !== 1) return;
    const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
    const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
    const deltaTime = Date.now() - touchStartRef.current.time;

    if (deltaTime < 500 && Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      if (deltaX < 0) {
        if (currentChannel < CHANNELS.length - 1) {
          const next = currentChannel + 1;
          handleTuneChannel(next);
          showToast(`TUNED // CH ${CHANNELS[next].code}: ${CHANNELS[next].name}`);
        }
      } else {
        if (currentChannel > 0) {
          const prev = currentChannel - 1;
          handleTuneChannel(prev);
          showToast(`TUNED // CH ${CHANNELS[prev].code}: ${CHANNELS[prev].name}`);
        }
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      const active = document.activeElement;
      const tag = active ? active.tagName : "";
      const isEditable = ["INPUT", "TEXTAREA", "SELECT"].includes(tag) || (active && active.isContentEditable);

      if (e.key === "/" && !isEditable && !paletteOpen) {
        e.preventDefault();
        setPaletteOpen(true);
        return;
      }

      if (!isEditable && !paletteOpen && ["0", "1", "2", "3", "4", "5"].includes(e.key)) {
        const target = parseInt(e.key, 10);
        handleTuneChannel(target);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [paletteOpen, handleTuneChannel]);

  return (
    <>
      {scanlinesEnabled && <div className="screen-overlay" aria-hidden="true"></div>}
      <div className="vignette-overlay" aria-hidden="true"></div>

      {!bootCompleted && (
        <BootOverlay onComplete={() => setBootCompleted(true)} />
      )}

      <Header
        currentChannel={currentChannel}
        onSelectChannel={handleTuneChannel}
        onOpenCommandPalette={() => setPaletteOpen(true)}
        signalLayers={signalLayers}
      />

      <main
        id="viewport"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div key={currentChannel} className="tuned-viewport">
          {currentChannel === 0 && (
            <Channel00Index
              onTuneChannel={handleTuneChannel}
              signalLayers={signalLayers}
              onToggleLayer={handleToggleLayer}
              scanlinesEnabled={scanlinesEnabled}
              onToggleScanlines={handleToggleScanlines}
            />
          )}
          {currentChannel === 1 && <Channel01Champion />}
          {currentChannel === 2 && <Channel02Skillset />}
          {currentChannel === 3 && <Channel03Work onTuneChannel={handleTuneChannel} />}
          {currentChannel === 4 && <Channel04Profile />}
          {currentChannel === 5 && (
            <Channel05Contact
              onShowToast={showToast}
              formData={contactFormData}
              setFormData={setContactFormData}
              submitStatus={contactSubmitStatus}
              setSubmitStatus={setContactSubmitStatus}
            />
          )}
        </div>
      </main>

      <Footer currentChannel={currentChannel} />

      <MobileQuickTuner
        currentChannel={currentChannel}
        onSelectChannel={handleTuneChannel}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectChannel={handleTuneChannel}
        onShowToast={showToast}
        signalLayers={signalLayers}
        onToggleLayer={handleToggleLayer}
        onToggleAllLayers={handleToggleAllLayers}
        scanlinesEnabled={scanlinesEnabled}
        onToggleScanlines={handleToggleScanlines}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
    </>
  );
}
