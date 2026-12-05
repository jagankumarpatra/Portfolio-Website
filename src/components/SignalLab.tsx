"use client";

import { useState } from "react";
import { Activity, ArrowUpRight, Radio } from "lucide-react";
import { useOverlay } from "@/context/OverlayContext";

// A synthetic waveform illustrates the sample. No customer recording is loaded.
const waves = Array.from({ length: 32 }, (_, row) => {
  const points = Array.from({ length: 161 }, (_, index) => {
    const t = index / 160;
    const envelope = Math.sin(Math.PI * t) ** 2;
    const signal = Math.sin(11 * t - row * 0.09) + 0.5 * Math.sin(23 * t + row * 0.06);
    return [index * 4, (50 + row * 3.4 - envelope * signal * 36).toFixed(2)].join(",");
  });
  return points.join(" ");
});

export default function SignalLab() {
  const [minutes, setMinutes] = useState(45);
  const { openOverlay } = useOverlay();
  const valid = minutes <= 120;
  return (
    <section className="signal-lab" aria-label="Interactive recording validation demo">
      <div className="lab-bar"><span><Radio size={16} /> SIGNAL LAB</span><span>Recording demo</span></div>
      <div className="lab-screen">
        <p className="lab-caption">HTTPS recording</p>
        <h2>Call analysis</h2>
        <svg viewBox="0 0 640 195" aria-hidden="true" className={valid ? "wave" : "wave warning"}>
          {waves.map((points, row) => <polyline key={row} points={points} fill="none" stroke="currentColor" strokeWidth="1.4" opacity={0.35 + row / 50} />)}
        </svg>
        <div className="lab-scale"><span>00:00</span><span>{minutes}:00</span></div>
      </div>
      <div className="lab-controls"><span>Sample duration</span><div>{[45, 120, 180].map((n) =>
        <button type="button" key={n} aria-pressed={minutes === n} onClick={() => setMinutes(n)}>{n} min</button>)}</div></div>
      <p aria-live="polite" className="lab-result"><Activity size={16} />{valid ? "Duration accepted · ready for analysis" : "Duration exceeds the 2-hour limit"}</p>
      <button className="lab-ask" onClick={() => openOverlay("ai", "What is the AI Call Analysis API?")}>Ask about this API <ArrowUpRight size={16} /></button>
    </section>
  );
}
