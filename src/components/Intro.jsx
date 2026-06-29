"use client";

export default function Intro({ onEnter, hidden }) {
  return (
    <div className={`intro${hidden ? " hidden" : ""}`}>
      <div className="introCandle" />
      <div className="introGreeting">for Hania,</div>
      <h1 className="introTitle">Our Universe</h1>
      <div className="introLine" />
      <p className="introTagline">
        Every star is a moment I never want to forget.
        Every constellation, a chapter written just for you.
      </p>
      <button className="enterBtn" onClick={onEnter}>Enter Our Sky</button>
    </div>
  );
}
