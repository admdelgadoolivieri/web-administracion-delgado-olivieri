import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { TESTIMONIALS } from "../data/siteData";

const SECONDS_PER_REVIEW = 7;

/* Moves by itself only while it is on screen and nobody is using it. The first
   click or swipe stops it for good: from then on the visitor is in charge. */
export default function Reviews() {
  const track = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const reduced = useReducedMotion();
  const visible = useInView(track, { amount: 0.5 });
  const running = playing && !held && !reduced && visible;

  const move = (direction) => {
    const el = track.current;
    const step = el.children[1].offsetLeft - el.children[0].offsetLeft;
    const end = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + direction * step;
    if (direction > 0 && el.scrollLeft >= end - 4) left = 0;
    if (direction < 0 && el.scrollLeft <= 4) left = end;
    el.scrollTo({ left, behavior: reduced ? "instant" : "smooth" });
  };

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => move(1), SECONDS_PER_REVIEW * 1000);
    return () => clearInterval(timer);
  }, [running]);

  const moveByHand = (direction) => {
    setPlaying(false);
    move(direction);
  };

  return (
    <div
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="reviews-head">
        <h3 className="block-title">Qué dicen en Google Maps</h3>
        <div className="reviews-controls">
          {!reduced && (
            <button
              type="button"
              onClick={() => setPlaying((v) => !v)}
              aria-label={playing ? "Detener el pase de opiniones" : "Reanudar el pase de opiniones"}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          )}
          <button type="button" onClick={() => moveByHand(-1)} aria-label="Opinión anterior">
            <ChevronLeft size={18} />
          </button>
          <button type="button" onClick={() => moveByHand(1)} aria-label="Opinión siguiente">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        className="reviews"
        tabIndex={0}
        aria-label="Opiniones de Google Maps"
        onPointerDown={() => setPlaying(false)}
      >
        {TESTIMONIALS.map((t) => (
          <li key={t.author}>
            <p className="review-author">
              <span className="review-initial" aria-hidden="true">
                {t.author[0].toUpperCase()}
              </span>
              {t.author}
            </p>
            <p className="review-meta">
              <span className="review-stars" role="img" aria-label="5 de 5 estrellas">
                ★★★★★
              </span>
              {t.year}
            </p>
            <blockquote>{t.text}</blockquote>
          </li>
        ))}
      </ul>
    </div>
  );
}
