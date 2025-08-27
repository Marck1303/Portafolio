import { useState, useEffect } from "react";

export default function RadarPulse() {
  const [pulses, setPulses] = useState([]);

  useEffect(() => {
    const handleClick = (e) => {
      const newPulse = {
        x: e.pageX,
        y: e.pageY,
        id: Date.now(),
      };

      setPulses((prev) => [...prev, newPulse]);

      setTimeout(() => {
        setPulses((prev) => prev.filter((p) => p.id !== newPulse.id));
      }, 1000);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full z-20 pointer-events-none">
      {pulses.map((pulse) => (
        <div
          key={pulse.id}
          className="absolute w-32 h-32 rounded-full border-2 border-cyan-400 animate-ping opacity-30 pointer-events-auto"
          style={{
            top: pulse.y - 64 + "px",
            left: pulse.x - 64 + "px",
          }}
        />
      ))}
    </div>
  );
}
