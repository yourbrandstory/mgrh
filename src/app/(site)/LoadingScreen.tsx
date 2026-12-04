"use client";

import { useEffect, useRef, useState } from "react";

/**
 * MGRH load animation (matches the client's reference file).
 * White screen, logo fades up, teal spinner, "Loading…" → "Welcome",
 * thin progress bar at the bottom, then the whole screen fades out.
 * Shows once per browser session. Click anywhere to skip.
 */
const DURATION_MS = 2500; // progress bar fill time
const TEAL = "#0A8E7B";
const TRACK = "#E1F3EF";
const SESSION_KEY = "mgrh-loaded";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(false);
  const [shown, setShown] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [progress, setProgress] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {}
    if (seen) return;

    setVisible(true);
    document.documentElement.style.overflow = "hidden";
    timers.current.push(window.setTimeout(() => setShown(true), 60));

    const start = performance.now();
    const tick = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / DURATION_MS);
      setProgress(Math.round((1 - Math.pow(1 - t, 2)) * 100));
      if (t >= 1) {
        window.clearInterval(tick);
        timers.current.push(window.setTimeout(finish, 500));
      }
    }, 40);
    timers.current.push(tick);

    return () => {
      timers.current.forEach((id) => {
        window.clearTimeout(id);
        window.clearInterval(id);
      });
      document.documentElement.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish() {
    setProgress(100);
    setLeaving(true);
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}
    timers.current.push(
      window.setTimeout(() => {
        setVisible(false);
        document.documentElement.style.overflow = "";
      }, 500)
    );
  }

  if (!visible) return null;

  return (
    <div
      onClick={finish}
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#ffffff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 32,
        textAlign: "center",
        cursor: "pointer",
        opacity: leaving ? 0 : 1,
        transition: "opacity 0.5s ease",
        fontFamily: "'DM Sans', sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: shown ? 1 : 0,
          transform: shown ? "none" : "translateY(10px)",
          transition:
            "opacity 0.7s ease, transform 0.8s cubic-bezier(0.2,0.85,0.3,1)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/mgrh-logo-transparent.webp"
          alt="Morarji Gokuldas Rural Hospital"
          style={{ height: 120, width: "auto", display: "block", marginBottom: 36 }}
        />
        <span
          aria-label="Loading"
          style={{
            width: 34,
            height: 34,
            borderRadius: "50%",
            border: `3px solid ${TRACK}`,
            borderTopColor: TEAL,
            display: "block",
            animation: "mgrhSpin 0.9s linear infinite",
          }}
        />
        <div style={{ marginTop: 22, fontSize: 16, color: "#5A6A66" }}>
          {progress >= 100 ? "Welcome" : "Loading…"}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 4,
          background: TRACK,
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: TEAL,
            transition: "width 0.25s linear",
          }}
        />
      </div>

      <style>{`@keyframes mgrhSpin { to { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { [aria-label="Loading"] { animation: none !important; } }`}</style>
    </div>
  );
}
