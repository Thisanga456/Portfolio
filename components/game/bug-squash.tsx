"use client";

import { useEffect, useState } from "react";

export function BugSquash() {
  const [time, setTime] = useState(0);
  const [score, setScore] = useState(0);
  const [bug, setBug] = useState(4);
  const [played, setPlayed] = useState(false);
  const [found, setFound] = useState(false);
  const [released, setReleased] = useState(false);
  const playing = time > 0;

  useEffect(() => {
    const wait = setTimeout(() => setReleased(true), 15000);
    return () => clearTimeout(wait);
  }, []);
  const move = () => setBug((b) => (b + 1 + Math.floor(Math.random() * 8)) % 9);

  useEffect(() => {
    if (!playing) return;
    const clock = setInterval(() => setTime((t) => Math.max(t - 1, 0)), 1000);
    return () => clearInterval(clock);
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    const hop = setTimeout(move, 1000);
    return () => clearTimeout(hop);
  }, [playing, bug]);

  const start = () => { setScore(0); setPlayed(true); setFound(true); setTime(20); };

  return (
    <>
      {released && !found && (
        <button type="button" className="bug-hint" aria-label="A bug got loose. Go to the Bug Squash game" onClick={() => { setFound(true); document.getElementById("bug-squash")?.scrollIntoView(); }}>🐞</button>
      )}
      <section className="build-section game" id="bug-squash" aria-labelledby="game-title">
        <div className="section-container">
          <h2 id="game-title">Bug Squash</h2>
          <p>Squash as many bugs as you can in 20 seconds.</p>
          <p aria-live="polite">{playing ? `Time ${time}s · Score ${score}` : played ? `You squashed ${score}.` : "Ready?"}</p>
          <div className="game-board">
            {Array.from({ length: 9 }, (_, i) => (
              <button type="button" key={i} className="game-cell" aria-label={playing && bug === i ? "Bug" : "Empty"} onClick={() => { if (playing && bug === i) { setScore((s) => s + 1); move(); } }}>
                {playing && bug === i ? "🐞" : ""}
              </button>
            ))}
          </div>
          {!playing && <button type="button" className="btn btn--primary" onClick={start}>{played ? "Play again" : "Start game"}</button>}
        </div>
      </section>
    </>
  );
}
