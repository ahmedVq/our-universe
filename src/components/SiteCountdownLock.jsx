"use client";

import { useEffect, useMemo, useState } from "react";
import Starfield from "./Starfield";

const SITE_UNLOCK_AT = "2026-07-01T00:00:00+03:00";

function getSafeNextPath(value) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  if (value.startsWith("/locked")) return "/";
  return value;
}

function getCountdownParts(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    { label: "days", value: days },
    { label: "hours", value: hours },
    { label: "minutes", value: minutes },
    { label: "seconds", value: seconds },
  ];
}

export default function SiteCountdownLock() {
  const unlockTime = useMemo(() => new Date(SITE_UNLOCK_AT).getTime(), []);
  const [now, setNow] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const nextPath = getSafeNextPath(params.get("next"));

    if (params.get("previewSite") === "1") {
      window.location.replace(nextPath);
      return undefined;
    }

    const tick = () => {
      const currentTime = Date.now();
      setNow(currentTime);
      if (currentTime >= unlockTime) {
        window.location.replace(nextPath);
      }
    };

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [unlockTime]);

  const parts = now === null
    ? ["days", "hours", "minutes", "seconds"].map((label) => ({ label, value: "--" }))
    : getCountdownParts(unlockTime - now);

  return (
    <main className="siteLock" aria-label="Website unlock countdown">
      <Starfield dim />
      <div className="siteLockGlow siteLockGlowOne" />
      <div className="siteLockGlow siteLockGlowTwo" />
      <section className="siteLockPanel">
        <p className="siteLockEyebrow">sealed until july 1st at midnight</p>
        <h1>Our universe opens soon</h1>
        <div className="siteLockCountdown" aria-label="Time left until the website opens">
          {parts.map((part) => (
            <div className="siteLockTime" key={part.label}>
              <strong>{typeof part.value === "number" ? String(part.value).padStart(2, "0") : part.value}</strong>
              <span>{part.label}</span>
            </div>
          ))}
        </div>
        <p className="siteLockPromise">
          A text and a story would never be enough to describe how much I love you,
          so I made you this website.
        </p>
      </section>
    </main>
  );
}
