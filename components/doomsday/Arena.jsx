"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { roster, findFight, opponentsOf } from "@/data/doomsday";
import s from "./arena.module.css";

const byId = Object.fromEntries(roster.filter(Boolean).map((f) => [f.id, f]));
const readyCount = roster.filter((f) => f && opponentsOf(f.id).length).length;

function Fighter({ fighter, side, locked }) {
  if (!fighter) {
    return (
      <div className={`${s.fighter} ${s[side]}`}>
        <span className={s.waiting} aria-hidden="true">
          ?
        </span>
      </div>
    );
  }
  return (
    <div
      className={`${s.fighter} ${s[side]} ${locked ? s.locked : ""}`}
      style={{ "--aura": fighter.aura }}
    >
      {/* key restarts the entrance when the fighter changes */}
      {fighter.full || fighter.face ? (
        <img
          key={fighter.id}
          className={fighter.full ? s.full : s.bust}
          src={`/images/doomsday/${fighter.full ? "full" : "faces"}/${fighter.id}.webp`}
          alt=""
        />
      ) : (
        <span className={s.waiting} aria-hidden="true">
          ?
        </span>
      )}
      <div className={s.plate}>
        <strong>{fighter.name}</strong>
        <span lang="ar" dir="rtl">
          {fighter.ar}
        </span>
        <em>{fighter.power}</em>
      </div>
    </div>
  );
}

export default function Arena() {
  const [p1, setP1] = useState(null);
  const [p2, setP2] = useState(null);
  const [preview, setPreview] = useState(null);
  const [showVideos, setShowVideos] = useState(false);
  const videosRef = useRef(null);

  const fight = p1 && p2 ? findFight(p1, p2) : null;
  const opponents = p1 ? opponentsOf(p1) : [];
  const left = byId[p1 || preview];
  const right = byId[p2 || (p1 && preview !== p1 ? preview : null)];

  function reset() {
    setP1(null);
    setP2(null);
    setPreview(null);
    setShowVideos(false);
  }

  function pick(id) {
    setShowVideos(false);
    setPreview(null);
    if (id === p1) {
      setP1(p2);
      setP2(null);
    } else if (id === p2) {
      setP2(null);
    } else if (!p1) {
      setP1(id);
    } else {
      setP2(id);
    }
  }

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && reset();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (showVideos) videosRef.current?.querySelector("a")?.focus();
  }, [showVideos]);

  const requestHref =
    p1 && p2
      ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
          `Hi Moundir, I'd like to see this fight: ${byId[p1].name} vs ${byId[p2].name}.`
        )}`
      : null;

  return (
    <main className={s.arena}>
      <header className={s.top}>
        <a href="/" className={s.back}>
          ← Portfolio
        </a>
        <h1>Beyond DoomsDay</h1>
        <button type="button" className={s.reset} onClick={reset} disabled={!p1}>
          Reset
        </button>
      </header>

      <section className={s.stage} aria-label="Selected fighters">
        <Fighter fighter={left} side="left" locked={Boolean(p1)} />
        <div className={s.center}>
          {showVideos && fight ? (
            <div className={s.videos} ref={videosRef}>
              {fight.videos.map((v, i) => (
                <a
                  key={v.href}
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={v.wide ? s.wide : s.tall}
                >
                  <img
                    src={v.thumb}
                    alt={`${byId[p1].name} vs ${byId[p2].name}, video ${i + 1}`}
                  />
                  <span className={s.play} aria-hidden="true" />
                  <small>
                    {v.by} on {v.site}
                  </small>
                </a>
              ))}
            </div>
          ) : (
            <span className={`${s.vs} ${p1 && p2 ? s.clash : ""}`}>VS</span>
          )}
        </div>
        <Fighter fighter={right} side="right" locked={Boolean(p2)} />
      </section>

      <div className={s.bar} role="status">
        {!p1 && (
          <p>
            Choose your fighter. The {readyCount} glowing frames have a fight ready to watch.
          </p>
        )}
        {p1 && !p2 && (
          <p>
            {opponents.length
              ? `Now choose who faces ${byId[p1].name}. Glowing opponents are ready to watch.`
              : `Now choose who faces ${byId[p1].name}.`}
          </p>
        )}
        {fight && !showVideos && (
          <button type="button" className={s.cta} onClick={() => setShowVideos(true)}>
            Watch the fight
          </button>
        )}
        {fight && showVideos && <p>Select the thumbnail to open the video.</p>}
        {p1 && p2 && !fight && (
          <>
            <p>
              <span>Please contact me to fulfil your request</span>
              <span lang="ar" dir="rtl">
                الرجاء التواصل لتلبية الطلب
              </span>
            </p>
            <a className={s.cta} href={requestHref} target="_blank" rel="noopener noreferrer">
              Request this fight
            </a>
          </>
        )}
      </div>

      <ul className={s.grid} dir="rtl" aria-label="Fighters" onMouseLeave={() => setPreview(null)}>
        {roster.map((f, i) => {
          if (!f) return <li key={i} className={s.empty} aria-hidden="true" />;
          const ready = p1 ? opponents.includes(f.id) : opponentsOf(f.id).length > 0;
          const mark = f.id === p1 ? s.isP1 : f.id === p2 ? s.isP2 : "";
          return (
            <li key={f.id}>
              <button
                type="button"
                className={`${s.cell} ${ready ? s.ready : ""} ${mark}`}
                aria-label={`${f.name}${ready ? ", fight available" : ""}`}
                aria-pressed={f.id === p1 || f.id === p2}
                onMouseEnter={() => setPreview(f.id)}
                onFocus={() => setPreview(f.id)}
                onClick={() => pick(f.id)}
              >
                {f.face ? (
                  <img
                    src={`/images/doomsday/faces/${f.id}.webp`}
                    alt=""
                    width="320"
                    height="320"
                  />
                ) : (
                  <span className={s.noFace} style={{ color: f.aura }} dir="ltr">
                    {f.name.split(" ").pop()}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
