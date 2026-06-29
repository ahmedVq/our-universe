"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { constellations, starMap } from "../data/memories";
import WarpEngine from "./WarpEngine";

export default function Universe({ visible, onOpenMemory }) {
  const [starsIn, setStarsIn] = useState(false);
  const [launchingId, setLaunchingId] = useState(null);
  const warpRef = useRef(null);
  const starEls = useRef(new Map());

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => setStarsIn(true), 450);
    return () => clearTimeout(t);
  }, [visible]);

  const handleClick = useCallback((star) => {
    const el = starEls.current.get(star.id);
    if (!el || !warpRef.current) return;
    const core = el.querySelector(".starCore");
    if (!core) return;
    const rect = core.getBoundingClientRect();
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;

    setLaunchingId(star.id);
    setTimeout(() => {
      warpRef.current.warp(ox, oy, () => {
        setLaunchingId(null);
        onOpenMemory(star.id);
      });
    }, 220);
  }, [onOpenMemory]);

  return (
    <>
      <div className={`universe${visible ? " visible" : ""}`}>
        <div className="nebula" style={{ width: 720, height: 460, background: "radial-gradient(circle, rgba(150,70,85,0.13), transparent 70%)", top: "4%", left: "56%" }} />
        <div className="nebula" style={{ width: 560, height: 390, background: "radial-gradient(circle, rgba(55,45,110,0.12), transparent 70%)", top: "46%", left: "3%" }} />
        <div className="nebula" style={{ width: 440, height: 320, background: "radial-gradient(circle, rgba(165,100,55,0.1), transparent 70%)", top: "64%", left: "64%" }} />
        <div className="nebula" style={{ width: 360, height: 260, background: "radial-gradient(circle, rgba(120,60,95,0.09), transparent 70%)", top: "22%", left: "30%" }} />

        <svg className="constellationSvg" xmlns="http://www.w3.org/2000/svg">
          {constellations.flatMap((c) =>
            c.lines.map(([aid, bid], i) => {
              const a = starMap[aid], b = starMap[bid];
              return (
                <line
                  className={c.stars.length === 2 ? "pairLine" : "clusterLine"}
                  key={`${c.id}-${i}`}
                  x1={`${a.x}%`}
                  y1={`${a.y}%`}
                  x2={`${b.x}%`}
                  y2={`${b.y}%`}
                />
              );
            })
          )}
        </svg>

        {constellations.flatMap((c, ci) =>
          c.stars.map((s, si) => {
            const isSolo = c.stars.length === 1;
            const isAnchor = isSolo && c.id === "today";
            const chapterClass =
              isAnchor ? " anchorStar" : isSolo ? " soloStar" : c.stars.length === 2 ? " pairedStar" : "";
            return (
            <div
              key={s.id}
              ref={(el) => { if (el) starEls.current.set(s.id, el); }}
              className={`memoryStar${chapterClass}${starsIn ? " visible" : ""}${launchingId === s.id ? " starLaunching" : ""}`}
              style={{ left: `${s.x}%`, top: `${s.y}%`, transitionDelay: `${ci * 0.35 + si * 0.18 + 0.6}s` }}
              role="button"
              tabIndex={0}
              aria-label={s.title}
              onClick={() => handleClick(s)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handleClick(s); } }}
            >
              <div className="starRing" />
              <div className="starCore">
                <div className="starSpike spikeH" />
                <div className="starSpike spikeV" />
                <div className="starSpike spikeD1" />
                <div className="starSpike spikeD2" />
              </div>
              <div className="starLabel">{s.title}</div>
            </div>
          )})
        )}

        {constellations.map((c, ci) => (
          <div
            key={c.id}
            className={`cLabel${c.stars.length === 1 ? c.id === "today" ? " anchorLabel" : " soloLabel" : c.stars.length === 2 ? " pairLabel" : ""}${starsIn ? " visible" : ""}`}
            style={{ left: `${c.labelPos.x}%`, top: `${c.labelPos.y}%`, transitionDelay: `${ci * 0.28 + 1}s` }}
          >
            {c.name}
          </div>
        ))}
      </div>

      <div className={`pageTitle${visible ? " visible" : ""}`}>a sky made only for you</div>
      <div className={`hint${visible ? " visible" : ""}`}>touch a star — it remembers</div>

      <WarpEngine ref={warpRef} />
    </>
  );
}
