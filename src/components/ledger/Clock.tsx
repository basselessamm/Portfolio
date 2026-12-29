"use client";
import { useEffect, useState } from "react";

export default function Clock({ compact = false }: { compact?: boolean }) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const t = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Cairo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      setTime(t);
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (compact) return <span className="t">{time || "--:--:--"}</span>;

  return (
    <div className="clock">
      <div className="t">{time || "--:--:--"}</div>
      <div className="mono z">Cairo</div>
    </div>
  );
}
